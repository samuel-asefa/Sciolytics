/** Filling in a run, scoring it and pricing small changes. */
import type { Division } from '../events';
import type { BuildTool, Field, Run, Score, Values } from './types';

export const fieldsOf = (tool: BuildTool): Field[] => tool.groups.flatMap(g => g.fields);

/** A blank run. Pass the last one to carry over what usually stays the same. */
export function blankRun(tool: BuildTool, last?: Values): Values {
  return Object.fromEntries(fieldsOf(tool).map(f => [f.id, f.keep && last && last[f.id] !== undefined ? last[f.id] : f.value ?? null]));
}

/** The worked example a page opens on */
export function exampleRun(tool: BuildTool): Values {
  return Object.fromEntries(fieldsOf(tool).map(f => [f.id, f.value ?? f.example ?? null]));
}

/** Fields the score needs that are still empty */
export const missing = (tool: BuildTool, v: Values): Field[] =>
  fieldsOf(tool).filter(f => f.kind === 'number' && !f.optional && (!f.show || f.show(v)) && typeof v[f.id] !== 'number');

export function scoreRun(tool: BuildTool, v: Values, d: Division): Score | null {
  if (missing(tool, v).length) return null;
  const s = tool.score(v, d);
  return Number.isFinite(s.total) ? s : null;
}

export const totalOf = (tool: BuildTool, run: Run): number => scoreRun(tool, run.v, run.d)?.total ?? NaN;

export interface Gain { label: string; gain: number }

/** What a few small changes would be worth, best first */
export function gains(tool: BuildTool, v: Values, d: Division, most = 4): Gain[] {
  const now = scoreRun(tool, v, d);
  if (!now) return [];
  const sign = tool.better === 'high' ? 1 : -1;
  return tool.nudges.flatMap(({ label, change }) => {
    const next = change(v, d);
    const s = next && scoreRun(tool, next, d);
    const gain = s ? sign * (s.total - now.total) : 0;
    return gain > 0.005 ? [{ label, gain }] : [];
  }).sort((a, b) => b.gain - a.gain).slice(0, most);
}

export const better = (tool: BuildTool, a: number, b: number) => (tool.better === 'high' ? a > b : a < b);
