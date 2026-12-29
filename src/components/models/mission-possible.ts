import { TorusGeometry } from 'three';
import { COLORS as C, clamp01, ease, lerp } from './kit';
import type { ModelBuilder, V3 } from './types';

const S = 80;

const model: ModelBuilder = () => ({
  about: 'The size limit, coin start, ball jump and gum drop use the numbers in the rules. The device is only an example of how some of the actions could look. It isn’t a full machine.',
  reach: 96,
  controls: [
    { kind: 'pick', id: 'sides', label: 'Clear sides', value: 'on', options: [{ id: 'on', label: 'Show' }, { id: 'off', label: 'Hide' }] },
    { kind: 'slide', id: 'size', label: 'Device height', min: 60, max: 80, step: 1, value: 74, show: v => `${v.toFixed(1)} cm` },
  ],
  views: [
    { id: 'all', label: 'Overview', from: [128, 112, 206], to: [0, 47, 0] },
    { id: 'front', label: 'Front', from: [0, 56, 250], to: [0, 50, 0] },
    { id: 'coin', label: 'Coin slot', from: [-86, 82, 62], to: [-33, 62, 4] },
    { id: 'jump', label: 'Ball jump', from: [40, 128, 116], to: [14, 74, 0] },
    { id: 'gum', label: 'Final action', from: [96, 40, 78], to: [30, 26, 12] },
  ],
  build(k, s) {
    const H = Number(s.size);
    k.ground(600);
    k.frame([S, S, S], [0, S / 2, 0], k.accent, 0.24);

    // Case: solid back and base, open top, clear front and right side
    k.box([76, 2, 76], C.ply, [0, 1, 0], { r: 0.4 });
    k.box([76, H - 2, 1.6], C.ply, [0, 2 + (H - 2) / 2, -37.2], { r: 0.3 });
    k.box([1.6, H - 2, 76], C.ply, [-37.2, 2 + (H - 2) / 2, 0], { r: 0.3, opacity: 0.999 });
    if (s.sides === 'on') { k.box([75, H - 2, 0.5], C.clear, [0.6, 2 + (H - 2) / 2, 37.6], { opacity: 0.13, rough: 0.05, shadow: false }); k.box([0.5, H - 2, 75], C.clear, [37.6, 2 + (H - 2) / 2, 0.4], { opacity: 0.13, rough: 0.05, shadow: false }); }
    const y1 = 27, y2 = 51;
    k.box([50, 1.4, 34], C.wood, [-11, y1, -19], { r: 0.3 }); k.box([48, 1.4, 34], C.wood, [-12, y2, -19], { r: 0.3 });
    k.rod([13, 2, -4], [13, y2, -4], 0.8, C.woodDark); k.rod([-35, 2, -4], [-35, y2, -4], 0.8, C.woodDark);
    k.rod([11, 2, -34], [11, y2, -34], 0.8, C.woodDark);

    // Coin slot on the left side, chute and scale pan
    const cy = 66;
    k.box([1.4, 9, 7], C.dark, [-38.6, cy, 4], { r: 0.4 }); k.box([1.6, 3.4, 0.7], C.yellow, [-38.7, cy, 4], { r: 0.1 });
    k.slab([[0, 0], [14, -6], [14, -7], [0, -1.2]], 4.4, C.metal, [-36.4, cy - 1.4, 4], { metal: 0.6, rough: 0.35 });
    k.cyl(3.6, 0.8, C.steel, [-19, y2 + 3.4, 4], { metal: 0.6 }); k.rod([-19, y2 + 3, 4], [-19, y2 + 0.7, -3.4], 0.4, C.steel);
    const coin = k.cyl(1.06, 0.2, C.nickel, [-43, cy, 4], { axis: 'z', metal: 0.85, rough: 0.3 });

    // Balloon over a bottle of vinegar
    k.spin([[0.01, 0], [3, 0], [3.2, 0.6], [3.2, 7], [1.5, 9.4], [1.4, 11.4]], C.clear, [-27, y1 + 0.7, -22], { opacity: 0.5, rough: 0.1 }); k.cyl(2.9, 3.4, '#f4e7b9', [-27, y1 + 2.6, -22], { opacity: 0.85 });
    const balloon = k.spin([[0.9, 0], [1.4, 0.6], [2.6, 2.4], [3.7, 5], [3.6, 7.8], [2, 9.8], [0.01, 10.4]], C.red, [-27, y1 + 12, -22], { rough: 0.25 });

    // Ball lever: pivot between the ball and a falling weight
    const lx = -2;
    k.slab([[-2.4, 0], [2.4, 0], [0, 6]], 3, C.woodDark, [lx, y2 + 0.7, -22]);
    const lever = k.group([lx, y2 + 7, -22]);
    k.box([26, 0.9, 3], C.wood, [1, 0, 0], { r: 0.3, parent: lever }); k.spin([[0.01, 0], [1.6, 0.2], [2.3, 1.4]], k.accent, [12.6, 0.4, 0], { parent: lever });
    k.cyl(2.4, 3, C.steel, [-10, 2, 0], { parent: lever, metal: 0.7 });
    const ball = k.ball(2, C.orange, [0, 0, 0], { rough: 0.4 });
    const from: V3 = [lx + 12.4, y2 + 9.6, -22], to: V3 = [28, y2 + 1, 8];
    const peak = 108;
    const jump = (u: number): V3 => { const y = (1 - u) ** 2 * from[1] + 2 * u * (1 - u) * (peak * 2 - (from[1] + to[1]) / 2) + u * u * to[1]; return [lerp(from[0], to[0], u), y, lerp(from[2], to[2], u)]; };
    const dots = 22;
    for (let i = 1; i < dots; i++) k.ball(0.42, C.orange, jump(i / dots), { shadow: false, glow: 0.35 });
    k.spin([[1, 0], [5, 5], [5.4, 5], [1.4, -0.4]], C.white, [28, y2 - 5, 8]); k.rod([28, 2, 8], [28, y2 - 5, 8], 0.6, C.woodDark);

    // Infrared beam across the middle shelf
    for (const x of [-12, 10]) k.box([1.8, 5, 2.4], C.dark, [x, y1 + 3.2, -10], { r: 0.3 });
    k.rod([-11, y1 + 4.4, -10], [9, y1 + 4.4, -10], 0.12, C.red, { glow: 1.7, shadow: false });

    // Marble raised by an Archimedes screw
    const sx = 3;
    k.cyl(2.6, 21, C.clear, [sx, y1 + 11.6, -24], { open: true, opacity: 0.22, rough: 0.05, shadow: false }); k.cyl(0.6, 22, C.steel, [sx, y1 + 11.6, -24], { metal: 0.6 });
    const screw = k.group([sx, y1 + 1, -24]);
    k.tube(Array.from({ length: 61 }, (_, i): V3 => { const a = (i / 60) * Math.PI * 12; return [Math.cos(a) * 1.7, (i / 60) * 20.6, Math.sin(a) * 1.7]; }), 0.28, k.accent, { parent: screw });
    k.ball(0.8, C.blue, [sx + 1.6, y1 + 12, -22.6], { rough: 0.15 });

    // Pulleys lifting 400 g, on the ground floor
    for (const [x, y] of [[-26, 23], [-22, 23], [-24, 12]] as const) { k.mesh(new TorusGeometry(1.7, 0.4, 10, 26), C.steel, [x, y, -12], { metal: 0.6 }); k.cyl(1.4, 0.7, C.yellow, [x, y, -12], { axis: 'z' }); }
    k.rod([-27.7, 23, -12], [-25.7, 12, -12], 0.1, C.white, { shadow: false }); k.rod([-22.3, 12, -12], [-23.7, 23, -12], 0.1, C.white, { shadow: false }); k.rod([-20.3, 23, -12], [-18, 8, -12], 0.1, C.white, { shadow: false });
    k.cyl(2.8, 5, C.steel, [-24, 6.4, -12], { metal: 0.7, rough: 0.35 }); k.rod([-24, 9, -12], [-24, 11, -12], 0.2, C.steel);

    // Ramp with a 400 g cart, rising 10 cm
    k.slab([[0, 0], [30, 0], [30, 10.4]], 9, C.woodDark, [-16, 2, 20]); k.box([7, 3, 6], C.blue, [2, 11.2, 20], { r: 0.5 }).rotation.z = 0.33;
    for (const x of [-0.6, 4]) k.cyl(1.1, 7, C.dark, [x, 9 + (x + 0.6) * 0.33, 20], { axis: 'z' });

    // Tablets above water
    k.spin([[0.01, 0], [3.4, 0], [4, 9], [3.7, 9], [3.2, 0.5]], C.clear, [-26, 2, 16], { opacity: 0.4 }); k.cyl(3.3, 4.6, C.water, [-26, 4.6, 16], { top: 3.6, opacity: 0.75 });
    for (const x of [-27.2, -24.8]) k.cyl(1.2, 0.5, C.white, [x, 14.4, 16], { rot: [0.3, 0, 0.2] });
    k.rod([-34, 15.4, 16], [-24, 15.4, 16], 0.3, C.steel);

    // Gum above its tray, with nothing near the tray
    const gx = 26, gz = 27, drop = 54;
    k.box([12, 0.8, 12], C.white, [gx, 2.4, gz], { r: 0.3 });
    k.rod([13, 2, 33], [13, drop + 8, 33], 0.7, C.woodDark); k.rod([13, drop + 7, 33], [gx, drop + 7, gz], 0.6, C.woodDark); k.box([3, 2.4, 3], k.accent, [gx, drop + 6.2, gz], { r: 0.5 });
    const gum = k.group([gx, drop + 3.2, gz]);
    k.box([7.4, 1.4, 2.2], C.green, [0, 0, 0], { r: 0.25, parent: gum }); k.box([1.8, 1.44, 2.24], C.white, [-1.6, 0, 0], { r: 0.1, parent: gum });

    const rest = lever.rotation;
    const frame = (t: number) => {
      const c = clamp01(t / 1.1);
      if (t <= 0) coin.position.set(-43, cy, 4); else if (c < 0.3) coin.position.set(lerp(-43, -36, c / 0.3), cy, 4);
      else { const u = (c - 0.3) / 0.7; coin.position.set(lerp(-36, -19, u), u < 0.8 ? lerp(cy - 0.6, cy - 7, u / 0.8) : lerp(cy - 7, y2 + 4.9, (u - 0.8) / 0.2), 4); }
      const p = ease(clamp01((t - 1.2) / 1.5)); balloon.scale.set(lerp(0.55, 1.35, p), lerp(0.5, 1.4, p), lerp(0.55, 1.35, p));
      const kick = clamp01((t - 2.8) / 0.16); rest.z = lerp(-0.22, 0.34, kick);
      const f = clamp01((t - 2.9) / 1.5);
      const sit: V3 = [lx + 12.6 * Math.cos(rest.z), y2 + 7 + 12.6 * Math.sin(rest.z) + 3, -22];
      ball.position.set(...(f > 0 ? jump(f) : sit));
      screw.rotation.y = -clamp01((t - 4.2) / 1.4) * Math.PI * 6;
      const g = clamp01((t - 5.7) / 0.55); gum.position.y = lerp(drop + 3.2, 3.6, g * g);
    };
    frame(0);

    return {
      parts: [
        { id: 'coin', name: 'Coin slot', text: 'Vertical, on one side, and takes one coin at a time. A nickel, a dime, then a quarter start the machine.', ref: '4.a', at: [-39.6, cy + 3, 6], look: [[-86, 82, 62], [-33, 62, 4]] },
        { id: 'balloon', name: 'Balloon', text: 'Vinegar and baking soda inflate it by 20 cm, so it reaches something at least 20 cm above.', ref: '4.b.i', at: [-27, y1 + 21, -18.5] },
        { id: 'ball', name: 'Ping pong ball', text: 'A first-class lever throws it out of the open top. It travels at least 20 cm sideways and lands back inside.', ref: '4.b.iv', at: jump(0.5), look: [[40, 128, 116], [14, 74, 0]] },
        { id: 'beam', name: 'Infrared beam', text: 'At least 20 cm long. Breaking it triggers the next action.', ref: '4.b.v', at: [-1, y1 + 4.4, -9.6], look: [[6, 46, 62], [-2, 31, -12]] },
        { id: 'screw', name: 'Archimedes screw', text: 'Raises a marble 20 cm where everyone can see it.', ref: '4.b.x', at: [sx + 2.6, y1 + 16, -22], look: [[24, 52, 44], [2, 38, -22]] },
        { id: 'ramp', name: 'Ramp', text: 'Moves more than 400 g up at least 10 cm, with an ideal advantage above 2.', ref: '4.b.vi', at: [2, 14, 23], look: [[12, 34, 84], [-2, 8, 18]] },
        { id: 'pulley', name: 'Pulleys', text: 'Lift more than 400 g at least 10 cm, with an ideal advantage of 3 or more.', ref: '4.b.vii', at: [-24, 12, -10.6], look: [[-16, 26, 46], [-24, 14, -12]] },
        { id: 'fizz', name: 'Alka-Seltzer', text: 'Two tablets drop into water.', ref: '4.b.iii', at: [-26, 11.6, 19.6] },
        { id: 'gum', name: 'Pack of gum', text: 'The final action drops it at least 50 cm. Worth 250 points.', ref: '4.d', at: [gx, drop + 4, gz + 1.6], look: [[96, 40, 78], [30, 26, 12]] },
        { id: 'tray', name: 'Tray', text: 'Hard and flat, no bigger than 12 × 12 cm, with no walls near it and nothing on it but the gum.', ref: '4.d–e', at: [gx + 6, 3, gz + 6] },
      ],
      dims: [
        { a: [-40, 0, 40], b: [40, 0, 40], text: '80.0 cm at most', push: [0, 0, 12] },
        { a: [40, 0, 40], b: [40, 80, 40], text: '80.0 cm', push: [9, 0, 0] },
        { a: [gx, 2.8, gz + 7], b: [gx, drop + 2.4, gz + 7], text: '50 cm or more', push: [0, 0, 3] },
        { a: [from[0], y2 + 1, 10], b: [to[0], y2 + 1, 10], text: '20 cm or more', push: [0, 30, 0] },
        { a: [-11, y1 + 4.4, -10], b: [9, y1 + 4.4, -10], text: '20 cm beam', push: [0, 0, 5] },
      ],
      readout: [{ label: 'Height points', value: `${Math.min(30, (S - H)).toFixed(1)}` }],
      play: { label: 'Drop the coin', seconds: 6.7, frame },
    };
  },
});
export default model;
