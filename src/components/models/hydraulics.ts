import type { Group } from 'three';
import { COLORS as C, clamp01, ease, lerp } from './kit';
import type { ModelBuilder, V3 } from './types';

const model: ModelBuilder = () => ({
  about: 'The table, tape, batteries and goal box use the sizes in the rules. The arm is only an example.',
  reach: 62,
  controls: [
    { kind: 'pick', id: 'angle', label: 'Tournament', value: '45', options: [{ id: '45', label: 'Regionals and State' }, { id: '60', label: 'Nationals' }] },
  ],
  views: [
    { id: 'all', label: 'Overview', from: [50, 74, 96], to: [0, 2, 0] },
    { id: 'top', label: 'From above', from: [0, 158, 2], to: [0, 0, 2] },
    { id: 'goal', label: 'Goal box', from: [52, 38, 12], to: [8, 2, -16] },
    { id: 'syringes', label: 'Controls', from: [40, 40, 96], to: [2, 6, 40] },
  ],
  build(k, s) {
    const half = (Number(s.angle) / 2) * Math.PI / 180;
    const sin = Math.sin(half), cos = Math.cos(half);
    k.ground(500, -3);
    k.box([82, 3, 106], C.white, [0, -1.5, 6], { r: 0.6, rough: 0.55 });

    // Tape: device box behind, wedge in front, start on the left and finish on the right
    const strip = (a: V3, b: V3, color: string) => {
      const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
      k.tape(2.54, len, color, [(a[0] + b[0]) / 2, 0.06, (a[2] + b[2]) / 2], { rot: [0, 0, 0] }).rotation.z = Math.atan2(b[0] - a[0], b[2] - a[2]);
    };
    const e = 13.77;
    strip([-e, 0, 0], [e, 0, 0], C.tape); strip([-e, 0, 25.4], [e, 0, 25.4], C.tape); strip([-e, 0, 0], [-e, 0, 25.4], C.tape); strip([e, 0, 0], [e, 0, 25.4], C.tape);
    const start = (r: number): V3 => [-sin * r, 0, -cos * r], finish = (r: number, out = 0): V3 => [sin * r + cos * out, 0, -cos * r + sin * out];
    const wedge = k.slab([[0, 0], [-sin * 34, cos * 34], [0, 36.4], [sin * 34, cos * 34]], 0.04, C.yellow, [0, 0.03, 0], { opacity: 0.22, shadow: false });
    wedge.rotation.x = -Math.PI / 2;
    strip(start(1), start(34), C.green); strip(finish(1), finish(34), C.red);
    const goal = k.slab([[10, 0], [20, 0], [20, 10], [10, 10]].map(([r, o]): [number, number] => { const p = finish(r, o); return [p[0], -p[2]]; }), 0.05, k.accent, [0, 0.08, 0], { opacity: 0.4, shadow: false });
    goal.rotation.x = -Math.PI / 2;
    strip(finish(10), finish(10, 10), k.accent); strip(finish(20), finish(20, 10), k.accent); strip(finish(9, 10), finish(21, 10), k.accent);

    // Four 9 V batteries standing on the start line. The marked one must not move.
    const spots = [5.6, 12.4, 19.2, 26];
    const cells = spots.map((r, i) => {
      const b = k.group(start(r));
      b.rotation.y = -half;
      const fixed = i === 0;
      k.box([1.75, 3.4, 2.65], fixed ? C.dark : '#30343c', [0, 1.7, 0], { r: 0.2, parent: b }); k.box([1.76, 1.2, 2.66], fixed ? C.red : C.copper, [0, 3.9, 0], { r: 0.2, parent: b });
      for (const z of [-0.6, 0.6]) k.cyl(0.32, 0.4, C.metal, [0, 4.65, z], { parent: b, metal: 0.8 });
      if (fixed) k.box([1.82, 0.7, 2.72], C.yellow, [0, 1.6, 0], { r: 0.1, parent: b });
      return b;
    });

    // Arm: turning base, lifting boom and a second syringe that slides the reach out
    const pivot: V3 = [0, 0, 13];
    k.box([22, 1.6, 22], C.ply, [0, 0.8, pivot[2]], { r: 0.3 });
    const turret = k.group([pivot[0], 1.6, pivot[2]]);
    const t = { parent: turret };
    k.cyl(6, 1, C.steel, [0, 0.5, 0], { ...t, metal: 0.5 }); k.cyl(5.4, 1.4, C.woodDark, [0, 1.7, 0], t);
    for (const z of [-2.4, 2.4]) k.box([5, 11, 0.8], C.wood, [0, 7.6, z], { r: 0.3, ...t });
    const boom = k.group([0, 11.4, 0], turret);
    const b = { parent: boom };
    k.box([20, 2, 3], C.wood, [8, 0, 0], { r: 0.3, ...b });
    const slide = k.group([0, 0, 0], boom);
    k.box([18, 1.2, 1.6], C.woodDark, [12, 0, 0], { r: 0.2, parent: slide });
    k.box([1.4, 12.4, 1.4], C.woodDark, [20.6, -5.4, 0], { r: 0.2, parent: slide });
    k.box([1.6, 4.6, 6.4], k.accent, [20.6, -8.6, 0], { r: 0.5, parent: slide });
    for (const z of [-3, 3]) k.box([4.4, 3, 0.8], k.accent, [21.9, -8.8, z], { r: 0.35, parent: slide });

    const syringe = (at: V3, rot: V3, fluid: string, out: number, parent: Group = k.root) => {
      const y = k.group(at, parent); y.rotation.set(...rot);
      const o = { parent: y };
      k.cyl(1, 9, C.clear, [0, 0, 0], { axis: 'x', opacity: 0.4, ...o }); k.cyl(0.86, 9 - out - 0.4, fluid, [0, 0, 0], { axis: 'x', opacity: 0.85, ...o }).position.x = 4.5 - (9 - out) / 2;
      k.cyl(0.3, 1.6, C.white, [5.2, 0, 0], { axis: 'x', ...o }); k.box([0.4, 2.8, 1.6], C.white, [-4.6, 0, 0], { r: 0.1, ...o });
      const p = k.group([0, 0, 0], y);
      k.cyl(0.9, 0.7, C.dark, [-4.5 + out, 0, 0], { axis: 'x', parent: p }); k.cyl(0.4, 9, C.white, [-9 + out, 0, 0], { axis: 'x', parent: p }); k.cyl(1.2, 0.4, C.white, [-13.5 + out, 0, 0], { axis: 'x', parent: p });
      return p;
    };
    syringe([4, 2.8, 0], [0, 0, 0], C.blue, 5, boom);
    syringe([5.4, 4.8, 3.9], [0, 0, 0.62], C.red, 4, turret);
    const base: V3[] = [[-9, 8, 42], [0, 8, 44], [9, 8, 42]];
    const hands = base.map(([x, , z], i) => syringe([x, 2.4, z], [0, Math.PI / 2, 0], [C.green, C.red, C.blue][i], 2 + i));
    k.box([30, 1, 12], C.ply, [0, 0.5, 45], { r: 0.3 });
    const tubes: [V3[], string][] = [
      [[[-9, 2.4, 36.4], [-12, 1.4, 31], [-15.4, 1, 26], [-10, 3, 20], [-5, 3.4, 16]], C.green],
      [[[0, 2.4, 38.4], [1, 1.4, 33], [-1, 2, 28], [4, 5, 22], [7, 5, 17]], C.red],
      [[[9, 2.4, 36.4], [13, 1.2, 31], [15.6, 2, 24], [10, 12, 19], [3, 15.6, 14.6]], C.blue],
    ];
    tubes.forEach(([p, color]) => k.tube(p, 0.34, color, { opacity: 0.8 }));

    // The arm carries the second battery round to the goal box
    const cell = 1, r0 = spots[cell];
    const a = start(r0), z = finish(15, 5);
    const polar = (p: V3) => ({ ang: Math.atan2(-(p[2] - pivot[2]), p[0] - pivot[0]), rad: Math.hypot(p[0] - pivot[0], p[2] - pivot[2]) });
    const A = polar(a), Z = polar(z);
    const pose = (u: number, lift = 0) => {
      const ang = lerp(A.ang, Z.ang, u), rad = lerp(A.rad, Z.rad, u);
      turret.rotation.y = ang;
      slide.position.x = rad - 23.4;
      boom.rotation.z = lift;
      return [pivot[0] + Math.cos(ang) * rad, 0, pivot[2] - Math.sin(ang) * rad] as V3;
    };
    const frame = (time: number) => {
      const u = ease(clamp01((time - 0.5) / 3.2)), lift = time <= 0 ? 0.3 : lerp(0.3, 0, ease(clamp01(time / 0.5))) + 0.3 * ease(clamp01((time - 3.9) / 0.6));
      const p = pose(u, lift);
      cells[cell].position.set(p[0], 0, p[2]);
      cells[cell].rotation.y = -half + (lerp(A.ang, Z.ang, u) - A.ang);
      hands[0].position.x = u * 3; hands[1].position.x = (0.3 - lift) * 6; hands[2].position.x = u * 1.6;
    };
    frame(0);

    const near = start(3), far = start(30), mid = (p: V3, y: number): V3 => [p[0], y, p[2]];
    return {
      parts: [
        { id: 'fixed', name: 'The battery you can’t touch', text: 'One of the four is marked with tape. Disturbing it costs 7 points.', ref: '4.b', at: mid(start(spots[0]), 5.4), look: [[-34, 34, 22], [-4, 2, -8]] },
        { id: 'move', name: 'Three to move', text: 'Push them across the finish line. Each is worth 3 points, plus 2 if it’s still upright.', ref: '6.d', at: mid(start(spots[2]), 5.4) },
        { id: 'goal', name: 'Goal box', text: '10.0 × 10.0 cm. A battery fully inside earns 2 more points.', ref: '4.a.v', at: mid(finish(17, 7.4), 0.6), look: [[52, 38, 12], [8, 2, -16]] },
        { id: 'arm', name: 'Your device', text: 'Its base stays inside the 25.0 cm box. Height isn’t limited.', ref: '3.c', at: [0, 14.6, 13] },
        { id: 'control', name: 'Control syringes', text: 'The only thing you can touch during the run. Fill them with water or air before impound.', ref: '5.II.d', at: [9, 3.8, 45], look: [[40, 40, 96], [2, 6, 40]] },
        { id: 'tube', name: 'Tubing', text: 'Flexible, and the only link between you and the device. Any leak ends the run.', ref: '3.b.iv', at: [-15.4, 1.6, 27] },
      ],
      dims: [
        { a: [-12.5, 0, 25.4], b: [12.5, 0, 25.4], text: '25.0 cm', push: [0, 0, 4] },
        { a: [12.5, 0, 0], b: [12.5, 0, 25], text: '25.0 cm', push: [6, 0, 0] },
        { a: finish(10, 10), b: finish(20, 10), text: '10.0 cm', push: [cos * 4, 0, sin * 4] },
        { a: near, b: far, text: '3.0 to 30.0 cm', push: [-cos * 6, 0, -sin * 6] },
        { a: start(33), b: finish(33), text: `${s.angle}° wedge`, push: [0, 0, -5] },
      ],
      play: { label: 'Move a battery', seconds: 4.6, frame },
    };
  },
});
export default model;
