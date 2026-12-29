import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpenCheck, ChevronDown, ChevronUp, FileUp, List, Minus, Plus, Scale, Search, Moon, Trash2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { RULE_FACTS } from '../data/rules/facts';
import { RULE_EVENTS } from '../lib/ruleEvents';
import type { Division } from '../lib/events';
import { MANUAL_URL, PAGE_OFFSET, openManual, removeManual, saveManual, savedManuals } from '../lib/rulesManual';
import { useRulesDivision } from '../lib/useRulesDivision';
import { openPdf, readPage, type PDFDocumentProxy, type PageText } from '../components/rules/pdf';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../components/Toast';
import { PageHead } from '../components/PageHead';
import './Rules.css';

const MAX_MB = 60;

/** Reads the first pages to tell a rules manual from any other PDF, and which division it's for. */
async function identify(doc: PDFDocumentProxy): Promise<Division | null> {
  let text = '';
  for (let p = 1; p <= Math.min(6, doc.numPages); p++) text += ` ${(await readPage(doc, p)).plain}`;
  if (!/science olympiad/i.test(text) || doc.numPages < 40) return null;
  const count = (re: RegExp) => (text.match(re) ?? []).length;
  const b = count(/division b\b|div\.? b\b/gi), c = count(/division c\b|div\.? c\b/gi);
  return b === c ? null : b > c ? 'B' : 'C';
}

export default function RulesManual() {
  const [params, setParams] = useSearchParams();
  const [preferred, setPreferred] = useRulesDivision();
  const asked = params.get('d');
  const division: Division = asked === 'B' || asked === 'C' ? asked : preferred;
  const [doc, setDoc] = useState<PDFDocumentProxy | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  useEffect(() => {
    let alive = true;
    let opened: PDFDocumentProxy | undefined;
    setDoc(undefined);
    openManual(division)
      .then(m => (m ? openPdf(m.file) : null))
      .then(d => { opened = d ?? undefined; if (alive) setDoc(d); else void d?.loadingTask.destroy(); })
      .catch(err => { console.error(err); if (alive) setDoc(null); });
    return () => { alive = false; void opened?.loadingTask.destroy(); };
  }, [division]);

  const pick = (d: Division) => { setPreferred(d); setParams({ d }, { replace: true }); };

  const add = async (file?: File) => {
    if (!file) return;
    if (file.size > MAX_MB * 1e6) { toast('That file is too big to be the manual', 'error'); return; }
    setBusy(true);
    try {
      const next = await openPdf(file);
      const found = await identify(next);
      if (!found) {
        toast('That doesn’t look like a 2027 rules manual', 'error');
        void next.loadingTask.destroy();
        return;
      }
      await saveManual({ division: found, name: file.name, file });
      if (found === division) setDoc(next);
      else { void next.loadingTask.destroy(); pick(found); }
      toast(`Division ${found} manual saved in this browser`);
    } catch (err) {
      console.error(err);
      toast('That file couldn’t be opened. Is it a PDF?', 'error');
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Remove your Division ${division} manual from this browser? The file you downloaded isn’t touched.`)) return;
    await removeManual(division).catch(console.error);
    setDoc(null);
  };

  return (
    <div className="ui-page">
      <PageHead
        icon={BookOpenCheck}
        title="Your rules manual"
        actions={(
          <div className="ui-segment" role="group" aria-label="Division">
            {(['B', 'C'] as const).map(d => <button key={d} className={division === d ? 'is-active' : ''} aria-pressed={division === d} onClick={() => pick(d)}>Division {d}</button>)}
          </div>
        )}
      >
        Open the PDF you downloaded, search it and jump straight to an event. The file stays in this browser and is never uploaded.
      </PageHead>
      {doc === undefined && <div className="ui-skeleton" style={{ height: 420, borderRadius: 24 }} />}
      {doc === null && <AddManual division={division} busy={busy} onFile={f => void add(f)} />}
      {doc && <Reader key={division} doc={doc} division={division} start={Number(params.get('page')) || 1} onRemove={() => void remove()} />}
    </div>
  );
}

function AddManual({ division, busy, onFile }: { division: Division; busy: boolean; onFile: (f?: File) => void }) {
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const other = savedManuals().find(d => d !== division);
  return (
    <>
      <div
        className={`mr-drop${over ? ' is-over' : ''}`}
        onDragOver={e => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={e => { e.preventDefault(); setOver(false); onFile(e.dataTransfer.files[0]); }}
      >
        <FileUp size={34} color="var(--ghost)" aria-hidden="true" />
        <h2>Drop your Division {division} manual here</h2>
        <p>{other ? `Your Division ${other} manual is already here. Add this one to have both.` : 'You only have to do this once on this device.'}</p>
        <button className="ui-btn ui-btn-ink" disabled={busy} onClick={() => input.current?.click()}>{busy ? 'Opening…' : 'Choose the PDF'}</button>
        <input ref={input} type="file" accept="application/pdf,.pdf" hidden onChange={e => { onFile(e.target.files?.[0]); e.target.value = ''; }} />
      </div>
      <ol className="mr-steps">
        <li><b>Download it</b>Get the free <a href={MANUAL_URL[division]} target="_blank" rel="noreferrer">Division {division} manual</a> from soinc.org.</li>
        <li><b>Add it above</b>It’s stored in this browser only. We never see the file.</li>
        <li><b>Follow the rule numbers</b>Every rule number on the <Link to="/rules">rules pages</Link> will open its page here.</li>
      </ol>
    </>
  );
}

// ─── Reader ───────────────────────────────────────────────────────────────────

interface Stop { page: number; label: string; icon: LucideIcon; color: string }
const ZOOMS = [0.6, 0.8, 1, 1.25, 1.5, 2];

function Reader({ doc, division, start, onRemove }: { doc: PDFDocumentProxy; division: Division; start: number; onRemove: () => void }) {
  const { isDark } = useTheme();
  const [zoom, setZoom] = useState(1);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState('1');
  const [menu, setMenu] = useState(false);
  const [dim, setDim] = useState(false);
  const [query, setQuery] = useState('');
  const [texts, setTexts] = useState<PageText[] | null>(null);
  const pages = useRef<HTMLDivElement>(null);
  const asked = useRef(false);

  const stops = useMemo<Stop[]>(() => [
    { page: RULE_FACTS.general.pages[division]!, label: 'General rules', icon: Scale, color: 'var(--primary-color)' },
    ...RULE_EVENTS.filter(e => RULE_FACTS[e.wikiId].pages[division]).map(e => ({ page: RULE_FACTS[e.wikiId].pages[division]!, label: e.name, icon: e.icon, color: e.color })),
  ].sort((a, b) => a.page - b.page), [division]);

  useEffect(() => {
    void doc.getPage(Math.min(6, doc.numPages)).then(p => { const v = p.getViewport({ scale: 1 }); setSize({ w: v.width, h: v.height }); });
  }, [doc]);
  useEffect(() => {
    const el = pages.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const w = size && width ? Math.floor(Math.min(width - 2, 860) * zoom) : 0;
  const h = size ? Math.floor(w * (size.h / size.w)) : 0;

  /** Printed page numbers, the ones used across the site; the PDF itself has five more pages in front. */
  const go = useCallback((printed: number, smooth = true) => {
    const n = Math.max(1, Math.min(doc.numPages, printed + PAGE_OFFSET));
    pages.current?.querySelector(`[data-page="${n}"]`)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
    setMenu(false);
  }, [doc]);
  const ready = w > 0;
  useEffect(() => { if (ready) requestAnimationFrame(() => go(start, false)); }, [ready, start, go]);

  // The page nearest the top of the window is the current one
  useEffect(() => {
    if (!ready) return;
    const onScroll = () => {
      const all = pages.current?.querySelectorAll<HTMLElement>('.mr-page');
      if (!all?.length) return;
      let current = 1;
      for (const el of all) { if (el.getBoundingClientRect().top > window.innerHeight * 0.4) break; current = Number(el.dataset.page); }
      setPage(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ready]);
  const printed = page - PAGE_OFFSET;
  useEffect(() => { setDraft(printed > 0 ? String(printed) : 'Cover'); }, [printed]);

  // Read the words the first time someone searches
  useEffect(() => {
    if (query.trim().length < 2 || asked.current) return;
    asked.current = true;
    void (async () => {
      const out: PageText[] = [];
      for (let p = 1; p <= doc.numPages; p++) out.push(await readPage(doc, p));
      setTexts(out);
    })().catch(err => { console.error(err); asked.current = false; });
  }, [query, doc]);

  const q = query.trim().toLowerCase();
  const hits = useMemo(() => {
    if (q.length < 2 || !texts) return null;
    return texts.flatMap(t => {
      const at = t.plain.toLowerCase().indexOf(q);
      if (at < 0) return [];
      const n = t.page - PAGE_OFFSET;
      const where = stops.filter(s => s.page <= n).pop();
      return [{ n, label: n < 1 ? 'Introduction' : where?.label ?? `Page ${n}`, before: t.plain.slice(Math.max(0, at - 28), at), hit: t.plain.slice(at, at + q.length), after: t.plain.slice(at + q.length, at + q.length + 44) }];
    });
  }, [q, texts, stops]);
  const marks = useCallback((n: number) => (q.length < 2 || !texts ? [] : texts[n - 1].bits.filter(b => b.text.toLowerCase().includes(q)).map(b => b.box)), [q, texts]);

  const here = stops.filter(s => s.page <= printed).pop();
  const submit = (e: FormEvent) => { e.preventDefault(); const n = parseInt(draft, 10); if (Number.isFinite(n)) go(n); };
  const step = (by: number) => setZoom(z => ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(z) + by))]);

  return (
    <div className="mr">
      <aside className={`mr-side${menu || q ? ' is-open' : ''}`}>
        <label className="ui-search">
          <Search size={16} />
          <input className="ui-input" type="search" placeholder="Search this manual" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search this manual" />
        </label>
        {q.length >= 2 ? (
          <>
            <p className="rl-count" role="status">{!hits ? 'Reading the manual…' : hits.length ? `On ${hits.length} ${hits.length === 1 ? 'page' : 'pages'}` : 'Not in this manual'}</p>
            <ul className="mr-list">
              {hits?.map(r => <li key={r.n}><button className="mr-hit" onClick={() => go(r.n)}><b>{r.label}{r.n > 0 && `, page ${r.n}`}</b><span>…{r.before}<mark>{r.hit}</mark>{r.after}…</span></button></li>)}
            </ul>
          </>
        ) : (
          <ul className="mr-list">
            {stops.map(s => <li key={s.page + s.label} style={{ ['--ev' as string]: s.color }}><button className={here === s ? 'is-on' : ''} onClick={() => go(s.page)}><s.icon size={16} />{s.label}<em>{s.page}</em></button></li>)}
          </ul>
        )}
      </aside>

      <div>
        <div className="mr-tools">
          <button className="ui-btn ui-btn-ghost ui-btn-sm mr-menu-btn" onClick={() => setMenu(m => !m)} aria-expanded={menu}><List size={16} /> Events</button>
          <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => go(printed - 1)} disabled={page <= 1} aria-label="Previous page"><ChevronUp size={18} /></button>
          <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => go(printed + 1)} disabled={page >= doc.numPages} aria-label="Next page"><ChevronDown size={18} /></button>
          <form onSubmit={submit}><span>Page</span> <input value={draft} onChange={e => setDraft(e.target.value)} onFocus={e => e.target.select()} onBlur={() => setDraft(printed > 0 ? String(printed) : 'Cover')} inputMode="numeric" aria-label="Page number" /></form>
          <span className="mr-tools-end">
            <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => step(-1)} disabled={zoom === ZOOMS[0]} aria-label="Zoom out"><Minus size={16} /></button>
            <span className="mr-zoom ui-tnum">{Math.round(zoom * 100)}%</span>
            <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => step(1)} disabled={zoom === ZOOMS[ZOOMS.length - 1]} aria-label="Zoom in"><Plus size={16} /></button>
            {isDark && <button className={`ui-chip mr-fit${dim ? ' is-active' : ''}`} aria-pressed={dim} onClick={() => setDim(d => !d)} aria-label="Dark pages"><Moon size={14} /> <span>Dark pages</span></button>}
            <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={onRemove} aria-label="Remove this manual from this browser" title="Remove from this browser"><Trash2 size={16} /></button>
          </span>
        </div>
        <div className="mr-pages" ref={pages}>
          {ready && Array.from({ length: doc.numPages }, (_, i) => <Page key={i} doc={doc} n={i + 1} w={w} h={h} dim={dim && isDark} marks={marks(i + 1)} />)}
        </div>
      </div>
    </div>
  );
}

/** One page, drawn only while it's near the window so an 80-page manual stays light. */
function Page({ doc, n, w, h, dim, marks }: { doc: PDFDocumentProxy; n: number; w: number; h: number; dim: boolean; marks: [number, number, number, number][] }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(es => setNear(es[es.length - 1].isIntersecting), { rootMargin: '1200px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!near || !el) return;
    let stop = () => {};
    let alive = true;
    const canvas = document.createElement('canvas');
    void doc.getPage(n).then(p => {
      if (!alive) return;
      const scale = (w / p.getViewport({ scale: 1 }).width) * Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      const viewport = p.getViewport({ scale });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const task = p.render({ canvas, viewport });
      stop = () => task.cancel();
      return task.promise.then(() => { if (alive) { el.querySelector('canvas')?.remove(); el.prepend(canvas); } });
    }).catch((err: Error) => { if (err?.name !== 'RenderingCancelledException') console.error(err); });
    return () => { alive = false; stop(); };
  }, [near, doc, n, w]);

  // Free the memory once it's far away
  useEffect(() => { if (!near) box.current?.querySelector('canvas')?.remove(); }, [near]);

  return (
    <div ref={box} className={`mr-page${dim ? ' is-dim' : ''}`} data-page={n} style={{ width: w, height: h }} role="img" aria-label={n > PAGE_OFFSET ? `Manual page ${n - PAGE_OFFSET}` : `Introduction page ${n}`}>
      {marks.map(([x, y, bw, bh], i) => <i key={i} style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${bw * 100}%`, height: `${bh * 100}%` }} />)}
    </div>
  );
}
