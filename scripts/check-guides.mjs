/**
 * Checks every event guide and concept deck, then writes src/data/guides/counts.ts.
 * Run with `npm run guides`. Exits with an error if anything a reader would notice is broken.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const { parseGuide, parseDeck, guideWords } = await import(at('src/lib/guideFormat.ts'));
const { questionBank } = await import(at('src/data/questionBank.ts'));
const { PICTURES } = await import(at('src/data/guides/media.ts'));

const eventsSrc = readFileSync(at('src/lib/events.ts'), 'utf8');
const events = [...eventsSrc.matchAll(/^ {2}E\('([^']+)', .*'([\w-]+)'\),$/gm)].map(m => ({ name: m[1], id: m[2] }));

const problems = [];
const warn = [];
const counts = {};
const cardIds = new Set();
const questionIds = new Set(questionBank.map(q => q.id));
const usedPictures = new Set();
const report = [];

for (const { name, id } of events) {
  const bad = msg => problems.push(`${id}: ${msg}`);
  const questions = questionBank.filter(q => q.event === name).length;
  const textFile = at('src/data/guides/text', `${id}.md`);
  const deckFile = at('src/data/guides/cards', `${id}.txt`);
  if (!existsSync(textFile)) { bad('no guide file'); continue; }
  const src = readFileSync(textFile, 'utf8');
  const guide = parseGuide(id, name, src);

  const drawn = at('src/components/guide/diagrams', `${id}.tsx`);
  const drawings = existsSync(drawn) ? new Set([...readFileSync(drawn, 'utf8').matchAll(/^ {2}'?([\w-]+)'?: \(\) =>/gm)].map(m => m[1])) : new Set();
  const usedDrawings = new Set();

  if (!guide.sections.length) bad('no sections');
  for (const key of ['team', 'time', 'official', 'wiki', 'scioly']) if (!guide.facts[key]) warn.push(`${id}: no "${key}" in the header`);
  const seen = new Set();
  let pictures = 0, videos = 0, links = 0;
  for (const s of guide.sections) {
    if (seen.has(s.id)) bad(`section id "${s.id}" is used twice`);
    seen.add(s.id);
    if (!s.blocks.length) bad(`section "${s.id}" is empty`);
    for (const b of s.blocks) {
      if (b.type === 'table') b.rows.forEach((r, i) => { if (r.length !== b.headers.length) bad(`${s.id}: table row ${i + 1} has ${r.length} cells, header has ${b.headers.length}: ${r[0]}`); });
      if (b.type === 'image') { pictures++; usedPictures.add(b.key); if (!PICTURES[b.key]) bad(`picture "${b.key}" is not in media.ts`); }
      if (b.type === 'diagram') { pictures++; usedDrawings.add(b.name); if (!drawings.has(b.name)) bad(`drawing "${b.name}" does not exist`); }
      if (b.type === 'video') { videos++; if (!/^[\w-]{11}$/.test(b.id)) bad(`video id "${b.id}" is not a YouTube id`); }
      if (b.type === 'links') { links += b.items.length; b.items.forEach(x => { if (!/^https:\/\//.test(x.url)) bad(`link is not https: ${x.url}`); }); }
      if (b.type === 'example' && !b.steps.length) bad(`${s.id}: worked example "${b.title}" has no steps`);
      if (b.type === 'paragraph' && /^([#>$?!|]|\d+\.\s)/.test(b.text)) bad(`${s.id}: this line was not understood: ${b.text.slice(0, 70)}`);
    }
  }
  for (const d of drawings) if (!usedDrawings.has(d)) bad(`drawing "${d}" is never used`);
  for (const [, to] of src.matchAll(/\]\(\/wiki\/([\w-]+)(?:#[\w-]+)?\)/g)) if (!events.some(e => e.id === to)) bad(`link to unknown guide "${to}"`);

  if (!existsSync(deckFile)) { bad('no flashcard file'); continue; }
  const deckSrc = readFileSync(deckFile, 'utf8');
  const cards = parseDeck(id, deckSrc);
  const lines = deckSrc.split('\n').filter(l => l.trim() && !l.trim().startsWith('# ')).length;
  if (lines !== cards.length) bad(`${lines - cards.length} flashcard lines were not understood`);
  const fronts = new Set();
  for (const c of cards) {
    if (!/^guide:[\w-]+:[\w-]+$/.test(c.id)) bad(`card id "${c.id}" has characters it should not`);
    if (cardIds.has(c.id)) bad(`card id "${c.id}" is used twice`);
    if (questionIds.has(c.id)) bad(`card id "${c.id}" is also a question id`);
    cardIds.add(c.id);
    if (!c.topic) bad(`card "${c.id}" has no topic`);
    if (!c.image && fronts.has(c.front)) bad(`two cards ask "${c.front}"`);
    fronts.add(c.front);
    if (c.image) { usedPictures.add(c.image); if (!PICTURES[c.image]) bad(`card picture "${c.image}" is not in media.ts`); }
  }
  const words = guideWords(guide);
  counts[id] = { sections: guide.sections.length, words, cards: cards.length, questions };
  report.push({ id, sections: guide.sections.length, words, pictures, videos, links, cards: cards.length, questions });
}

for (const [key, p] of Object.entries(PICTURES)) {
  if (!usedPictures.has(key)) problems.push(`picture "${key}" is never used`);
  if (!existsSync(at('public', p.src))) problems.push(`picture file ${p.src} is missing`);
}
for (const f of readdirSync(at('src/data/guides/text'))) if (!events.some(e => `${e.id}.md` === f)) problems.push(`${f} belongs to no event`);
for (const f of readdirSync(at('src/data/guides/cards'))) if (!events.some(e => `${e.id}.txt` === f)) problems.push(`${f} belongs to no event`);

writeFileSync(at('src/data/guides/counts.ts'), `/** Written by \`npm run guides\`. Run it after editing a guide, a deck or the question bank. */
export interface GuideCount { sections: number; words: number; cards: number; questions: number }

export const GUIDE_COUNTS: Record<string, GuideCount> = {
${Object.entries(counts).map(([id, c]) => `  '${id}': { sections: ${c.sections}, words: ${c.words}, cards: ${c.cards}, questions: ${c.questions} },`).join('\n')}
};
`);

console.table(report);
const sum = k => report.reduce((n, r) => n + r[k], 0);
console.log(`${report.length} of ${events.length} events · ${sum('words')} words · ${sum('pictures')} pictures and drawings · ${sum('videos')} videos · ${sum('cards')} cards`);
if (warn.length) console.log(`\nNotes:\n  ${warn.join('\n  ')}`);
if (problems.length) { console.error(`\nProblems:\n  ${problems.join('\n  ')}`); process.exit(1); }
