import { WHITE, css, fbm, glow, lerp, mix, noise2, type RGB, type Scene } from './core';

/* Bright northern stars, J2000: right ascension in hours, declination in degrees,
   magnitude, and colour class (b blue, w white, y yellow, o orange). */
type Star = [number, number, number, ('b' | 'w' | 'y' | 'o')?];
interface Fig { name: string; stars: Star[]; lines: number[][] }

const SKY: Fig[] = [
  { name: 'Ursa Major', stars: [[11.062, 61.75, 1.8, 'o'], [11.031, 56.38, 2.4], [11.897, 53.69, 2.4], [12.257, 57.03, 3.3], [12.9, 55.96, 1.8], [13.399, 54.93, 2.1], [13.792, 49.31, 1.9, 'b']], lines: [[0, 1, 2, 3, 0], [3, 4, 5, 6]] },
  { name: 'Ursa Minor', stars: [[2.53, 89.26, 2, 'y'], [17.537, 86.59, 4.4], [16.766, 82.04, 4.2], [15.734, 77.79, 4.3], [16.292, 75.76, 5], [15.345, 71.83, 3], [14.845, 74.16, 2.1, 'o']], lines: [[0, 1, 2, 3, 4, 5, 6, 3]] },
  { name: 'Cassiopeia', stars: [[1.907, 63.67, 3.4], [1.43, 60.24, 2.7], [0.945, 60.72, 2.2, 'b'], [0.675, 56.54, 2.2, 'o'], [0.153, 59.15, 2.3]], lines: [[0, 1, 2, 3, 4]] },
  { name: 'Cepheus', stars: [[21.31, 62.59, 2.5], [21.478, 70.56, 3.2], [23.656, 77.63, 3.2], [22.828, 66.2, 3.5], [22.181, 58.2, 3.4]], lines: [[0, 1, 2, 3, 4, 0], [1, 3]] },
  { name: 'Draco', stars: [[17.943, 51.49, 2.2, 'o'], [17.507, 52.3, 2.8], [17.537, 55.18, 4.9], [17.892, 56.87, 3.7], [19.209, 67.66, 3.1], [18.351, 72.73, 3.6], [17.146, 65.71, 3.2], [16.4, 61.51, 2.7], [15.415, 58.97, 3.3], [14.073, 64.38, 3.7], [12.558, 69.79, 3.9], [11.523, 69.33, 3.8]], lines: [[0, 1, 2, 3, 0], [3, 4, 5, 6, 7, 8, 9, 10, 11]] },
  { name: 'Cygnus', stars: [[20.69, 45.28, 1.3], [20.37, 40.26, 2.2], [20.77, 33.97, 2.5, 'o'], [19.75, 45.13, 2.9], [19.512, 27.96, 3.1, 'y'], [19.938, 35.08, 3.9]], lines: [[0, 1, 5, 4], [2, 1, 3]] },
  { name: 'Lyra', stars: [[18.616, 38.78, 0, 'b'], [18.746, 37.61, 4.4], [18.835, 33.36, 3.5], [18.982, 32.69, 3.2], [18.908, 36.9, 4.3]], lines: [[0, 1, 2, 3, 4, 1]] },
  { name: 'Aquila', stars: [[19.846, 8.87, 0.8], [19.771, 10.61, 2.7, 'o'], [19.922, 6.41, 3.7], [19.425, 3.11, 3.4], [19.104, -4.88, 3.4], [19.09, 13.86, 3], [20.188, -0.82, 3.2]], lines: [[1, 0, 2, 6], [5, 0, 3, 4]] },
  { name: 'Perseus', stars: [[3.405, 49.86, 1.8, 'y'], [3.136, 40.96, 2.1, 'b'], [3.08, 53.51, 2.9], [3.715, 47.79, 3], [3.964, 40.01, 2.9], [3.902, 31.88, 2.8]], lines: [[2, 0, 3, 4, 5], [0, 1]] },
  { name: 'Andromeda', stars: [[0.14, 29.09, 2.1, 'b'], [0.655, 30.86, 3.3], [1.162, 35.62, 2.1, 'o'], [2.065, 42.33, 2.1, 'o']], lines: [[0, 1, 2, 3]] },
  { name: 'Pegasus', stars: [[23.079, 15.21, 2.5], [23.063, 28.08, 2.4, 'o'], [0.14, 29.09, 2.1], [0.22, 15.18, 2.8], [22.691, 10.83, 3.4], [22.17, 6.2, 3.5], [21.736, 9.88, 2.4, 'o'], [22.717, 30.22, 2.9]], lines: [[0, 1, 2, 3, 0, 4, 5, 6], [1, 7]] },
  { name: 'Auriga', stars: [[5.278, 46, 0.1, 'y'], [5.992, 44.95, 1.9], [5.995, 37.21, 2.6], [5.438, 28.61, 1.7, 'b'], [4.95, 33.17, 2.7, 'o'], [5.033, 43.82, 3]], lines: [[0, 1, 2, 3, 4, 5, 0]] },
  { name: 'Gemini', stars: [[7.577, 31.89, 1.6], [7.755, 28.03, 1.1, 'o'], [7.335, 21.98, 3.5], [7.068, 20.57, 4], [6.629, 16.4, 1.9], [6.732, 25.13, 3], [6.383, 22.51, 2.9, 'o']], lines: [[0, 5, 6], [0, 1, 2, 3, 4]] },
  { name: 'Orion', stars: [[5.919, 7.41, 0.5, 'o'], [5.419, 6.35, 1.6, 'b'], [5.533, -0.3, 2.2, 'b'], [5.604, -1.2, 1.7, 'b'], [5.679, -1.94, 1.8, 'b'], [5.796, -9.67, 2.1, 'b'], [5.242, -8.2, 0.1, 'b'], [5.585, 9.93, 3.4]], lines: [[0, 7, 1, 2, 6, 5, 4, 0], [2, 3, 4]] },
  { name: 'Taurus', stars: [[4.599, 16.51, 0.9, 'o'], [5.438, 28.61, 1.7], [5.627, 21.14, 3], [4.33, 15.63, 3.6], [4.477, 19.18, 3.5], [4.011, 12.49, 3.4], [3.791, 24.11, 2.9, 'b']], lines: [[2, 0, 3, 5], [3, 4, 1]] },
  { name: 'Leo', stars: [[10.139, 11.97, 1.4, 'b'], [10.122, 16.76, 3.5], [10.333, 19.84, 2, 'o'], [10.278, 23.42, 3.4], [9.879, 26.01, 3.9], [9.764, 23.77, 3], [11.235, 20.52, 2.6], [11.818, 14.57, 2.1], [11.237, 15.43, 3.3]], lines: [[5, 4, 3, 2, 1, 0, 8, 7, 6, 2], [6, 8]] },
  { name: 'Boötes', stars: [[14.261, 19.18, 0, 'o'], [14.75, 27.07, 2.4, 'o'], [15.258, 33.31, 3.5], [15.032, 40.39, 3.5], [14.535, 38.31, 3], [14.531, 30.37, 3.6], [13.911, 18.4, 2.7]], lines: [[0, 1, 2, 3, 4, 5, 0, 6]] },
  { name: 'Corona Borealis', stars: [[15.549, 31.36, 4.1], [15.464, 29.11, 3.7], [15.578, 26.71, 2.2], [15.712, 26.3, 3.8], [15.827, 26.07, 4.6], [15.96, 26.88, 4.1]], lines: [[0, 1, 2, 3, 4, 5]] },
  { name: 'Hercules', stars: [[16.504, 21.49, 2.8, 'y'], [16.688, 31.6, 2.8], [16.715, 38.92, 3.5], [17.251, 36.81, 3.2, 'o'], [17.005, 30.93, 3.9], [17.25, 24.84, 3.1]], lines: [[0, 1, 2, 3, 4, 1], [4, 5]] },
  { name: 'Canis Major', stars: [[6.752, -16.72, -1.5, 'b'], [6.378, -17.96, 2, 'b'], [7.14, -26.39, 1.8, 'y'], [6.977, -28.97, 1.5, 'b'], [7.402, -29.3, 2.4, 'b']], lines: [[1, 0, 2, 4], [2, 3]] },
  { name: 'Canis Minor', stars: [[7.655, 5.22, 0.4, 'y'], [7.453, 8.29, 2.9]], lines: [[0, 1]] },
  { name: 'Virgo', stars: [[13.42, -11.16, 1, 'b'], [12.694, -1.45, 2.7], [13.036, 10.96, 2.8, 'y'], [12.927, 3.4, 3.4, 'o'], [11.845, 1.76, 3.6]], lines: [[0, 1, 3, 2], [1, 4]] },
];
const TINT: Record<string, RGB> = { b: [178, 208, 255], w: WHITE, y: [255, 240, 205], o: [255, 205, 160] };

/** The northern sky turning about Polaris: a night view on dark pages, a printed chart on light ones. */
export const stars: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const n = noise2(rand);
  const pole = { x: w * (w > 900 ? 0.62 : 0.5), y: h * 0.42 };
  const reach = Math.hypot(Math.max(pole.x, w - pole.x), Math.max(pole.y, h - pole.y));
  const k = Math.max(reach / 118, 4.2) * (mode === 'thumb' ? 1.15 : 1);   // px per degree from the pole
  const place = (ra: number, dec: number, turn: number): [number, number] => {
    const a = -(ra / 24) * Math.PI * 2 + turn, r = (90 - dec) * k;
    return [pole.x + Math.cos(a) * r, pole.y + Math.sin(a) * r];
  };
  const size = (m: number) => (mode === 'thumb' ? 0.62 : 1) * Math.max(0.8, 5.4 - m * 0.95);
  const ink = tone(mix(pal.primary, pal.deep, 0.5), pal.dark ? 1 : 0.92);
  const D = Math.ceil(reach * 2) + 20;

  // everything that turns with the sky and doesn't twinkle
  const chart = env.layer(D, D, g => {
    g.translate(D / 2, D / 2);
    if (pal.dark) {
      // Milky Way: a clumpy band running through Cygnus and Cassiopeia
      g.save(); g.rotate(-1.0);
      for (let i = 0; i < 520; i++) {
        const u = (rand() - 0.5) * D, off = k * 24 + (rand() + rand() + rand() - 1.5) * k * 15;
        const d = fbm(n, u * 0.006, off * 0.012, 3);
        if (d < -0.12) continue;
        glow(g, u, off, k * lerp(3, 11, rand()), mix(pal.bright, d > 0.12 ? pal.accent : WHITE, 0.35), 0.022 + d * 0.04);
      }
      for (let i = 0; i < 2600; i++) {
        const u = (rand() - 0.5) * D, off = k * 24 + (rand() + rand() + rand() - 1.5) * k * 17;
        g.fillStyle = css(WHITE, 0.08 + rand() * 0.3); g.fillRect(u, off, 0.9, 0.9);
      }
      g.restore();
    }
    if (!pal.dark) {
      // printed Milky Way: overlapping pale washes with a soft irregular edge
      g.save(); g.rotate(-1.0);
      [[17, 0.05], [12, 0.05], [7, 0.06]].forEach(([half, a], q) => {
        g.fillStyle = css(tone(pal.bright, 1), a * (mode === 'page' ? 0.9 : 1.7)); g.beginPath();
        for (let u = -D / 2; u <= D / 2; u += 8) g.lineTo(u, k * 24 - k * half * (1 + fbm(n, u * 0.009, q * 3, 4) * 0.8));
        for (let u = D / 2; u >= -D / 2; u -= 8) g.lineTo(u, k * 24 + k * half * (1 + fbm(n, u * 0.009, q * 3 + 40, 4) * 0.8));
        g.fill();
      });
      g.restore();
    }
    // chart grid
    g.strokeStyle = css(tone(pal.dark ? pal.bright : ink, pal.dark ? 0.17 : 0.24)); g.lineWidth = 1;
    for (let dec = 60; dec >= -30; dec -= 30) { g.beginPath(); g.arc(0, 0, (90 - dec) * k, 0, 6.3); g.stroke(); }
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 15 * k, Math.sin(a) * 15 * k); g.lineTo(Math.cos(a) * D, Math.sin(a) * D); g.stroke(); }
    // field stars
    if (mode !== 'thumb') {
      g.fillStyle = css(tone(pal.dark ? pal.bright : ink, pal.dark ? 0.42 : 0.5)); g.font = "500 11px 'Inter', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let i = 0; i < 12; i++) [60, 30].forEach(dec => { const a = -(i / 12) * Math.PI * 2, R = (90 - dec) * k + 11; g.save(); g.translate(Math.cos(a) * R, Math.sin(a) * R); g.rotate(a + Math.PI / 2); g.fillText(i % 3 ? `${i * 2}h` : `${dec}°`, 0, 0); g.restore(); });
    }
    const field = Math.round((D * D) / (pal.dark ? 1500 : 2300));
    for (let i = 0; i < field; i++) {
      const m = rand() ** 4;
      g.fillStyle = pal.dark ? css(rand() > 0.8 ? TINT.o : rand() > 0.5 ? TINT.b : WHITE, 0.25 + m * 0.6) : css(tone(ink, 0.36 + m * 0.4));
      g.beginPath(); g.arc((rand() - 0.5) * D, (rand() - 0.5) * D, 0.45 + m * 1.1, 0, 6.3); g.fill();
    }
    g.lineCap = 'round';
    SKY.forEach(f => {
      const at = f.stars.map(s => { const [x, y] = place(s[0], s[1], 0); return [x - pole.x, y - pole.y] as [number, number]; });
      g.strokeStyle = css(tone(pal.dark ? mix(pal.bright, WHITE, 0.25) : ink, pal.dark ? 0.5 : 0.5)); g.lineWidth = mode === 'thumb' ? 0.8 : 1.3;
      f.lines.forEach(line => line.slice(1).forEach((b, i) => {
        const [ax, ay] = at[line[i]], [bx, by] = at[b], d = Math.hypot(bx - ax, by - ay), gap = Math.min(d * 0.3, 7);
        g.beginPath(); g.moveTo(ax + ((bx - ax) * gap) / d, ay + ((by - ay) * gap) / d); g.lineTo(bx - ((bx - ax) * gap) / d, by - ((by - ay) * gap) / d); g.stroke();
      }));
      f.stars.forEach((s, i) => {
        const r = size(s[2]) * 0.62, [x, y] = at[i];
        if (pal.dark) { const c = TINT[s[3] ?? 'w']; if (s[2] < 2.6) glow(g, x, y, r * 7, mix(c, pal.bright, 0.25), 0.4); g.fillStyle = css(c); } else { g.fillStyle = css(pal.canvas); g.beginPath(); g.arc(x, y, r + 2, 0, 6.3); g.fill(); g.fillStyle = css(ink); }
        g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
      });
    });
  }, mode === 'page' ? 0.85 : 1);

  const names = mode === 'thumb' ? [] : SKY.filter(f => f.stars.length > 4).map(f => {
    let x = 0, y = 0;
    f.stars.forEach(s => { const p = place(s[0], s[1], 0); x += p[0] - pole.x; y += p[1] - pole.y; });
    return { name: f.name, x: x / f.stars.length, y: y / f.stars.length };
  });
  const bright = SKY.flatMap(f => f.stars).filter(s => s[2] < 1.7).map(s => ({ s, p: rand() * 6.3 }));

  return (g, t) => {
    const turn = -t * 0.0032 + 0.75;
    if (pal.dark) {
      g.fillStyle = vGradient(g, h, css(tone(mix(pal.deep, [4, 7, 22], 0.6), 1)), css(pal.canvas)); g.fillRect(0, 0, w, h);
    } else if (mode !== 'page') { g.fillStyle = vGradient(g, h, css(tone(pal.bright, 0.17)), css(tone(pal.bright, 0.05))); g.fillRect(0, 0, w, h); }
    g.save(); g.translate(pole.x, pole.y); g.rotate(turn); g.drawImage(chart.img, -D / 2, -D / 2, D, D); g.restore();

    g.font = `italic 13px 'Noto Serif', Georgia, serif`; g.textAlign = 'center';
    g.fillStyle = css(tone(pal.dark ? mix(pal.bright, WHITE, 0.5) : ink, pal.dark ? 0.62 : 0.62));
    names.forEach(o => { const c = Math.cos(turn), s = Math.sin(turn); g.fillText(o.name, pole.x + o.x * c - o.y * s, pole.y + o.x * s + o.y * c + 26); });

    if (pal.dark) {
      bright.forEach(({ s, p }) => {
        const [x, y] = place(s[0], s[1], turn);
        if (x < -20 || y < -20 || x > w + 20 || y > h + 20) return;
        const f = 0.55 + 0.45 * Math.sin(t * 1.7 + p) * Math.sin(t * 0.83 + p * 2), r = size(s[2]) * (1.6 + f);
        g.strokeStyle = css(TINT[s[3] ?? 'w'], 0.32 * f); g.lineWidth = 0.9;
        g.beginPath(); g.moveTo(x - r * 2, y); g.lineTo(x + r * 2, y); g.moveTo(x, y - r * 2); g.lineTo(x, y + r * 2); g.stroke();
      });
      // a meteor every eleven seconds or so
      const cycle = Math.floor(t / 11), u = (t % 11) / 0.9;
      if (u < 1 && mode !== 'thumb') {
        const sx = w * (0.15 + ((cycle * 0.37) % 0.7)), sy = h * (0.06 + ((cycle * 0.23) % 0.3)), len = Math.min(w, 900) * 0.3, hx = sx + len * u, hy = sy + len * 0.42 * u;
        const l = g.createLinearGradient(hx - 130, hy - 55, hx, hy); l.addColorStop(0, css(WHITE, 0)); l.addColorStop(1, css(WHITE, 0.85 * Math.sin(u * Math.PI)));
        g.strokeStyle = l; g.lineWidth = 1.8; g.beginPath(); g.moveTo(hx - 130, hy - 55); g.lineTo(hx, hy); g.stroke();
      }
    }
    if (mode === 'hero') fadeOut(g, w, h, pal.canvas);
  };
};

function vGradient(g: CanvasRenderingContext2D, h: number, a: string, b: string) { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, a); l.addColorStop(1, b); return l; }
export function fadeOut(g: CanvasRenderingContext2D, w: number, h: number, c: RGB, from = 0.62) {
  const l = g.createLinearGradient(0, h * from, 0, h); l.addColorStop(0, css(c, 0)); l.addColorStop(1, css(c)); g.fillStyle = l; g.fillRect(0, h * from, w, h * (1 - from) + 1);
}
