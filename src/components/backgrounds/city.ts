import { WHITE, css, glow, lerp, mix, vGrad, wrap, type RGB, type Scene } from './core';
import { cloud, cloudTone } from './sky';

interface Win { x: number; y: number; w: number; h: number; p: number }

/** A skyline in four depths with a bridge in front, lit windows after dark. */
export const city: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const page = mode === 'page', night = pal.dark;
  const H = page ? Math.min(h * 0.58, 480) : h, top = h - H;
  const u = Math.max(0.36, Math.min(1.15, H / 560)) * (mode === 'thumb' ? 1.15 : 1);
  const water = h - H * 0.12;
  const haze = night ? tone(mix(pal.deep, pal.bright, 0.24), 0.62) : tone(mix(pal.bright, WHITE, 0.2), 0.2);
  const deep: RGB = night ? mix(pal.deep, [3, 7, 18], 0.66) : mix(pal.deep, pal.primary, 0.38);
  const lamp: RGB = [255, 214, 130];
  const disc = { x: w * 0.24, y: top + H * 0.24, r: H * 0.07 };

  const backdrop = env.layer(w, h, g => {
    if (night) g.fillStyle = vGrad(g, top, water, [[0, css(page ? pal.canvas : tone(mix(pal.deep, [5, 8, 26], 0.5), 1))], [0.55, css(tone(pal.deep, page ? 0.5 : 0.85))], [1, css(mix(haze, tone(mix(pal.accent, [255, 190, 140], 0.5), 0.6), 0.28))]]);
    else g.fillStyle = vGrad(g, top, water, [[0, css(page ? pal.canvas : tone(pal.bright, 0.5))], [0.5, css(tone(pal.bright, 0.24))], [1, css(mix(haze, tone([255, 216, 170], 0.8), 0.42))]]);
    g.fillRect(0, top, w, H);
    if (night) for (let i = 0; i < (w * H) / 5200; i++) { g.fillStyle = css(WHITE, 0.15 + rand() * 0.6); g.beginPath(); g.arc(rand() * w, top + (page ? H * 0.12 : 0) + rand() ** 1.6 * H * 0.55, 0.4 + rand() ** 4 * 1.1, 0, 6.3); g.fill(); }
    glow(g, disc.x, disc.y, disc.r * 6, night ? mix(pal.bright, WHITE, 0.6) : [255, 232, 180], night ? 0.3 : page ? 0.5 : 0.85);
    g.fillStyle = css(night ? tone(mix(WHITE, pal.bright, 0.1), 0.95) : mix([255, 210, 120], pal.canvas, page ? 0.45 : 0.05)); g.beginPath(); g.arc(disc.x, disc.y, disc.r, 0, 6.3); g.fill();
    if (night) { g.save(); g.clip(); g.fillStyle = css(tone(mix(pal.bright, pal.deep, 0.3), 0.6), 0.35); [[-0.35, -0.2, 0.24], [0.25, 0.3, 0.3], [0.3, -0.42, 0.15], [-0.2, 0.45, 0.14]].forEach(([x, y, r]) => { g.beginPath(); g.arc(disc.x + x * disc.r, disc.y + y * disc.r, r * disc.r, 0, 6.3); g.fill(); }); g.restore(); }
  });

  const beacons: [number, number, number][] = [], live: Win[] = [];
  const layers = [0, 1, 2, 3].map(i => {
    const k = i / 3, color = mix(haze, tone(deep, 1), night ? lerp(0.22, 0.94, k) : lerp(0.18, 0.74, k)), foot = water + 1;
    const maxH = H * lerp(0.56, 0.3, k), minH = H * lerp(0.2, 0.07, k);
    return env.layer(w, h, g => {
      for (let x = -30 * u; x < w + 20;) {
        const bw = lerp(24, 62, rand()) * u * lerp(0.8, 1.3, k), swell = 0.55 + 0.45 * Math.sin((x / w) * 5.2 + i * 1.9 + 0.6), bh = lerp(minH, maxH, rand() ** 1.5 * swell + 0.04), y = foot - bh, kind = rand();
        const c = mix(color, haze, rand() * 0.16), side = mix(c, tone(deep, 1), 0.2);
        const face = (X: number, Y: number, W: number, HH: number) => { g.fillStyle = vGrad(g, Y, foot, [[0, css(c)], [1, css(mix(c, haze, lerp(0.7, 0.24, k)))]]); g.fillRect(X, Y, W, HH + 1); g.fillStyle = css(side, 0.6); g.fillRect(X + W * 0.74, Y, W * 0.26, HH + 1); };
        const cx = x + bw / 2;
        g.fillStyle = css(c); g.strokeStyle = css(c); g.lineCap = 'round';
        if (kind < 0.16) {                                 // stepped tower with a spire
          const s = bh * 0.13; face(x + bw * 0.3, y - s * 2, bw * 0.4, s); face(x + bw * 0.16, y - s, bw * 0.68, s);
          g.strokeStyle = css(c); g.lineWidth = 2 * u; g.beginPath(); g.moveTo(cx, y - s * 2); g.lineTo(cx, y - s * 3.6); g.stroke(); if (i > 0) beacons.push([cx, y - s * 3.6, rand() * 6]);
        } else if (kind < 0.28) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + bw, y - bw * 0.55); g.lineTo(x + bw, y + 1); g.lineTo(x, y + 1); g.fill(); } // slanted crown
        else if (kind < 0.38) { g.beginPath(); g.ellipse(cx, y + 1, bw * 0.4, bw * 0.34, 0, Math.PI, 0); g.fill(); g.fillRect(cx - u, y - bw * 0.6, 2 * u, bw * 0.3); } // dome
        else if (kind < 0.52 && i > 1) {                   // water tank
          const s = 9 * u; g.lineWidth = 1.6 * u; g.beginPath(); g.moveTo(cx - s * 0.6, y); g.lineTo(cx - s * 0.6, y - s); g.moveTo(cx + s * 0.6, y); g.lineTo(cx + s * 0.6, y - s); g.stroke(); g.fillRect(cx - s * 0.8, y - s * 2, s * 1.6, s * 1.15); g.beginPath(); g.moveTo(cx - s, y - s * 2); g.lineTo(cx, y - s * 2.7); g.lineTo(cx + s, y - s * 2); g.fill();
        } else if (kind < 0.68) { g.fillRect(x + bw * 0.16, y - 6 * u, bw * 0.28, 7 * u); g.fillRect(x + bw * 0.6, y - 4 * u, bw * 0.2, 5 * u); }
        else if (kind < 0.76) { g.lineWidth = 1.5 * u; g.beginPath(); g.moveTo(cx, y); g.lineTo(cx, y - 24 * u); g.stroke(); if (i > 0) beacons.push([cx, y - 24 * u, rand() * 6]); }
        face(x, y, bw, bh);

        const ww = lerp(2, 3.6, k) * u, wh = ww * (kind > 0.8 ? 2.2 : 1.35), sx = ww * 2.1, sy = wh * 1.95, nx = Math.max(1, Math.floor((bw - sx * 0.8) / sx)), off = (bw - (nx - 1) * sx - ww) / 2;
        const strips = kind > 0.9;
        for (let yy = y + wh * 1.6; yy < foot - wh * 1.5; yy += sy) {
          if (strips) { g.fillStyle = css(night ? tone(lamp, 0.8) : mix(c, pal.canvas, 0.55), night ? (rand() > 0.55 ? 0.6 : 0.1) : 0.65); g.fillRect(x + off, yy, bw - off * 2, wh * 0.6); continue; }
          for (let a = 0; a < nx; a++) {
            const X = x + off + a * sx, lit = rand() < (night ? 0.36 : 0.22);
            g.fillStyle = night ? css(lit ? tone(rand() > 0.82 ? mix(pal.bright, WHITE, 0.45) : lamp, lerp(0.55, 0.95, k)) : side, lit ? 0.95 : 0.55) : css(lit ? mix(c, pal.canvas, 0.78) : mix(c, pal.canvas, 0.32));
            g.fillRect(X, yy, ww, wh);
            if (i > 1 && rand() > 0.93) live.push({ x: X, y: yy, w: ww, h: wh, p: rand() * 90 });
          }
        }
        x += bw + (rand() > 0.72 ? 6 * u : 1);
      }
    });
  });

  const river = env.layer(w, h - water, g => {
    const rh = h - water;
    g.fillStyle = vGrad(g, 0, rh, [[0, css(mix(haze, tone(deep, 1), night ? 0.55 : 0.2))], [1, css(night ? tone(deep, 1) : tone(mix(pal.bright, pal.primary, 0.3), 0.5))]]); g.fillRect(0, 0, w, rh);
  });
  const ripples = Array.from({ length: Math.round(w / 9) }, () => { const d = rand(); return { x: rand() * w, y: water + 4 + d * (h - water - 6), l: lerp(6, 34, d) * u, p: rand() * 6.3, warm: rand() > 0.45 }; });

  // suspension bridge
  const deck = water - H * 0.035, span = Math.min(w * 0.62, 900 * u), bx = w * 0.99 - span, towers = [bx + span * 0.2, bx + span * 0.76], rise = H * 0.2;
  const steel = tone(night ? mix(deep, pal.bright, 0.22) : mix(pal.deep, pal.primary, 0.5), night ? 1 : 0.86);
  const cable = (x: number) => { const mid = (towers[0] + towers[1]) / 2, half = (towers[1] - towers[0]) / 2; if (x >= towers[0] && x <= towers[1]) return deck - 5 * u - (rise - 5 * u) * ((x - mid) / half) ** 2; const o = x < towers[0] ? (towers[0] - x) / (towers[0] - bx + 60) : (x - towers[1]) / (w - towers[1] + 60); return deck - rise * Math.max(0, 1 - o) ** 1.5; };
  const bridge = env.layer(w, h, g => {
    g.strokeStyle = css(steel); g.lineCap = 'round';
    g.lineWidth = 0.9 * u; for (let x = bx - 40; x < w; x += 9 * u) { g.beginPath(); g.moveTo(x, cable(x)); g.lineTo(x, deck); g.stroke(); }
    g.lineWidth = 2.6 * u; g.beginPath(); for (let x = bx - 60; x <= w + 10; x += 4) { if (x === bx - 60) g.moveTo(x, cable(x)); else g.lineTo(x, cable(x)); } g.stroke();
    g.fillStyle = css(steel); g.fillRect(-5, deck, w + 10, 5 * u);
    for (let x = 0; x < w; x += 74 * u) if (Math.abs(x - towers[0]) > 40 * u && Math.abs(x - towers[1]) > 40 * u && (x < bx || x > towers[1] + 60)) g.fillRect(x, deck, 6 * u, water - deck + 10 * u);
    towers.forEach(x => { [-7, 4].forEach(o => g.fillRect(x + o * u, deck - rise - 4 * u, 3.6 * u, rise + water - deck + 14 * u)); [0.04, 0.34, 0.66].forEach(q => g.fillRect(x - 7 * u, deck - rise * (1 - q), 14 * u, 3.4 * u)); g.fillRect(x - 11 * u, water + 4 * u, 22 * u, 6 * u); });
  });

  const puffs = Array.from({ length: 4 }, (_, i) => { const W = lerp(150, 330, rand()) * u; return { img: cloud(env, W, i * 77 + 3, cloudTone(env, 0.4)), W, x: rand() * (w + W), y: top + H * lerp(0.08, 0.3, rand()), v: lerp(2, 5, rand()) }; });
  const cars = Array.from({ length: Math.round(w / 46) }, () => ({ x: rand() * w, v: lerp(16, 30, rand()) * u * (rand() > 0.5 ? 1 : -1) }));

  return (g, t) => {
    g.drawImage(backdrop.img, 0, 0, w, h);
    g.globalAlpha = night ? 0.6 : 1; puffs.forEach(p => g.drawImage(p.img.img, wrap(p.x + t * p.v, w + p.W) - p.W, p.y, p.img.w, p.img.h)); g.globalAlpha = 1;
    layers.forEach(l => g.drawImage(l.img, 0, 0, w, h));
    live.forEach(v => { if ((t + v.p) % 34 < 17) { g.fillStyle = css(night ? tone(lamp, 0.95) : mix(haze, WHITE, 0.6)); g.fillRect(v.x, v.y, v.w, v.h); } });
    if (night) beacons.forEach(([x, y, p]) => { const a = Math.max(0, Math.sin(t * 2.1 + p)) ** 3; glow(g, x, y, 11 * u, [255, 92, 84], 0.75 * a); });
    g.drawImage(river.img, 0, water, w, h - water);
    ripples.forEach(r => { const a = 0.5 + 0.5 * Math.sin(t * 1.3 + r.p); g.fillStyle = css(night ? (r.warm ? tone(lamp, 0.8) : tone(pal.bright, 0.7)) : WHITE, (night ? 0.4 : 0.55) * a); g.fillRect(r.x - r.l / 2 + Math.sin(t * 0.5 + r.p) * 4, r.y, r.l, 1.5 * u); });
    g.drawImage(bridge.img, 0, 0, w, h);
    cars.forEach(c => { const x = wrap(c.x + t * c.v, w); g.fillStyle = css(night ? (c.v > 0 ? [255, 240, 205] : [255, 110, 96]) : tone(c.v > 0 ? pal.accent : pal.canvas, 1)); g.fillRect(x, deck - 2.6 * u, 5 * u, 2.4 * u); });
    if (mode === 'hero') { g.fillStyle = vGrad(g, h * 0.9, h, [[0, css(pal.canvas, 0)], [1, css(pal.canvas)]]); g.fillRect(0, h * 0.9, w, h * 0.1 + 1); }
  };
};
