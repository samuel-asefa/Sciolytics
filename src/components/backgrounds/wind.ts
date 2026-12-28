import { css, fbm, glow, lerp, mix, noise2, type Scene } from './core';
import { fadeOut } from './stars';

/** Evenly spaced streamlines through a field with a few pressure systems, gusts running along them. */
export const wind: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const n = noise2(rand);
  const gap = mode === 'thumb' ? 6.5 : w < 700 ? 12 : 15;
  const scale = Math.max(w, 640);
  const systems = [
    { x: 0.2, y: 0.74, r: 0.19, s: 1.7 }, { x: 0.76, y: 0.28, r: 0.17, s: -1.8 }, { x: 0.56, y: 0.96, r: 0.13, s: -1.3 }, { x: 0.02, y: 0.12, r: 0.12, s: 1.2 },
  ];

  const field = (x: number, y: number): [number, number, number] => {
    const nx = x / scale, ny = y / scale, e = 0.012;
    // curl of smooth noise keeps the lines from pinching together
    const c = (a: number, b: number) => fbm(n, a * 1.9 + 4, b * 1.9, 2);
    let vx = 0.62 + ((c(nx, ny + e) - c(nx, ny - e)) / (2 * e)) * 0.36, vy = -((c(nx + e, ny) - c(nx - e, ny)) / (2 * e)) * 0.36;
    systems.forEach(q => {
      const dx = nx - q.x, dy = ny - (q.y * h) / scale, d2 = dx * dx + dy * dy, f = q.s * Math.exp(-d2 / (q.r * q.r)) * 7.4;
      vx += -dy * f; vy += dx * f;
    });
    const m = Math.hypot(vx, vy) || 1;
    return [vx / m, vy / m, m];
  };

  // Jobard–Lefer style placement on an occupancy grid
  const cell = gap / 2, cols = Math.ceil(w / cell) + 8, rows = Math.ceil(h / cell) + 8;
  const grid: number[][] = Array.from({ length: cols * rows }, () => []);
  const px: number[] = [], py: number[] = [], owner: number[] = [];
  const slot = (x: number, y: number) => { const i = Math.floor(x / cell) + 4, j = Math.floor(y / cell) + 4; return i < 0 || j < 0 || i >= cols || j >= rows ? -1 : j * cols + i; };
  const clear = (x: number, y: number, d: number, self: number) => {
    const i = Math.floor(x / cell) + 4, j = Math.floor(y / cell) + 4, q = Math.ceil(d / cell);
    for (let a = -q; a <= q; a++) for (let b = -q; b <= q; b++) {
      const I = i + a, J = j + b; if (I < 0 || J < 0 || I >= cols || J >= rows) continue;
      for (const id of grid[J * cols + I]) if (owner[id] !== self && (px[id] - x) ** 2 + (py[id] - y) ** 2 < d * d) return false;
    }
    return true;
  };

  const step = Math.max(2.4, gap * 0.26);
  const lines: { pts: Float32Array; speed: number; phase: number; len: number }[] = [];
  const seeds: [number, number][] = [];
  for (let y = gap / 2; y < h + gap; y += gap) for (let x = gap / 2; x < w + gap; x += gap) seeds.push([x + (rand() - 0.5) * gap, y + (rand() - 0.5) * gap]);
  for (let i = seeds.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [seeds[i], seeds[j]] = [seeds[j], seeds[i]]; }

  seeds.forEach(([sx, sy]) => {
    if (!clear(sx, sy, gap, -1)) return;
    const id = lines.length, half: [number, number][][] = [[], []];
    let total = 0, sum = 0;
    [1, -1].forEach((dir, side) => {
      let x = sx, y = sy, walked = 0;
      for (let s = 0; s < 260; s++) {
        const [a, b, m] = field(x, y);
        const [c, d] = field(x + a * dir * step * 0.5, y + b * dir * step * 0.5);
        x += c * dir * step; y += d * dir * step;
        if (x < -30 || y < -30 || x > w + 30 || y > h + 30 || !clear(x, y, gap * 0.55, id)) break;
        walked += step;
        if (walked > gap * 3 && Math.hypot(x - sx, y - sy) < gap * 0.5) break;   // closed loop
        half[side].push([x, y]); total++; sum += m;
      }
    });
    const pts = [...half[1].reverse(), [sx, sy] as [number, number], ...half[0]];
    if (pts.length * step < gap * 3.4) return;
    pts.forEach(p => { const k = slot(p[0], p[1]); if (k >= 0) { grid[k].push(px.length); px.push(p[0]); py.push(p[1]); owner.push(id); } });
    lines.push({ pts: Float32Array.from(pts.flat()), speed: sum / Math.max(1, total), phase: rand(), len: pts.length });
  });
  const speeds = lines.map(l => l.speed).sort((a, b) => a - b), lo = speeds[Math.floor(speeds.length * 0.08)] ?? 0, hi = speeds[Math.floor(speeds.length * 0.92)] ?? 1;
  const ramp = (s: number) => { const k = Math.max(0, Math.min(1, (s - lo) / (hi - lo || 1))); return k < 0.5 ? mix(pal.primary, pal.bright, k * 2) : mix(pal.bright, pal.accent, (k - 0.5) * 1.7); };

  const max = mode === 'thumb' ? 1.7 : 2.5;
  const still = env.layer(w, h, g => {
    g.lineCap = 'round';
    lines.forEach(l => {
      g.strokeStyle = css(tone(ramp(l.speed), pal.dark ? 0.4 : 0.42));
      const seg = 6;
      for (let i = 0; i < l.len - 1; i += seg) {                         // tapered at both ends
        const e = Math.min(l.len - 1, i + seg), mid = (i + e) / 2 / (l.len - 1);
        g.lineWidth = lerp(0.5, max, Math.sin(mid * Math.PI) ** 0.7);
        g.beginPath(); g.moveTo(l.pts[i * 2], l.pts[i * 2 + 1]); for (let q = i + 1; q <= e; q++) g.lineTo(l.pts[q * 2], l.pts[q * 2 + 1]); g.stroke();
      }
    });
    if (mode === 'thumb') return;
    // pressure centres, turning the way they do north of the equator
    g.textAlign = 'center'; g.textBaseline = 'middle';
    systems.forEach((q, i) => {
      // the mean flow pushes each eye off its system, so look for the calmest point nearby
      let x = 0, y = 0, calm = 1e9;
      for (let a = -14; a <= 14; a++) for (let b = -14; b <= 14; b++) {
        const X = (q.x + (a / 14) * q.r) * scale, Y = q.y * h + (b / 14) * q.r * scale, m = field(X, Y)[2];
        if (m < calm) { calm = m; x = X; y = Y; }
      }
      const high = q.s > 0, c = tone(high ? pal.primary : mix(pal.accent, pal.primary, 0.35), pal.dark ? 0.95 : 0.85);
      if (calm > 0.6 || x < 34 || x > w - 34 || y < 34 || y > h - 34) return;
      glow(g, x, y, 44, pal.canvas, 1); glow(g, x, y, 34, pal.canvas, 1);
      g.fillStyle = css(c); g.font = "600 26px 'DM Sans', sans-serif"; g.fillText(high ? 'H' : 'L', x, y - 5);
      g.font = "500 11px 'Inter', sans-serif"; g.fillText(String(high ? 1024 + i * 3 : 996 - i * 4), x, y + 14);
    });
  });

  const gusts = lines.filter(l => l.len > 26);
  return (g, t) => {
    g.drawImage(still.img, 0, 0, w, h);
    g.lineCap = 'round';
    gusts.forEach(l => {
      const tail = 20, run = l.len + tail + 50;
      const head = ((t * lerp(5, 14, Math.min(1, l.speed / (hi || 1))) + l.phase * run) % run);
      const c = tone(ramp(l.speed), pal.dark ? 0.95 : 0.9);
      for (let s = 0; s < 4; s++) {
        const a = Math.max(0, Math.floor(head - tail + (s * tail) / 4)), b = Math.min(l.len - 1, Math.floor(head - tail + ((s + 1) * tail) / 4));
        if (b <= a) continue;
        g.strokeStyle = css(c, (s + 1) / 4); g.lineWidth = lerp(max * 0.5, max * 1.05, s / 3);
        g.beginPath(); g.moveTo(l.pts[a * 2], l.pts[a * 2 + 1]); for (let q = a + 1; q <= b; q++) g.lineTo(l.pts[q * 2], l.pts[q * 2 + 1]); g.stroke();
      }
    });
    if (mode === 'hero') fadeOut(g, w, h, pal.canvas, 0.6);
  };
};
