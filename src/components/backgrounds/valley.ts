import { WHITE, css, fbm, glow, lerp, mix, noise2, rng, vGrad, wrap, type RGB, type Scene } from './core';

type Pt = [number, number];

function pine(g: CanvasRenderingContext2D, x: number, y: number, s: number, lean: number) {
  g.beginPath();
  g.moveTo(x + lean, y - s);
  const tiers = 6;
  for (let i = 1; i <= tiers; i++) { const k = i / tiers; g.lineTo(x + s * 0.2 * k + lean * (1 - k), y - s + s * 0.93 * k); if (i < tiers) g.lineTo(x + s * 0.1 * k + lean * (1 - k), y - s + s * (0.93 * k - 0.025)); }
  g.lineTo(x + s * 0.022, y - s * 0.07); g.lineTo(x + s * 0.022, y + 2); g.lineTo(x - s * 0.022, y + 2); g.lineTo(x - s * 0.022, y - s * 0.07);
  for (let i = tiers; i >= 1; i--) { const k = i / tiers; g.lineTo(x - s * 0.2 * k + lean * (1 - k), y - s + s * 0.93 * k); if (i > 1) { const j = (i - 1) / tiers; g.lineTo(x - s * 0.1 * j + lean * (1 - j), y - s + s * (0.93 * j - 0.025)); } }
  g.closePath();
  g.fill();
}

/** Ridges stepping back into haze, faceted peaks, mist and a pine line. */
export const valley: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const n = noise2(rand);
  const page = mode === 'page';
  const H = page ? Math.min(h * 0.62, 560) : h;          // height the land may use
  const top = h - H;
  const unit = Math.max(w, 700);
  const haze = pal.dark ? tone(mix(pal.deep, pal.bright, 0.22), 0.5) : tone(pal.bright, 0.13);
  const sun = { x: w * 0.7, y: top + H * 0.24 };

  const skyL = env.layer(w, h, g => {
    if (pal.dark) g.fillStyle = vGrad(g, top, h, [[0, css(pal.canvas)], [0.25, css(tone(pal.deep, page ? 0.35 : 0.85))], [0.62, css(haze)], [1, css(haze)]]);
    else g.fillStyle = vGrad(g, top, h, [[0, css(page ? pal.canvas : tone(pal.bright, 0.52))], [0.38, css(tone(pal.bright, page ? 0.16 : 0.24))], [0.66, css(mix(haze, tone([255, 226, 178], 0.8), 0.45))], [1, css(haze)]]);
    g.fillRect(0, top, w, H);
    const warm: RGB = pal.dark ? mix(WHITE, pal.bright, 0.2) : [255, 233, 180];
    glow(g, sun.x, sun.y, H * 0.62, warm, pal.dark ? 0.22 : page ? 0.55 : 0.85);
    g.fillStyle = css(pal.dark ? tone(mix(WHITE, pal.bright, 0.12), 0.95) : mix([255, 214, 120], pal.canvas, page ? 0.45 : 0));
    g.beginPath(); g.arc(sun.x, sun.y, H * 0.062, 0, 6.3); g.fill();
  });

  const depth: RGB = pal.dark ? mix(pal.deep, [2, 6, 14], 0.72) : mix(pal.deep, pal.primary, 0.3);
  const LAYERS = 6;

  // A broken line between two points, for ridges and snow edges
  const jag = (a: Pt, b: Pt, rough: number, r: () => number): Pt[] => {
    let line: Pt[] = [a, b];
    for (let k = 0; k < 5; k++) {
      const next: Pt[] = [];
      for (let j = 0; j < line.length - 1; j++) {
        const [p, q] = [line[j], line[j + 1]], d = Math.hypot(q[0] - p[0], q[1] - p[1]);
        next.push(p, [(p[0] + q[0]) / 2 + (r() - 0.5) * d * rough, (p[1] + q[1]) / 2 + (r() - 0.5) * d * rough * 0.7]);
      }
      next.push(b); line = next;
    }
    return line;
  };

  // Peaks one by one, tallest at the back: a sunlit face, a shaded face, snow above a broken line
  const range = (g: CanvasRenderingContext2D, i: number, base: number, amp: number, color: RGB, r: () => number) => {
    const count = Math.max(4, Math.round((w / unit) * (i ? 9 : 7)) + 1);
    const list = Array.from({ length: count }, (_, j) => {
      const x = ((j + 0.5 + (r() - 0.5) * 0.7) / count) * (w * 1.16) - w * 0.08, dip = 0.42 + 0.58 * Math.min(1, Math.abs(x / w - 0.52) * 2.6);
      const tall = amp * 1.12 * dip * lerp(0.66, 1.08, r());
      return { x, tall, l: tall * lerp(1.15, 1.75, r()), rt: tall * lerp(1.1, 1.7, r()) };
    }).sort((a, b) => b.tall - a.tall);
    const foot = base + H * 0.05, lit = mix(color, pal.dark ? pal.bright : pal.canvas, pal.dark ? 0.1 : 0.3), dim = mix(color, tone(depth, 1), pal.dark ? 0.3 : 0.24);
    const snow = pal.dark ? mix(color, WHITE, 0.5) : mix(pal.canvas, WHITE, 0.6), snowDim = mix(snow, dim, 0.42);
    const trace = (pts: Pt[], first = true) => pts.forEach((p, j) => (j || !first ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    list.forEach(m => {
      const y = foot - m.tall, tip: Pt = [m.x, y];
      const left = jag(tip, [m.x - m.l, foot], 0.2, r), right = jag(tip, [m.x + m.rt, foot], 0.2, r), spine = jag(tip, [m.x + m.tall * lerp(-0.1, 0.34, r()), foot], 0.34, r);
      const face = (c: RGB) => vGrad(g, y, foot, [[0, css(c)], [0.4, css(mix(c, haze, 0.12))], [1, css(haze)]]);
      g.fillStyle = face(lit); g.beginPath(); trace(left); trace([...spine].reverse(), false); g.closePath(); g.fill();
      g.fillStyle = face(dim); g.beginPath(); trace(right); trace([...spine].reverse(), false); g.closePath(); g.fill();
      if (m.tall < amp * 0.5) return;
      const cap = m.tall * lerp(0.24, 0.36, r());
      const edge = (side: Pt[], c: RGB) => {
        const cut = (line: Pt[], k: number) => line.filter(p => p[1] < y + cap * k);
        const outer = cut(side, lerp(0.8, 1.2, r())), inner = cut(spine, lerp(1.1, 1.5, r()));
        if (outer.length < 2 || inner.length < 2) return;
        const A = outer[outer.length - 1], B = inner[inner.length - 1], teeth = 7;
        g.fillStyle = css(c); g.beginPath(); trace(outer);
        for (let k = 1; k < teeth; k++) g.lineTo(lerp(A[0], B[0], k / teeth), lerp(A[1], B[1], k / teeth) + cap * (k % 2 ? 0.34 : -0.12) * lerp(0.6, 1.4, r()));
        trace([...inner].reverse(), false); g.closePath(); g.fill();
      };
      edge(left, snow); edge(right, snowDim);
    });
  };
  const layers = Array.from({ length: LAYERS }, (_, i) => {
    const k = i / (LAYERS - 1);                            // 0 far … 1 near
    const color = pal.dark ? mix(haze, tone(depth, 1), lerp(0.2, 1, k)) : mix(haze, tone(depth, 1), lerp(0.22, 0.9, k ** 1.15));
    const base = top + H * lerp(0.5, 0.95, k ** 1.05);
    const amp = H * lerp(0.36, 0.09, Math.min(1, k * 1.25));
    const f = lerp(4.4, 2.1, k) * (unit / 1440);
    const pts: Pt[] = [];
    for (let x = -4; x <= w + 4; x += 3) {
      const u = (x / unit) * f + i * 37.1;
      const v = 0.5 + 0.5 * fbm(n, u, i * 9 + 0.5, 4, 0.42);
      pts.push([x, base - amp * Math.max(0, v)]);
    }
    const land = new Path2D();
    land.moveTo(-4, h + 4); pts.forEach(p => land.lineTo(p[0], p[1])); land.lineTo(w + 4, h + 4); land.closePath();

    return env.layer(w, h, g => {
      const r = rng(i * 991 + 7);
      const hi = Math.min(...pts.map(p => p[1]));
      g.fillStyle = vGrad(g, hi, Math.min(h, base + H * 0.2), [[0, css(color)], [0.45, css(mix(color, haze, 0.18))], [1, css(mix(color, haze, i === LAYERS - 1 ? 0 : 0.86))]]);
      if (i < 2) { range(g, i, base, amp, color, r); return; }
      g.fill(land);
      if (i >= 3) {
        const size = H * lerp(0.05, 0.17, (i - 3) / 2);
        g.fillStyle = css(i === LAYERS - 1 ? tone(mix(depth, pal.dark ? [0, 0, 0] : pal.deep, 0.35), 1) : color);
        for (let x = -10; x < w + 10; x += size * lerp(0.14, 0.42, r())) {
          const y = pts[Math.max(0, Math.min(pts.length - 1, Math.round((x + 4) / 3)))][1];
          const edge = Math.abs(x / w - 0.5) * 2;
          if (i === LAYERS - 1 && r() > 0.25 + edge * 0.85) continue;
          pine(g, x, y + size * 0.06, size * lerp(0.55, 1.05, r()) * (i === LAYERS - 1 ? lerp(0.75, 1.35, edge) : 1), (r() - 0.5) * size * 0.02);
        }
      }
    });
  });

  const mist = env.layer(900, 150, g => { for (let i = 0; i < 9; i++) { g.save(); g.translate(230 + i * 55, 75 + (rand() - 0.5) * 24); g.scale(3.4, 1); glow(g, 0, 0, 44 + rand() * 18, haze, 0.8); g.restore(); } }, 0.5);
  const birds = Array.from({ length: 7 }, (_, i) => ({ x: i * 24 + rand() * 12, y: Math.abs(i - 3) * 11 + rand() * 7, p: rand() * 6, s: lerp(5, 8, rand()) }));

  return (g, t) => {
    g.drawImage(skyL.img, 0, 0, w, h);
    layers.forEach((l, i) => {
      g.drawImage(l.img, 0, 0, w, h);
      if (i < LAYERS - 1) {
        const y = top + H * lerp(0.52, 0.93, i / (LAYERS - 1));
        const span = w + 900;
        g.globalAlpha = 0.85;
        g.drawImage(mist.img, wrap(i * 431 + t * (3 + i * 1.7), span) - 900, y - 70, 900, 150);
        g.drawImage(mist.img, wrap(i * 431 + span / 2 + t * (3 + i * 1.7), span) - 900, y - 40, 900, 150);
        g.globalAlpha = 1;
      }
      if (i === 1) {
        g.strokeStyle = css(tone(depth, 0.85)); g.lineCap = 'round'; g.lineWidth = 1.5;
        const bx = wrap(t * 9 + w * 0.3, w + 320) - 200, by = top + H * 0.2 + Math.sin(t * 0.2) * 10;
        birds.forEach(b => { const f = Math.sin(t * 5 + b.p) * 0.55; g.beginPath(); g.moveTo(bx + b.x - b.s, by + b.y - b.s * f); g.quadraticCurveTo(bx + b.x - b.s * 0.4, by + b.y - b.s * 0.35, bx + b.x, by + b.y); g.quadraticCurveTo(bx + b.x + b.s * 0.4, by + b.y - b.s * 0.35, bx + b.x + b.s, by + b.y - b.s * f); g.stroke(); });
      }
    });
    if (mode === 'hero') { g.fillStyle = vGrad(g, h * 0.86, h, [[0, css(pal.canvas, 0)], [1, css(pal.canvas)]]); g.fillRect(0, h * 0.86, w, h * 0.14 + 1); }
  };
};
