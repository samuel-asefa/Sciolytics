import { WHITE, css, glow, lerp, mix, rng, vGrad, wrap, type Env, type Layer, type RGB, type Scene } from './core';

interface CloudTone { light: RGB; mid: RGB; shade: RGB }

/** x, y, radius, and how far the lit passes spread (fillers spread further so they leave no seams) */
type Puff = [number, number, number, number];

/** A cumulus painted in rows of billows, each row lit from the upper left, its base dissolving. */
export function cloud(env: Env, W: number, seed: number, c: CloudTone, fade = 0.26): Layer {
  const H = W * 0.62, r = rng(seed), base = H * 0.9;
  // heap profile: one main tower, one or two shoulders
  const bumps = [{ x: lerp(0.38, 0.62, r()), s: 0.15, k: 1 }, { x: lerp(0.2, 0.34, r()), s: 0.12, k: lerp(0.3, 0.62, r()) }, { x: lerp(0.66, 0.82, r()), s: 0.12, k: lerp(0.25, 0.6, r()) }];
  const top = (x: number) => bumps.reduce((m, b) => Math.max(m, b.k * Math.exp(-(((x - b.x) / b.s) ** 2))), 0.16 * Math.sin(Math.PI * Math.max(0, Math.min(1, x))));
  const ROWS = 4;
  const rows = Array.from({ length: ROWS }, (_, row) => {
    const q = row / (ROWS - 1), out: Puff[] = [], n = Math.round(lerp(13, 20, q));
    for (let i = 0; i <= n; i++) {
      const x = lerp(0.1, 0.9, (i + (r() - 0.5) * 0.7) / n), tall = top(x) * lerp(1, 0.12, q ** 0.8);
      if (row < ROWS - 1 && tall < 0.1) continue;
      const rad = W * lerp(0.082, 0.05, q) * lerp(0.62, 1.2, r()) * lerp(0.7, 1.12, top(x));
      const crest = base - tall * (H * 0.74) - W * 0.012;
      // fill the column under the crest so the heap is solid
      for (let y = crest; y < base - rad * 0.3; y += rad * 0.95) out.push([x * W + (y > crest ? (r() - 0.5) * rad * 0.5 : 0), y, rad * (y === crest ? 1 : 1.04), y === crest ? 1 : 1.24]);
      out.push([x * W, base - rad * 0.42, rad, 1.24]);
    }
    return out;
  });
  const disc = (g: CanvasRenderingContext2D, list: Puff[], dx: number, dy: number, k: number) => { g.beginPath(); list.forEach(([x, y, q, inner]) => { const R = q * (k === 1 ? 1 : k * inner); g.moveTo(x + dx * q + R, y + dy * q); g.arc(x + dx * q, y + dy * q, R, 0, Math.PI * 2); }); g.fill(); };
  const painted = rows.map((list, row) => env.layer(W, H, g => {
    const q = row / (ROWS - 1);
    g.fillStyle = css(mix(c.shade, c.mid, 0.15 + q * 0.2)); disc(g, list, 0, 0, 1);
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = css(mix(c.mid, c.shade, 0.4)); disc(g, list, -0.05, -0.09, 0.96);
    g.fillStyle = css(c.mid); disc(g, list, -0.1, -0.17, 0.91);
    g.fillStyle = css(mix(c.light, c.mid, 0.35)); disc(g, list, -0.15, -0.25, 0.86);
    g.fillStyle = css(c.light); disc(g, list, -0.2, -0.34, 0.8);
    g.fillStyle = vGrad(g, H * 0.3, base, [[0, css(c.shade, 0)], [0.55, css(c.shade, 0.1)], [1, css(c.shade, 0.5)]]); g.fillRect(0, 0, W, H);
  }));
  return env.layer(W, H, g => {
    painted.forEach(l => g.drawImage(l.img, 0, 0, W, H));
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = vGrad(g, base - H * fade, base, [[0, 'rgba(0,0,0,0)'], [0.55, 'rgba(0,0,0,0.55)'], [1, 'rgba(0,0,0,1)']]);
    g.fillRect(0, base - H * fade, W, H);
  });
}

export function cloudTone(env: Env, near: number): CloudTone {
  const { pal, tone } = env;
  if (pal.dark) {
    const body = mix(pal.deep, pal.bright, 0.32);
    return { light: tone(mix(body, WHITE, 0.16 + near * 0.12), 0.82), mid: tone(body, 0.72), shade: tone(mix(pal.deep, pal.canvas, 0.35), 0.8) };
  }
  const top = mix(pal.canvas, WHITE, 0.7);
  return { light: top, mid: mix(top, env.tone(pal.bright, 1), 0.13 + (1 - near) * 0.07), shade: mix(top, env.tone(mix(pal.bright, pal.primary, 0.22), 1), 0.42) };
}

/** Open sky: slanting light, three depths of drifting cumulus, melting into the page. */
export const sky: Scene = env => {
  const { w, h, pal, rand, tone, mode } = env;
  const end = mode === 'page' ? Math.min(h, 620) : h;
  const small = Math.min(1, Math.max(0.42, w / 1300));

  const back = env.layer(w, h, g => {
    if (pal.dark) {
      const top = mix(pal.deep, [7, 11, 34], 0.42);
      g.fillStyle = vGrad(g, 0, end, [[0, css(tone(top, 1))], [0.5, css(tone(mix(top, pal.bright, 0.14), 0.72))], [1, css(pal.canvas)]]);
    } else {
      const top = mix(pal.bright, pal.primary, 0.14);
      g.fillStyle = vGrad(g, 0, end, [[0, css(tone(top, 0.72))], [0.34, css(tone(pal.bright, 0.44))], [0.7, css(tone(pal.bright, 0.15))], [1, css(pal.canvas)]]);
    }
    g.fillRect(0, 0, w, end);
    // warm light in the corner the beams come from
    glow(g, w * 0.86, -end * 0.06, Math.max(w * 0.42, 260), pal.dark ? mix(pal.bright, WHITE, 0.4) : mix([255, 240, 200], WHITE, 0.2), pal.dark ? 0.13 : mode === 'page' ? 0.4 : 0.72);
  });

  // Beams: nested wedges give each one a soft edge
  const beams = Array.from({ length: 6 }, (_, i) => ({
    a: 2.02 + i * 0.165 + rand() * 0.05,
    s: 0.032 + rand() * 0.05,
    phase: rand() * 6.3,
    len: Math.hypot(w, end) * lerp(0.75, 1.1, rand()),
  }));
  const beamTone: RGB = pal.dark ? mix(pal.bright, WHITE, 0.35) : WHITE;
  const beamPower = pal.dark ? 0.02 : mode === 'page' ? 0.05 : 0.075;

  const stars = pal.dark ? Array.from({ length: Math.round((w * end) / 7600) }, () => ({ x: rand() * w, y: rand() ** 1.4 * end * 0.8, r: 0.4 + rand() ** 3 * 1.3, p: rand() * 6.3 })) : [];

  const kinds = [
    { n: 4, W: 230, y: [0.1, 0.42], v: 2.2, near: 0 },
    { n: 3, W: 430, y: [0.2, 0.6], v: 4.2, near: 0.5 },
    { n: 3, W: 760, y: [0.62, 0.88], v: 7, near: 1 },
  ];
  const clouds = kinds.flatMap(k => Array.from({ length: k.n }, (_, i) => {
    const W = k.W * small * lerp(0.8, 1.2, rand());
    return { img: cloud(env, W, Math.floor(rand() * 1e9), cloudTone(env, k.near)), x: ((i + rand() * 0.7) / k.n) * (w + W), y: lerp(k.y[0], k.y[1], rand()) * end - W * 0.4, v: k.v * lerp(0.8, 1.2, rand()), W };
  }));

  const veil = mode === 'thumb' ? 0 : end * 0.36;
  return (g, t) => {
    g.drawImage(back.img, 0, 0, w, h);
    stars.forEach(s => {
      g.globalAlpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.9 + s.p));
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.3); g.fill();
    });
    g.globalAlpha = 1;
    const ox = w * 0.9, oy = -end * 0.24;
    beams.forEach(b => {
      const a = b.a + Math.sin(t * 0.07 + b.phase) * 0.03;
      const power = beamPower * (0.7 + 0.3 * Math.sin(t * 0.19 + b.phase));
      const l = g.createRadialGradient(ox, oy, end * 0.1, ox, oy, b.len);
      l.addColorStop(0, css(beamTone, power)); l.addColorStop(0.6, css(beamTone, power * 0.55)); l.addColorStop(1, css(beamTone, 0));
      g.fillStyle = l;
      for (let i = 1; i <= 5; i++) {
        const s = (b.s * i) / 5;
        g.beginPath(); g.moveTo(ox, oy);
        g.lineTo(ox + Math.cos(a - s) * b.len, oy + Math.sin(a - s) * b.len);
        g.lineTo(ox + Math.cos(a + s) * b.len, oy + Math.sin(a + s) * b.len);
        g.closePath(); g.fill();
      }
    });
    clouds.forEach(c => g.drawImage(c.img.img, wrap(c.x + t * c.v, w + c.W) - c.W, c.y + Math.sin(t * 0.12 + c.x) * 3, c.img.w, c.img.h));
    if (veil) {
      g.fillStyle = vGrad(g, end - veil, end, [[0, css(pal.canvas, 0)], [0.55, css(pal.canvas, 0.7)], [1, css(pal.canvas)]]);
      g.fillRect(0, end - veil, w, veil + 1);
      if (end < h) { g.fillStyle = css(pal.canvas); g.fillRect(0, end, w, h - end); }
    }
  };
};
