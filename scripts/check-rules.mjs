/**
 * Checks every rule sheet, then writes src/data/rules/facts.ts (the small table the rules hub reads).
 * Run with `npm run rules`. Exits with an error if a sheet would show something broken.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const { parseRules, linesFor, newCount, pageOf, refFor } = await import(at('src/lib/rulesFormat.ts'));

const problems = [];
const facts = {};
let lines = 0;
const files = readdirSync(at('src/data/rules/text')).filter(f => f.endsWith('.md')).sort();

const events = [...readFileSync(at('src/lib/events.ts'), 'utf8').matchAll(/^ {2}E\('([^']+)', \w+, (B|C|BC), .*'([\w-]+)'\),$/gm)].map(m => ({ id: m[3], divisions: m[2] }));
const extra = [...readFileSync(at('src/lib/ruleEvents.ts'), 'utf8').matchAll(/divisions: \[([^\]]+)\].*wikiId: '([\w-]+)'/g)].map(m => ({ id: m[2], divisions: m[1].replace(/[^BC]/g, '') }));
const models = [...readFileSync(at('src/components/models/index.ts'), 'utf8').matchAll(/^ {2}'?([\w-]+)'?: \(\) => import/gm)].map(m => m[1]);

for (const file of files) {
  const id = file.replace('.md', '');
  const bad = msg => problems.push(`${id}: ${msg}`);
  const src = readFileSync(at('src/data/rules/text', file), 'utf8');
  const sheet = parseRules(id, src);

  if (!sheet.sum) bad('no "sum" in the header');
  if (!sheet.divisions.length) bad('no "pages" in the header');
  if (/[—]/.test(src)) bad('has an em dash');
  if (sheet.model && !models.includes(sheet.model)) bad(`no 3D model called "${sheet.model}"`);
  const event = [...events, ...extra].find(e => e.id === id);
  if (id !== 'general') {
    if (!event) bad('no event has this id');
    else if (event.divisions !== sheet.divisions.join('')) bad(`divisions are ${sheet.divisions.join('')} here but ${event.divisions} in the event list`);
  }

  // Every written line has to be read as something
  const written = src.split('\n').filter(l => /^(- |\| |= |> )/.test(l)).length;
  const read = sheet.sections.reduce((n, s) => n + s.lines.length, 0);
  if (written !== read) bad(`${written} lines written, ${read} read`);
  lines += read;

  const ids = new Set();
  for (const s of sheet.sections) {
    if (ids.has(s.id)) bad(`two sections called "${s.title}"`);
    ids.add(s.id);
    if (!s.lines.length) bad(`"${s.title}" is empty`);
    if (new Set(s.lines.map(l => l.id)).size !== s.lines.length) bad(`"${s.title}" repeats a line`);
    for (const l of s.lines) {
      if ((l.type === 'rule' || l.type === 'limit') && !l.ref) bad(`no rule number: ${l.label ?? ''} ${l.text}`);
      if (l.type === 'limit' && s.kind !== 'limits') bad(`table row outside a {limits} section: ${l.label}`);
      if (/^\(|\*\*[^*]*$/.test(l.text) && /\*\*/.test(l.text) && (l.text.match(/\*\*/g).length % 2)) bad(`unclosed bold: ${l.text}`);
    }
  }
  for (const d of sheet.divisions) {
    const first = sheet.pages[d];
    let last = first;
    for (const s of sheet.starts[d] ?? []) { if (s.page <= last) bad(`page ${s.page} is out of order in "from"`); last = s.page; }
    for (const s of sheet.sections) {
      if (!linesFor(s, d, 'N').length) continue;
      for (const l of linesFor(s, d, 'N')) {
        if (!l.ref) continue;
        const ref = refFor(l.ref, d);
        if (!ref) bad(`no Division ${d} rule number: ${l.text}`);
        const page = pageOf(sheet, d, ref);
        if (page < first || page > last) bad(`page ${page} is outside ${first} to ${last}`);
      }
    }
    if (!sheet.sections.some(s => linesFor(s, d, 'R').length)) bad(`nothing for Division ${d}`);
  }

  facts[id] = {
    sum: sheet.sum, trial: sheet.trial, model: !!sheet.model, pages: sheet.pages,
    facts: sheet.facts, fresh: Object.fromEntries(sheet.divisions.map(d => [d, newCount(sheet, d)])),
  };
}
for (const e of [...events, ...extra]) if (!facts[e.id]) problems.push(`${e.id}: no rule sheet`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
writeFileSync(at('src/data/rules/facts.ts'), `// Written by \`npm run rules\`. Edit the sheets in ./text instead.
import type { Division } from '../../lib/events';
import type { RuleFacts } from '../../lib/rulesFormat';

export interface RuleSummary {
  sum: string;
  trial: boolean;
  /** Has a 3D model */
  model: boolean;
  /** Printed page in each division's manual */
  pages: Partial<Record<Division, number>>;
  facts: Partial<Record<Division, RuleFacts>>;
  /** Lines that are new or changed for 2027 */
  fresh: Partial<Record<Division, number>>;
}

export const RULE_FACTS: Record<string, RuleSummary> = ${JSON.stringify(facts, null, 1).replace(/\n\s+/g, m => (m.length > 3 ? ' ' : m)).replace(/"(\w+)":/g, '$1:')};
`);
console.log(`${files.length} rule sheets, ${lines} rules, all fine.`);
