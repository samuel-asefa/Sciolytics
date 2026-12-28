import type { ReactNode } from 'react';

/** Frame for a hand-drawn guide diagram. Keep drawings 480 units wide or less so labels stay readable on a phone. */
export function Svg({ w = 480, h, label, children }: { w?: number; h: number; label: string; children: ReactNode }) {
  return <svg className="gd-svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{children}</svg>;
}

/** Straight arrow. `c` is a line class from GuideBlocks.css or a hex colour. */
export function Arrow({ x1, y1, x2, y2, c = 'l', size = 9, both }: { x1: number; y1: number; x2: number; y2: number; c?: string; size?: number; both?: boolean }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (x: number, y: number, t: number) =>
    `M${(x - Math.cos(t - 0.45) * size).toFixed(1)} ${(y - Math.sin(t - 0.45) * size).toFixed(1)}L${x} ${y}L${(x - Math.cos(t + 0.45) * size).toFixed(1)} ${(y - Math.sin(t + 0.45) * size).toFixed(1)}`;
  const hex = c.startsWith('#');
  return <path className={hex ? 'l' : c} style={hex ? { stroke: c, strokeWidth: 3 } : undefined} d={`M${x1} ${y1}L${x2} ${y2}${head(x2, y2, a)}${both ? head(x1, y1, a + Math.PI) : ''}`} />;
}

/** Several lines of text, one under the other. */
export function Lines({ x, y, t, c = '', gap = 17, anchor = 'start' }: { x: number; y: number; t: string[]; c?: string; gap?: number; anchor?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} className={c} textAnchor={anchor}>{t.map((line, i) => <tspan key={i} x={x} dy={i ? gap : 0}>{line}</tspan>)}</text>;
}

/** Rounded box with centred text. */
export function Box({ x, y, w, h, t, c = 'f-soft', tc = '' }: { x: number; y: number; w: number; h: number; t: string[]; c?: string; tc?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className={c} />
      <Lines x={x + w / 2} y={y + h / 2 + 5 - ((t.length - 1) * 16) / 2} t={t} c={tc} gap={16} anchor="middle" />
    </g>
  );
}

/** A pair of graph axes with their names. (x, y) is the origin; w and h are the lengths. */
export function Axes({ x, y, w, h, xl, yl }: { x: number; y: number; w: number; h: number; xl: string; yl: string }) {
  return (
    <g>
      <Arrow x1={x} y1={y} x2={x + w} y2={y} />
      <Arrow x1={x} y1={y} x2={x} y2={y - h} />
      <text className="t-s" x={x + w} y={y + 18} textAnchor="end">{xl}</text>
      <text className="t-s" x={x - 4} y={y - h - 8}>{yl}</text>
    </g>
  );
}

/** Points to an SVG path: straight segments through every [x, y]. */
export const line = (pts: number[][]) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');

/** Evenly sampled curve. f maps 0..1 to [x, y]. */
export const curve = (f: (t: number) => number[], n = 48) => line(Array.from({ length: n + 1 }, (_, i) => f(i / n)));
