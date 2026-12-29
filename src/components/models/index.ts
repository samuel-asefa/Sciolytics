/** 3D models drawn from the published measurements, one file each so a page only downloads its own. */
import type { ModelBuilder } from './types';

const models: Record<string, () => Promise<{ default: ModelBuilder }>> = {
  boomilever: () => import('./boomilever'),
  'elastic-launch-glider': () => import('./elastic-launch-glider'),
  'electric-vehicle': () => import('./electric-vehicle'),
  hovercraft: () => import('./hovercraft'),
  hydraulics: () => import('./hydraulics'),
  'mission-possible': () => import('./mission-possible'),
  'ping-pong-parachute': () => import('./ping-pong-parachute'),
  'roller-coaster': () => import('./roller-coaster'),
  scrambler: () => import('./scrambler'),
  thermodynamics: () => import('./thermodynamics'),
};

export const loadModel = (name: string) => models[name]?.().then(m => m.default) ?? Promise.reject(new Error(`No model called ${name}`));
