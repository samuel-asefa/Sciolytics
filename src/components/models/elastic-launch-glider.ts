import { CircleGeometry, CylinderGeometry } from 'three';
import { COLORS as C, clamp01, ease } from './kit';
import type { ModelBuilder, V3 } from './types';

/** The nose test sits on its own stand to the right, at true size */
const TEST: V3 = [46, 14, 0];
const HOLD: V3 = [-6, 30, 0];

const model: ModelBuilder = () => ({
  about: 'The measurement box, lip balm cap and handle limit use the sizes in the rules. The glider is only an example.',
  reach: 90,
  controls: [
    { kind: 'pick', id: 'nose', label: 'Nose', value: 'round', options: [{ id: 'round', label: 'Blunt' }, { id: 'sharp', label: 'Too pointed' }] },
    { kind: 'pick', id: 'box', label: 'Measurement box', value: 'on', options: [{ id: 'on', label: 'Show' }, { id: 'off', label: 'Hide' }] },
  ],
  views: [
    { id: 'all', label: 'Overview', from: [62, 66, 132], to: [10, 20, 0] },
    { id: 'glider', label: 'Glider', from: [44, 58, 58], to: [-6, 28, 0] },
    { id: 'nose', label: 'Nose test', from: [47.6, 16, 8.4], to: [46, 14, 0] },
    { id: 'handle', label: 'Handle', from: [-20, 34, 86], to: [-52, 18, 14] },
    { id: 'top', label: 'From above', from: [-6, 165, 0.1], to: [-6, 20, 0] },
  ],
  build(k, s) {
    const sharp = s.nose === 'sharp';
    k.ground(1200);

    // Glider: balsa body, curved wing, tail
    const ship = k.group(HOLD);
    const g = { parent: ship };
    const wood = C.wood;
    k.box([26, 0.75, 0.5], wood, [0, 0, 0], { r: 0.1, ...g });
    k.slab([[0, 0], [3.4, 0.7], [3.4, -0.7], [0, -0.7]], 0.42, wood, [9.6, -0.4, 0], g);
    const tipX = 13;
    if (sharp) k.rod([tipX, 0, 0], [tipX + 1.9, 0, 0], 0.16, wood, g); else k.ball(0.72, C.dark, [tipX + 0.35, 0, 0], g);
    k.ball(0.55, C.dark, [tipX - 1.4, -0.5, 0], g);
    const half = 21;
    for (const side of [-1, 1]) {
      // Wing panel with a rounded tip, tilted up a little at the root
      const panel = k.group([2.6, 0.5, 0], ship);
      panel.rotation.x = -side * 0.17;
      const pts: [number, number][] = [[3.4, 0], [3.4, 11], [2.9, 15.4], [1.4, 19], [-0.6, half], [-2.4, 19.6], [-3.2, 15], [-3.4, 9], [-3.4, 0]];
      k.slab(pts.map(([x, z]) => [x, z * side]), 0.22, '#ead2a4', [0, 0, 0], { parent: panel, rot: [Math.PI / 2, 0, 0], bevel: 0.05 });
      k.rod([3.1, 0.06, 0], [2.6, 0.06, side * 15], 0.12, C.woodDark, { parent: panel, shadow: false });
      const tail = k.group([-11.2, 0.45, 0], ship);
      k.slab([[1.8, 0], [1.6, 5.4 * side], [0.4, 7 * side], [-1.4, 6.4 * side], [-1.8, 0]], 0.18, '#ead2a4', [0, 0, 0], { parent: tail, rot: [Math.PI / 2, 0, 0] });
    }
    k.slab([[-13, 0.4], [-9.6, 0.4], [-10.4, 3.4], [-11.6, 5.3], [-13, 5.4]], 0.2, k.accent, [0, 0, 0], g);
    k.rod([4.6, -0.3, 0], [3.8, -1.5, 0], 0.16, C.steel, { metal: 0.8, ...g });

    // Wire outline of the largest allowed box, turned so the wings run along its long side
    if (s.box === 'on') k.frame([32, 24, 47], [HOLD[0], 28, 0], k.accent, 0.22);
    k.cyl(0.4, 28, C.steel, [HOLD[0], 14, 0], { metal: 0.6 }); k.cyl(6, 0.8, C.dark, [HOLD[0], 0.4, 0]);

    // Launch handle with an elastic loop
    const handle = k.group([-52, 20, 16]);
    handle.rotation.set(0, 0.5, 0.5);
    k.rod([-17, 0, 0], [17, 0, 0], 0.8, C.woodDark, { parent: handle });
    k.rod([-17, 0, 0], [-6, 0, 0], 1.25, k.accent, { parent: handle });
    k.cyl(1.15, 1, C.steel, [16.4, 0, 0], { axis: 'x', parent: handle, metal: 0.6 });
    k.tube([[16.6, 0.9, 0], [10, 2.2, 0.9], [2, 2.6, 0.2], [-1, 3.3, -0.4], [2, 3.6, -0.7], [10, 2.8, -0.7], [16.6, 1, -0.2]], 0.2, C.orange, { parent: handle });
    k.cyl(0.5, 14, C.steel, [-52, 7, 16], { metal: 0.6 }); k.cyl(6, 0.8, C.dark, [-52, 0.4, 16]); k.box([3, 6, 3], C.dark, [-52, 16, 16], { r: 0.5 });

    // Nose test: half a lip balm cap over the nose, drawn at true size
    const [tx, ty] = TEST;
    const deep = 1.57, r = 1.37 / 2;
    k.cyl(4, 0.8, C.dark, [tx - 2.4, 0.4, 0]); k.cyl(0.35, ty, C.steel, [tx - 2.4, ty / 2, 0], { metal: 0.6 });
    k.box([3.6, 0.75, 0.5], wood, [tx - 2.2, ty, 0], { r: 0.08 });
    // The cap stops where the nose is as wide as its mouth, or at its closed end
    const nr = 0.92;
    const inside = sharp ? deep : nr - Math.sqrt(nr ** 2 - r ** 2);
    const tip = tx + (sharp ? 1.6 : 0.5);
    if (sharp) k.rod([tx - 0.45, ty, 0], [tip, ty, 0], 0.16, wood); else k.ball(nr, C.dark, [tip - nr, ty, 0]);
    const mouth = tip - inside;
    const shell = (rad: number, color: string, opacity: number) => { const m = k.mesh(new CylinderGeometry(rad, rad, deep, 40, 1, true, Math.PI / 2, Math.PI), color, [mouth + deep / 2, ty, 0], { opacity, shadow: false }); m.rotation.set(0, 0, -Math.PI / 2); m.material.side = 2; };
    shell(r, sharp ? C.red : C.green, 0.6); shell(r + 0.09, C.white, 0.75);
    const end = k.mesh(new CircleGeometry(r + 0.09, 40, Math.PI / 2, Math.PI), sharp ? C.red : C.white, [mouth + deep + 0.01, ty, 0], { opacity: 0.9, shadow: false });
    end.rotation.y = -Math.PI / 2; end.material.side = 2;

    const fly = (t: number) => {
      if (t <= 0) { ship.position.set(...HOLD); ship.rotation.set(0, 0, 0); return; }
      const up = clamp01(t / 0.9), p = clamp01((t - 0.9) / 6.6);
      const a = Math.max(0, t - 0.9) * 1.1, R = 60;
      if (up < 1) { const e = 1 - (1 - up) ** 2; ship.position.set(HOLD[0] + e * 30, HOLD[1] + e * 92, 0); ship.rotation.set(0, 0, 1.15 * (1 - ease(up)) + 0.02); return; }
      ship.position.set(HOLD[0] + 30 + Math.sin(a) * R, HOLD[1] + 92 - p * 108, -(1 - Math.cos(a)) * R);
      ship.rotation.set(0.32, a, -0.06, 'YXZ');
    };

    return {
      parts: [
        { id: 'nose', name: 'Nose', text: sharp ? 'This one fails. It reaches the closed end of the cap.' : 'This one passes. Inside a lip balm cap, it doesn’t reach the closed end.', ref: '3.b', at: [tip - 0.1, ty + (sharp ? 0.1 : 0.2), 0.7], look: [[47.6, 16, 8.4], [46, 14, 0]] },
        { id: 'glider', name: 'Glider', text: 'More than 3.5 g and less than 10.0 g for the whole flight. Any material except boron filament.', ref: '3.e', at: [HOLD[0] + 2, HOLD[1] + 1, 0] },
        { id: 'box', name: 'Measurement box', text: 'Your glider has to fit inside a box no bigger than this. Bring your own, without a lid.', ref: '3.d.i', at: [HOLD[0] + 16, 40, 23.5] },
        { id: 'handle', name: 'Launch handle', text: 'Under 1 m in any direction, not counting the elastic. One person holds it.', ref: '3.f', at: [-58, 17, 20], look: [[-20, 34, 86], [-52, 18, 14]] },
        { id: 'elastic', name: 'Elastic', text: 'Not metal. It stays on the handle and pushes the glider for the whole launch.', ref: '3.f', at: [-43, 28, 12] },
      ],
      dims: [
        ...(s.box === 'on' ? [
          { a: [HOLD[0] - 16, 16, 23.5] as V3, b: [HOLD[0] + 16, 16, 23.5] as V3, text: '32.0 cm', push: [0, -5, 0] as V3 },
          { a: [HOLD[0] + 16, 16, -23.5] as V3, b: [HOLD[0] + 16, 16, 23.5] as V3, text: '47.0 cm', push: [5, -5, 0] as V3 },
          { a: [HOLD[0] - 16, 16, 23.5] as V3, b: [HOLD[0] - 16, 40, 23.5] as V3, text: '24.0 cm', push: [-5, 0, 0] as V3 },
        ] : []),
        { a: [mouth, ty - r - 0.1, 0], b: [mouth + deep, ty - r - 0.1, 0], text: '1.57 cm deep', push: [0, -0.8, 0] },
        { a: [mouth + deep, ty - r, 0], b: [mouth + deep, ty + r, 0], text: '1.37 cm', push: [0.7, 0, 0] },
      ],
      play: { label: 'Launch', seconds: 7.5, view: 'all', frame: fly },
    };
  },
});
export default model;
