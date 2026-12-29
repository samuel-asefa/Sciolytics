import { COLORS as C, clamp01, ease, lerp } from './kit';
import type { ModelBuilder, V3 } from './types';

const CAN = 3.75;

/** The arc that starts on the center line, passes through the gap halfway and ends at the target. */
function arc(T: number, side: number) {
  if (Math.abs(side) < 0.5) return (t: number): { x: number; z: number; a: number } => ({ x: T * t, z: 0, a: 0 });
  const h = Math.abs(side), R = (T * T / 4 + h * h) / (2 * h), half = Math.asin(Math.min(1, T / 2 / R));
  return (t: number) => {
    const a = -half + 2 * half * t;
    return { x: T / 2 + R * Math.sin(a), z: -(R * Math.cos(a) - (R - h)), a: -a };
  };
}

const model: ModelBuilder = () => ({
  about: 'The track, wall, cans, backstop and egg rest use the sizes in the rules. The car and launcher are only an example. The run is sped up.',
  reach: 540,
  controls: [
    { kind: 'slide', id: 'target', label: 'Target distance', min: 7, max: 10, step: 0.25, value: 8, show: v => `${v.toFixed(2)} m` },
    { kind: 'slide', id: 'gap', label: 'Gap between the cans', min: 25, max: 100, step: 5, value: 60, show: v => `${v.toFixed(1)} cm` },
  ],
  views: [
    { id: 'all', label: 'Whole track', from: [-430, 400, 560], to: [330, -50, -10] },
    { id: 'egg', label: 'Egg mount', from: [20, 22, 25], to: [-4, 8, 0] },
    { id: 'start', label: 'Launcher', from: [70, 90, 150], to: [-40, 36, 0] },
    { id: 'cans', label: 'Cans', from: [620, 150, 190], to: [400, 0, -60] },
    { id: 'wall', label: 'Wall', from: [540, 120, 210], to: [790, 10, 0] },
    { id: 'top', label: 'From above', from: [400, 1300, 0.1], to: [400, 0, 0] },
  ],
  build(k, s) {
    const T = Number(s.target) * 100, gap = Number(s.gap);
    k.ground(3000, -3);
    const len = T + 180;
    k.box([len, 3, 270], C.floor, [len / 2 - 125, -1.5, 0], { rough: 0.45 });
    for (let x = -110; x < T + 40; x += 60) k.tape(0.5, 270, '#cfbb98', [x, 0.05, 0]);
    for (const z of [-100, 100]) k.tape(T + 100, 2.5, C.white, [T / 2 - 50, 0.1, z]);
    k.tape(2.5, 60, C.green, [0, 0.14, 0]); k.tape(5, 2.5, C.dark, [0, 0.2, 0]);
    k.tape(2.5, 110, C.red, [T / 2, 0.14, -55]);
    for (let x = 24; x < T - 10; x += 26) k.tape(12, 0.7, C.steel, [x, 0.12, 0]);
    k.tape(5, 2.5, C.dark, [T, 0.2, 0]);
    k.box([4, 30, 110], C.ply, [T + 2, 15, 0], { r: 0.4 });
    for (const z of [-44, 44]) k.box([22, 3, 5], C.woodDark, [T + 14, 1.5, z], { r: 0.3 });

    // Cans: the supervisor sets the outside one, you set the inside one
    const outer = -(100 + CAN), inner = -(100 - gap) + CAN;
    for (const [z, color] of [[outer, C.red], [inner, k.accent]] as const) {
      k.cyl(CAN, 11, C.metal, [T / 2, 5.5, z], { metal: 0.8, rough: 0.3 });
      k.cyl(CAN + 0.06, 8.6, color, [T / 2, 5.5, z], { open: true });
    }

    // The car, with its origin at the tip of the egg
    const car = k.group();
    const g = { parent: car };
    k.box([34, 1.2, 9], C.wood, [-24, 5, 0], { r: 0.3, ...g });
    const wheels = [[-37, 8], [-37, -8], [-14, 8], [-14, -8]].map(([x, z]) => k.wheel(4.6, 0.8, [x, 4.6, z], car));
    for (const x of [-37, -14]) k.rod([x, 4.6, -8], [x, 4.6, 8], 0.32, C.steel, { metal: 0.8, ...g });
    k.cyl(1.4, 3, C.woodDark, [-37, 4.6, 0], { axis: 'z', ...g });
    k.rod([-30, 5.4, 2.6], [-20, 5.4, 2.6], 0.25, C.steel, { metal: 0.8, ...g });
    k.box([1.3, 5, 5], C.woodDark, [-6.6, 8.2, 0], { r: 0.1, ...g });
    k.box([5, 2.6, 3], C.wood, [-9.6, 6.2, 0], { r: 0.2, ...g });
    for (const z of [-1.15, 1.15]) k.rod([-6.6, 6.4, z], [-2.4, 6.4, z], 0.38, C.wood, g);
    // Egg: round end on the backstop, tip forward
    const egg = k.spin(Array.from({ length: 31 }, (_, i): [number, number] => { const t = i / 30, y = t * 5.9; return [Math.max(0.001, 2.2 * Math.sin(Math.PI * t) ** 0.86 * (1 - 0.13 * (t - 0.36))), y]; }), '#f7eee0', [-5.95, 8.95, 0], { rough: 0.5, ...g });
    egg.rotation.z = -Math.PI / 2;
    k.box([3, 0.12, 1.6], '#bcd9ea', [-4.6, 11.14, 0], { r: 0.05, opacity: 0.8, ...g });

    // Launcher: a falling mass pulls the car with a string over a pulley
    const tower = k.group([-58, 0, 0]);
    const w = { parent: tower };
    k.box([40, 1.6, 30], C.ply, [0, 0.8, 0], { r: 0.3, ...w });
    for (const z of [-9, 9]) k.box([2.6, 84, 2.6], C.woodDark, [0, 43, z], { r: 0.3, ...w });
    k.box([2.6, 2.6, 22], C.woodDark, [0, 85, 0], { r: 0.3, ...w });
    for (const z of [-9, 9]) k.stick([-16, 1.6, z], [0, 46, z], 1.8, C.woodDark, w);
    k.cyl(3, 1.2, C.steel, [0, 80.4, 0], { axis: 'z', metal: 0.7, ...w }); k.cyl(2.2, 1.2, C.steel, [12, 6.4, 0], { axis: 'z', metal: 0.7, ...w });
    k.box([13, 3.4, 13], C.foam, [3, 3.3, 0], { r: 1, rough: 1, ...w });
    const weight = k.group([3, 0, 0], tower);
    k.cyl(4, 9, C.steel, [0, 0, 0], { parent: weight, metal: 0.75, rough: 0.35 }); k.cyl(1, 2.4, C.steel, [0, 5.4, 0], { parent: weight, metal: 0.75 });
    const string = k.cyl(0.16, 1, C.white, [3, 40, 0], { ...w, shadow: false });
    k.tube([[2.6, 82, 0], [-1, 83.4, 0], [-3, 80, 0], [-2.4, 40, 0], [2, 8, 0], [12, 4.3, 0]], 0.16, C.white, { ...w, shadow: false });

    const drop = (t: number) => {
      const y = lerp(68, 9.8, ease(t) ** 1.2);
      weight.position.y = y;
      string.scale.y = 80 - y - 6; string.position.y = (80 + y + 6) / 2;
    };
    const path = arc(T - 1, 100 - gap / 2);
    const put = (t: number) => { const p = path(t); car.position.set(p.x, 0, p.z); car.rotation.y = -p.a; wheels.forEach(x => { x.rotation.z = -(t * T) / 4.6; }); };
    put(0); drop(0);
    // The planned path
    k.tube(Array.from({ length: 25 }, (_, i): V3 => { const p = path(i / 24); return [p.x, 0.5, p.z]; }), 0.7, k.accent, { opacity: 0.45, shadow: false });

    const rad = path(0).a;
    const on = (x: number, y: number, z: number): V3 => [x * Math.cos(rad) - z * Math.sin(rad), y, x * Math.sin(rad) + z * Math.cos(rad)];
    return {
      parts: [
        { id: 'egg', name: 'Raw egg', text: 'The very front of the car. Its round end sits on the backstop, taped on, with no tape on the first or last 1.0 cm.', ref: '3.e.iv', at: on(-2.6, 11, 0), look: [[20, 20, 24], [-4, 8, 0]] },
        { id: 'back', name: 'Backstop', text: 'One piece of solid, flat wood, 5.0 × 5.0 cm and at least 1.1 cm thick. No holes in its front face.', ref: '3.e.i', at: on(-6.6, 10.9, 2.5), look: [[10, 20, 26], [-6, 8, 0]] },
        { id: 'rest', name: 'Egg rest', text: 'Two round wooden dowels that stick out 3.0 to 4.0 cm. Their undersides are 5.0 to 10.0 cm above the track.', ref: '3.e.ii', at: on(-3.4, 6.2, 1.6), look: [[14, 9, 22], [-4, 7, 0]] },
        { id: 'mass', name: 'Falling mass', text: 'The only energy source, 2.00 kg at most. It must never touch the floor, so bring a pad.', ref: '3.c', at: [-55, 68, 4.4], look: [[44, 96, 120], [-54, 44, 0]] },
        { id: 'inside', name: 'Inside can', text: 'You place it. The whole car has to fit through, and the closer the cans, the bigger the bonus.', ref: '7.c.iv.2', at: [T / 2, 12.4, inner], look: [[T / 2 + 190, 110, 90], [T / 2, 0, -70]] },
        { id: 'outside', name: 'Outside can', text: 'The supervisor places it with its inside edge 100.0 cm from the center line.', ref: '7.c.iv.1', at: [T / 2, 12.4, outer], look: [[T / 2 + 150, 110, 40], [T / 2, 0, -90]] },
        { id: 'line', name: 'Bonus line', text: 'Halfway down the track. The cans stand on it.', ref: '7.c.ii.3', at: [T / 2, 0.6, -8], look: [[T / 2 + 240, 160, 170], [T / 2, 0, -50]] },
        { id: 'wall', name: 'Wall', text: 'At least 25.0 cm tall and 1.00 m wide, centered on the target. Only the egg may touch it.', ref: '7.c.iii', at: [T, 30, 0], look: [[T - 210, 90, 180], [T, 8, 0]] },
      ],
      dims: [
        { a: [0, 0, 100], b: [T, 0, 100], text: `${(T / 100).toFixed(2)} m to the target`, push: [0, 0, 44] },
        { a: [T / 2, 0, 0], b: [T / 2, 0, -100], text: '100.0 cm', push: [44, 0, 0] },
        { a: [T / 2, 11, -100], b: [T / 2, 11, inner - CAN], text: `${gap} cm gap`, push: [0, 14, 0] },
        { a: [-120, 0, -100], b: [-120, 0, 100], text: '2.0 m wide', push: [-16, 0, 0] },
        { a: [-6, 5.7, 2.5], b: [-6, 10.7, 2.5], text: '5.0 cm', push: [-4, 0, 2.5] },
        { a: [-6, 6.4, 1.5], b: [-2.4, 6.4, 1.5], text: '3.0 to 4.0 cm', push: [0, -3.4, 1.4] },
        { a: [T, 0, 55], b: [T, 30, 55], text: '25.0 cm or more', push: [0, 0, 12] },
      ],
      readout: [{ label: 'Can bonus', value: `−${(0.5 * (110 - gap)).toFixed(1)}` }],
      play: {
        label: 'Launch', seconds: 6,
        frame(t) { drop(clamp01(t / 1)); const p = clamp01((t - 0.15) / 5.6); put(p < 0.2 ? 1.75 * p * p : coast(p)); },
      },
    };
  },
});

/** Quick away from the start, then coasting to a stop. */
function coast(p: number) { const q = (p - 0.2) / 0.8; return 0.07 + 0.93 * (1 - (1 - q) ** 1.9); }
export default model;
