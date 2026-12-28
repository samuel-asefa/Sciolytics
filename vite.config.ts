import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { HOME, PUBLIC_PAGES, canonicalUrl, type PageMeta } from './src/lib/seo'

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Fills one page's tags into the built index.html. Stops the build if a tag it needs has gone missing. */
function pageHtml(html: string, page: PageMeta): string {
  const swap = (pattern: RegExp, value: string) => {
    if (!pattern.test(html)) throw new Error(`index.html has nothing matching ${pattern}, needed for ${page.path}`)
    html = html.replace(pattern, (_, before: string, after: string) => before + escapeHtml(value) + after)
  }
  swap(/(<title>)[^<]*(<\/title>)/, page.title)
  swap(/(<link rel="canonical" href=")[^"]*(")/, canonicalUrl(page))
  swap(/(<meta property="og:url" content=")[^"]*(")/, canonicalUrl(page))
  for (const tag of ['property="og:title"', 'name="twitter:title"']) swap(new RegExp(`(<meta ${tag} content=")[^"]*(")`), page.title)
  for (const tag of ['name="description"', 'property="og:description"', 'name="twitter:description"']) swap(new RegExp(`(<meta ${tag} content=")[^"]*(")`), page.description)
  swap(/(<h1>)[^<]*(<\/h1>)/, page.heading)
  swap(/(<\/h1>\s*<p>)[^<]*(<\/p>)/, page.description)
  return html
}

/** Writes one HTML file per public page, plus sitemap.xml. Vercel serves these before the catch-all rewrite. */
function publicPages(): Plugin {
  return {
    name: 'public-pages',
    enforce: 'post',
    apply: 'build',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('public-pages ran before index.html was built')
      const html = String(index.source)
      for (const page of PUBLIC_PAGES) {
        if (page !== HOME) this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: pageHtml(html, page) })
      }
      const urls = PUBLIC_PAGES.map(p => `  <url><loc>${canonicalUrl(p)}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), publicPages()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks cache across deploys; the question bank
        // and charts stay in their own lazily-loaded chunks.
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('firebase/ai') || id.includes('@firebase/ai')) return 'firebase-ai';
          if (id.includes('firebase') || id.includes('@firebase')) return 'firebase';
          if (id.includes('react-router') || id.includes('react-dom') || /node_modules\/react\//.test(id) || id.includes('scheduler')) return 'react';
          if (id.includes('lucide-react')) return 'icons';
        },
      },
    },
  },
})
