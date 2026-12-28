import { css, fbm, mix, noise2, type RGB, type Scene } from './core';
import { fadeOut } from './stars';

/** A topographic sheet: tinted elevation bands, index contours with heights, summits and a survey grid. */
export const contours: Scene = env => {
  const { w, h, dpr, pal, rand, tone, mode } = env;
  const n = noise2(rand);
  const thumb = mode === 'thumb';
  const pad = thumb ? 0 : 60;
  const W = w + pad * 2, H = h + pad * 2;
  const freq = (thumb ? 2.6 : 3.7) / Math.max(W, 760);
  const LEVELS = thumb ? 13 : 19;

  // coarse height grid, read back bilinearly
  const q = 5, gw = Math.ceil(W / q) + 3, gh = Math.ceil(H / q) + 3, grid = new Float32Array(gw * gh);
  let lo = 9, hi = -9;
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const x = i * q * freq, y = j * q * freq, wx = fbm(n, x * 0.9 + 7, y * 0.9, 2) * 0.42, wy = fbm(n, x * 0.9, y * 0.9 + 9, 2) * 0.42;
    const v = fbm(n, x + wx, y + wy, 4, 0.42);
    grid[j * gw + i] = v; if (v < lo) lo = v; if (v > hi) hi = v;
  }
  for (let i = 0; i < grid.length; i++) grid[i] = ((grid[i] - lo) / (hi - lo)) * LEVELS;
  const at = (x: number, y: number) => {
    const fx = x / q, fy = y / q, i = Math.min(gw - 2, Math.max(0, Math.floor(fx))), j = Math.min(gh - 2, Math.max(0, Math.floor(fy))), u = fx - i, v = fy - j, o = j * gw + i;
    const a = grid[o] + (grid[o + 1] - grid[o]) * u, b = grid[o + gw] + (grid[o + gw + 1] - grid[o + gw]) * u;
    return a + (b - a) * v;
  };

  const band = Array.from({ length: LEVELS + 1 }, (_, i) => {
    const k = i / LEVELS;
    return tone(k < 0.5 ? mix(pal.accent, pal.bright, k * 2) : mix(pal.bright, pal.primary, (k - 0.5) * 1.4), pal.dark ? 0.05 + k * 0.28 : 0.06 + k * 0.3);
  });
  const water = tone(mix(pal.bright, pal.accent, 0.45), pal.dark ? 0.34 : 0.34);
  const line: RGB = pal.dark ? mix(pal.bright, pal.accent, 0.2) : mix(pal.primary, pal.deep, 0.35);

  const sheet = env.layer(W, H, g => {
    const cw = Math.ceil(W * dpr), ch = Math.ceil(H * dpr), img = g.createImageData(cw, ch), d = img.data;
    const minor = tone(line, pal.dark ? 0.36 : 0.34), major = tone(line, pal.dark ? 0.66 : 0.62), shore = 2.4;
    let row = new Float32Array(cw + 1), next = new Float32Array(cw + 1);
    for (let x = 0; x <= cw; x++) next[x] = at(x / dpr, 0);
    for (let y = 0; y < ch; y++) {
      [row, next] = [next, row];
      for (let x = 0; x <= cw; x++) next[x] = at(x / dpr, (y + 1) / dpr);
      for (let x = 0; x < cw; x++) {
        const v = row[x], gx = row[x + 1] - v, gy = next[x] - v, slope = Math.sqrt(gx * gx + gy * gy) + 1e-5;
        const wet = v < shore, idx = wet ? 0 : Math.floor(v);
        let c = wet ? water : band[Math.min(LEVELS, idx)];
        // light from the north-west
        const shade = wet ? 0 : Math.max(-1, Math.min(1, (gx + gy) * 9 * dpr));
        const near = Math.round(v), isShore = Math.abs(v - shore) / slope < 1.1 * dpr;
        const isMajor = near % 5 === 0, half = (isMajor ? 0.95 : 0.5) * dpr;
        const a = isShore ? 1 : wet ? 0 : Math.max(0, Math.min(1, half + 0.5 - Math.abs(v - near) / slope));
        const ink = isMajor || isShore ? major : minor;
        const o = (y * cw + x) * 4, sh = shade * (pal.dark ? 9 : 7) * (mode === 'page' ? 0.5 : 1);
        c = [c[0] + sh, c[1] + sh, c[2] + sh];
        d[o] = c[0] + (ink[0] - c[0]) * a; d[o + 1] = c[1] + (ink[1] - c[1]) * a; d[o + 2] = c[2] + (ink[2] - c[2]) * a; d[o + 3] = 255;
      }
    }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(img, 0, 0); g.restore();
    if (thumb) return;

    // survey grid
    g.strokeStyle = css(tone(line, 0.16)); g.lineWidth = 1;
    for (let x = 0.5; x < W; x += 160) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0.5; y < H; y += 160) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }

    // heights written along index contours
    g.font = "500 11px 'Inter', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle';
    const placed: [number, number][] = [];
    for (let tries = 0; tries < 9000 && placed.length < (W * H) / 52000; tries++) {
      const x = 40 + rand() * (W - 80), y = 40 + rand() * (H - 80), v = at(x, y), near = Math.round(v);
      if (near % 5 || near < 4 || Math.abs(v - near) > 0.02 || placed.some(p => Math.hypot(p[0] - x, p[1] - y) < 190)) continue;
      const gx = at(x + 4, y) - at(x - 4, y), gy = at(x, y + 4) - at(x, y - 4);
      let ang = Math.atan2(gx, -gy); if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
      placed.push([x, y]);
      g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = css(band[Math.min(LEVELS, near)]); g.fillRect(-15, -7, 30, 14); g.fillStyle = css(tone(line, 0.85)); g.fillText(String(near * 40), 0, 0.5); g.restore();
    }
    // summits, keeping them well apart
    const tops: [number, number][] = [];
    for (let j = 6; j < gh - 6; j += 2) for (let i = 6; i < gw - 6; i += 2) {
      const v = grid[j * gw + i]; if (v < LEVELS * 0.66) continue;
      let peak = true;
      for (let a = -12; a <= 12 && peak; a += 3) for (let b = -12; b <= 12; b += 3) { const I = i + a, J = j + b; if (I >= 0 && J >= 0 && I < gw && J < gh && grid[J * gw + I] > v) { peak = false; break; } }
      if (!peak) continue;
      const x = i * q, y = j * q; if (tops.some(p => Math.hypot(p[0] - x, p[1] - y) < 120)) continue; tops.push([x, y]); g.fillStyle = css(tone(line, 0.95));
      g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 5.5, y + 4); g.lineTo(x - 5.5, y + 4); g.closePath(); g.fill();
      g.textAlign = 'left'; g.fillText(String(Math.round(v * 40)), x + 10, y); g.textAlign = 'center';
    }
  });

  return (g, t) => {
    g.drawImage(sheet.img, -pad + (thumb ? 0 : Math.sin(t * 0.022) * (pad - 4)), -pad + (thumb ? 0 : Math.cos(t * 0.017) * (pad - 4)), W, H);
    if (mode === 'hero') fadeOut(g, w, h, pal.canvas, 0.55);
  };
};
