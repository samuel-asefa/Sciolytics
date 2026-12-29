import type { Group } from 'three';
import { COLORS as C, clamp01, ease } from './kit';
import type { ModelBuilder } from './types';

const HALF = 22.5;

const model: ModelBuilder = ({ division }) => ({
  about: 'The track, ramp, beams and nickels use the sizes in the rules. The craft is only an example.',
  reach: 120,
  controls: [
    { kind: 'slide', id: 'rolls', label: 'Full rolls', min: 0, max: 4, step: 1, value: 4, show: v => `${v} of 4` },
    { kind: 'slide', id: 'loose', label: 'Loose nickels', min: 0, max: 40, step: 5, value: 20, show: v => `${v} of 40` },
    { kind: 'pick', id: 'ramp', label: 'Starting ramp', value: 'no', options: [{ id: 'no', label: 'Without' }, { id: 'yes', label: 'With' }] },
  ],
  views: [
    { id: 'all', label: 'Whole track', from: [-128, 104, 148], to: [52, -4, 2] },
    { id: 'craft', label: 'The craft', from: [22, 44, 62], to: [-24, 9, 0] },
    { id: 'start', label: 'Start', from: [38, 56, 92], to: [-10, 6, 0] },
    { id: 'end', label: 'Finish', from: [258, 52, 82], to: [182, 6, 0] },
    { id: 'top', label: 'From above', from: [74, 330, 0.1], to: [74, 0, 0] },
  ],
  build(k, s) {
    const rolls = Number(s.rolls), loose = Number(s.loose), ramp = s.ramp === 'yes';
    k.ground(900, -8);

    // Track with rails, start and finish lines
    k.box([272, 2, 53], C.wood, [74, -1, 0], { r: 0.3, rough: 0.5 });
    for (const z of [-1, 1]) {
      k.box([272, 3.6, 3.8], C.woodDark, [74, 1.8, z * (HALF + 1.9)], { r: 0.3 });
      for (const x of [-52, 200]) k.box([5, 6, 5], C.woodDark, [x, -5, z * 22], { r: 0.4 });
    }
    k.tape(0.8, 45, C.green, [0, 0.05, 0]);
    k.tape(0.8, 45, C.red, [185, 0.05, 0]);
    k.box([8, 9, 44], C.foam, [204, 4.5, 0], { r: 1.6, rough: 1 });

    // Photogates
    for (const x of [0, 185]) {
      for (const z of [-1, 1]) {
        k.rod([x, -7, z * 31], [x, 21, z * 31], 0.5, C.steel, { metal: 0.7, rough: 0.35 });
        k.cyl(4, 1, C.dark, [x, -7.5, z * 31], {});
        k.box([2.4, 3, 3], C.dark, [x, 17, z * 30.4], { r: 0.4 });
      }
      k.rod([x, 17, -29], [x, 17, 29], 0.14, C.red, { glow: 1.6, shadow: false });
    }

    if (ramp) {
      const run = Math.sqrt(41 ** 2 - 5 ** 2);
      k.slab([[0, 0], [run, 0], [0, 5]], 44, C.woodDark, [-4 - run, 0, 0]);
    }

    // The craft: skirt, deck, lift fan, two guarded thrust fans, batteries, dowel and nickels
    const craft = k.group();
    const g: { parent: Group } = { parent: craft };
    k.box([33, 2.2, 29], C.dark, [0, 1.7, 0], { r: 1.1, rough: 0.9, ...g });
    k.box([32, 1, 28], k.accent, [0, 3.3, 0], { r: 0.4, ...g });
    const fans: Group[] = [];
    const fan = (r: number, at: [number, number, number], upright: boolean) => {
      const f = k.group(at, craft);
      if (upright) f.rotation.z = Math.PI / 2;
      k.cyl(r, 2.6, C.dark, [0, 0, 0], { open: true, parent: f, top: r }).material.side = 2;
      k.cyl(r + 0.5, 0.5, C.dark, [0, 1.3, 0], { open: true, parent: f }).material.side = 2;
      const spin = k.group([0, 0, 0], f);
      k.cyl(1.2, 2, C.steel, [0, 0, 0], { parent: spin, metal: 0.7 });
      for (let i = 0; i < 4; i++) {
        const blade = k.box([r - 1.4, 0.16, 1.8], C.yellow, [0, 0, 0], { parent: spin, r: 0.07 });
        const a = (i * Math.PI) / 2;
        blade.position.set(Math.cos(a) * (r / 2 + 0.3), 0, -Math.sin(a) * (r / 2 + 0.3));
        blade.rotation.set(0.42, a, 0, 'YXZ');
      }
      // Guard wires close enough to stop a 3/8 in. dowel
      for (const y of [-1.4, 1.45]) {
        for (let rr = 1.4; rr < r; rr += 0.9) k.tube(Array.from({ length: 16 }, (_, i): [number, number, number] => [Math.cos(i / 8 * Math.PI) * rr, y, Math.sin(i / 8 * Math.PI) * rr]), 0.055, C.steel, { closed: true, parent: f, shadow: false });
        for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI; k.rod([Math.cos(a) * r, y, Math.sin(a) * r], [-Math.cos(a) * r, y, -Math.sin(a) * r], 0.09, C.steel, { parent: f, shadow: false }); }
      }
      fans.push(spin);
      return f;
    };
    fan(6, [0, 5.2, 0], false);
    fan(5.2, [-14, 9.6, 0], true);
    k.box([2, 2, 12], C.steel, [-14, 4.6, 0], { r: 0.3, ...g });
    for (const z of [-10.4, 10.4]) {
      k.box([10, 3, 5], C.dark, [-7, 5.3, z], { r: 0.5, ...g });
      for (const x of [-9.4, -6.9, -4.4]) k.cyl(0.95, 4.2, '#3b9e60', [x, 6.6, z], { axis: 'z', ...g });
      k.box([2.4, 1.6, 1.6], C.white, [-0.6, 4.6, z * 1.1], { r: 0.2, ...g });
      k.box([1, 1, 0.8], C.red, [-0.6, 5.6, z * 1.1], { r: 0.2, ...g }).rotation.z = 0.35;
    }
    const front = 16.5;
    k.rod([front - 1.6, 3.6, 0], [front - 1.6, 21.6, 0], 0.4, C.woodDark, g);
    k.box([2.4, 1.6, 2.4], C.wood, [front - 1.6, 4.4, 0], { r: 0.2, ...g });
    k.box([8, 0.5, 24], C.white, [9.8, 4, 0], { r: 0.2, ...g });
    for (let i = 0; i < rolls; i++) {
      const z = -8.2 + (i % 2) * 8.4, x = 8 + Math.floor(i / 2) * 2.4;
      k.cyl(1.13, 7.6, '#6aa8d8', [x, 5.4, z], { axis: 'z', ...g });
      for (const e of [-3.85, 3.85]) k.cyl(1.06, 0.2, C.nickel, [x, 5.4, z + e], { axis: 'z', metal: 0.85, rough: 0.35, ...g });
    }
    for (let i = 0; i < loose; i++) k.cyl(1.06, 0.195, C.nickel, [7.2 + (i % 2) * 2.3, 4.4 + Math.floor(i / 4) * 0.21, 7.8 + Math.floor((i % 4) / 2) * 2.3], { metal: 0.85, rough: 0.35, seg: 24, ...g });

    const from = ramp ? -29 : -20;
    const put = (x: number) => {
      const f = x + front;
      const rampTop = ramp && x < -4 ? Math.max(0, Math.min(5, ((-4 - x) / 40.7) * 5)) : 0;
      craft.position.set(x, rampTop + 0.15, 0);
      craft.rotation.z = ramp ? -Math.atan(5 / 40.7) * clamp01((-f + front) / 20) : 0;
    };
    put(from);

    const mass = ramp ? 0 : 4 * rolls + 0.1 * loose;
    return {
      parts: [
        { id: 'dowel', name: 'Timing dowel', text: 'Wooden, within 3.0 cm of the front, with its top at least 20.0 cm above the track. It has to break the beam before anything else does.', ref: '3.e', at: [from + front - 1.6, 21.8, 0], look: [[34, 40, 52], [-10, 11, 0]] },
        { id: 'guards', name: 'Fan guards', text: 'A 3/8 in. dowel must not reach a blade from any side, even underneath.', ref: '3.f.i', at: [from - 14, 15, 0], look: [[-66, 34, 38], [-32, 9, 0]] },
        { id: 'switch', name: 'Switches', text: 'One for each motor, up to two motors, that you can reach by hand.', ref: '3.f.iii', at: [from - 0.6, 6.8, 11.4] },
        { id: 'power', name: 'Batteries', text: 'No more than 12.0 V between any two points. No lithium or lead.', ref: '3.f.ii', at: [from - 7, 8, 10.4] },
        { id: 'nickels', name: 'Nickels', text: 'Pick how many to carry on each run. All of them together weigh about 1 kg.', ref: '5', at: [from + 10, 7.4, -8], look: [[14, 38, 30], [-10, 5, 0]] },
        { id: 'beam', name: 'Timing beams', text: 'They cross the track 17.0 cm up, give or take 2.0 cm, at the start and finish lines.', ref: '6.e', at: [0, 17, 30.4], look: [[62, 40, 92], [4, 9, 0]] },
        { id: 'rail', name: 'Rails', text: 'The craft can brush the inside of a rail, but never its top or outside.', ref: '3.c', at: [96, 3.8, 24.4], look: [[128, 28, 66], [96, 2, 14]] },
        { id: 'end', name: 'Cushion', text: 'Stops the craft, at least 5 cm past the finish line.', ref: '6', at: [204, 9.2, 0] },
        ...(ramp ? [{ id: 'ramp', name: 'Ramp', text: 'Lets a craft with no forward push start downhill. It halves your distance score and your mass score becomes 0.', ref: '7.d.iii', at: [-40, 5, 20] as [number, number, number], look: [[-70, 44, 84], [-24, 4, 0]] as [[number, number, number], [number, number, number]] }] : []),
      ],
      dims: [
        { a: [0, 0, 24.4], b: [185, 0, 24.4], text: '185.0 cm timed', push: [0, 0, 16] },
        { a: [120, 0, -HALF], b: [120, 0, HALF], text: '45.0 cm', push: [0, 6, 0] },
        { a: [0, 0, -31], b: [0, 17, -31], text: '17.0 cm', push: [0, 0, -5] },
        { a: [from + front - 1.6, 0, 0], b: [from + front - 1.6, 21.6, 0], text: '20.0 cm or more', push: [0, 0, 19] },
        ...(ramp ? [{ a: [-44.7, 0, 22] as [number, number, number], b: [-44.7, 5, 22] as [number, number, number], text: '5.0 cm', push: [-6, 0, 0] as [number, number, number] }, { a: [-4, 0, 22] as [number, number, number], b: [0, 0, 22] as [number, number, number], text: '4.0 cm', push: [0, 0, 10] as [number, number, number] }] : []),
      ],
      readout: [{ label: 'Mass score', value: `${mass.toFixed(1)} of 20` }, { label: 'Distance score', value: ramp ? '20 of 40' : '40 of 40' }],
      play: {
        label: 'Launch', seconds: division === 'B' ? 6 : 7,
        frame(t) {
          const end = division === 'B' ? 6 : 7;
          const p = clamp01((t - 0.5) / (end - 0.6));
          put(from + (183 - from) * (p < 0.12 ? ease(p / 0.12) * 0.06 : 0.06 + ((p - 0.12) / 0.88) * 0.94));
          if (t > 0) craft.position.y += Math.sin(t * 34) * 0.06 + 0.35;
          fans.forEach((f, i) => { f.rotation.y = t * (30 + i * 6); });
        },
      },
    };
  },
});
export default model;
