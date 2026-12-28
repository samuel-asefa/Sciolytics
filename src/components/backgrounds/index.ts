import type { BackgroundStyle } from '../../contexts/ThemeContext';
import { mount, type Mode, type Mounted, type Scene } from './core';
import { circuits } from './circuits';
import { city } from './city';
import { contours } from './contours';
import { molecules } from './molecules';
import { sky } from './sky';
import { stars } from './stars';
import { valley } from './valley';
import { wind } from './wind';

const SCENES: Partial<Record<BackgroundStyle, [Scene, number, patterned?: boolean]>> = {
  'dynamic-gradient': [sky, 41],
  valley: [valley, 12],
  stars: [stars, 5, true],
  particles: [molecules, 23, true],
  wind: [wind, 8, true],
  contours: [contours, 31, true],
  circuits: [circuits, 17, true],
  city: [city, 6],
};

export function start(canvas: HTMLCanvasElement, name: BackgroundStyle, mode: Mode, animate: boolean): Mounted | null {
  const s = SCENES[name];
  return s ? mount(canvas, s[0], s[1], mode, animate, s[2]) : null;
}
