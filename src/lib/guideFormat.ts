/**
 * The plain-text format behind every event guide and concept deck.
 * Guides live in src/data/guides/text/<id>.md, decks in src/data/guides/cards/<id>.txt.
 * This file has no React or Vite code in it, so scripts/check-guides.mjs can use the same parser.
 *
 * Guide lines:
 *   ## Section title {#section-id}     sections (ids are used by saved highlights: never rename one)
 *   ### Sub-heading
 *   - item  /  1. item                 lists ("Term: meaning" puts the term in bold)
 *   | a | b |                          tables (second row is |---|---|)
 *   $ formula | what the letters mean
 *   > tip: … / note: … / warn: … / mistake: …
 *   ? Worked example title             then one line per step, up to the next blank line
 *   ``` … ```                          code or a grid that must keep its spacing
 *   !img key | caption                 picture from src/data/guides/media.ts
 *   !dia name | caption                drawing from src/components/guide/diagrams
 *   !vid youtubeId | title | channel | why watch it
 *   !link url | label | note
 * Inline: **bold** *italic* `code` H~2~O x^2^ [text](url)
 *
 * Deck lines:
 *   # Topic
 *   card-id :: front :: back :: extra note (optional)     front may start with "!img key"
 */

export type CalloutTone = 'tip' | 'note' | 'warn' | 'mistake';

export type GuideBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'formula'; text: string; note?: string }
  | { type: 'callout'; tone: CalloutTone; text: string }
  | { type: 'example'; title: string; steps: string[] }
  | { type: 'code'; text: string }
  | { type: 'image'; key: string; caption: string }
  | { type: 'diagram'; name: string; caption: string }
  | { type: 'video'; id: string; title: string; by: string; note?: string }
  | { type: 'links'; items: { url: string; label: string; note?: string }[] };

export interface GuideSection { id: string; title: string; blocks: GuideBlock[] }

export interface GuideFacts {
  focus?: string;
  team?: string;
  time?: string;
  bring?: string[];
  eye?: string;
  impound?: string;
  score?: string;
  official?: string;
  wiki?: string;
  scioly?: string;
}

export interface Guide { id: string; name: string; facts: GuideFacts; sections: GuideSection[] }

export interface ConceptCard {
  /** Stored with the student's progress. Always "guide:<guide id>:<card id>", which no question id can equal. */
  id: string;
  topic: string;
  front: string;
  image?: string;
  back: string;
  note?: string;
}

const splitBar = (s: string) => s.split(/\s\|\s/).map(x => x.trim());
const splitRow = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
const SPECIAL = /^(```|#{2,3}\s|[-•]\s|\d+\.\s|\||>\s|\$\s|\?\s|!(img|dia|vid|link)\s)/;

export function parseGuide(id: string, name: string, src: string): Guide {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const facts: GuideFacts = {};
  let i = 0;

  if (lines[0]?.trim() === '---') {
    for (i = 1; i < lines.length && lines[i].trim() !== '---'; i++) {
      const m = /^(\w+):\s*(.+)$/.exec(lines[i].trim());
      if (!m) continue;
      if (m[1] === 'bring') facts.bring = m[2].split(';').map(x => x.trim()).filter(Boolean);
      else (facts as Record<string, string>)[m[1]] = m[2];
    }
    i++;
  }

  const sections: GuideSection[] = [];
  let blocks: GuideBlock[] = [];

  while (i < lines.length) {
    const t = lines[i].trim();
    if (!t) { i++; continue; }

    const h2 = /^##\s+(.*?)\s*\{#([\w-]+)\}$/.exec(t);
    if (h2) {
      blocks = [];
      sections.push({ id: h2[2], title: h2[1], blocks });
      i++;
      continue;
    }
    if (t.startsWith('### ')) { blocks.push({ type: 'heading', text: t.slice(4).trim() }); i++; continue; }

    if (/^[-•]\s/.test(t) || /^\d+\.\s/.test(t)) {
      const ordered = /^\d/.test(t);
      const mark = ordered ? /^\d+\.\s+/ : /^[-•]\s+/;
      const items: string[] = [];
      while (i < lines.length && mark.test(lines[i].trim())) { items.push(lines[i].trim().replace(mark, '')); i++; }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    if (t.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        if (!/^[|\s:-]+$/.test(lines[i].trim())) rows.push(splitRow(lines[i]));
        i++;
      }
      const [headers, ...body] = rows;
      blocks.push({ type: 'table', headers, rows: body });
      continue;
    }

    if (t.startsWith('```')) {
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].trim().startsWith('```'); i++) code.push(lines[i].trimEnd());
      i++;
      blocks.push({ type: 'code', text: code.join('\n') });
      continue;
    }

    if (t.startsWith('$ ')) {
      const [text, note] = splitBar(t.slice(2));
      blocks.push({ type: 'formula', text, note });
      i++;
      continue;
    }

    const call = /^>\s*(tip|note|warn|mistake):\s*(.+)$/.exec(t);
    if (call) { blocks.push({ type: 'callout', tone: call[1] as CalloutTone, text: call[2] }); i++; continue; }

    if (t.startsWith('? ')) {
      const steps: string[] = [];
      for (i++; i < lines.length && lines[i].trim(); i++) steps.push(lines[i].trim());
      blocks.push({ type: 'example', title: t.slice(2).trim(), steps });
      continue;
    }

    const media = /^!(img|dia|vid|link)\s+(.+)$/.exec(t);
    if (media) {
      const p = splitBar(media[2]);
      if (media[1] === 'img') blocks.push({ type: 'image', key: p[0], caption: p[1] ?? '' });
      else if (media[1] === 'dia') blocks.push({ type: 'diagram', name: p[0], caption: p[1] ?? '' });
      else if (media[1] === 'vid') blocks.push({ type: 'video', id: p[0], title: p[1] ?? '', by: p[2] ?? '', note: p[3] });
      else {
        const item = { url: p[0], label: p[1] ?? p[0], note: p[2] };
        const last = blocks[blocks.length - 1];
        if (last?.type === 'links') last.items.push(item);
        else blocks.push({ type: 'links', items: [item] });
      }
      i++;
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !(para.length && SPECIAL.test(lines[i].trim()))) { para.push(lines[i].trim()); i++; }
    blocks.push({ type: 'paragraph', text: para.join(' ') });
  }

  return { id, name, facts, sections };
}

export function parseDeck(guideId: string, src: string): ConceptCard[] {
  const cards: ConceptCard[] = [];
  let topic = '';
  for (const raw of src.replace(/\r\n/g, '\n').split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('# ')) { topic = line.slice(2).trim(); continue; }
    const [key, front, back, note] = line.split(/\s*::\s*/);
    if (!key || !front || !back) continue;
    const img = /^!img\s+([\w-]+)\s*(.*)$/.exec(front);
    cards.push({
      id: `guide:${guideId}:${key}`,
      topic,
      front: img ? img[2] || 'What is this?' : front,
      image: img?.[1],
      back,
      note: note || undefined,
    });
  }
  return cards;
}

export const isConceptId = (id: string) => id.startsWith('guide:');
export const guideOfCard = (id: string) => id.split(':')[1] ?? '';

// ─── Inline text ─────────────────────────────────────────────────────────────

export type InlineMark = 'b' | 'i' | 'code' | 'sub' | 'sup' | 'link';
export interface InlineRun { text: string; mark?: InlineMark; href?: string }

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*|~[^~\s]+~|\^[^^\s]+\^|\[[^\]]+\]\([^)\s]+\))/g;

export function parseInline(text: string): InlineRun[] {
  return text.split(INLINE).filter(p => p !== '').map(p => {
    if (/^\*\*.+\*\*$/.test(p)) return { text: p.slice(2, -2), mark: 'b' };
    if (/^`.+`$/.test(p)) return { text: p.slice(1, -1), mark: 'code' };
    if (/^\*[^*\s][^*]*\*$/.test(p)) return { text: p.slice(1, -1), mark: 'i' };
    if (/^~[^~\s]+~$/.test(p)) return { text: p.slice(1, -1), mark: 'sub' };
    if (/^\^[^^\s]+\^$/.test(p)) return { text: p.slice(1, -1), mark: 'sup' };
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(p);
    if (link) return { text: link[1], mark: 'link', href: link[2] };
    return { text: p };
  });
}

export const plainText = (text: string) => parseInline(text).map(r => r.text).join('');

/** "Term: meaning" list items get a bold term, unless the author already used bold. */
export function boldTerm(item: string): string {
  if (item.startsWith('**')) return item;
  const m = /^([^:.]{1,70}): (.+)$/.exec(item);
  return m && !/[*[]/.test(m[1]) ? `**${m[1]}:** ${m[2]}` : item;
}

/** Every word a reader sees, for the word counts. */
export function guideWords(g: Guide): number {
  let n = 0;
  const add = (s?: string) => { if (s) n += plainText(s).split(/\s+/).filter(Boolean).length; };
  for (const s of g.sections) {
    add(s.title);
    for (const b of s.blocks) {
      if (b.type === 'list') b.items.forEach(add);
      else if (b.type === 'table') { b.headers.forEach(add); b.rows.forEach(r => r.forEach(add)); }
      else if (b.type === 'example') { add(b.title); b.steps.forEach(add); }
      else if (b.type === 'formula') { add(b.text); add(b.note); }
      else if (b.type === 'image' || b.type === 'diagram') add(b.caption);
      else if (b.type === 'links') b.items.forEach(x => { add(x.label); add(x.note); });
      else if (b.type === 'video') { add(b.title); add(b.note); }
      else if (b.type === 'code') n += b.text.split(/\s+/).filter(Boolean).length;
      else add(b.text);
    }
  }
  return n;
}
