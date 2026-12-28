import { WHITE, css, glow, lerp, mix, type Scene } from './core';
import { fadeOut } from './stars';

const DIR: [number, number][] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

/** A routed board: chips fan out into 45° buses that end on vias, with signals travelling along them. */
export const circuits: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const thumb = mode === 'thumb';
  const c = thumb ? 6 : 13;
  const cols = Math.ceil(w / c) + 2, rows = Math.ceil(h / c) + 2;
  const used = new Uint8Array(cols * rows);
  const free = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows && !used[y * cols + x];
  const take = (x: number, y: number) => { if (x >= 0 && y >= 0 && x < cols && y < rows) used[y * cols + x] = 1; };

  interface Chip { x: number; y: number; w: number; h: number; id: string; round?: boolean }
  const chips: Chip[] = [];
  const want = Math.max(4, Math.round((cols * rows) / 620));
  for (let tries = 0; tries < 900 && chips.length < want; tries++) {
    const big = chips.length % 3 === 0, cw = big ? 9 + Math.floor(rand() * 5) : 5 + Math.floor(rand() * 4), ch = big ? 9 + Math.floor(rand() * 4) : 4 + Math.floor(rand() * 3);
    const x = Math.floor(rand() * (cols + 4)) - 4, y = Math.floor(rand() * (rows + 4)) - 4;
    if (chips.some(k => x < k.x + k.w + 11 && x + cw + 11 > k.x && y < k.y + k.h + 10 && y + ch + 10 > k.y)) continue;
    chips.push({ x, y, w: cw, h: ch, id: `U${chips.length + 1}` });
    for (let a = -1; a <= cw + 1; a++) for (let b = -1; b <= ch + 1; b++) take(x + a, y + b);
  }

  // Each side of a chip leaves as a bus: every pin tries the same turns, so runs stay parallel
  interface Trace { pts: [number, number][]; bus: number }
  const traces: Trace[] = [], pins: [number, number, number, number][] = [];
  let bus = 0;
  const route = (sx: number, sy: number, dir: number, plan: [number, number][], id: number) => {
    const pts: [number, number][] = [[sx, sy]];
    let x = sx, y = sy, d = dir, walked = 0;
    for (const [turn, len] of plan) {
      d = (d + turn + 8) % 8;
      let moved = 0;
      for (let s = 0; s < len; s++) {
        const nx = x + DIR[d][0], ny = y + DIR[d][1];
        if (!free(nx, ny) || (d % 2 && !free(x, ny) && !free(nx, y))) break;
        x = nx; y = ny; take(x, y); moved++; walked++;
      }
      if (moved) pts.push([x, y]);
      if (moved < len) break;
    }
    if (walked > 2) traces.push({ pts, bus: id });
  };
  chips.forEach(k => {
    ([[0, k.x + k.w + 1, k.y, 0, 1, k.h], [4, k.x - 1, k.y, 0, 1, k.h], [2, k.x, k.y + k.h + 1, 1, 0, k.w], [6, k.x, k.y - 1, 1, 0, k.w]] as const).forEach(([dir, sx, sy, dx, dy, len]) => {
      const id = bus++, sign = rand() > 0.5 ? 1 : -1, first = 3 + Math.floor(rand() * 6);
      const plan: [number, number][] = [[0, first], [sign, 4 + Math.floor(rand() * 9)], [-sign, 8 + Math.floor(rand() * 22)], [rand() > 0.5 ? sign : -sign, 3 + Math.floor(rand() * 8)], [rand() > 0.5 ? sign : -sign, 6 + Math.floor(rand() * 20)]];
      const order = Array.from({ length: len }, (_, i) => i); if (sign < 0) order.reverse();
      order.forEach((i, o) => {
        const x = sx + dx * i, y = sy + dy * i;
        pins.push([x, y, dir, id]);
        if (rand() > 0.9) return;
        route(x, y, dir, plan.map(([a, b], s) => [a, s === 0 ? b + Math.floor(o * 0.6) : s === 4 ? b - (o % 3) * 2 : b] as [number, number]), id);
      });
    });
  });

  // passives and lone vias in what's left
  const parts: { x: number; y: number; v: boolean; id: string }[] = [], vias: [number, number][] = [];
  for (let i = 0; i < 1400; i++) {
    const x = 2 + Math.floor(rand() * (cols - 6)), y = 2 + Math.floor(rand() * (rows - 6)), v = rand() > 0.5;
    const cells = Array.from({ length: 6 }, (_, a) => (v ? [x, y + a - 1] : [x + a - 1, y])).flatMap(([a, b]) => [[a, b], v ? [a + 1, b] : [a, b + 1], v ? [a - 1, b] : [a, b - 1]]);
    if (parts.length < want * 3 && cells.every(([a, b]) => free(a, b))) { cells.forEach(([a, b]) => take(a, b)); parts.push({ x, y, v, id: `${rand() > 0.5 ? 'R' : 'C'}${parts.length + 1}` }); } else if (vias.length < want * 7 && free(x, y) && free(x + 1, y) && free(x, y + 1) && free(x - 1, y) && free(x, y - 1)) { take(x, y); vias.push([x, y]); }
  }

  const copper = mix(pal.primary, pal.bright, pal.dark ? 0.55 : 0.35);
  const board = env.layer(w, h, g => {
    const col = (i: number) => tone(i % 5 === 0 ? mix(pal.accent, copper, 0.25) : copper, pal.dark ? 0.44 : 0.4);
    if (mode !== 'page') { g.fillStyle = css(tone(mix(pal.bright, pal.accent, 0.3), pal.dark ? 0.06 : 0.07)); g.fillRect(0, 0, w, h); }
    g.lineCap = 'round'; g.lineJoin = 'round';
    const hole = (x: number, y: number, r: number, i: number) => { g.fillStyle = css(col(i)); g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.fillStyle = css(pal.canvas); g.beginPath(); g.arc(x, y, r * 0.45, 0, 6.3); g.fill(); };
    traces.forEach(t => {
      g.strokeStyle = css(col(t.bus)); g.lineWidth = c * 0.27;
      g.beginPath(); t.pts.forEach(([x, y], i) => (i ? g.lineTo(x * c, y * c) : g.moveTo(x * c, y * c))); g.stroke();
      const [ex, ey] = t.pts[t.pts.length - 1]; hole(ex * c, ey * c, c * 0.38, t.bus);
    });
    vias.forEach(([x, y]) => hole(x * c, y * c, c * 0.28, 1));
    const body = tone(pal.dark ? mix(pal.deep, pal.bright, 0.14) : mix(pal.deep, pal.primary, 0.25), pal.dark ? (mode === 'page' ? 0.6 : 0.85) : mode === 'page' ? 0.3 : 0.88), pad = tone(mix(copper, WHITE, 0.25), pal.dark ? 0.8 : 0.62);
    pins.forEach(([x, y, d]) => { g.fillStyle = css(pad); const lng = c * 1.1, sh = c * 0.46, H = d % 4 === 0; g.fillRect(x * c - (H ? lng : sh) / 2 + (d === 0 ? -c * 0.3 : d === 4 ? c * 0.3 : 0), y * c - (H ? sh : lng) / 2 + (d === 2 ? -c * 0.3 : d === 6 ? c * 0.3 : 0), H ? lng : sh, H ? sh : lng); });
    g.textAlign = 'center'; g.textBaseline = 'middle';
    chips.forEach(k => {
      const x = (k.x - 0.55) * c, y = (k.y - 0.55) * c, W = (k.w + 0.1) * c, H = (k.h + 0.1) * c;
      g.fillStyle = css(body); g.beginPath(); g.roundRect(x, y, W, H, c * 0.35); g.fill();
      g.strokeStyle = css(mix(body, WHITE, pal.dark ? 0.16 : 0.22)); g.lineWidth = 1; g.beginPath(); g.roundRect(x + c * 0.35, y + c * 0.35, W - c * 0.7, H - c * 0.7, c * 0.2); g.stroke();
      g.fillStyle = css(mix(body, WHITE, 0.4)); g.beginPath(); g.arc(x + c * 0.95, y + c * 0.95, c * 0.22, 0, 6.3); g.fill();
      if (!thumb) { g.font = "500 12px 'Geist Mono', ui-monospace, monospace"; g.fillText(k.id, x + W / 2, y + H / 2); }
    });
    parts.forEach(p => {
      const x = p.x * c, y = p.y * c, L = c * 3, T = c * 1.05;
      g.save(); g.translate(x, y); if (p.v) g.rotate(Math.PI / 2);
      g.fillStyle = css(body); g.fillRect(c * 0.3, -T / 2 + 1, L - c * 0.6, T - 2);
      g.fillStyle = css(pad); g.fillRect(0, -T / 2, c * 0.7, T); g.fillRect(L - c * 0.7, -T / 2, c * 0.7, T);
      g.restore();
      if (!thumb) { g.font = "500 9px 'Geist Mono', ui-monospace, monospace"; g.fillStyle = css(tone(copper, pal.dark ? 0.7 : 0.65)); if (p.v) g.fillText(p.id, x + c * 1.35, y + L / 2); else g.fillText(p.id, x + L / 2, y - c * 1.05); }
    });
  });

  const live = traces.map(t => {
    const pts = t.pts.map(([x, y]) => [x * c, y * c]), at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, at, len: at[at.length - 1], phase: rand(), wait: lerp(3.5, 9, rand()), accent: rand() > 0.7 };
  }).filter(t => t.len > c * 9 && rand() > 0.35);
  const on = (t: typeof live[number], d: number): [number, number] => { let i = 1; while (i < t.at.length - 1 && t.at[i] < d) i++; const u = (d - t.at[i - 1]) / (t.at[i] - t.at[i - 1] || 1); return [lerp(t.pts[i - 1][0], t.pts[i][0], u), lerp(t.pts[i - 1][1], t.pts[i][1], u)]; };

  return (g, time) => {
    g.drawImage(board.img, 0, 0, w, h);
    g.lineCap = 'round'; g.lineJoin = 'round';
    live.forEach(t => {
      const v = c * 11, dur = t.len / v + 0.6, u = (time + t.phase * (dur + t.wait)) % (dur + t.wait);
      if (u > dur) return;
      const head = Math.min(t.len, u * v), tail = Math.max(0, u * v - c * 5.5), color = t.accent ? pal.accent : pal.bright;
      if (tail < t.len) {
        g.strokeStyle = css(tone(color, 1)); g.lineWidth = c * 0.3; g.beginPath(); g.moveTo(...on(t, tail)); t.at.forEach((d, i) => { if (d > tail && d < head) g.lineTo(t.pts[i][0], t.pts[i][1]); }); g.lineTo(...on(t, head)); g.stroke();
        const [x, y] = on(t, head); if (pal.dark) glow(g, x, y, c * 1.8, color, 0.5); g.fillStyle = css(tone(pal.dark ? mix(color, WHITE, 0.7) : mix(color, pal.primary, 0.5), 1)); g.beginPath(); g.arc(x, y, c * 0.24, 0, 6.3); g.fill();
      } else { const [x, y] = t.pts[t.pts.length - 1], k = (u - t.len / v) / 0.6; g.strokeStyle = css(tone(color, 1), 1 - k); g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, c * (0.4 + k * 0.9), 0, 6.3); g.stroke(); }
    });
    if (mode === 'hero') fadeOut(g, w, h, pal.canvas, 0.6);
  };
};
