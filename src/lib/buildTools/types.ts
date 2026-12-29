import type { Division } from '../events';
import type { Planner } from './events.ts';

export type Value = number | boolean | string | null;
export type Values = Record<string, Value>;

export interface Field {
  id: string;
  label: string;
  /** number: typed. count: minus and plus buttons. check: a switch. pick: one of a few. */
  kind: 'number' | 'count' | 'check' | 'pick';
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Shown before anything is typed, so the page opens on a worked example */
  example?: number;
  /** What it starts at */
  value?: Value;
  help?: string;
  options?: { id: string; label: string }[];
  show?: (v: Values) => boolean;
  /** The score works without it */
  optional?: boolean;
  /** Offer a stopwatch */
  timer?: boolean;
  /** Stays filled in for the next run */
  keep?: boolean;
  /** What the rules allow. Outside it, the page says so. */
  range?: (d: Division) => [number, number];
}

export interface Group {
  title: string;
  fields: Field[];
  /** Starts closed */
  fold?: boolean;
  note?: string;
}

export interface Part {
  id: string;
  label: string;
  value: number;
  /** Most this part can add, when there is a most */
  max?: number;
  /** The sum, written out */
  how?: string;
  /** Points left behind compared with a perfect run */
  lost?: number;
}

export interface Score {
  total: number;
  parts: Part[];
  notes: string[];
}

export interface FlightLog {
  need: number;
  /** One field from each list must be filled in */
  required: string[][];
  /** Plus this many of these */
  choose: { count: number; from: string[] };
  ref: string;
}

export interface BuildTool {
  id: string;
  better: 'high' | 'low';
  /** What a score is counted in */
  unit: string;
  digits: number;
  /** The most anyone can score, when there is a most */
  perfect?: number;
  /** What one entry is called */
  noun: string;
  tries: number;
  /** How the tries on the day become one score */
  counts: 'best' | 'top3';
  /** How the day works, in a sentence */
  day: string;
  groups: Group[];
  /** Columns in the run log */
  cols: string[];
  score: (v: Values, d: Division) => Score;
  /** Small changes worth pricing */
  nudges: { label: string; change: (v: Values, d: Division) => Values | null }[];
  log?: FlightLog;
  planner?: Planner;
}

export interface Run {
  id: string;
  /** When it was logged, in ms */
  at: number;
  d: Division;
  v: Values;
  /** Which version of the build it was */
  build?: string;
  note?: string;
}
