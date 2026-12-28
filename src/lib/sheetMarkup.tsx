/**
 * Tiny, safe (no innerHTML) markup renderer for cheat sheets.
 *
 *   # / ## / ###        headings
 *   - item / 1. item    lists
 *   | a | b |           tables (|---| separator row optional)
 *   > text              callout
 *   ---                 divider
 *   **bold** *italic* `code` ==highlight== H~2~O x^2^
 */
import type { ReactNode } from 'react';
import { boldTerm, parseInline, type Guide } from './guideFormat';

const INLINE = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\s][^*]*\*|~[^~\s]+~|\^[^^\s]+\^)/g;

export function renderInline(text: string, keyPrefix = 'i'): ReactNode[] {
  const parts = text.split(INLINE).filter(p => p !== '');
  return parts.map((p, i) => {
    const k = `${keyPrefix}-${i}`;
    if (p.startsWith('**') && p.endsWith('**') && p.length > 4) return <strong key={k}>{p.slice(2, -2)}</strong>;
    if (p.startsWith('==') && p.endsWith('==') && p.length > 4) return <mark key={k}>{p.slice(2, -2)}</mark>;
    if (p.startsWith('`') && p.endsWith('`') && p.length > 2) return <code key={k}>{p.slice(1, -1)}</code>;
    if (p.startsWith('~') && p.endsWith('~') && p.length > 2) return <sub key={k}>{p.slice(1, -1)}</sub>;
    if (p.startsWith('^') && p.endsWith('^') && p.length > 2) return <sup key={k}>{p.slice(1, -1)}</sup>;
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={k}>{p.slice(1, -1)}</em>;
    return <span key={k}>{p}</span>;
  });
}

const splitRow = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());

export function renderSheet(src: string): ReactNode[] {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();

    if (!t) { i++; continue; }

    if (/^---+$/.test(t)) { out.push(<hr key={key++} />); i++; continue; }

    const h = /^(#{1,3})\s+(.*)$/.exec(t);
    if (h) {
      const level = h[1].length;
      const content = renderInline(h[2], `h${key}`);
      out.push(level === 1 ? <h1 key={key++}>{content}</h1> : level === 2 ? <h2 key={key++}>{content}</h2> : <h3 key={key++}>{content}</h3>);
      i++;
      continue;
    }

    if (/^[-*•]\s+/.test(t)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        const nested = /^\s{2,}/.test(lines[i]);
        items.push(<li key={items.length} className={nested ? 'nested' : undefined}>{renderInline(lines[i].trim().replace(/^[-*•]\s+/, ''), `li${key}-${items.length}`)}</li>);
        i++;
      }
      out.push(<ul key={key++}>{items}</ul>);
      continue;
    }

    if (/^\d+[.)]\s+/.test(t)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(<li key={items.length}>{renderInline(lines[i].trim().replace(/^\d+[.)]\s+/, ''), `ol${key}-${items.length}`)}</li>);
        i++;
      }
      out.push(<ol key={key++}>{items}</ol>);
      continue;
    }

    if (t.startsWith('|')) {
      const rows: string[][] = [];
      let hasHeader = false;
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const r = lines[i].trim();
        if (/^[|\s:-]+$/.test(r) && r.includes('--')) { hasHeader = rows.length === 1; i++; continue; }
        rows.push(splitRow(r));
        i++;
      }
      const [head, ...body] = hasHeader ? rows : [null, ...rows];
      out.push(
        <table key={key++}>
          {head && <thead><tr>{head.map((c, ci) => <th key={ci}>{renderInline(c, `th${key}-${ci}`)}</th>)}</tr></thead>}
          <tbody>
            {(body as string[][]).map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci}>{renderInline(c, `td${key}-${ri}-${ci}`)}</td>)}</tr>)}
          </tbody>
        </table>
      );
      continue;
    }

    if (t.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) { code.push(lines[i]); i++; }
      i++;
      out.push(<pre key={key++} style={{ margin: '0.4em 0', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: '0.92em', whiteSpace: 'pre-wrap' }}>{code.join('\n')}</pre>);
      continue;
    }

    if (t.startsWith('>')) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) { parts.push(lines[i].trim().replace(/^>\s?/, '')); i++; }
      out.push(<blockquote key={key++}>{renderInline(parts.join(' '), `bq${key}`)}</blockquote>);
      continue;
    }

    // paragraph: consecutive non-special lines, keep line breaks
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|[-*•]\s|\d+[.)]\s|\||>|```|---+$)/.test(lines[i].trim())) {
      para.push(lines[i].trim());
      i++;
    }
    out.push(
      <p key={key++}>
        {para.map((l, li) => <span key={li}>{renderInline(l, `p${key}-${li}`)}{li < para.length - 1 && <br />}</span>)}
      </p>
    );
  }
  return out;
}

/** Sheets have no links or italics in tables, so keep only the marks that print well. */
const forSheet = (text: string) => parseInline(text).map(r => {
  if (r.mark === 'b') return `**${r.text}**`;
  if (r.mark === 'sub') return `~${r.text}~`;
  if (r.mark === 'sup') return `^${r.text}^`;
  return r.text;
}).join('');

/**
 * Turns an event guide into starter cheat-sheet markup. A binder gets everything; a note sheet
 * gets only the parts worth the space: formulas, tables, lists and the ready-made fact list.
 */
export function guideToMarkup(g: Guide, format: 'sheet' | 'binder'): string {
  const full = format === 'binder';
  const out: string[] = [`# ${g.name}`, ''];
  for (const s of g.sections) {
    if (SHEET_SKIP.has(s.id)) continue;
    const body: string[] = [];
    for (const b of s.blocks) {
      if (b.type === 'heading') body.push(`### ${forSheet(b.text)}`);
      else if (b.type === 'paragraph' && full) body.push(forSheet(b.text), '');
      else if (b.type === 'formula') body.push(`- **${forSheet(b.text).replace(/\*\*/g, '')}**${b.note ? ` (${forSheet(b.note)})` : ''}`);
      else if (b.type === 'callout' && full) body.push(`> ${forSheet(b.text)}`, '');
      else if (b.type === 'example' && full) body.push(`**Example:** ${forSheet(b.title)}`, ...b.steps.map((x, i) => `${i + 1}. ${forSheet(x)}`), '');
      else if (b.type === 'code' && full) body.push('```', b.text, '```', '');
      else if (b.type === 'list') body.push(...b.items.map((x, i) => `${b.ordered ? `${i + 1}.` : '-'} ${forSheet(boldTerm(x))}`), '');
      else if (b.type === 'table') body.push(`| ${b.headers.map(forSheet).join(' | ')} |`, `| ${b.headers.map(() => '---').join(' | ')} |`, ...b.rows.map(r => `| ${r.map(forSheet).join(' | ')} |`), '');
    }
    // A heading with nothing left under it is only noise
    const kept = body.filter((line, i) => !(line.startsWith('### ') && (body[i + 1] === undefined || body[i + 1].startsWith('### '))));
    if (kept.some(Boolean)) out.push(`## ${s.title}`, ...kept, '');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

/** Sections about the event itself, not facts to carry in */
const SHEET_SKIP = new Set(['overview', 'description', 'resources', 'practice-plan']);
