import type { Group } from 'three';
import type { Division } from '../../lib/events';
import type { Kit } from './kit';

/** x to the right, y up, z toward you. Everything is in centimeters. */
export type V3 = [number, number, number];
export type State = Record<string, number | string>;

/** A numbered dot on the model with a line in the list below it. */
export interface Part {
  id: string;
  name: string;
  text: string;
  /** Rule number, "B 3.f; C 3.g" when the divisions differ */
  ref?: string;
  at: V3;
  /** Where the camera goes when it's picked: position, then what it looks at */
  look?: [V3, V3];
}

/** A dimension line from a to b, moved off the model by `push`. */
export interface Dim { a: V3; b: V3; text: string; push?: V3 }

export type Control =
  | { kind: 'slide'; id: string; label: string; min: number; max: number; step: number; value: number; show: (v: number) => string }
  | { kind: 'pick'; id: string; label: string; options: { id: string; label: string }[]; value: string };

export interface View { id: string; label: string; from: V3; to: V3; /** Used by the play button only, so it gets no tab. */ playOnly?: boolean  }

export interface Built {
  parts: Part[];
  dims: Dim[];
  /** Live results of the controls, such as a score */
  readout?: { label: string; value: string }[];
  /** Something to watch. `frame` gets the seconds since it started. */
  play?: { label: string; seconds: number; frame: (t: number) => void; /** View to move to first */ view?: string };
}

export interface ModelSpec {
  /** One sentence on what this shows and what's only an example */
  about: string;
  /** Half the size of the whole scene, for lights and shadows */
  reach: number;
  controls: Control[];
  views: View[];
  build: (k: Kit, state: State, root: Group) => Built;
}

export type ModelBuilder = (o: { division: Division }) => ModelSpec;
