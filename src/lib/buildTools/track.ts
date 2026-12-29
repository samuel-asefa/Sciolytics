/**
 * Geometry behind the track planners. Hovercraft lengths are in cm; the vehicle tracks use meters
 * down the track and cm for anything sideways. Positive is left, facing the finish.
 */

const RAD = Math.PI / 180;

/** The value a normal spread stays under this share of the time (Acklam's approximation) */
export function normalAt(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - 0.02425) return -normalAt(1 - p);
  const q = p - 0.5, r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
/** Share of a normal spread within ±z */
export function within(z: number): number {
  if (z <= 0) return 0;
  // Abramowitz and Stegun 7.1.26, good to 1.5e-7
  const x = z / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
  return 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
}
const spreadOf = (count: number, sd: number) => Array.from({ length: count }, (_, i) => sd * normalAt((i + 0.5) / count));

// ── Hovercraft ───────────────────────────────────────────────────────────────

export const HOVER = {
  /** Between the timing lines */
  length: 185,
  /** Center to rail */
  half: 22.5,
  /** The dowel is let go this far behind the start line */
  behind: 5,
  /** Dowel to the front of the craft */
  dowel: 2,
};
const TRAVEL = HOVER.length + HOVER.behind;

export interface Craft {
  width: number;
  length: number;
  /** Center of the craft from the center of the track at release */
  offset: number;
  /** Degrees left of straight */
  aim: number;
  /** Sideways drift by the finish line, on top of the aim */
  drift: number;
  /** Friction against the rail, 0 to 1 */
  grip: number;
}

export interface Pose { x: number; y: number; a: number }

/** Where the craft's center is after the dowel has gone s cm, if there were no rails */
export function poseAt(c: Craft, s: number): Pose {
  const u = s / TRAVEL;
  return {
    x: s - HOVER.behind - (c.length / 2 - HOVER.dowel),
    y: c.offset + Math.tan(c.aim * RAD) * s + c.drift * u * u,
    a: c.aim + Math.atan((2 * c.drift * u) / TRAVEL) / RAD,
  };
}
/** Center to the corner that sticks out furthest sideways, at this angle */
const reach = (c: Craft, a: number) => (c.width / 2) * Math.cos(a * RAD) + (c.length / 2) * Math.abs(Math.sin(a * RAD));

export interface HoverRun {
  /** Dowel position at first contact, or null for a clean run */
  touch: number | null;
  side: 'left' | 'right';
  /** The corner digs in and the run stops there */
  digs: boolean;
  /** Smallest gap to a rail on a clean run */
  spare: number;
  /** Extra time, as a share of a clean run */
  slower: number;
  /** Points lost against a clean run on target with a full load */
  lost: number;
}

/**
 * Lets the craft go and follows it to the first rail it meets. On contact it loses its sideways speed,
 * and friction takes some forward speed. If friction turns it harder than the rail straightens it,
 * the corner digs in and the run ends there.
 */
export function hoverRun(c: Craft, step = 0.5): HoverRun {
  let spare = Infinity;
  for (let s = 0; s <= TRAVEL; s += step) {
    const p = poseAt(c, s);
    const gap = HOVER.half - Math.abs(p.y) - reach(c, p.a);
    if (gap >= 0) { spare = Math.min(spare, gap); continue; }
    const x = Math.max(0, s - HOVER.behind);
    const left = HOVER.length - x;
    const angle = Math.abs(p.a) * RAD;
    const kept = Math.cos(angle) - c.grip * Math.sin(angle);
    const digs = c.grip * c.width > c.length || kept <= 0;
    const share = x / HOVER.length;
    const slower = digs ? 0 : (left / HOVER.length) * (1 / kept - 1);
    return { touch: s - HOVER.behind, side: p.y >= 0 ? 'left' : 'right', digs, spare: 0, slower, lost: digs ? 40 + 60 * (1 - share) : Math.min(40, 40 * slower) };
  }
  return { touch: null, side: 'left', digs: false, spare, slower: 0, lost: 0 };
}

/** Aims that stay off both rails, or null when none do */
export function hoverWindow(c: Craft): [number, number] | null {
  let lo: number | null = null, hi = 0;
  for (let i = -150; i <= 150; i++) {
    if (hoverRun({ ...c, aim: i / 10 }, 2).touch === null) { lo ??= i / 10; hi = i / 10; }
  }
  return lo === null ? null : [lo, hi];
}

export interface HoverOdds {
  /** Share of launches that touch a rail */
  chance: number;
  /** Average points lost to the rails over all launches */
  lost: number;
  /** Where nine launches in ten pass: dowel position, low and high side */
  band: { x: number; lo: number; hi: number }[];
}

/** The same launch over and over, with your usual errors. "Most" means about 19 in 20. */
export function hoverOdds(c: Craft, most: { aim: number; place: number }): HoverOdds {
  const launches = spreadOf(21, most.aim / 2).flatMap(a => spreadOf(9, most.place / 2).map(o => ({ ...c, aim: c.aim + a, offset: c.offset + o })));
  const runs = launches.map(l => hoverRun(l, 2));
  const band = Array.from({ length: 24 }, (_, i) => {
    const s = (TRAVEL * i) / 23;
    const ys = launches.map(l => {
      const p = poseAt(l, s);
      const most = HOVER.half - l.width / 2;
      return Math.max(-most, Math.min(most, p.y));
    }).sort((a, b) => a - b);
    return { x: poseAt(c, s).x, lo: ys[Math.floor(ys.length * 0.05)], hi: ys[Math.floor(ys.length * 0.95)] };
  });
  return {
    chance: runs.filter(r => r.touch !== null).length / runs.length,
    lost: runs.reduce((a, r) => a + r.lost, 0) / runs.length,
    band,
  };
}

// ── Scrambler ────────────────────────────────────────────────────────────────

/** Outside can to the center line, in cm */
export const OUTSIDE_CAN = 100;

export interface ArcPlan {
  /** How far left the car is at the halfway line, in cm */
  bulge: number;
  /** Degrees left of straight at the start */
  angle: number;
  /** Turning radius in m */
  radius: number;
  /** Path length in m */
  length: number;
}

/** The circle through the start, the middle of the gap and the target */
export function arcPlan(track: number, gap: number | null): ArcPlan {
  if (gap === null) return { bulge: 0, angle: 0, radius: Infinity, length: track };
  const m = (OUTSIDE_CAN - gap / 2) / 100;
  const half = 2 * Math.atan((2 * m) / track);
  const radius = ((track / 2) ** 2 + m * m) / (2 * m);
  return { bulge: m * 100, angle: half / RAD, radius, length: 2 * radius * half };
}

/** Share of runs that clear both cans, when most runs leave within ±most degrees of your aim */
export function clearChance(track: number, gap: number, carWidth: number, most: number): number {
  const spare = (gap - carWidth) / 2;
  if (spare <= 0) return 0;
  const sd = Math.tan((most / 2) * RAD) * (track / 2) * 100;
  return sd > 0 ? within(spare / sd) : 1;
}
/** Points the cans are worth on average: the bonus times how often you'd earn it */
export const canWorth = (track: number, gap: number, carWidth: number, most: number) => clearChance(track, gap, carWidth, most) * 0.5 * (110 - gap);

/** The gap worth the most on average, in whole cm */
export function bestGap(track: number, carWidth: number, most: number): number {
  let best = 100;
  for (let g = Math.ceil(carWidth) + 1; g <= 100; g++) if (canWorth(track, g, carWidth, most) > canWorth(track, best, carWidth, most) + 1e-6) best = g;
  return best;
}
/** Average distance from the target caused by aim alone, in cm */
export const aimMiss = (track: number, most: number) => Math.tan((most / 2) * RAD) * track * 100 * Math.sqrt(2 / Math.PI);

// ── Electric Vehicle ─────────────────────────────────────────────────────────

/** Middle of the 6 to 7 cm the rules allow */
const BOTTLE = 6.5;

export interface VehiclePlan {
  /** All in m */
  forward: number;
  back: number;
  total: number;
}

/**
 * Drive until the bottle is `past` cm beyond its line, then back up until the rear is on the target.
 * The line is at least 100 cm out and a car at most 80 cm long, so there is always some backing up.
 */
export function vehiclePlan(o: { track: number; line: number; length: number; past: number }): VehiclePlan {
  const len = o.length / 100;
  const forward = o.track + o.line + o.past / 100 - len;
  const back = forward - o.track;
  return { forward, back, total: forward + back };
}

/** What the bottle costs when its near side stops e cm past the line. Short of it is negative. */
export function bottleCost(e: number): number {
  if (e > 0) return e - 20;
  const short = -e;
  return short < BOTTLE ? Math.min(short, BOTTLE - short) : short - BOTTLE;
}
/** How far past its line to aim the bottle, when most stops land within ±most cm */
export function bestPast(most: number): { past: number; cost: number } {
  const errors = spreadOf(101, most / 2);
  let best = { past: 0, cost: Infinity };
  for (let past = 0; past <= 40; past += 0.5) {
    const cost = errors.reduce((a, e) => a + bottleCost(past + e), 0) / errors.length;
    if (cost < best.cost - 1e-9) best = { past, cost };
  }
  return best;
}
