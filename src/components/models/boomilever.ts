import { TorusGeometry } from 'three';
import { COLORS as C, lerp } from './kit';
import type { ModelBuilder, V3 } from './types';

const BOLT = 78;

const model: ModelBuilder = ({ division }) => {
  const base = division === 'B' ? 20 : 15, bonus = division === 'B' ? 15 : 10, extra = division === 'B' ? 5000 : 7500;
  return {
    about: 'The wall, bolt, loading block and lines use the sizes in the rules. The wooden arm is only an example of one that fits them, so design your own.',
    reach: 60,
    controls: [
      { kind: 'pick', id: 'option', label: 'Lowest contact', value: 'base', options: [{ id: 'base', label: `${base} cm line` }, { id: 'bonus', label: `${bonus} cm, for the bonus` }] },
      { kind: 'slide', id: 'reach', label: 'Load distance', min: 40, max: 45, step: 0.5, value: 42, show: v => `${v.toFixed(1)} cm` },
      { kind: 'slide', id: 'load', label: 'Load held', min: 1.5, max: 15, step: 0.5, value: 10, show: v => `${v.toFixed(1)} kg` },
      { kind: 'slide', id: 'mass', label: 'Structure mass', min: 4, max: 40, step: 1, value: 14, show: v => `${v} g` },
    ],
    views: [
      { id: 'all', label: 'Overview', from: [104, 96, 146], to: [26, 43, 0] },
      { id: 'side', label: 'Side', from: [26, 46, 196], to: [26, 43, 0] },
      { id: 'wall', label: 'Test wall', from: [92, 76, 26], to: [0, 66, 0] },
      { id: 'top', label: 'From above', from: [22, 190, 0.1], to: [22, 60, 0] },
      { id: 'block', label: 'Loading block', from: [66, 90, 30], to: [42, 74, 0] },
    ],
    build(k, s) {
      const L = Number(s.reach), kg = Number(s.load), wantsBonus = s.option === 'bonus';
      const lowest = wantsBonus ? bonus : base;
      const inside = division === 'B';
      k.ground(420);

      // Test wall and the stand that holds it
      k.box([2, 36, 46], C.ply, [-1, BOLT - 13, 0], { r: 0.4 });
      for (const z of [-19, 19]) { k.box([5, 84, 4], C.woodDark, [-4.5, 42, z], { r: 0.3 }); k.box([40, 4, 4], C.woodDark, [-6, 2, z], { r: 0.3 }); }
      const line = (y: number, z: number, h: number, d: number, color: string = C.dark) => k.box([0.06, h, d], color, [0.03, y, z], { shadow: false });
      line(BOLT, 0, 0.12, 46); line(BOLT - 13, 0, 36, 0.12);
      for (const d of [10, 15, 20]) line(BOLT - d, 0, d === lowest ? 0.5 : 0.24, 46, d === lowest ? C.red : C.dark);
      for (const z of [-4, 4]) line(BOLT - 13, z, 36, 0.24, C.tape);

      // Where the structure may touch
      const top = BOLT + 5, low = BOLT - lowest, mid = (top + low) / 2, h = top - low;
      if (inside) k.zone([0.12, h, 8], C.green, [0.1, mid, 0], { opacity: 0.34 });
      else for (const z of [-13.5, 13.5]) k.zone([0.12, h, 19], C.green, [0.1, mid, z], { opacity: 0.34 });

      // Bolt, nut and washer
      k.rod([-4, BOLT, 0], [3.4, BOLT, 0], 0.32, C.metal, { metal: 0.9, rough: 0.3 });
      k.cyl(0.95, 0.23, C.metal, [0.15, BOLT, 0], { axis: 'x', metal: 0.9, rough: 0.35 });
      k.cyl(0.56, 0.58, C.steel, [0.55, BOLT, 0], { axis: 'x', seg: 6, metal: 0.9, rough: 0.35 });
      k.cyl(0.85, 0.5, C.steel, [3.25, BOLT, 0], { axis: 'x', seg: 28, metal: 0.9, rough: 0.35 });

      // Example arm: two top members in tension, two lower ones in compression, sticks between them
      const drop = (kg / 15) * 1.8;
      const tip = BOLT + 1.5 - drop;
      const foot: V3 = [0.35, low + 1.4, inside ? 3.1 : 6.2];
      const wood = C.wood;
      k.box([0.8, 4.6, 4.4], wood, [2.1, BOLT + 0.4, 0], { r: 0.12 });
      const sides = [-1, 1].map(z => {
        const a: V3 = [2.1, BOLT + 1.3, z * 1.9], b: V3 = [L + 2.6, tip, z * 1.9];
        const c: V3 = [foot[0], foot[1], z * foot[2]], d: V3 = [L + 2.2, tip - 0.5, z * 1.6];
        k.stick(a, b, 0.55, wood); k.stick(c, d, 0.75, wood);
        const on = (p: V3, q: V3, t: number): V3 => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
        const n = 5;
        for (let i = 1; i <= n; i++) {
          k.stick(on(a, b, i / (n + 1)), on(c, d, i / (n + 1)), 0.3, wood);
          k.stick(on(a, b, (i - 1) / (n + 1)), on(c, d, i / (n + 1)), 0.26, wood);
        }
        return { a, b, c, d, on };
      });
      for (let i = 0; i <= 5; i++) {
        const t = i / 6;
        if (i) k.stick(sides[0].on(sides[0].a, sides[0].b, t), sides[1].on(sides[1].a, sides[1].b, t), 0.26, wood);
        k.stick(sides[0].on(sides[0].c, sides[0].d, t), sides[1].on(sides[1].c, sides[1].d, t), 0.32, wood);
        if (i < 5) k.stick(sides[0].on(sides[0].c, sides[0].d, t), sides[1].on(sides[1].c, sides[1].d, (i + 1) / 6), 0.24, wood);
      }

      // Loading block, eyebolt, chain and bucket
      const bottom = tip + 0.28;
      const metal = { metal: 0.85, rough: 0.35 };
      k.box([5, 2, 5], C.woodDark, [L, bottom + 1, 0], { r: 0.15 });
      k.rod([L, bottom - 2.6, 0], [L, bottom + 4.2, 0], 0.32, C.metal, metal);
      k.box([2.6, 0.9, 0.5], C.metal, [L, bottom + 2.6, 0], { r: 0.2, ...metal });
      const ring = (y: number, r: number, t: number, turn: number) => k.mesh(new TorusGeometry(r, t, 10, 28), C.metal, [L, y, 0], { rot: [0, turn, 0], ...metal });
      ring(bottom - 3.6, 1, 0.3, 0);
      const chainTop = bottom - 5;
      const rim = 40;
      for (let i = 0, y = chainTop; y > rim + 12.4; i++, y -= 1.7) { const m = ring(y, 0.8, 0.2, i % 2 ? 0 : Math.PI / 2); m.scale.y = 1.35; }
      k.tube([[L, rim + 12.6, 0], [L + 1, rim + 11.4, 0], [L, rim + 10.4, 0], [L - 1, rim + 9.4, 0], [L, rim + 8.4, 0]], 0.26, C.metal, metal);
      k.tube([[L, rim - 2, -14.8], [L, rim + 6, -9.6], [L, rim + 8.6, 0], [L, rim + 6, 9.6], [L, rim - 2, 14.8]], 0.25, C.metal, metal);
      k.spin([[0.01, 3.4], [12.8, 3.4], [13.2, 4], [14.6, rim - 3], [15.2, rim - 3], [15.2, rim], [14.6, rim], [14.2, rim - 1]], C.white, [L, 0, 0], { opacity: 0.46, rough: 0.35 });
      const sand = Math.max(0, kg - 1.5) * 1.25;
      if (sand > 0.2) k.cyl(12.9, sand, '#dcbf8a', [L, 4 + sand / 2, 0], { top: 12.9 + sand * 0.05, rough: 1 });

      // Stabilizing sticks touch the bucket with a springy tip
      for (const z of [-7, 7]) {
        const a: V3 = [L + 15, 14, z], b: V3 = [L + 24, 15.5, z * 1.35], e: V3 = [L + 66, 24, z * 3.1];
        k.rod(a, b, 0.45, C.steel, { metal: 0.6, rough: 0.4 }); k.ball(0.9, C.white, a); k.rod(b, e, 0.64, C.woodDark);
      }

      const grams = kg * 1000 + (wantsBonus && kg >= 15 ? extra : 0);
      return {
        parts: [
          { id: 'bolt', name: 'Mounting bolt', text: 'A 1/4 in. bolt set 5 cm below the top of the wall, with 3.0 cm between the wall and its head. You can’t adjust it.', ref: '6.b.v', at: [3.6, BOLT, 0], look: [[30, 92, 26], [2, BOLT, 0]] },
          { id: 'zone', name: 'Where it may touch', text: inside ? `Only in the green strip: between the two vertical lines and above the ${lowest} cm line.` : `Only in the green areas: outside the two vertical lines and above the ${lowest} cm line.`, ref: '3.f', at: [0.3, low + 3, inside ? -3 : 14], look: [[70, 78, 40], [0, 68, 0]] },
          { id: 'block', name: 'Loading block', text: '5 × 5 cm and about 2 cm tall. Its bottom has to start above the center of the bolt.', ref: '3.g', at: [L + 2.5, bottom + 1, 2.5], look: [[L + 26, 92, 30], [L, 76, 0]] },
          { id: 'arm', name: 'Your boomilever', text: 'One piece, made of wood and glue only. Any stick size is fine.', ref: '3.a–b', at: [L * 0.45, BOLT - 2, 2.4], look: [[50, 96, 62], [20, 72, 0]] },
          { id: 'chain', name: 'Chain and hook', text: `Has to hang 40 to 45 cm from the wall and within 2.5 cm of its center line.`, ref: '3.e', at: [L, 60, 0] },
          { id: 'bucket', name: 'Bucket of sand', text: 'A five-gallon bucket. The whole loading assembly weighs 1,500 g at most and counts toward your load.', ref: '6.c', at: [L, 30, 14.6], look: [[104, 58, 92], [L, 30, 0]] },
          { id: 'sticks', name: 'Stabilizing sticks', text: 'Use only the tips to steady the bucket. Never lift or push with them.', ref: '4.c.iv', at: [L + 40, 19, 14] },
        ],
        dims: [
          { a: [0, BOLT, 0], b: [L, BOLT, 0], text: `${L.toFixed(1)} cm`, push: [0, 11, 0] },
          { a: [0.1, BOLT, -23], b: [0.1, low, -23], text: `${lowest} cm`, push: [0, 0, -5] },
          { a: [0.1, BOLT - 31 + 2, 0], b: [0.1, BOLT - 31 + 2, 4], text: '4.0 cm', push: [0, -4, 0] },
          { a: [0.1, BOLT + 5, 23], b: [0.1, BOLT, 23], text: '5 cm', push: [0, 0, 4] },
          { a: [L + 2.5, bottom, 2.5], b: [L + 2.5, BOLT, 2.5], text: bottom >= BOLT ? `${(bottom - BOLT).toFixed(1)} cm above the bolt` : `${(BOLT - bottom).toFixed(1)} cm below`, push: [9, 0, 0] },
        ],
        readout: [{ label: 'Score', value: Math.round(grams / Number(s.mass)).toLocaleString('en-US') }],
      };
    },
  };
};
export default model;
