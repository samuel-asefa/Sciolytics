/**
 * Liquid in a glass tube lying on its side. The surface is a row of springs:
 * each column is pulled to its resting height and tugged by its neighbours,
 * so a swell that moves from tab to tab drags real waves behind it.
 * The loop sleeps as soon as the surface is still.
 */
export interface Span { x: number; w: number }

const COL = 4;          // px per column
const DT = 1 / 120;
const PULL = 170;       // spring to resting height
const TENSION = 2200;   // coupling between columns
const DRAG = 6.4;
const EDGE = 26;        // width of a swell's shoulder

const smooth = (t: number) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c); };

interface Bubble { x: number; y: number; r: number; s: number; w: number }

export function mountLiquid(canvas: HTMLCanvasElement, still: boolean) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, cols = 0;
  let h = new Float32Array(0), v = new Float32Array(0), rest = new Float32Array(0);
  let raf = 0, last = 0, owed = 0;
  let color = { fill: '#1f78c8', deep: '#1a65a9', bright: '#4facf3' };
  let hover: Span | null = null;
  let hoverAmt = 0;
  // The swell that marks the current tab: a spring of its own, so it overshoots a little
  const swell = { x: 0, w: 0, on: 0, vx: 0, vw: 0, von: 0, tx: 0, tw: 0, ton: 0 };
  let lastHover: Span = { x: 0, w: 0 };
  let bubbles: Bubble[] = [];

  const bump = (px: number, x: number, w: number) => smooth((px - (x - EDGE / 2)) / EDGE) * smooth((x + w + EDGE / 2 - px) / EDGE);

  const aim = () => {
    const base = H * 0.1;
    // a tab next to the glass end fills right into the curve
    const left = swell.x < 14 ? -EDGE * 2 : swell.x;
    const right = swell.x + swell.w;
    for (let i = 0; i < cols; i++) {
      const px = i * COL;
      rest[i] = base
        + swell.on * (H * 1.16 - base) * bump(px, left, right - left)
        + hoverAmt * H * 0.13 * bump(px, lastHover.x, lastHover.w);
    }
  };

  const step = () => {
    const spring = (p: number, vel: number, to: number, k: number, d: number) => vel + ((to - p) * k - vel * d) * DT;
    swell.vx = spring(swell.x, swell.vx, swell.tx, 120, 17); swell.x += swell.vx * DT;
    swell.vw = spring(swell.w, swell.vw, swell.tw, 120, 19); swell.w += swell.vw * DT;
    swell.von = spring(swell.on, swell.von, swell.ton, 110, 19); swell.on += swell.von * DT;
    hoverAmt += ((hover ? 1 : 0) - hoverAmt) * 0.07;
    aim();
    for (let i = 0; i < cols; i++) {
      const l = h[i ? i - 1 : 1], r = h[i < cols - 1 ? i + 1 : cols - 2];
      v[i] += ((rest[i] - h[i]) * PULL + (l + r - 2 * h[i]) * TENSION - v[i] * DRAG) * DT;
    }
    for (let i = 0; i < cols; i++) h[i] = Math.max(1, h[i] + v[i] * DT);
    for (const b of bubbles) { b.y += b.s * DT; b.x += Math.sin(b.y * 0.22 + b.w) * 7 * DT; }
    bubbles = bubbles.filter(b => b.y < Math.min(H - 1, h[Math.max(0, Math.min(cols - 1, Math.round(b.x / COL)))] - b.r));
  };

  const surface = (shift: number, lift: number) => {
    if (!g) return;
    g.beginPath();
    g.moveTo(0, H);
    const y = (i: number) => H - h[Math.max(0, Math.min(cols - 1, i + shift))] - lift;
    g.lineTo(0, y(0));
    for (let i = 1; i < cols; i++) g.quadraticCurveTo((i - 1) * COL, y(i - 1), (i - 0.5) * COL, (y(i - 1) + y(i)) / 2);
    g.lineTo(W, y(cols - 1));
  };

  const draw = () => {
    if (!g || !W) return;
    g.clearRect(0, 0, W, H);
    surface(2, H * 0.045); g.lineTo(W, H); g.closePath();
    g.globalAlpha = 0.38; g.fillStyle = color.bright; g.fill(); g.globalAlpha = 1;
    surface(0, 0); g.lineTo(W, H); g.closePath();
    const f = g.createLinearGradient(0, 0, 0, H);
    f.addColorStop(0, color.fill); f.addColorStop(1, color.deep);
    g.fillStyle = f; g.fill();
    surface(0, 0);
    g.lineWidth = 2; g.strokeStyle = color.bright; g.globalAlpha = 0.95; g.stroke(); g.globalAlpha = 1;
    for (const b of bubbles) {
      g.beginPath(); g.arc(b.x, H - b.y, b.r, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.28)'; g.fill();
      g.beginPath(); g.arc(b.x - b.r * 0.3, H - b.y - b.r * 0.3, b.r * 0.34, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.75)'; g.fill();
    }
  };

  const settled = () => {
    if (bubbles.length || Math.abs(swell.vx) + Math.abs(swell.vw) > 0.5 || Math.abs(swell.von) > 0.01) return false;
    if (Math.abs((hover ? 1 : 0) - hoverAmt) > 0.02) return false;
    for (let i = 0; i < cols; i++) if (Math.abs(v[i]) > 0.7) return false;
    return true;
  };

  const frame = (now: number) => {
    raf = 0;
    owed = Math.min(0.05, owed + Math.min(0.05, (now - last) / 1000));
    last = now;
    while (owed >= DT) { step(); owed -= DT; }
    draw();
    if (!settled()) raf = requestAnimationFrame(frame);
  };

  const rush = () => {
    swell.x = swell.tx; swell.w = swell.tw; swell.on = swell.ton; swell.vx = swell.vw = swell.von = 0;
    hoverAmt = hover ? 1 : 0;
    aim(); h.set(rest); v.fill(0); bubbles = [];
    draw();
  };

  const wake = () => {
    if (!cols) return;
    if (still) { rush(); return; }
    if (!raf) { last = performance.now(); owed = 0; raf = requestAnimationFrame(frame); }
  };

  const fizz = (at: Span, n: number) => {
    for (let i = 0; i < n; i++) bubbles.push({ x: at.x + 8 + Math.random() * Math.max(1, at.w - 16), y: -Math.random() * H * 1.4, r: 1 + Math.random() * 1.9, s: 24 + Math.random() * 26, w: Math.random() * 6 });
  };

  return {
    resize() {
      const r = canvas.getBoundingClientRect();
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      if (!W || !H || !r.width) { cols = 0; return; }
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      g?.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / COL) + 2;
      h = new Float32Array(cols); v = new Float32Array(cols); rest = new Float32Array(cols);
      rush();
    },
    paint(next: typeof color) { color = next; draw(); },
    /** Fill the tube under this tab, or drain it when there's none. */
    fill(s: Span | null, quietly = false) {
      if (s) {
        if (swell.on < 0.05) { swell.x = s.x + s.w * 0.25; swell.w = s.w * 0.5; }
        const moved = Math.abs(swell.tx - s.x) > 2 || !swell.ton;
        swell.tx = s.x; swell.tw = s.w; swell.ton = 1;
        if (moved && !still && !quietly) fizz(s, 9);
      } else swell.ton = 0;
      if (quietly) { if (cols) rush(); } else wake();
    },
    lift(s: Span | null) { hover = s; if (s) lastHover = s; wake(); },
    /** Drag a finger through it. */
    poke(x: number, force: number) {
      if (still || !cols) return;
      const c = Math.round(x / COL);
      for (let i = -3; i <= 3; i++) if (v[c + i] !== undefined) v[c + i] += force * (1 - Math.abs(i) / 4);
      wake();
    },
    stop() { cancelAnimationFrame(raf); raf = 0; },
  };
}
export type Liquid = ReturnType<typeof mountLiquid>;
