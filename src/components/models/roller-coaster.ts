import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import { COLORS as C, clamp01 } from './kit';
import type { ModelBuilder, V3 } from './types';

const v = (p: V3) => new Vector3(...p);
const RAIL = 1.05, BALL = 1.1;

const model: ModelBuilder = () => ({
  about: 'The size limits, elevator lift and loop measurement come from the rules. The track is only an example of a layout. The ball is sped up.',
  reach: 62,
  controls: [
    { kind: 'slide', id: 'loop', label: 'Loop height', min: 8, max: 22, step: 1, value: 15, show: x => `${x.toFixed(1)} cm` },
    { kind: 'slide', id: 'height', label: 'Device height', min: 44, max: 60, step: 1, value: 56, show: x => `${x.toFixed(1)} cm` },
  ],
  views: [
    { id: 'all', label: 'Overview', from: [66, 62, 122], to: [0, 25, 0] },
    { id: 'side', label: 'Side', from: [0, 30, 152], to: [0, 27, 0] },
    { id: 'loop', label: 'Loop', from: [34, 34, 48], to: [13, 20, -7] },
    { id: 'lifts', label: 'Elevators', from: [-30, 36, 66], to: [-12, 15, 4] },
    { id: 'top', label: 'From above', from: [0, 158, 0.1], to: [0, 20, 0] },
  ],
  build(k, s) {
    const lh = Number(s.loop), H = Number(s.height);
    k.ground(500);
    k.box([80, 1.6, 30], C.ply, [0, 0.8, 0], { r: 0.4 });
    k.frame([80, 60, 30], [0, 30, 0], k.accent, 0.2);

    // Track in three pieces with an elevator between each
    const R = lh / 2 + RAIL * 0.4, cx = 13, low = 9.4;
    const loop: V3[] = Array.from({ length: 17 }, (_, i): V3 => { const a = (i / 16) * Math.PI * 2; return [cx + R * Math.sin(a) * 0.94, low + R - R * Math.cos(a), -9 + (i / 16) * 3.4]; });
    const top = H - 3.2;
    const one: V3[] = [[-36, top, -9], [-30, top - 1.6, -9], [-20, top * 0.72, -9], [-8, top * 0.38, -9], [3, low + 1.5, -9], ...loop, [23, low + 1.1, -5.4], [31, low + 1.6, -2.6], [35, low + 1.4, 3], [31, low + 0.6, 8.4], [21, low, 9.6], [8, low - 1.4, 9.6], [-1, low - 2.4, 9.6]];
    const lift1 = 13;
    const two: V3[] = [[-5, low - 2.4 + lift1, 9.6], [-14, low - 3.6 + lift1, 9.6], [-27, low - 5.4 + lift1, 9.6], [-34.4, low - 6.6 + lift1, 5.6], [-34, low - 7.6 + lift1, 0], [-27, low - 8.6 + lift1, -2.4]];
    const lift2 = 13;
    const y2 = low - 8.6 + lift1 + lift2;
    const three: V3[] = [[-22, y2, -2.4], [-10, y2 - 2, -1], [2, y2 - 4.2, 2], [14, y2 - 6.6, 4], [23.6, y2 - 9, 1.6], [22, y2 - 11.2, -1.8], [12, y2 - 13.4, -1.6], [0, y2 - 15.4, 1.2], [-12, y2 - 17.4, 3], [-19, y2 - 18.8, 3]];

    const paths = [one, two, three].map((pts, which) => {
      const curve = new CatmullRomCurve3(pts.map(v), false, 'centripetal');
      const n = pts.length * 12;
      const at = curve.getSpacedPoints(n);
      // Carry the sideways direction along the curve so the rails don't twist in the loop
      let side = new Vector3(0, 0, 1);
      const sides = at.map((p, i) => {
        const t = (at[i + 1] ?? p).clone().sub(at[i - 1] ?? p).normalize();
        const flat = Math.abs(t.y) < 0.62 && !(which === 0 && i / n > 0.27 && i / n < 0.72);
        side = side.clone().addScaledVector(t, -side.dot(t)).normalize();
        if (flat) { const level = new Vector3(0, 1, 0).cross(t).normalize().negate(); if (level.dot(side) < 0) level.negate(); side.lerp(level, 0.35).normalize(); }
        return { side: side.clone(), up: side.clone().cross(t).normalize() };
      });
      for (const e of [-1, 1]) k.mesh(new TubeGeometry(new CatmullRomCurve3(at.map((p, i) => p.clone().addScaledVector(sides[i].side, e * RAIL * 0.72))), n * 2, 0.26, 8), k.accent, [0, 0, 0], { metal: 0.25, rough: 0.4 });
      for (let i = 2; i < at.length; i += 4) {
        const a = at[i].clone().addScaledVector(sides[i].side, RAIL * 0.75).addScaledVector(sides[i].up, -0.34), b = at[i].clone().addScaledVector(sides[i].side, -RAIL * 0.75).addScaledVector(sides[i].up, -0.34);
        k.rod(a.toArray(), b.toArray(), 0.17, C.dark, { shadow: false, seg: 8 });
      }
      return { ball: at.map((p, i) => p.clone().addScaledVector(sides[i].up, BALL * 0.86)), at };
    });
    // Posts under the parts that aren't in the loop
    const post = (x: number, y: number, z: number) => k.rod([x, 1.6, z], [x, y - 0.4, z], 0.34, C.woodDark);
    ([[-36, top, -9], [-20, top * 0.72, -9], [-8, top * 0.38, -9], [3, low + 1.5, -9], [23, low + 1.1, -5.4], [35, low + 1.4, 3], [21, low, 9.6], [8, low - 1.4, 9.6]] as V3[]).forEach(p => post(...p));
    ([two[1], two[2], two[3], two[5], three[1], three[3], three[5], three[7], three[8]]).forEach(p => post(...p));
    k.rod([cx, 1.6, -11.6], [cx, low + 2 * R + 2, -11.6], 0.5, C.woodDark); k.rod([cx, low + 2 * R + 1.4, -11.6], [cx, low + 2 * R + 0.7, -7.3], 0.3, C.woodDark);

    // Start gate held by a pencil, and a cup that stops the ball
    const pencil = k.group([-33.2, top + 0.5, -9]);
    k.cyl(0.36, 13, C.yellow, [0, 6.6, 0], { seg: 6, parent: pencil }); k.cyl(0.38, 1, '#ef8fa0', [0, 13.5, 0], { parent: pencil });
    k.spin([[0.01, 0], [2.3, 0], [2.6, 4.4], [2.2, 4.4], [2, 0.6]], C.dark, [-23.6, 1.6, 3]); k.cyl(2, 0.8, C.foam, [-23.6, 2.6, 3]);

    // Elevator 1: first-class lever, pivot between a wheel and axle and the ball
    const beam = (x0: number, x1: number, pivotX: number, z: number, y: number, color: string) => {
      const g = k.group([pivotX, y, z]);
      k.box([x1 - x0, 0.8, 1.2], color, [(x0 + x1) / 2 - pivotX, 0, 0], { r: 0.2, parent: g });
      return g;
    };
    const za = 12.9;
    const l1 = beam(-3.2, 12, 8.4, za, 13.4, C.wood);
    k.box([1.2, 12, 0.8], C.woodDark, [8.4, 7.6, za + 1.1], { r: 0.1 }); k.cyl(0.5, 3, C.steel, [8.4, 13.4, za + 0.3], { axis: 'z', metal: 0.7 });
    k.cyl(2.5, 0.7, C.cyan, [14.6, 13.4, za], { axis: 'z' }); k.cyl(1, 1.6, C.steel, [14.6, 13.4, za], { axis: 'z', metal: 0.7 }); k.box([1.2, 12, 0.8], C.woodDark, [14.6, 7.6, za + 1.1], { r: 0.1 });
    k.cyl(1.2, 2.8, C.steel, [17.1, 8.4, za], { metal: 0.7 }); k.rod([17.1, 9.6, za], [17.1, 13.4, za], 0.08, C.dark, { shadow: false });
    // Elevator 2: second-class lever, pivot at one end, lifted by a string over a pulley
    const l2 = beam(-37, -21.4, -37, -5.6, 5.4, C.wood);
    k.cyl(0.5, 3, C.steel, [-37, 5.4, -5.6], { axis: 'z', metal: 0.7 }); k.box([1.2, 5, 0.8], C.woodDark, [-37, 3.4, -6.8], { r: 0.1 });
    k.box([1, 32, 1], C.woodDark, [-18.6, 17.4, -6.4], { r: 0.1 }); k.cyl(2, 0.8, C.orange, [-19.4, 32, -5.6], { axis: 'z' }); k.rod([-21.4, 32, -5.6], [-21.4, 6, -5.6], 0.08, C.dark, { shadow: false }); k.rod([-17.4, 32, -5.6], [-17.4, 20, -5.6], 0.08, C.dark, { shadow: false }); k.cyl(1.4, 3, C.steel, [-17.4, 18.4, -5.6], { metal: 0.7 });

    const ball = k.ball(BALL, C.metal, [0, 0, 0], { metal: 0.95, rough: 0.16 });
    const total = [3.4, 0.9, 1.6, 0.9, 2.2];
    const frame = (time: number) => {
      const along = (pts: Vector3[], u: number) => { const f = clamp01(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)); ball.position.lerpVectors(pts[i], pts[i + 1], f - i); };
      const [a, b, c] = paths.map(p => p.ball);
      l1.rotation.z = -0.1; l2.rotation.z = 0;
      pencil.position.y = top + 0.5 + (time > 0 ? 8 : 0);
      let t = Math.max(0, time - 0.2);
      if (t <= total[0]) { const u = t / total[0]; along(a, u * (0.55 + 0.45 * u)); return; }
      t -= total[0];
      if (t <= total[1]) { const u = t / total[1]; ball.position.lerpVectors(a[a.length - 1], b[0], u); ball.position.z += Math.sin(u * Math.PI) * 2.2; l1.rotation.z = -0.1 - Math.sin(u * Math.PI) * 0.4; return; }
      t -= total[1];
      if (t <= total[2]) { along(b, t / total[2]); return; }
      t -= total[2];
      if (t <= total[3]) { const u = t / total[3]; ball.position.lerpVectors(b[b.length - 1], c[0], u); l2.rotation.z = u * 0.62; return; }
      t -= total[3];
      if (t <= total[4]) { along(c, t / total[4]); return; }
      ball.position.set(-23.6, 4, 3);
    };
    frame(0);

    const size = Math.max(0, 60 - H);
    const inside = low + RAIL * 0.2, highest = inside + lh;
    return {
      parts: [
        { id: 'start', name: 'Start', text: 'You hold the ball back with a pencil until “Go”. Label the start line.', ref: '3.d', at: [-33.2, top + 7, -8.4], look: [[-14, top + 16, 34], [-33, top, -8]] },
        { id: 'loop', name: 'Loop', text: 'Open enough to lift the ball out. 3 points for each whole centimeter of height.', ref: '3.k', at: [cx + R * 0.94, low + R, -7.4], look: [[34, 34, 48], [13, 20, -7]] },
        { id: 'cross', name: 'Crossing point', text: 'The two pieces of track have to touch here. Label it, because loop height is measured from this point.', ref: '3.k.v', at: [cx - 0.6, low - 0.6, -5], look: [[24, 18, 24], [13, 11, -7]] },
        { id: 'type1', name: 'Type 1 elevator', text: 'A first-class lever with a wheel and axle. It has to lift the ball at least 10 cm.', ref: '3.j.i.1', at: [8.4, 14.6, za + 1], look: [[14, 26, 58], [6, 12, 10]] },
        { id: 'type2', name: 'Type 2 elevator', text: 'A second-class lever with a pulley. It has to lift the ball at least 10 cm.', ref: '3.j.i.2', at: [-19.4, 34.4, -5.6], look: [[-14, 38, 56], [-24, 18, -4]] },
        { id: 'stop', name: 'Finish', text: 'Something has to stop the ball safely after the finish line.', ref: '3.h', at: [-23.6, 6.4, 4] },
      ],
      dims: [
        { a: [-40, 0, 15], b: [40, 0, 15], text: '80.0 cm at most', push: [0, 0, 7] },
        { a: [40, 0, -15], b: [40, 0, 15], text: '30.0 cm', push: [7, 0, 0] },
        { a: [40, 0, -15], b: [40, 60, -15], text: '60.0 cm', push: [7, 0, 0] },
        { a: [cx, inside, -7.3], b: [cx, highest, -7.3], text: `${lh.toFixed(1)} cm loop` },
        { a: [-3, low - 2.4, 9.6], b: [-3, low - 2.4 + lift1, 9.6], text: '10 cm or more', push: [0, 0, 6] },
      ],
      readout: [{ label: 'Loop score', value: `${3 * Math.floor(lh)}` }, { label: 'Size score', value: `${size}` }],
      play: { label: 'Release the ball', seconds: 0.2 + total.reduce((a, b) => a + b, 0) + 0.3, frame },
    };
  },
});
export default model;
