/**
 * Puts the question bank together: past tournament questions (src/data/questionBank.ts) plus the
 * original ones written in questions/original. Writes one file per event to src/data/bank, so a page
 * loads only the events it needs, and a small index with the counts.
 * Run with `npm run questions`. Stops with an error if a question is broken or repeated.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { eventKit, hash, random } from '../questions/kit.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const { questionBank: past } = await import(at('src/data/questionBank.ts'));
const LISTS = { BC: 'Both', B: 'B', C: 'C' };
const events = [...readFileSync(at('src/lib/events.ts'), 'utf8').matchAll(/^ {2}E\('([^']+)', \w+, (\w+), .*'([\w-]+)'\),$/gm)].map(m => ({ name: m[1], division: LISTS[m[2]], id: m[3] }));

/** Events with fewer questions than this get more versions of their calculations, up to three times as many */
const TARGET = 800;
const only = process.argv[2];
const problems = [];
const report = [];
const ids = new Set(), texts = new Map();
const index = {}, prefixes = {};
const outDir = at('src/data/bank');
mkdirSync(outDir, { recursive: true });

function check(q, where) {
  const bad = msg => problems.push(`${where}: ${msg}: ${q.question.slice(0, 90)}`);
  if (ids.has(q.id)) bad(`id ${q.id} used twice`);
  ids.add(q.id);
  const key = `${q.event}|${q.question}|${[...(q.options ?? [])].sort().join('|')}`;
  if (texts.has(key)) bad(`same question as ${texts.get(key)}`);
  texts.set(key, q.id);
  if (!q.correctAnswer) bad('no answer');
  if (q.type === 'MCQ') {
    if (!q.options || q.options.length < 2) bad('no options');
    else {
      if (!q.options.includes(q.correctAnswer)) bad('answer is not an option');
      if (new Set(q.options.map(o => o.toLowerCase())).size !== q.options.length) bad('repeated option');
    }
  } else if (q.options) bad('free response with options');
  if (q.group !== undefined && /undefined|NaN|\[object/.test(q.question + q.correctAnswer + (q.explanation ?? '') + (q.options ?? []).join())) bad('broken text');
}

for (const { name, division, id } of events) {
  const own = past.filter(q => q.event === name);
  own.forEach(q => { check(q, `${id} (past)`); prefixes[q.id.replace(/_[^_]+$/, '')] = id; });

  const file = at('questions/original', `${id}.mjs`);
  const made = [];
  let facts = 0;
  if (existsSync(file)) {
    const write = (await import(file)).default;
    let kit = eventKit(id, name, division);
    write(kit);
    const short = TARGET - own.length - kit.items.length;
    if (short > 0 && kit.calculations) {
      kit = eventKit(id, name, division, Math.min(3, 1 + short / kit.calculations));
      write(kit);
    }
    const groups = new Map();
    for (const { fact, ...q } of kit.items) {
      if (!groups.has(fact)) groups.set(fact, groups.size);
      const key = `${q.question}|${q.correctAnswer}|${q.type}`;
      const full = { id: `${id}-${hash(key).toString(36)}${(hash(`${key}*`) % 1296).toString(36).padStart(2, '0')}`, ...q, group: groups.get(fact) };
      check(full, id);
      made.push(full);
    }
    facts = groups.size;
  }

  const all = [...own, ...made];
  const lines = all.map(q => { const { event: _e, ...rest } = q; return JSON.stringify(rest); });
  writeFileSync(path.join(outDir, `${id}.json`), `[\n${lines.join(',\n')}\n]\n`);

  // One row per kind of question: subtopic, division, type, difficulty, how many, how many fit Question Rush
  const rows = new Map();
  for (const q of all) {
    const key = [q.subtopic, q.division, q.type, q.difficulty].join('|');
    const row = rows.get(key) ?? [q.subtopic, q.division, q.type, q.difficulty, 0, 0];
    row[4]++;
    if (q.type === 'MCQ' && q.question.length < 320 && q.options.every(o => o.length < 170)) row[5]++;
    rows.set(key, row);
  }
  index[id] = [...rows.values()].sort((a, b) => (a.slice(0, 4).join() < b.slice(0, 4).join() ? -1 : 1));
  const n = d => all.filter(q => q.difficulty === d).length;
  report.push({ event: name, total: all.length, past: own.length, original: made.length, facts, easy: n('Easy'), medium: n('Medium'), hard: n('Hard'), mcq: all.filter(q => q.type === 'MCQ').length, explained: all.filter(q => q.explanation).length });
}

const known = new Set(events.map(e => e.name));
past.filter(q => !known.has(q.event)).forEach(q => problems.push(`past question for an unknown event: ${q.id} ${q.event}`));
for (const f of readdirSync(outDir)) if (f.endsWith('.json') && f !== 'landing.json' && !events.some(e => `${e.id}.json` === f)) rmSync(path.join(outDir, f));

const total = report.reduce((s, r) => s + r.total, 0);
const totalPast = report.reduce((s, r) => s + r.past, 0);
writeFileSync(path.join(outDir, 'index.ts'), `// Written by \`npm run questions\`. Do not edit by hand.
import type { Question } from '../questionBank';

/** subtopic, division, type, difficulty, how many, how many are short enough for Question Rush */
export type BankRow = [string, Question['division'], Question['type'], Question['difficulty'], number, number];

export const BANK_TOTAL = ${total};
/** Questions that come from past tournaments; the rest were written for Sciolytics */
export const BANK_PAST = ${totalPast};

/** Event id for each id prefix a past tournament question can have. Original questions start with the event id. */
export const PAST_PREFIX: Record<string, string> = ${JSON.stringify(prefixes, null, 1).replace(/\n\s*/g, ' ')};

export const BANK_INDEX: Record<string, BankRow[]> = {
${Object.entries(index).map(([k, rows]) => `  '${k}': [\n${rows.map(r => `    ${JSON.stringify(r)},`).join('\n')}\n  ],`).join('\n')}
};
`);

// A handful of past questions for the landing page, so it never loads an event file
const short = q => q.type === 'MCQ' && q.options.length >= 3 && q.options.length <= 5 && q.options.includes(q.correctAnswer) && q.options.every(o => o.length < 64) && q.question.length > 30;
const NEEDS_CHOICES = /\b(these|following|above|below|shown|pictured|figure|diagram|image|except|not)\b/i;
const demo = past.filter(q => short(q) && q.question.length < 170 && (q.explanation?.length ?? 0) > 30);
const wall = events.flatMap(e => random(`wall${e.id}`).some(past.filter(q => q.event === e.name && short(q) && q.question.length < 230 && !NEEDS_CHOICES.test(q.question) && !demo.includes(q)), 4));
writeFileSync(path.join(outDir, 'landing.json'), `${JSON.stringify({ demo, wall })}\n`);

console.table(only ? report.filter(r => r.event.toLowerCase().includes(only.toLowerCase())) : report);
const sum = k => report.reduce((s, r) => s + r[k], 0);
console.log(`${total} questions: ${totalPast} past, ${total - totalPast} original on ${sum('facts')} different facts and problem types. Easy ${sum('easy')}, Medium ${sum('medium')}, Hard ${sum('hard')}. ${sum('mcq')} multiple choice. ${sum('explained')} with an explanation.`);
if (problems.length) { console.error(`\n${problems.length} problems:\n${problems.slice(0, 40).join('\n')}`); process.exit(1); }
