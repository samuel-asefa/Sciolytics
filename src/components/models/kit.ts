/** Small helpers for building models out of simple solids. Every method adds to `root` unless told otherwise. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { V3 } from './types';

export const COLORS = {
  wood: '#dcb780', woodDark: '#b98a52', ply: '#e6cfa6', metal: '#a9b2bd', steel: '#7b8592', dark: '#2c3139', rubber: '#23262b',
  white: '#f6f6f4', paper: '#fbfaf5', red: '#e24b4b', orange: '#f08a2c', yellow: '#f6c33c', green: '#35b56f', blue: '#2f7fe0', cyan: '#46c2dd',
  water: '#58b6ef', floor: '#e3d3b8', tape: '#2f6fdb', nickel: '#b9bfc6', copper: '#c9783f', clear: '#cfe6f5', foam: '#f3e9d2',
} as const;

export interface Look { opacity?: number; metal?: number; rough?: number; glow?: number; parent?: THREE.Object3D; rot?: V3; shadow?: boolean; flat?: boolean }

const vec = (v: V3) => new THREE.Vector3(...v);

export class Kit {
  root = new THREE.Group();
  private materials = new Map<string, THREE.MeshStandardMaterial>();
  /** The event's own colour */
  readonly accent: string;

  constructor(accent: string) { this.accent = accent; }

  material(color: string, o: Look = {}) {
    const { opacity = 1, metal = 0, rough = 0.62, glow = 0, flat = false } = o;
    const key = [color, opacity, metal, rough, glow, flat].join();
    let m = this.materials.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        color, metalness: metal, roughness: rough, flatShading: flat, transparent: opacity < 1, opacity,
        depthWrite: opacity >= 1, side: opacity < 1 ? THREE.DoubleSide : THREE.FrontSide,
        emissive: glow ? color : '#000000', emissiveIntensity: glow,
      });
      this.materials.set(key, m);
    }
    return m;
  }

  mesh(geometry: THREE.BufferGeometry, color: string, at: V3 = [0, 0, 0], o: Look = {}) {
    const m = new THREE.Mesh(geometry, this.material(color, o));
    m.position.set(...at);
    if (o.rot) m.rotation.set(...o.rot);
    const solid = (o.opacity ?? 1) >= 0.7;
    m.castShadow = o.shadow ?? solid;
    m.receiveShadow = solid;
    (o.parent ?? this.root).add(m);
    return m;
  }

  group(at: V3 = [0, 0, 0], parent: THREE.Object3D = this.root) {
    const g = new THREE.Group();
    g.position.set(...at);
    parent.add(g);
    return g;
  }

  /** Width, height and depth around a center point; `r` rounds the edges. */
  box(size: V3, color: string, at: V3, o: Look & { r?: number } = {}) {
    const g = o.r ? new RoundedBoxGeometry(...size, 3, Math.min(o.r, Math.min(...size) / 2.05)) : new THREE.BoxGeometry(...size);
    return this.mesh(g, color, at, o);
  }

  cyl(r: number, h: number, color: string, at: V3, o: Look & { top?: number; axis?: 'x' | 'y' | 'z'; seg?: number; open?: boolean } = {}) {
    const g = new THREE.CylinderGeometry(o.top ?? r, r, h, o.seg ?? 36, 1, o.open ?? false);
    if (o.axis === 'x') g.rotateZ(-Math.PI / 2);
    if (o.axis === 'z') g.rotateX(Math.PI / 2);
    return this.mesh(g, color, at, o);
  }

  /** A round bar between two points. */
  rod(a: V3, b: V3, r: number, color: string, o: Look & { seg?: number } = {}) {
    const from = vec(a), dir = vec(b).sub(from);
    const m = this.mesh(new THREE.CylinderGeometry(r, r, dir.length(), o.seg ?? 14), color, [0, 0, 0], o);
    m.position.copy(from).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return m;
  }

  /** A square stick between two points. */
  stick(a: V3, b: V3, w: number, color: string, o: Look = {}) {
    const from = vec(a), dir = vec(b).sub(from);
    const m = this.mesh(new THREE.BoxGeometry(w, w, dir.length()), color, [0, 0, 0], o);
    m.position.copy(from).addScaledVector(dir, 0.5);
    m.lookAt(vec(b));
    return m;
  }

  ball(r: number, color: string, at: V3, o: Look = {}) {
    return this.mesh(new THREE.SphereGeometry(r, 36, 24), color, at, o);
  }

  /** A bent pipe or string through the points. */
  tube(points: V3[], r: number, color: string, o: Look & { closed?: boolean; tension?: number } = {}) {
    const curve = new THREE.CatmullRomCurve3(points.map(vec), o.closed ?? false, 'catmullrom', o.tension ?? 0.5);
    return this.mesh(new THREE.TubeGeometry(curve, Math.max(24, points.length * 14), r, 10, o.closed ?? false), color, [0, 0, 0], o);
  }

  /** Spins a [radius, height] outline around the upright axis: bottles, cups, bulbs. */
  spin(outline: [number, number][], color: string, at: V3, o: Look = {}) {
    const m = this.mesh(new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), 48), color, at, o);
    m.material.side = THREE.DoubleSide;
    return m;
  }

  /** A flat outline in x and y, given a thickness in z. */
  slab(outline: [number, number][], depth: number, color: string, at: V3, o: Look & { holes?: [number, number][][]; bevel?: number } = {}) {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    for (const h of o.holes ?? []) shape.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
    const b = o.bevel ?? 0;
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 20 });
    g.translate(0, 0, -depth / 2);
    return this.mesh(g, color, at, o);
  }

  /** Tape or paint lying on a floor: width in x, length in z. */
  tape(w: number, l: number, color: string, at: V3, o: Look = {}) {
    const m = this.mesh(new THREE.PlaneGeometry(w, l), color, at, { shadow: false, rough: 0.8, ...o });
    m.rotation.set(-Math.PI / 2, 0, o.rot?.[1] ?? 0);
    return m;
  }

  /** A see-through sheet marking an allowed or forbidden area. */
  zone(size: V3, color: string, at: V3, o: Look = {}) {
    return this.box(size, color, at, { opacity: 0.24, shadow: false, rough: 1, ...o });
  }

  /** Just the edges of a box, for size limits. */
  frame(size: V3, at: V3, color: string, r: number, parent?: THREE.Object3D) {
    const [w, h, d] = size.map(n => n / 2);
    const g = this.group(at, parent);
    const c = (x: number, y: number, z: number): V3 => [x * w, y * h, z * d];
    for (const [p, q] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      this.rod(c(-1, p, q), c(1, p, q), r, color, { parent: g, shadow: false, glow: 0.25 });
      this.rod(c(p, -1, q), c(p, 1, q), r, color, { parent: g, shadow: false, glow: 0.25 });
      this.rod(c(p, q, -1), c(p, q, 1), r, color, { parent: g, shadow: false, glow: 0.25 });
    }
    return g;
  }

  /** A wheel standing up, rolling along x. */
  wheel(r: number, w: number, at: V3, parent: THREE.Object3D, hub = this.accent) {
    const g = this.group(at, parent);
    this.cyl(r, w, COLORS.rubber, [0, 0, 0], { axis: 'z', parent: g, rough: 0.85 });
    this.cyl(r * 0.68, w * 1.06, hub, [0, 0, 0], { axis: 'z', parent: g });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      this.cyl(r * 0.16, w * 1.1, COLORS.dark, [Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, 0], { axis: 'z', parent: g, seg: 14 });
    }
    return g;
  }

  /** The soft shadow under everything when there's no floor. */
  ground(size: number, y = 0) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShadowMaterial({ opacity: 0.2 }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    m.receiveShadow = true;
    this.root.add(m);
    return m;
  }

  /** Empties the model so it can be built again with new settings. */
  clear() {
    this.root.traverse(o => {
      if (!(o instanceof THREE.Mesh)) return;
      (o.geometry as THREE.BufferGeometry).dispose();
      if (o.material instanceof THREE.ShadowMaterial) o.material.dispose();
    });
    this.root.clear();
  }

  dispose() {
    this.clear();
    this.materials.forEach(m => m.dispose());
    this.materials.clear();
  }
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
/** Slow start, slow stop */
export const ease = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
