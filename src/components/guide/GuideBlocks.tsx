import type { ReactNode } from 'react';
import { CirclePlay, ExternalLink, Info, Lightbulb, OctagonX, TriangleAlert, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';
import { boldTerm, parseInline, type CalloutTone, type GuideBlock, type InlineRun } from '../../lib/guideFormat';
import { PICTURES, type GuidePicture } from '../../data/guides/media';
import type { DiagramSet } from './diagrams';
import './GuideBlocks.css';

/** A saved highlight's place in one block of text. */
export interface TextRange { start: number; end: number; render: (text: string, key: string, last: boolean) => ReactNode }

function wrap(run: InlineRun, text: ReactNode, key: string): ReactNode {
  switch (run.mark) {
    case 'b': return <strong key={key}>{text}</strong>;
    case 'i': return <em key={key}>{text}</em>;
    case 'code': return <code key={key}>{text}</code>;
    case 'sub': return <sub key={key}>{text}</sub>;
    case 'sup': return <sup key={key}>{text}</sup>;
    case 'link':
      return run.href?.startsWith('/')
        ? <Link key={key} to={run.href} className="gd-link">{text}</Link>
        : <a key={key} href={run.href} target="_blank" rel="noreferrer" className="gd-link">{text}</a>;
    default: return text;
  }
}

/**
 * Inline text with saved highlights laid over it. Highlights are matched against the words a reader
 * sees, so they may start in plain text and end in a bold term or a subscript.
 */
export function Inline({ text, find }: { text: string; find?: (plain: string) => TextRange[] }) {
  const runs = parseInline(text);
  const ranges = find?.(runs.map(r => r.text).join('')) ?? [];
  let at = 0;
  return (
    <>
      {runs.map((run, i) => {
        const from = at;
        at += run.text.length;
        if (!ranges.length) return wrap(run, run.mark ? run.text : <span key={i}>{run.text}</span>, `${i}`);
        const parts: ReactNode[] = [];
        let cursor = from;
        for (const r of ranges) {
          const s = Math.max(r.start, from), e = Math.min(r.end, at);
          if (s >= e) continue;
          if (s > cursor) parts.push(<span key={`t${cursor}`}>{run.text.slice(cursor - from, s - from)}</span>);
          parts.push(r.render(run.text.slice(s - from, e - from), `h${s}`, e === r.end));
          cursor = e;
        }
        if (cursor < at) parts.push(<span key={`t${cursor}`}>{run.text.slice(cursor - from)}</span>);
        return wrap(run, run.mark ? parts : <span key={i}>{parts}</span>, `${i}`);
      })}
    </>
  );
}

const TONES: Record<CalloutTone, { label: string; icon: ReactNode }> = {
  tip: { label: 'Tip', icon: <Lightbulb size={17} /> },
  note: { label: 'Note', icon: <Info size={17} /> },
  warn: { label: 'Take care', icon: <TriangleAlert size={17} /> },
  mistake: { label: 'Common mistake', icon: <OctagonX size={17} /> },
};

export function Credit({ picture: p }: { picture: GuidePicture }) {
  return (
    <span className="gd-credit">
      Picture: <a href={p.source} target="_blank" rel="noreferrer">{p.author}</a>,{' '}
      {p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a> : p.license}
    </span>
  );
}

function Picture({ id, caption }: { id: string; caption: ReactNode }) {
  const p = PICTURES[id];
  if (!p) return null;
  return (
    <figure className="gd-figure">
      <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
      <figcaption>
        {caption}
        <Credit picture={p} />
      </figcaption>
    </figure>
  );
}

export function GuideBlockView({ block, find, diagrams }: { block: GuideBlock; find: (plain: string) => TextRange[]; diagrams: DiagramSet }) {
  const T = (text: string) => <Inline text={text} find={find} />;

  switch (block.type) {
    case 'paragraph': return <p className="wiki-paragraph" data-hl-block>{T(block.text)}</p>;
    case 'heading': return <h3 className="wiki-sub-heading" data-hl-block>{T(block.text)}</h3>;
    case 'list': {
      const items = block.items.map((item, i) => <li key={i} data-hl-block>{T(boldTerm(item))}</li>);
      return block.ordered ? <ol className="wiki-list gd-steps">{items}</ol> : <ul className="wiki-list">{items}</ul>;
    }
    case 'table':
      return (
        <div className="wiki-table-wrap" tabIndex={0} role="group" aria-label="Table, scrolls sideways if it is wide">
          <table className="wiki-table">
            <thead><tr>{block.headers.map((h, i) => <th key={i} scope="col"><Inline text={h} /></th>)}</tr></thead>
            <tbody>{block.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c} data-hl-block>{T(cell)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case 'formula':
      return (
        <div className="gd-formula">
          <span className="gd-formula-eq" data-hl-block>{T(block.text)}</span>
          {block.note && <span className="gd-formula-note" data-hl-block>{T(block.note)}</span>}
        </div>
      );
    case 'callout':
      return (
        <aside className={`gd-callout is-${block.tone}`}>
          <span className="gd-callout-head">{TONES[block.tone].icon}{TONES[block.tone].label}</span>
          <p data-hl-block>{T(block.text)}</p>
        </aside>
      );
    case 'example':
      return (
        <div className="gd-example">
          <span className="gd-example-head"><Calculator size={16} /> Worked example</span>
          <p className="gd-example-q" data-hl-block>{T(block.title)}</p>
          <ol>{block.steps.map((s, i) => <li key={i} data-hl-block>{T(s)}</li>)}</ol>
        </div>
      );
    case 'code': return <pre className="gd-code" tabIndex={0}><code>{block.text}</code></pre>;
    case 'image': return <Picture id={block.key} caption={<span data-hl-block>{T(block.caption)}</span>} />;
    case 'diagram': {
      const draw = diagrams[block.name];
      return draw ? <figure className="gd-figure gd-drawn">{draw()}<figcaption><span data-hl-block>{T(block.caption)}</span></figcaption></figure> : null;
    }
    case 'video':
      return (
        <a className="gd-video" href={`https://www.youtube.com/watch?v=${block.id}`} target="_blank" rel="noreferrer">
          <span className="gd-video-icon"><CirclePlay size={22} /></span>
          <span className="gd-video-text">
            <b>{block.title}</b>
            <span>{block.by}{block.note ? `. ${block.note}` : ''}</span>
          </span>
          <ExternalLink size={15} />
        </a>
      );
    case 'links':
      return (
        <ul className="gd-links">
          {block.items.map(x => (
            <li key={x.url}>
              <a href={x.url} target="_blank" rel="noreferrer">
                <span><b>{x.label}</b>{x.note && <span>{x.note}</span>}</span>
                <ExternalLink size={15} />
              </a>
            </li>
          ))}
        </ul>
      );
  }
}
