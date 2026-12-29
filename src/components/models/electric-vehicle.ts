import { RingGeometry } from 'three';
import { COLORS as C, clamp01, ease, lerp } from './kit';
import type { ModelBuilder } from './types';

const LEVELS = [{ id: '200', label: 'Regionals' }, { id: '300', label: 'State' }, { id: '400', label: 'Nationals' }];
const CAR = 46;

const model: ModelBuilder = () => ({
  about: 'The track, lines and bottle use the sizes in the rules. The car is only an example. The run is sped up.',
  reach: 520,
  controls: [
    { kind: 'pick', id: 'level', label: 'Tournament', value: '200', options: LEVELS },
    { kind: 'slide', id: 'target', label: 'Target distance', min: 5, max: 9, step: 0.25, value: 7, show: v => `${v.toFixed(2)} m` },
    { kind: 'slide', id: 'line', label: 'Bottle line past target', min: 1, max: 3, step: 0.25, value: 1.5, show: v => `${v.toFixed(2)} m` },
    { kind: 'slide', id: 'open', label: 'Pusher opening', min: 8, max: 35, step: 1, value: 14, show: v => `${v.toFixed(1)} cm` },
  ],
  views: [
    { id: 'all', label: 'Whole track', from: [-420, 420, 560], to: [330, -40, 10] },
    { id: 'car', label: 'The car', from: [118, 74, 96], to: [22, 6, 0] },
    { id: 'pusher', label: 'Pusher', from: [116, 46, 34], to: [46, 6, 0] },
    { id: 'top', label: 'From above', from: [430, 1300, 0.1], to: [430, 0, 0] },
  ],
  build(k, s) {
    const T = Number(s.target) * 100, B = Number(s.level), over = Number(s.line) * 100, open = Number(s.open);
    const end = T + over;
    const len = end + 170;
    k.ground(3000, -3);
    k.box([len, 3, 260], C.floor, [len / 2 - 90, -1.5, 0], { rough: 0.45 });
    for (let x = -80; x < len - 100; x += 60) k.tape(0.5, 260, '#cfbb98', [x, 0.05, 0]);
    for (const z of [-100, 100]) k.tape(end + 110, 2.5, C.white, [(end + 110) / 2 - 40, 0.1, z]);
    const mark = (x: number, w: number, l: number, color: string, y = 0.16) => k.tape(w, l, color, [x, y, 0]);
    mark(0, 2.5, 60, C.green); mark(0, 5, 2.5, C.dark, 0.2);
    mark(T, 5, 2.5, C.dark, 0.2); mark(T, 2.5, 30, k.accent);
    mark(B, 5, 2.5, C.dark, 0.2);
    mark(end, 2.5, 110, C.red);
    k.mesh(new RingGeometry(28, 30, 64), k.accent, [T, 0.12, 0], { shadow: false }).rotation.x = -Math.PI / 2;

    // Bottle weighted with beads
    const bottle = k.group([B, 0, 0]);
    k.spin([[0.01, 0], [2.9, 0], [3.25, 0.7], [3.25, 6], [3, 7], [3.25, 8], [3.25, 12.6], [2.6, 15], [1.4, 17], [1.3, 18.8]], C.clear, [0, 0, 0], { opacity: 0.55, rough: 0.12, parent: bottle });
    k.cyl(3.05, 2, '#8d96a1', [0, 1.3, 0], { parent: bottle, metal: 0.5, rough: 0.5 });
    k.cyl(3.32, 4.4, C.white, [0, 10.2, 0], { parent: bottle, open: true, opacity: 0.9 });
    k.cyl(1.55, 1.6, C.blue, [0, 19.4, 0], { parent: bottle });

    // The car, measured from its rearmost point
    const car = k.group();
    const g = { parent: car };
    k.box([36, 1.4, 18], C.woodDark, [21, 6.4, 0], { r: 0.4, ...g });
    k.box([13, 3.4, 9], C.dark, [15, 9, 0], { r: 0.7, ...g });
    for (let i = 0; i < 4; i++) k.cyl(0.72, 5, i % 2 ? '#e0b54a' : C.steel, [10.8 + i * 2.8, 11, 0], { axis: 'z', ...g, metal: 0.4 });
    k.box([7, 1, 6], '#207a55', [27, 7.7, -3], { r: 0.2, ...g }); k.box([2, 0.8, 2], C.dark, [27, 8.5, -3], { ...g });
    k.cyl(1.9, 7, C.steel, [6, 8.4, 0], { axis: 'z', metal: 0.7, rough: 0.35, ...g });
    k.rod([31, 7, 6], [31, 15, 6], 0.4, C.metal, { metal: 0.8, ...g }); k.box([3, 1.4, 3], C.red, [31, 15.6, 6], { r: 0.4, ...g });
    const wheels = [[6, 11], [6, -11], [34, 11], [34, -11]].map(([x, z]) => k.wheel(5.4, 1.6, [x, 5.4, z], car));
    k.rod([6, 5.4, -11], [6, 5.4, 11], 0.4, C.steel, { metal: 0.8, ...g }); k.rod([34, 5.4, -11], [34, 5.4, 11], 0.4, C.steel, { metal: 0.8, ...g });
    // Pusher: two arms with rounded tips either side of the opening
    const back = CAR - 6;
    k.box([1.2, 5, open + 2.4], k.accent, [back, 6, 0], { r: 0.5, ...g });
    k.box([5, 2, 4], C.woodDark, [back - 2.5, 6.2, 0], { r: 0.4, ...g });
    for (const z of [-1, 1]) k.box([6.4, 5, 1.2], k.accent, [back + 2.8, 6, z * (open / 2 + 0.6)], { r: 0.58, ...g });

    const cap = back + 0.6 + 3.3;
    const furthest = Math.max(end + 9, T + CAR + 6);
    const put = (rear: number, push: number) => { car.position.x = rear; bottle.position.x = Math.max(B, push); wheels.forEach(w => { w.rotation.z = -rear / 5.4; }); };
    put(0, B);

    const bonus = 1.5 * (open - 35);
    return {
      parts: [
        { id: 'measure', name: 'Measurement point', text: 'The very back of the car. It starts within about 1 cm of the start point, and your distance is measured from it.', ref: '3.g', at: [3, 8, 9], look: [[-58, 48, 66], [12, 6, 0]] },
        { id: 'pusher', name: 'Bottle pusher', text: 'One rigid piece at the front with rounded front edges. The narrower the opening, the bigger the bonus.', ref: '3.f', at: [CAR - 1, 9, open / 2 + 0.6], look: [[112, 50, 40], [44, 6, 0]] },
        { id: 'batteries', name: 'Batteries', text: 'Up to 8 AA. No lithium or lead, and no big capacitors or springs to add more.', ref: '3.a', at: [15, 12, 0], look: [[52, 56, 62], [18, 8, 0]] },
        { id: 'trigger', name: 'Trigger', text: 'Set off with an unsharpened pencil moving straight up or down. Nothing else may touch the car.', ref: '4.d.vii.4', at: [31, 17, 6], look: [[78, 46, 58], [28, 9, 0]] },
        { id: 'bottle', name: 'Water bottle', text: 'Weighs 80 to 100 g with metal beads inside. It has to stay upright and can only be pushed.', ref: '8.k', at: [B, 21, 0], look: [[B + 60, 46, 74], [B, 9, 0]] },
        { id: 'line', name: 'Bottle line', text: 'Push the whole bottle past it for 20 points off your score. It’s at least 1 m wide.', ref: '8.j', at: [end, 1, 48], look: [[end + 150, 120, 200], [end - 30, 0, 0]] },
        { id: 'target', name: 'Target point', text: 'After pushing the bottle, back up and stop with your measurement point here.', ref: '8.h', at: [T, 1, 0], look: [[T + 60, 110, 150], [T, 0, 0]] },
      ],
      dims: [
        { a: [0, 0, 100], b: [T, 0, 100], text: `${(T / 100).toFixed(2)} m to the target`, push: [0, 0, 44] },
        { a: [0, 0, -100], b: [B, 0, -100], text: `${B / 100}.0 m to the bottle`, push: [0, 0, -34] },
        { a: [T, 0, 100], b: [end, 0, 100], text: `${(over / 100).toFixed(2)} m`, push: [0, 0, 44] },
        { a: [-40, 0, -100], b: [-40, 0, 100], text: '2.0 m wide', push: [-28, 0, 0] },
        { a: [CAR + 1, 9, -open / 2], b: [CAR + 1, 9, open / 2], text: `${open} cm opening`, push: [5, 5, 0] },
        { a: [0, 6, 12], b: [CAR, 6, 12], text: '80.0 cm at most', push: [0, 0, 10] },
      ],
      readout: [{ label: 'Pusher bonus', value: bonus === 0 ? '0' : `−${Math.abs(bonus).toFixed(1)}` }],
      play: {
        label: 'Run it', seconds: 7,
        frame(t) {
          const top = furthest - cap;
          const rear = t < 4.6 ? lerp(0, top, ease(t / 4.6)) : lerp(top, T, ease(clamp01((t - 5) / 1.8)));
          put(rear, t < 4.8 ? rear + cap : furthest);
        },
      },
    };
  },
});
export default model;
