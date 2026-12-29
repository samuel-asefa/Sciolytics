/** Loads one rule sheet at a time. src/lib/rulesFormat.ts explains the format; `npm run rules` checks it. */
import { parseRules, type RuleSheet } from '../../lib/rulesFormat';

const files = import.meta.glob<string>('./text/*.md', { query: '?raw', import: 'default' });
const cache = new Map<string, Promise<RuleSheet | null>>();

export function loadRules(id: string): Promise<RuleSheet | null> {
  let p = cache.get(id);
  if (!p) {
    const file = files[`./text/${id}.md`];
    p = (async () => (file ? parseRules(id, await file()) : null))();
    p.catch(() => cache.delete(id));
    cache.set(id, p);
  }
  return p;
}

/** Every sheet, for searching across all of them. */
export async function loadAllRules(): Promise<RuleSheet[]> {
  const ids = Object.keys(files).map(f => f.slice('./text/'.length, -'.md'.length));
  return (await Promise.all(ids.map(loadRules))).filter((s): s is RuleSheet => !!s);
}
