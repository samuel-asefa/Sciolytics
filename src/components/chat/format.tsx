import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SITE_URL } from '../../lib/seo';
import type { LinkCard } from '../../services/chatService';

export interface FormatContext {
  names: Record<string, string>;
  me: string;
  /** Channel ids by name */
  channels: Record<string, string>;
  openChannel: (id: string) => void;
}

const INLINE = /(`[^`\n]+`)|(\*\*(?=\S)[^\n]+?(?<=\S)\*\*)|(~~(?=\S)[^\n]+?(?<=\S)~~)|((?<![\w*])\*(?=\S)[^*\n]+?(?<=\S)\*(?![\w*]))|((?<!\w)_(?=\S)[^_\n]+?(?<=\S)_(?!\w))|(<@[\w-]+>)|(<!team>)|(https?:\/\/[^\s<>]+[^\s<>.,:;!?"'’”)\]])|((?<![\w#])#[a-z0-9][a-z0-9-]*)/g;

/** The path of a link to this site, or null for anywhere else. */
export function sitePath(url: string): string | null {
  try {
    const u = new URL(url);
    return u.origin === window.location.origin || u.origin === SITE_URL ? u.pathname + u.search + u.hash : null;
  } catch { return null; }
}

function inline(text: string, ctx: FormatContext, key = ''): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const t = m[0], k = `${key}${m.index}`;
    if (m.index > last) out.push(text.slice(last, m.index));
    last = m.index + t.length;
    if (m[1]) out.push(<code key={k}>{t.slice(1, -1)}</code>);
    else if (m[2]) out.push(<strong key={k}>{inline(t.slice(2, -2), ctx, `${k}.`)}</strong>);
    else if (m[3]) out.push(<s key={k}>{inline(t.slice(2, -2), ctx, `${k}.`)}</s>);
    else if (m[4] || m[5]) out.push(<em key={k}>{inline(t.slice(1, -1), ctx, `${k}.`)}</em>);
    else if (m[6]) {
      const id = t.slice(2, -1);
      out.push(<span key={k} className={`ch-at${id === ctx.me ? ' is-me' : ''}`}>@{ctx.names[id] ?? 'Former member'}</span>);
    } else if (m[7]) out.push(<span key={k} className="ch-at is-me">@team</span>);
    else if (m[8]) {
      const path = sitePath(t);
      out.push(path ? <Link key={k} to={path}>{t.replace(/^https?:\/\//, '')}</Link> : <a key={k} href={t} target="_blank" rel="noreferrer noopener nofollow ugc">{t}</a>);
    } else {
      const id = ctx.channels[t.slice(1)];
      out.push(id ? <button key={k} className="ch-at" onClick={() => ctx.openChannel(id)}>{t}</button> : t);
    }
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Text between code blocks: quotes, lists and plain lines. */
function blocks(text: string, ctx: FormatContext, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const lines = text.split('\n');
  const kind = (l: string) => (/^> ?/.test(l) ? 'q' : /^[-*•] \S/.test(l) ? 'ul' : /^\d{1,3}[.)] \S/.test(l) ? 'ol' : 'p');
  for (let i = 0; i < lines.length;) {
    const k = kind(lines[i]);
    let j = i;
    while (j < lines.length && kind(lines[j]) === k) j++;
    const part = lines.slice(i, j), id = `${key}-${i}`;
    if (k === 'q') out.push(<blockquote key={id}>{lined(part.map(l => l.replace(/^> ?/, '')), ctx, id)}</blockquote>);
    else if (k === 'ul') out.push(<ul key={id}>{part.map((l, n) => <li key={n}>{inline(l.slice(2), ctx)}</li>)}</ul>);
    else if (k === 'ol') out.push(<ol key={id} start={parseInt(part[0])}>{part.map((l, n) => <li key={n}>{inline(l.replace(/^\d+[.)] /, ''), ctx)}</li>)}</ol>);
    else if (part.some(l => l.trim())) out.push(<p key={id}>{lined(part, ctx, id)}</p>);
    i = j;
  }
  return out;
}

function lined(lines: string[], ctx: FormatContext, key: string): ReactNode[] {
  while (lines.length && !lines[0].trim()) lines = lines.slice(1);
  while (lines.length && !lines[lines.length - 1].trim()) lines = lines.slice(0, -1);
  return lines.flatMap((l, n) => [n > 0 && <br key={`${key}br${n}`} />, ...inline(l, ctx, `${key}l${n}`)]);
}

const ONLY_EMOJI = /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\uFE0F|\u200D|\s)+$/u;

export function MessageText({ content, ctx }: { content: string; ctx: FormatContext }) {
  const big = content.length <= 24 && ONLY_EMOJI.test(content);
  const parts = content.split(/```(?:[\w+-]+\n)?([\s\S]*?)```/);
  return (
    <div className={`ch-text${big ? ' is-big' : ''}`}>
      {parts.map((p, i) => (i % 2 ? <pre key={i}><code>{p.replace(/^\n|\n$/g, '')}</code></pre> : p && blocks(p, ctx, String(i))))}
    </div>
  );
}

/** Turns "@Jane Doe" into the code a message stores, so a later name change still points at the right person. */
export function encode(text: string, people: { uid: string; name: string }[]): { content: string; mentions: string[]; everyone: boolean } {
  const mentions = new Set<string>();
  let everyone = false;
  const code = text.split(/(```[\s\S]*?```|`[^`\n]+`)/);
  const byLength = [...people].sort((a, b) => b.name.length - a.name.length);
  const content = code.map((part, i) => {
    if (i % 2) return part;
    let s = part;
    for (const p of byLength) {
      const re = new RegExp(`(?<!\\w)@${p.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w])`, 'gi');
      s = s.replace(re, () => { mentions.add(p.uid); return `<@${p.uid}>`; });
    }
    return s.replace(/(?<!\w)@(team|everyone|channel|here)(?!\w)/gi, () => { everyone = true; return '<!team>'; });
  }).join('');
  return { content: content.trim(), mentions: [...mentions], everyone };
}

export const decode = (content: string, names: Record<string, string>) =>
  content.replace(/<@([\w-]+)>/g, (_, id: string) => `@${names[id] ?? 'teammate'}`).replace(/<!team>/g, '@team');

/** A card for the first guide, rules or flashcard page linked in a message. */
export function linkedPage(content: string): LinkCard | { type: 'test'; id: string } | null {
  for (const [url] of content.matchAll(/https?:\/\/[^\s<>]+/g)) {
    const path = sitePath(url);
    const m = path && /^\/(wiki|rules|flashcards|test)\/([\w-]+)/.exec(path);
    if (m && m[2] !== 'manual') return { type: ({ wiki: 'guide', rules: 'rules', flashcards: 'cards', test: 'test' } as const)[m[1] as 'wiki'], id: m[2] };
  }
  return null;
}
