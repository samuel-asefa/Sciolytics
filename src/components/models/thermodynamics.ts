import { COLORS as C } from './kit';
import type { ModelBuilder, V3 } from './types';

const model: ModelBuilder = () => ({
  about: 'The lamp height, cup and size limit use the numbers in the rules. The box is only an example of a device.',
  reach: 70,
  controls: [
    { kind: 'slide', id: 'h', label: 'Bulb height', min: 40, max: 65, step: 1, value: 45, show: v => `${v} cm` },
    { kind: 'pick', id: 'cut', label: 'Device', value: 'cut', options: [{ id: 'cut', label: 'Cut open' }, { id: 'whole', label: 'Closed' }] },
  ],
  views: [
    { id: 'all', label: 'Whole setup', from: [84, 62, 134], to: [-3, 32, 0] },
    { id: 'device', label: 'Device', from: [42, 40, 58], to: [0, 13, 0] },
    { id: 'lamp', label: 'Lamp', from: [44, 48, 62], to: [0, 50, 0] },
    { id: 'top', label: 'From above', from: [0, 175, 0.1], to: [0, 10, 0] },
  ],
  build(k, s) {
    const H = Number(s.h), cut = s.cut === 'cut';
    k.ground(500);

    // Insulated box: board outside, foil inside, a funnel that sends light to the cup
    const W = 26, T = 4.5, hgt = 21;
    const wall = (size: V3, at: V3) => k.box(size, '#e98f9f', at, { r: 0.2, rough: 0.9 });
    const foil = (size: V3, at: V3) => k.box(size, '#dfe5ec', at, { metal: 0.85, rough: 0.28 });
    wall([W, T, W], [0, T / 2, 0]);
    wall([W, hgt - T, T], [0, T + (hgt - T) / 2, -(W - T) / 2]);
    for (const x of [-1, 1]) wall([T, hgt - T, W - (cut ? T : 2 * T)], [x * (W - T) / 2, T + (hgt - T) / 2, cut ? T / 2 : 0]);
    if (!cut) wall([W, hgt - T, T], [0, T + (hgt - T) / 2, (W - T) / 2]);
    foil([W - 2 * T, 0.2, W - 2 * T], [0, T + 0.1, 0]);
    foil([W - 2 * T, hgt - T, 0.2], [0, T + (hgt - T) / 2, -(W / 2 - T) + 0.1]);
    for (const x of [-1, 1]) foil([0.2, hgt - T, W - 2 * T], [x * (W / 2 - T - 0.1), T + (hgt - T) / 2, 0]);
    for (let i = 0; i < 4; i++) {
      if (cut && i === 0) continue;
      const f = k.group([0, hgt, 0]);
      f.rotation.y = (i * Math.PI) / 2;
      const flap = k.slab([[-13, 0], [13, 0], [15, 8], [-15, 8]], 0.3, '#dfe5ec', [0, 0, 13], { parent: f, metal: 0.85, rough: 0.3 });
      flap.rotation.x = 0.42;
    }

    // 9 oz party cup with 100 mL of water
    k.spin([[0.01, 0], [2.75, 0], [2.85, 0.2], [3.72, 10], [3.86, 10.1]], C.clear, [0, T + 0.3, 0], { opacity: 0.5, rough: 0.12 });
    k.cyl(2.84, 3.6, C.water, [0, T + 2.3, 0], { top: 3.14, opacity: 0.72, rough: 0.1 });

    // Lamp: bulb pointing straight down in a clamp reflector on a stand
    k.spin([[0.01, 0], [2.4, 0.25], [4.6, 1.6], [5.6, 4], [5.2, 6.4], [3.4, 9.6], [1.7, 12.4], [1.5, 15]], '#ffe6b0', [0, H, 0], { glow: 0.85, rough: 0.25 });
    k.spin([[10.4, 3.4], [9.4, 6.4], [6.6, 10.6], [3.2, 14], [2.2, 15.4]], '#c5ccd4', [0, H, 0], { metal: 0.9, rough: 0.28 });
    k.cyl(2.3, 6, C.dark, [0, H + 18, 0]);
    k.tube([[0, H + 21, 0], [-3, H + 25, 0], [-13, H + 22, -4], [-25, H + 6, -10], [-27, 20, -14], [-30, 0.6, -20]], 0.4, C.dark);
    const post = -25;
    k.box([14, 1.4, 22], C.dark, [post - 1.5, 0.7, 0], { r: 0.4 });
    k.rod([post, 1, 0], [post, 84, 0], 0.7, C.metal, { metal: 0.85, rough: 0.3 });
    k.rod([post, H + 18, 0], [-1.8, H + 18, 0], 0.55, C.metal, { metal: 0.85, rough: 0.3 });
    k.box([3, 3, 3], C.steel, [post, H + 18, 0], { r: 0.4, metal: 0.5 });

    // Light
    const base = hgt + 2;
    k.cyl(13, H - base, '#ffd772', [0, base + (H - base) / 2, 0], { top: 6, open: true, opacity: 0.16, shadow: false, glow: 0.35 });
    k.frame([30, 30, 30], [0, 15, 0], k.accent, 0.18);

    const levels = [H % 5 === 0 && H <= 50 && 'Regionals', H % 5 === 0 && H <= 55 && 'State', 'Nationals'].filter(Boolean);
    return {
      parts: [
        { id: 'cup', name: 'Cup of water', text: 'A clear 9 oz plastic cup, about 10 cm tall, with 100 mL of water. Nothing may touch or be added to the water.', ref: '3.c, 3.e', at: [2.6, T + 8, 2.6], look: [[24, 30, 38], [0, 9, 0]] },
        { id: 'device', name: 'Your device', text: 'Has to fit in a 30.0 cm cube with the cup inside.', ref: '3.d', at: [W / 2, 12, 6] },
        { id: 'insulation', name: 'Insulation', text: 'No asbestos, mineral wool or fiberglass. No store-bought coolers or vacuum bottles either.', ref: '3.b', at: [-(W - T) / 2, hgt, 9] },
        { id: 'lamp', name: 'Heat lamp', text: 'A 100 to 125 W heat bulb in a clamp lamp, pointing straight down. It’s the only heat you can use.', ref: '4.a–b', at: [6, H + 9, 6.4], look: [[36, H + 2, 52], [0, H + 6, 0]] },
        { id: 'stand', name: 'Lamp stand', text: 'Its base stays at least 15 cm from the center of the bulb, so your device has room.', ref: '4.b', at: [post, 60, 0.7] },
      ],
      dims: [
        { a: [0, 0, 0], b: [0, H, 0], text: `${H} cm`, push: [26, 0, 0] },
        { a: [-15, 0, 15], b: [15, 0, 15], text: '30.0 cm', push: [0, 0, 7] },
        { a: [15, 0, 15], b: [15, 30, 15], text: '30.0 cm', push: [4, 0, 4] },
        { a: [-20, 0.8, 0], b: [0, 0.8, 0], text: '15 cm or more', push: [0, 0, 30] },
      ],
      readout: [{ label: 'You could get this at', value: levels.length === 3 ? 'Every level' : levels.join(' and ') }],
    };
  },
});
export default model;
