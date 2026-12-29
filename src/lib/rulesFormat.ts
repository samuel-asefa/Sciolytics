/**
 * The plain-text format behind every rule sheet in src/data/rules/text/<id>.md.
 * The sheets are our own summaries of the 2027 rules, never the manual's wording.
 *
 * Header fields:
 *   pages: B=5 C=7            printed page each division's event starts on
 *   from: B 6=4 7=6; C 8=4    first rule number on each later page, so a rule number can link to its page
 *   team / time / notes / eye / calc / impound    "B=II; C=III" when the divisions differ
 *   kind: trial               a trial event
 *   model: name               3D model from src/components/models
 *   sum: one or two sentences
 *
 * Lines:
 *   ## Title {check}          a section; {check}, {limits} and {score} change how it looks
 *   - text [3.b]              one rule and where to find it; "[B 3.a; C 3.b]" when the numbers differ
 *   | label | value | 3.b     one row of a {limits} table
 *   = formula
 *   > a warning
 * A line can start with a tag: (B) or (C) for one division, S or N for the level it starts at, * for new in 2027.
 */
import type { Division } from './events';

export type Level = 'R' | 'S' | 'N';
export const LEVELS: { id: Level; label: string }[] = [
  { id: 'R', label: 'Regionals' },
  { id: 'S', label: 'State' },
  { id: 'N', label: 'Nationals' },
];

export interface RuleLine {
  /** Stable while the wording is unchanged; used for saved check marks */
  id: string;
  type: 'rule' | 'limit' | 'formula' | 'note';
  label?: string;
  text: string;
  ref?: string;
  division?: Division;
  /** The lowest tournament level this applies to */
  level: Level;
  isNew: boolean;
}

export type RuleSectionKind = 'list' | 'check' | 'limits' | 'score';
export interface RuleSection { id: string; title: string; kind: RuleSectionKind; lines: RuleLine[] }

export interface RuleFacts { team?: string; time?: string; notes?: string; eye?: string; calc?: string; impound?: string }

export interface RuleSheet {
  id: string;
  sum: string;
  trial: boolean;
  model?: string;
  divisions: Division[];
  /** Printed page the event starts on */
  pages: Partial<Record<Division, number>>;
  starts: Partial<Record<Division, { page: number; ref: string }[]>>;
  facts: Partial<Record<Division, RuleFacts>>;
  sections: RuleSection[];
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Short id for a line's text, so a check mark follows its line when lines move around. */
function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

const perDivision = (value: string, d: Division) => {
  if (!/\b[BC]=/.test(value)) return value.trim();
  return new RegExp(`${d}=([^;]+)`).exec(value)?.[1].trim();
};

function tagged(raw: string) {
  const m = /^\(([BCSN* ]+)\)\s+(.*)$/.exec(raw);
  const tag = m?.[1] ?? '';
  return {
    text: m ? m[2] : raw,
    division: (/[BC]/.exec(tag)?.[0] as Division | undefined),
    level: (/N/.test(tag) ? 'N' : /S/.test(tag) ? 'S' : 'R') as Level,
    isNew: tag.includes('*'),
  };
}

export function parseRules(id: string, src: string): RuleSheet {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const head: Record<string, string> = {};
  let i = 0;
  if (lines[0]?.trim() === '---') {
    for (i = 1; i < lines.length && lines[i].trim() !== '---'; i++) {
      const m = /^(\w+):\s*(.+)$/.exec(lines[i].trim());
      if (m) head[m[1]] = m[2];
    }
    i++;
  }

  const pages: RuleSheet['pages'] = {};
  for (const m of (head.pages ?? '').matchAll(/([BC])=(\d+)/g)) pages[m[1] as Division] = Number(m[2]);
  const divisions = Object.keys(pages).sort() as Division[];
  const starts: RuleSheet['starts'] = {};
  for (const part of (head.from ?? '').split(';')) {
    const d = /^\s*([BC])\s/.exec(part)?.[1] as Division | undefined;
    if (d) starts[d] = [...part.matchAll(/(\d+)=([^=]+?)(?=\s+\d+=|$)/g)].map(m => ({ page: Number(m[1]), ref: m[2].trim() }));
  }
  const facts: RuleSheet['facts'] = {};
  for (const d of divisions) {
    const f: Record<string, string> = {};
    for (const key of ['team', 'time', 'notes', 'eye', 'calc', 'impound']) {
      const v = head[key] && perDivision(head[key], d);
      if (v) f[key] = v;
    }
    facts[d] = f;
  }

  const sections: RuleSection[] = [];
  for (; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) continue;
    const h = /^##\s+(.*?)(?:\s*\{(check|limits|score)\})?$/.exec(t);
    if (h) {
      sections.push({ id: slug(h[1]), title: h[1], kind: (h[2] as RuleSectionKind) ?? 'list', lines: [] });
      continue;
    }
    const section = sections[sections.length - 1];
    if (!section) continue;
    const add = (line: Omit<RuleLine, 'id'>) => section.lines.push({ ...line, id: hash(`${line.division ?? ''}${line.label ?? ''}${line.text}`) });
    if (t.startsWith('= ')) add({ type: 'formula', text: t.slice(2), level: 'R', isNew: false });
    else if (t.startsWith('> ')) add({ type: 'note', text: t.slice(2), level: 'R', isNew: false });
    else if (t.startsWith('| ')) {
      const [label, text, ref] = t.slice(2).split(' | ').map(x => x.trim());
      const g = tagged(label);
      add({ type: 'limit', label: g.text, text, ref, division: g.division, level: g.level, isNew: g.isNew });
    } else if (t.startsWith('- ')) {
      const m = /^(.*?)\s*\[([^\]]+)\]$/.exec(t.slice(2));
      const g = tagged(m ? m[1] : t.slice(2));
      add({ type: 'rule', ref: m?.[2], ...g });
    }
  }

  return { id, sum: head.sum ?? '', trial: head.kind === 'trial', model: head.model, divisions, pages, starts, facts, sections };
}

/** "[B 3.a.ix; C 3.a.viii]" → the number this division's manual uses. */
export function refFor(ref: string | undefined, d: Division): string | undefined {
  if (!ref) return undefined;
  if (!/(^|; )[BC] \d/.test(ref)) return ref;
  return ref.split(';').map(x => x.trim()).find(x => x.startsWith(`${d} `))?.slice(2);
}

const ROMAN: Record<string, number> = { i: 1, v: 5, x: 10 };
const roman = (s: string) => [...s].reduce((n, ch, i) => n + ((ROMAN[ch] ?? 0) < (ROMAN[s[i + 1]] ?? 0) ? -ROMAN[ch] : ROMAN[ch] ?? 0), 0);

/** Sortable form of a rule number such as 3.II.b.iv.2 */
function rank(ref: string): number[] {
  const parts = ref.split(/[\s,–]/)[0].split('.').filter(Boolean);
  const out = [Number(parts.shift()) || 0, 0, 0, 0, 0];
  if (/^[IV]+$/.test(parts[0] ?? '')) out[1] = roman(parts.shift()!.toLowerCase());
  if (parts[0]) out[2] = parts.shift()!.charCodeAt(0) - 96;
  if (parts[0]) out[3] = roman(parts.shift()!);
  if (parts[0]) out[4] = Number(parts[0]) || 0;
  return out;
}
const before = (a: number[], b: number[]) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };

/** Printed page of the official manual that holds this rule number. */
export function pageOf(sheet: RuleSheet, d: Division, ref?: string): number {
  const first = sheet.pages[d] ?? 1;
  const starts = sheet.starts[d] ?? [];
  if (!ref) return first;
  if (!/^\d/.test(ref)) return starts.find(s => ref.startsWith(s.ref))?.page ?? first;
  const r = rank(ref);
  return starts.reduce((page, s) => (/^\d/.test(s.ref) && !before(r, rank(s.ref)) ? s.page : page), first);
}

const ORDER: Record<Level, number> = { R: 0, S: 1, N: 2 };

/** The lines one student needs: their division, up to their level. */
export function linesFor(section: RuleSection, d: Division, level: Level): RuleLine[] {
  return section.lines.filter(l => (!l.division || l.division === d) && ORDER[l.level] <= ORDER[level]);
}

export const newCount = (sheet: RuleSheet, d: Division) =>
  sheet.sections.reduce((n, s) => n + linesFor(s, d, 'N').filter(l => l.isNew).length, 0);
