import { BufferGeometry, Float32BufferAttribute } from 'three';
import type { Group } from 'three';
import { COLORS as C, clamp01, ease, lerp } from './kit';
import type { ModelBuilder, V3 } from './types';

/** Height of the bottle's opening when the rocket sits on the launcher */
const MOUTH = 17;

const model: ModelBuilder = () => ({
  about: 'The bottle neck, clear zone, ball and test cap use the sizes in the rules. The nose, fins and parachute are only an example, and the parachute is drawn smaller than most teams make it.',
  reach: 90,
  controls: [
    { kind: 'pick', id: 'nose', label: 'Nose', value: 'round', options: [{ id: 'round', label: 'Rounded' }, { id: 'sharp', label: 'Too pointed' }] },
    { kind: 'slide', id: 'fins', label: 'Fins start above the opening', min: 2, max: 14, step: 0.5, value: 7, show: v => `${v.toFixed(1)} cm` },
  ],
  views: [
    { id: 'all', label: 'On the launcher', from: [74, 62, 118], to: [2, 36, 0] },
    { id: 'nose', label: 'Nose test', from: [14, 65, 19], to: [0, 57.6, 0] },
    { id: 'neck', label: 'Neck and fins', from: [34, 27, 40], to: [0, 23, 0] },
    { id: 'sky', label: 'In the air', from: [150, 70, 330], to: [10, 92, 0], playOnly: true },
  ],
  build(k, s) {
    const sharp = s.nose === 'sharp', fins = Number(s.fins);
    k.ground(900);

    // Launcher: base, pipe, hose and a hand pump with a gauge
    k.box([34, 2, 26], C.woodDark, [0, 1, 0], { r: 0.5 });
    k.cyl(2.4, 5, C.steel, [0, 4.5, 0], { metal: 0.5 });
    k.cyl(1, 22, C.white, [0, 13, 0]);
    k.cyl(1.9, 1.6, C.red, [0, MOUTH - 1, 0]);
    k.tube([[2, 4, 0], [12, 3, 4], [26, 0.8, 12], [40, 0.8, 4], [44, 3, 0]], 0.55, C.dark);
    k.box([14, 1.4, 5], C.dark, [46, 0.7, 0], { r: 0.4 }); k.cyl(2, 34, k.accent, [46, 18, 0]);
    k.cyl(0.6, 14, C.metal, [46, 41, 0], { metal: 0.8 }); k.box([14, 2, 2.4], C.dark, [46, 48.5, 0], { r: 0.9 });
    k.cyl(3, 1.2, C.white, [44, 6.4, 2.2], { axis: 'z' }); k.cyl(3.2, 1, C.dark, [44, 6.4, 1.8], { axis: 'z' }); k.box([0.3, 2.2, 0.1], C.red, [44.6, 7.1, 2.9]).rotation.z = -0.6;

    const rocket = k.group([0, MOUTH, 0]);
    const g = { parent: rocket };
    // 1 liter bottle, neck down
    k.spin([[1.1, 0], [1.35, 0], [1.35, 1.2], [1.75, 1.3], [1.75, 1.55], [1.4, 1.7], [1.5, 3], [2.8, 7], [4, 10.5], [4.15, 13], [4.15, 24], [4, 26.4], [3, 27.6], [0.01, 27.4]], C.clear, [0, 0, 0], { opacity: 0.42, rough: 0.1, ...g });
    k.cyl(4.22, 7.4, k.accent, [0, 17.4, 0], { open: true, ...g });
    k.cyl(4.24, 0.7, C.white, [0, 14.6, 0], { open: true, ...g }); k.cyl(4.24, 0.7, C.white, [0, 20.2, 0], { open: true, ...g });

    // Nose
    const base = 26;
    const nose: [number, number][] = sharp
      ? [[4.2, 0], [4, 4], [3, 9.5], [1.6, 14.6], [0.5, 18], [0.12, 19]]
      : [[4.2, 0], [4.15, 4], [3.8, 9], ...Array.from({ length: 13 }, (_, i): [number, number] => { const a = (i / 12) * Math.PI / 2 * 0.98 + 0.03; return [3.2 * Math.cos(a), 13.4 + 3.2 * Math.sin(a)]; })];
    k.spin(nose, C.orange, [0, base, 0], g);
    const tip = base + (sharp ? 19 : 16.6);

    // Fins taped on, with foil-shaped outline
    const bad = fins < 5;
    for (let i = 0; i < 4; i++) {
      const f = k.group([0, 0, 0], rocket);
      f.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
      const f0 = fins, inner = (y: number) => (y < 7 ? 1.5 + (y / 7) * 1.3 : y < 10.5 ? 2.8 + ((y - 7) / 3.5) * 1.2 : 4.1);
      k.slab([[inner(f0), f0], [10.4, f0 - 0], [10.8, f0 + 2.4], [6.8, f0 + 10.5], [4.1, f0 + 12]], 0.35, bad ? C.red : C.yellow, [0, 0, 0], { parent: f });
    }

    // Clear zone above the opening
    k.cyl(12, 5, bad ? C.red : C.green, [0, 2.5, 0], { open: true, opacity: 0.2, shadow: false, ...g });

    // Test cap, cut in half to show whether the tip reaches the end. It rests where the nose is as wide as the cap.
    const capR = 1.55, capH = 1.25;
    const sink = sharp ? capH : 3.2 - Math.sqrt(3.2 ** 2 - capR ** 2);
    const capY = tip - sink;
    const cap = k.group([0, capY, 0], rocket);
    const ring: V3[] = Array.from({ length: 21 }, (_, i) => { const a = Math.PI + (i / 20) * Math.PI; return [Math.cos(a) * capR, 0, Math.sin(a) * capR]; });
    for (const y of [0.05, capH + 0.02]) k.tube(ring.map(([x, , z]): V3 => [x, y, z]), 0.09, C.blue, { parent: cap });
    for (let i = 0; i <= 20; i++) { const [x, , z] = ring[i]; k.box([0.27, capH, 0.1], C.blue, [x, capH / 2, z], { parent: cap, opacity: 0.8 }).rotation.y = -(Math.PI + (i / 20) * Math.PI) + Math.PI / 2; }
    k.slab([...Array.from({ length: 21 }, (_, i): [number, number] => { const a = (i / 20) * Math.PI; return [Math.cos(a) * capR, Math.sin(a) * capR]; })], 0.12, C.blue, [0, capH + 0.08, 0], { parent: cap, rot: [-Math.PI / 2, 0, 0], opacity: 0.85 });

    // Parachute and ball: folded beside the nose on the pad, open in the air
    const chute = k.group([0, 0, 0]);
    const canopy = k.group([0, 0, 0], chute);
    const R = 21;
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2, n = 7;
      const rows: V3[][] = [];
      for (let u = 0; u <= n; u++) { const row: V3[] = []; for (let v = 0; v <= 4; v++) { const a = a0 + (v / 4) * (Math.PI / 4), t = (u / n) * 1.2; const bulge = 1 + 0.03 * Math.sin((v / 4) * Math.PI); row.push([Math.cos(a) * R * Math.sin(t) * bulge, R * 0.72 * Math.cos(t) * bulge, Math.sin(a) * R * Math.sin(t) * bulge]); } rows.push(row); }
      const pos: number[] = [], idx: number[] = [];
      rows.flat().forEach(p => pos.push(...p));
      for (let u = 0; u < n; u++) for (let v = 0; v < 4; v++) { const q = u * 5 + v; idx.push(q, q + 1, q + 5, q + 1, q + 6, q + 5); }
      const geo = new BufferGeometry();
      geo.setAttribute('position', new Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      k.mesh(geo, i % 2 ? C.white : k.accent, [0, 0, 0], { parent: canopy, rough: 0.8 }).material.side = 2;
      k.rod([Math.cos(a0) * R * 0.93, R * 0.26, Math.sin(a0) * R * 0.93], [0, -28, 0], 0.1, C.dark, { parent: canopy, shadow: false });
    }
    const ball = k.ball(2, C.white, [0, -29.6, 0], { parent: canopy, rough: 0.35 });
    const folded = k.group([0, 0, 0], rocket);
    k.tube([[1.4, tip - 6, 3.6], [3.4, tip - 4, 4.4], [2, tip - 1.6, 5], [4.2, tip - 0.6, 4.6]], 0.9, k.accent, { parent: folded }); k.tube([[0.4, tip - 6.4, 4], [1.8, tip - 3.4, 5], [0.6, tip - 1, 5.2]], 0.8, C.white, { parent: folded });
    k.ball(2, C.white, [-1.6, tip - 3.4, 5.2], { parent: folded, rough: 0.35 });

    const set = (t: number) => {
      const fly = t > 0;
      chute.visible = t > 1.35; folded.visible = !chute.visible; cap.visible = !fly;
      const up = clamp01(t / 1.4), fall = clamp01((t - 1.4) / 1.5);
      const peak = 176;
      rocket.position.set(lerp(0, 8, up), t <= 1.4 ? lerp(MOUTH, peak, 1 - (1 - up) ** 2) : lerp(peak, 6, fall ** 2), 0);
      rocket.rotation.z = t <= 1.4 ? -up * 0.12 : lerp(-0.12, -1.52, ease(fall));
      if (t > 1.4 && fall >= 1) rocket.position.set(16, 6, 6);
      const down = clamp01((t - 1.4) / 6.4);
      canopy.position.set(8 - down * 46 + Math.sin(t * 1.5) * 5, lerp(peak - 6, 33, down), 0);
      canopy.scale.setScalar(lerp(0.3, 1, ease(clamp01((t - 1.4) / 0.5))));
      canopy.rotation.z = Math.sin(t * 1.5 + 1) * 0.1;
      ball.visible = true;
    };
    set(0);
    const shape: { rocket: Group; at: number } = { rocket, at: MOUTH };

    return {
      parts: [
        { id: 'nose', name: 'Nose', text: sharp ? 'This one fails. Its tip reaches the inside of the bottle cap.' : 'This one passes. With a bottle cap on top, the tip doesn’t reach the inside of the cap.', ref: '3.c', at: [0, shape.at + tip - 0.4, sharp ? 0.8 : 2.4], look: [[9, 70, 13], [0, shape.at + tip - 0.8, 0]] },
        { id: 'bottle', name: 'Bottle', text: 'One plastic soda bottle, 1 liter or smaller. Use only tape on it, and don’t cut, sand, paint, heat or glue it.', ref: '3.a–b', at: [2.6, shape.at + 23, 3.3] },
        { id: 'fins', name: 'Fins', text: bad ? 'Too low. Nothing can be attached within 5 cm of the opening.' : 'Everything you attach has to stay at least 5 cm above the opening.', ref: '3.e', at: [7.4, shape.at + fins + 4.5, 7.4], look: [[34, 27, 40], [0, 23, 0]] },
        { id: 'neck', name: 'Opening', text: 'About 2.2 cm across, and under 1.6 cm from the flange to the rim, so it fits the launcher.', ref: '3.a', at: [0, shape.at + 0.6, 1.4], look: [[16, 22, 20], [0, 18.6, 0]] },
        { id: 'chute', name: 'Ball and parachute', text: 'A standard ping pong ball, attached to the parachute with tape only.', ref: '2.b', at: [-1.6, shape.at + tip - 3.4, 7.2] },
        { id: 'pump', name: 'Pump and gauge', text: 'Air only this season, no water. Your practice log has to back up the pressure you choose.', ref: '3.f, 4.c', at: [44, 6.4, 3], look: [[74, 34, 60], [44, 18, 0]] },
      ],
      dims: [
        { a: [0, shape.at, 0], b: [0, shape.at + 5, 0], text: '5 cm clear', push: [-15, 0, 0] },
        { a: [0, shape.at, 0], b: [0, shape.at + fins, 0], text: `${fins.toFixed(1)} cm`, push: [15, 0, 0] },
        { a: [-1.55, shape.at + capY + capH, 0], b: [1.55, shape.at + capY + capH, 0], text: '3.1 cm cap', push: [0, 1.7, 0] },
      ],
      play: { label: 'Launch', seconds: 7.8, view: 'sky', frame: set },
    };
  },
});
export default model;
