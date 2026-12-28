/* Shared engine for the themeable canvas backgrounds: colour, noise, layers, loop. */

export type RGB = [number, number, number];
export type Mode = 'page' | 'hero' | 'thumb';

export interface Palette { canvas: RGB; primary: RGB; bright: RGB; deep: RGB; accent: RGB; text: RGB; dark: boolean }

export interface Env {
  w: number;
  h: number;
  dpr: number;
  mode: Mode;
  pal: Palette;
  /** seeded, so a scene looks the same on every visit */
  rand: () => number;
  /** colour laid over the page at a strength the current mode can carry behind text */
  tone: (c: RGB, amount: number) => RGB;
  /** pre-rendered bitmap in CSS pixels */
  layer: (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, scale?: number) => Layer;
}

export interface Layer { img: HTMLCanvasElement; w: number; h: number }
export type Scene = (env: Env) => (g: CanvasRenderingContext2D, t: number) => void;

/* ── colour ── */
const toLin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const toSrgb = (v: number) => { const c = Math.max(0, Math.min(1, v)); return Math.round(255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)); };

function toOklab([r, g, b]: RGB): RGB {
  const R = toLin(r), G = toLin(g), B = toLin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7825717662 * m - 0.808675766 * s];
}

function fromOklab([L, a, b]: RGB): RGB {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [toSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), toSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), toSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)];
}

export const WHITE: RGB = [255, 255, 255];
export const mix = (a: RGB, b: RGB, t: number): RGB => {
  const x = toOklab(a), y = toOklab(b), k = Math.max(0, Math.min(1, t));
  return fromOklab([x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k]);
};
export const css = (c: RGB, a = 1) => (a >= 1 ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, a)})`);
export const luminance = (c: RGB) => 0.2126 * toLin(c[0]) + 0.7152 * toLin(c[1]) + 0.0722 * toLin(c[2]);

function readPalette(el: Element): Palette {
  const probe = document.createElement('i');
  probe.style.cssText = 'position:absolute;visibility:hidden;transition:none';
  (el.parentElement ?? document.body).appendChild(probe);
  const dot = document.createElement('canvas');
  dot.width = dot.height = 1;
  const g = dot.getContext('2d', { willReadFrequently: true })!;
  const get = (name: string): RGB => {
    probe.style.color = `var(${name})`;
    g.fillStyle = '#000';
    g.fillStyle = getComputedStyle(probe).color;
    g.fillRect(0, 0, 1, 1);
    const d = g.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  };
  const canvas = get('--canvas');
  const pal = { canvas, primary: get('--primary-color'), bright: get('--bright'), deep: get('--deep'), accent: get('--accent-2'), text: get('--text-primary'), dark: luminance(canvas) < 0.2 };
  probe.remove();
  return pal;
}

/* ── numbers ── */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** Gradient noise in about −1…1. */
export function noise2(rand: () => number) {
  const p = new Uint8Array(512);
  const base = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
  for (let i = 0; i < 512; i++) p[i] = base[i & 255];
  const gx = new Float32Array(256), gy = new Float32Array(256);
  for (let i = 0; i < 256; i++) { const a = (i / 256) * Math.PI * 2; gx[i] = Math.cos(a); gy[i] = Math.sin(a); }
  const f = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, X = xi & 255, Y = yi & 255;
    const dot = (h: number, a: number, b: number) => gx[h] * a + gy[h] * b;
    const u = f(xf), v = f(yf);
    const a = dot(p[p[X] + Y], xf, yf), b = dot(p[p[X + 1] + Y], xf - 1, yf);
    const c = dot(p[p[X] + Y + 1], xf, yf - 1), d = dot(p[p[X + 1] + Y + 1], xf - 1, yf - 1);
    const top = a + (b - a) * u;
    return (top + (c + (d - c) * u - top) * v) * 1.5;
  };
}

export function fbm(n: (x: number, y: number) => number, x: number, y: number, octaves: number, gain = 0.5) {
  let sum = 0, amp = 1, norm = 0, fx = x, fy = y;
  for (let i = 0; i < octaves; i++) { sum += n(fx, fy) * amp; norm += amp; amp *= gain; fx = fx * 2.03 + 11.3; fy = fy * 2.03 + 5.7; }
  return sum / norm;
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const wrap = (v: number, m: number) => ((v % m) + m) % m;

/** Vertical fill helper. */
export function vGrad(g: CanvasRenderingContext2D, y0: number, y1: number, stops: [number, string][]) {
  const l = g.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([o, c]) => l.addColorStop(o, c));
  return l;
}

/** Soft disc of light. */
export function glow(g: CanvasRenderingContext2D, x: number, y: number, r: number, c: RGB, a: number) {
  const l = g.createRadialGradient(x, y, 0, x, y, r);
  l.addColorStop(0, css(c, a)); l.addColorStop(0.35, css(c, a * 0.45)); l.addColorStop(1, css(c, 0));
  g.fillStyle = l;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

/* ── mounting ── */
const FRAME = 1000 / 30;

export interface Mounted { stop: () => void; play: (on: boolean) => void }

export function mount(canvas: HTMLCanvasElement, scene: Scene, seed: number, mode: Mode, animate: boolean, patterned = false): Mounted {
  const g = canvas.getContext('2d');
  if (!g) return { stop: () => {}, play: () => {} };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let draw: ((g: CanvasRenderingContext2D, t: number) => void) | null = null;
  let env: Env | null = null;
  let hush: Layer | null = null;
  let raf = 0, last = 0, clock = 20, visible = true, playing = animate && !still, dead = false;
  let resizeTimer: ReturnType<typeof setTimeout> | undefined;

  const paint = () => {
    if (!draw || !env) return;
    g.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
    g.clearRect(0, 0, env.w, env.h);
    draw(g, clock);
    if (hush) g.drawImage(hush.img, 0, 0, hush.w, hush.h);
  };

  const tick = (now: number) => {
    raf = 0;
    if (dead || !playing || !visible || document.hidden) return;
    const dt = now - last;
    if (dt >= FRAME - 2) { clock += Math.min(dt, 100) / 1000; last = now; paint(); }
    raf = requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf && playing && visible && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  const build = () => {
    if (dead) return;
    const w = Math.round(canvas.clientWidth), h = Math.round(canvas.clientHeight);
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, mode === 'thumb' ? 2 : w * h > 1_600_000 ? 1.25 : 1.75);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const pal = readPalette(canvas);
    const k = mode === 'page' ? (pal.dark ? 0.62 : 0.5) : 1;
    env = {
      w, h, dpr, mode, pal, rand: rng(seed),
      tone: (c, a) => mix(pal.canvas, c, a * k),
      layer: (lw, lh, fn, scale = 1) => {
        const img = document.createElement('canvas');
        img.width = Math.max(1, Math.ceil(lw * dpr * scale));
        img.height = Math.max(1, Math.ceil(lh * dpr * scale));
        const lg = img.getContext('2d')!;
        lg.scale(dpr * scale, dpr * scale);
        fn(lg);
        return { img, w: lw, h: lh };
      },
    };
    draw = scene(env);
    // Page headings sit straight on the background, so patterned scenes go quiet behind them
    hush = patterned && mode === 'page' ? env.layer(w, 230, q => {
      q.fillStyle = vGrad(q, 0, 230, [[0, css(pal.canvas, 0.9)], [0.55, css(pal.canvas, 0.84)], [1, css(pal.canvas, 0)]]);
      q.fillRect(0, 0, w, 230);
      const side = q.createLinearGradient(0, 0, w, 0);
      side.addColorStop(0, '#000'); side.addColorStop(w > 900 ? 0.55 : 1, '#000'); side.addColorStop(w > 900 ? 0.8 : 1, 'rgba(0,0,0,0.25)');
      q.globalCompositeOperation = 'destination-in';
      q.fillStyle = side;
      q.fillRect(0, 0, w, 230);
    }, 0.5) : null;
    paint();
    wake();
  };

  const ro = new ResizeObserver(() => {
    if (env && Math.abs(canvas.clientWidth - env.w) < 2 && Math.abs(canvas.clientHeight - env.h) < 80) return; // phone address bar
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, env ? 160 : 0);
  });
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
  const start = requestAnimationFrame(() => { build(); ro.observe(canvas); io.observe(canvas); });
  document.addEventListener('visibilitychange', wake);

  return {
    play: on => { playing = on && !still; wake(); },
    stop: () => {
      dead = true;
      cancelAnimationFrame(raf); cancelAnimationFrame(start); clearTimeout(resizeTimer);
      ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', wake);
    },
  };
}
