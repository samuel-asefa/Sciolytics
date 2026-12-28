import { WHITE, css, glow, lerp, mix, type Layer, type RGB, type Scene } from './core';
import { fadeOut } from './stars';

type El = 'C' | 'H' | 'O' | 'N' | 'P';
type Atom = [El, number, number, number];
interface Mol { atoms: Atom[]; bonds: [number, number][]; reach: number }

function make(atoms: Atom[], limit: (a: El, b: El) => number = (a, b) => (a === 'H' || b === 'H' ? 1.25 : 1.72)): Mol {
  const c = [0, 0, 0];
  atoms.forEach(a => { c[0] += a[1] / atoms.length; c[1] += a[2] / atoms.length; c[2] += a[3] / atoms.length; });
  const at = atoms.map(a => [a[0], a[1] - c[0], a[2] - c[1], a[3] - c[2]] as Atom);
  const bonds: [number, number][] = [];
  at.forEach((a, i) => at.forEach((b, j) => { if (j > i && !(a[0] === 'H' && b[0] === 'H') && Math.hypot(a[1] - b[1], a[2] - b[2], a[3] - b[3]) < limit(a[0], b[0])) bonds.push([i, j]); }));
  return { atoms: at, bonds, reach: Math.max(...at.map(a => Math.hypot(a[1], a[2], a[3]))) + 0.5 };
}

/* Coordinates in ångströms */
const caffeine = make([
  ['O', 0.47, 2.569, 0], ['O', -3.127, -0.444, 0], ['N', -0.969, -1.313, 0], ['N', 2.218, 0.141, 0], ['N', -1.348, 1.08, 0], ['N', 1.412, -1.937, 0],
  ['C', 0.858, 0.259, 0], ['C', 0.39, -1.026, 0], ['C', 0.031, 1.422, 0], ['C', -1.906, -0.25, 0], ['C', 2.503, -1.2, 0], ['C', -1.428, -2.696, 0], ['C', 3.193, 1.206, 0], ['C', -2.297, 2.188, 0],
  ['H', 3.516, -1.579, 0], ['H', -1.045, -3.197, -0.894], ['H', -2.519, -2.76, 0], ['H', -1.045, -3.196, 0.896], ['H', 4.199, 0.78, 0], ['H', 3.047, 1.809, -0.899], ['H', 3.047, 1.808, 0.9], ['H', -1.809, 3.165, 0], ['H', -2.932, 2.103, 0.888], ['H', -2.935, 2.102, -0.885],
]);
const ring = (el: El, r: number): Atom[] => Array.from({ length: 6 }, (_, i) => [el, Math.cos((i * Math.PI) / 3) * r, Math.sin((i * Math.PI) / 3) * r, 0]);
const benzene = make([...ring('C', 1.39), ...ring('H', 2.48)]);
const methane = make([['C', 0, 0, 0], ['H', 0.63, 0.63, 0.63], ['H', -0.63, -0.63, 0.63], ['H', -0.63, 0.63, -0.63], ['H', 0.63, -0.63, -0.63]]);
const water = make([['O', 0, 0, 0], ['H', 0.757, 0.586, 0], ['H', -0.757, 0.586, 0]]);
const ethanol = make([['C', -1.27, -0.26, 0], ['C', 0, 0.55, 0], ['O', 1.17, -0.24, 0], ['H', -2.15, 0.38, 0], ['H', -1.31, -0.9, 0.88], ['H', -1.31, -0.9, -0.88], ['H', 0.03, 1.2, 0.88], ['H', 0.03, 1.2, -0.88], ['H', 1.96, 0.32, 0]]);

const fullerene = (() => {
  const p = (1 + Math.sqrt(5)) / 2, out: Atom[] = [], k = 0.71;
  [[0, 1, 3 * p], [2, 1 + 2 * p, p], [1, 2 + p, 2 * p]].forEach(([a, b, c]) => {
    for (let s = 0; s < 8; s++) {
      const v = [a * (s & 1 ? -1 : 1), b * (s & 2 ? -1 : 1), c * (s & 4 ? -1 : 1)];
      if (a === 0 && s & 1) continue;
      for (let r = 0; r < 3; r++) out.push(['C', v[r] * k, v[(r + 1) % 3] * k, v[(r + 2) % 3] * k]);
    }
  });
  return make(out, () => 1.6);
})();

const helix = (() => {
  const atoms: Atom[] = [], bonds: [number, number][] = [], N = 26;
  for (let i = 0; i < N; i++) {
    const a = (i / 10.5) * Math.PI * 2, y = (i - N / 2) * 1.02, b = a + 2.4, at = (el: El, r: number, ang: number): Atom => [el, Math.cos(ang) * r, y, Math.sin(ang) * r];
    const flip = i % 3 === 0;
    atoms.push(at('P', 3.4, a), at(flip ? 'N' : 'O', 1.15, a + 0.3), at(flip ? 'O' : 'N', 1.15, b - 0.3), at('P', 3.4, b));
    const o = i * 4;
    bonds.push([o, o + 1], [o + 1, o + 2], [o + 2, o + 3]);
    if (i) bonds.push([o - 4, o], [o - 1, o + 3]);
  }
  return { atoms, bonds, reach: 13.6 } as Mol;
})();

const RADIUS: Record<El, number> = { C: 0.42, H: 0.27, O: 0.44, N: 0.42, P: 0.5 };

/** Real molecules as ball-and-stick models, turning at different depths. */
export const molecules: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const DEPTHS = 3;
  const base: Record<El, RGB> = pal.dark
    ? { C: mix(pal.primary, pal.bright, 0.45), H: mix(pal.bright, WHITE, 0.72), O: mix(pal.accent, WHITE, 0.08), N: pal.bright, P: mix(pal.primary, pal.bright, 0.2) }
    : { C: mix(pal.deep, pal.primary, 0.42), H: mix(pal.canvas, pal.bright, 0.16), O: pal.accent, N: pal.bright, P: pal.primary };

  const S = 72;
  const sprites: Record<El, Layer>[] = Array.from({ length: DEPTHS }, (_, d) => {
    const near = [0.42, 0.74, 1][d];
    const out = {} as Record<El, Layer>;
    (Object.keys(base) as El[]).forEach(el => {
      const c = tone(base[el], near), lit = tone(mix(base[el], WHITE, pal.dark ? 0.45 : 0.62), near), low = tone(mix(base[el], pal.dark ? [0, 0, 0] : pal.deep, el === 'H' ? 0.3 : 0.45), near);
      out[el] = env.layer(S, S, g => {
        const r = S / 2 - 1, m = S / 2;
        const l = g.createRadialGradient(m - r * 0.36, m - r * 0.42, r * 0.04, m - r * 0.05, m - r * 0.05, r * 1.12);
        l.addColorStop(0, css(lit)); l.addColorStop(0.28, css(mix(c, lit, 0.4))); l.addColorStop(0.62, css(c)); l.addColorStop(0.92, css(low)); l.addColorStop(1, css(mix(low, c, 0.4)));
        g.fillStyle = l; g.beginPath(); g.arc(m, m, r, 0, 6.3); g.fill();
        g.fillStyle = css(tone(WHITE, pal.dark ? 0.75 : 1), 0.5 * near); g.beginPath(); g.ellipse(m - r * 0.38, m - r * 0.46, r * 0.2, r * 0.12, -0.7, 0, 6.3); g.fill();
      });
    });
    return out;
  });

  const u = Math.min(1.1, Math.max(0.5, Math.min(w, h * 1.7) / 1150)) * (mode === 'thumb' ? 0.66 : 1.12);
  const wide = w > 760;
  /* mol, x, y, px per Å, depth */
  const cast: [Mol, number, number, number, number][] = [
    [helix, 0.055, 0.6, 21, 2], [caffeine, 0.88, 0.76, 31, 2], [fullerene, 0.93, 0.2, 24, 1], [benzene, 0.3, 0.13, 24, 1], [ethanol, 0.66, 0.9, 25, 1], [methane, 0.5, 0.66, 24, 0], [water, 0.73, 0.36, 26, 0], [caffeine, 0.42, 0.88, 15, 0], [benzene, 0.78, 0.6, 16, 0], [water, 0.2, 0.34, 32, 1], [fullerene, 0.24, 0.72, 12, 0], [ethanol, 0.57, 0.12, 17, 0], [methane, 0.16, 0.1, 20, 0], [caffeine, 0.62, 0.5, 12, 0],
  ];
  const items = cast.filter((_, i) => wide || i < 7).map(([mol, x, y, k, d]) => ({
    mol, d, k: k * u, x: x * w, y: y * h, rx: rand() * 6, ry: rand() * 6, rz: mol === helix ? 0.32 : rand() * 6, vx: lerp(-0.12, 0.12, rand()), vy: lerp(0.1, 0.24, rand()), p: rand() * 6.3,
  })).sort((a, b) => a.d - b.d);

  const wash = env.layer(w, h, g => {
    if (mode !== 'page') { g.fillStyle = css(tone(mix(pal.bright, pal.primary, 0.2), pal.dark ? 0.1 : 0.12)); g.fillRect(0, 0, w, h); }
    const k = mode === 'page' ? 0.45 : 1;
    glow(g, w * 0.12, h * 0.75, h * 0.8, tone(pal.bright, 1), (pal.dark ? 0.2 : 0.26) * k); glow(g, w * 0.95, h * 0.1, h * 0.9, tone(pal.accent, 1), (pal.dark ? 0.14 : 0.2) * k);
  }, 0.4);

  return (g, t) => {
    g.drawImage(wash.img, 0, 0, w, h);
    g.lineCap = 'round';
    items.forEach(o => {
      const spin = o.mol === helix;
      const ax = spin ? 0.12 : o.rx + t * o.vx, ay = o.ry + t * o.vy;
      const [cx, sx, cy, sy, cz, sz] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay), Math.cos(o.rz), Math.sin(o.rz)];
      const X = o.x + Math.sin(t * 0.09 + o.p) * 12 * u, Y = o.y + Math.cos(t * 0.11 + o.p) * 14 * u;
      const pts = o.mol.atoms.map(a => {
        const x1 = a[1] * cy + a[3] * sy, z1 = -a[1] * sy + a[3] * cy, y1 = a[2] * cx - z1 * sx, z = a[2] * sx + z1 * cx;
        const f = 1 + z * 0.022;
        return { x: X + (x1 * cz - y1 * sz) * o.k * f, y: Y + (x1 * sz + y1 * cz) * o.k * f, z, f };
      });
      const near = [0.42, 0.74, 1][o.d];
      const draws: { z: number; i: number; j: number }[] = pts.map((p, i) => ({ z: p.z, i, j: -1 }));
      o.mol.bonds.forEach(([i, j]) => draws.push({ z: (pts[i].z + pts[j].z) / 2 - 0.05, i, j }));
      draws.sort((a, b) => a.z - b.z);
      draws.forEach(q => {
        const a = pts[q.i], el = o.mol.atoms[q.i][0];
        if (q.j < 0) {
          const r = RADIUS[el] * o.k * a.f;
          g.drawImage(sprites[o.d][el].img, a.x - r, a.y - r, r * 2, r * 2);
          return;
        }
        const b = pts[q.j], elb = o.mol.atoms[q.j][0], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, lw = 0.17 * o.k;
        [[a, el], [b, elb]].forEach(([p, e]) => {
          const pt = p as { x: number; y: number }, c = base[e as El];
          g.strokeStyle = css(tone(mix(c, pal.dark ? [0, 0, 0] : pal.deep, 0.22), near)); g.lineWidth = lw;
          g.beginPath(); g.moveTo(pt.x, pt.y); g.lineTo(mx, my); g.stroke();
          g.strokeStyle = css(tone(mix(c, WHITE, 0.45), near)); g.lineWidth = lw * 0.36;
          g.beginPath(); g.moveTo(pt.x - lw * 0.16, pt.y - lw * 0.16); g.lineTo(mx - lw * 0.16, my - lw * 0.16); g.stroke();
        });
      });
    });
    if (mode === 'hero') fadeOut(g, w, h, pal.canvas, 0.74);
  };
};
