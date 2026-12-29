/**
 * How each build event is scored in the 2027 rules, both divisions.
 * `npm run scores` checks these against the manual's own worked examples.
 */
import type { BuildTool, Field, Part, Score, Values } from './types';

const n = (v: Values, id: string) => Number(v[id] ?? 0) || 0;
const on = (v: Values, id: string) => v[id] === true;
const has = (v: Values, id: string) => typeof v[id] === 'number';
/** 12.50 → "12.5" */
export const tidy = (x: number, digits = 2) => {
  const s = (Math.abs(x) < 0.5 * 10 ** -digits ? 0 : x).toFixed(digits);
  return (s.includes('.') ? s.replace(/\.?0+$/, '') : s).replace('-', '−');
};
const t = tidy;
const sum = (parts: Part[]) => parts.reduce((a, p) => a + p.value, 0);
/** A step toward a target, without going past it */
const toward = (x: number, target: number, step: number) => (Math.abs(x - target) <= step ? target : x + Math.sign(target - x) * step);
const set = (v: Values, id: string, value: number | boolean | string): Values => ({ ...v, [id]: value });

/** Multipliers that shrink a score, shown as one line */
function shrink(parts: Part[], factor: number, label: string, how: string): Part[] {
  if (factor === 1) return parts;
  const cost = sum(parts) * (factor - 1);
  return [...parts, { id: 'penalty', label, value: cost, how, lost: -cost }];
}
const times = (list: [number, number][]) => list.filter(([, k]) => k > 0).map(([f, k]) => (k > 1 ? `${f}^${k}` : `${f}`)).join(' × ');

const VIOLATIONS: Field[] = [
  { id: 'construction', label: 'Construction violations', kind: 'count', min: 0, max: 6, value: 0 },
  { id: 'competition', label: 'Competition violations', kind: 'count', min: 0, max: 6, value: 0 },
];
/** Vehicle events charge a flat price, however many there are */
const VEHICLE_PENALTIES: Field[] = [
  { id: 'competition', label: 'Competition violation', kind: 'check', value: false, help: '150 points, however many there are' },
  { id: 'construction', label: 'Construction violation', kind: 'check', value: false, help: '300 points, however many there are' },
  { id: 'kit', label: 'Kit rule broken', kind: 'check', value: false, help: '50 points a run' },
  { id: 'unimpounded', label: 'Not impounded', kind: 'check', value: false, help: '5,000 points on your final score', keep: true },
];
const vehiclePenalties = (v: Values): Part[] => {
  const cost = (on(v, 'competition') ? 150 : 0) + (on(v, 'construction') ? 300 : 0) + (on(v, 'kit') ? 50 : 0) + (on(v, 'unimpounded') ? 5000 : 0);
  return cost ? [{ id: 'penalty', label: 'Penalties', value: cost, lost: cost }] : [];
};

const LOG_BONUS: Field = {
  id: 'log', label: 'Flight log', kind: 'pick', value: 'full', keep: true,
  options: [{ id: 'full', label: 'Complete' }, { id: 'part', label: 'Partial' }, { id: 'none', label: 'None' }],
};
const logBonus = (v: Values) => ({ full: 1.2, part: 1.1, none: 1 }[String(v.log)] ?? 1);
const flightScore = (v: Values): Score => {
  const time = n(v, 'time');
  const k = logBonus(v);
  return {
    total: time * k,
    parts: [
      { id: 'time', label: 'Flight time', value: time },
      { id: 'log', label: 'Flight log bonus', value: time * (k - 1), max: time * 0.2, how: `${t(time)} s × ${t(k - 1, 1)}`, lost: time * (1.2 - k) },
    ],
    notes: [],
  };
};
const fullLog = (v: Values) => (v.log === 'full' ? null : set(v, 'log', 'full'));

// ── Hovercraft ───────────────────────────────────────────────────────────────

const HOVER_TRACK = 185;
const hovercraft: BuildTool = {
  id: 'hovercraft', better: 'high', unit: 'points', digits: 1, perfect: 100, noun: 'run', tries: 2, counts: 'best',
  day: 'Two complete runs in 8 minutes, and the better one counts. A perfect run is 100.',
  planner: 'hover',
  cols: ['target', 'time', 'rolls', 'loose'],
  groups: [
    {
      title: 'The run',
      fields: [
        { id: 'finished', label: 'Reached the finish line', kind: 'check', value: true },
        { id: 'target', label: 'Target time', kind: 'number', unit: 's', min: 1, max: 60, step: 0.5, example: 12, keep: true, range: d => (d === 'B' ? [6, 18] : [6, 26]) },
        { id: 'time', label: 'Run time', kind: 'number', unit: 's', min: 0, max: 120, step: 0.01, example: 13.1, timer: true, show: v => v.finished !== false },
        { id: 'short', label: 'Distance left to the finish', kind: 'number', unit: 'cm', min: 0, max: HOVER_TRACK, step: 0.1, example: 60, show: v => v.finished === false },
      ],
    },
    {
      title: 'The load',
      fields: [
        { id: 'rolls', label: 'Rolls of nickels', kind: 'count', min: 0, max: 4.5, step: 0.5, value: 4.5, keep: true, help: 'The half roll counts as 0.5' },
        { id: 'loose', label: 'Loose nickels', kind: 'number', min: 0, max: 20, step: 1, value: 20, keep: true },
        { id: 'ramp', label: 'Used the ramp', kind: 'check', value: false, keep: true, help: 'Halves distance, and mass scores 0' },
      ],
    },
    { title: 'Penalties', fold: true, fields: [...VIOLATIONS, { id: 'missed', label: 'Missed impound', kind: 'check', value: false, keep: true, help: 'Everything × 0.7' }] },
  ],
  score(v) {
    const target = n(v, 'target');
    const done = v.finished !== false;
    const ramp = on(v, 'ramp');
    const share = done ? 1 : Math.max(0, (HOVER_TRACK - n(v, 'short')) / HOVER_TRACK);
    const off = Math.abs(n(v, 'time') - target);
    const distance = 40 * share * (ramp ? 0.5 : 1);
    const time = done && target > 0 ? Math.max(0, 40 * (1 - off / target)) : 0;
    const load = Math.min(20, 4 * n(v, 'rolls') + 0.1 * n(v, 'loose'));
    const mass = ramp ? 0 : load * share;
    const parts: Part[] = [
      { id: 'distance', label: 'Distance', value: distance, max: 40, how: done ? (ramp ? '40 × 0.5 for the ramp' : 'Finished the track') : `40 × ${t(share * 100, 0)}% of the track${ramp ? ' × 0.5' : ''}` },
      { id: 'time', label: 'Time', value: time, max: 40, how: done ? `${t(off)} s off a ${t(target)} s target` : 'Only finished runs score time' },
      { id: 'mass', label: 'Mass', value: mass, max: 20, how: ramp ? 'None with the ramp' : `${done ? '' : '('}4 × ${t(n(v, 'rolls'), 1)} + 0.1 × ${n(v, 'loose')}${done ? '' : `) × ${t(share * 100, 0)}% of the track`}` },
    ].map(p => ({ ...p, lost: p.max - p.value }));
    const c = n(v, 'construction'), k = n(v, 'competition'), miss = on(v, 'missed') ? 1 : 0;
    const all = shrink(parts, 0.8 ** c * 0.9 ** k * 0.7 ** miss, 'Penalties', `Everything × ${times([[0.8, c], [0.9, k], [0.7, miss]])}`);
    const notes = done && target > 0 && n(v, 'time') > 2 * target ? ['Past twice the target time the run stops and counts as incomplete. Turn off “Reached the finish line” and enter the distance left.'] : [];
    return { total: sum(all), parts: all, notes };
  },
  nudges: [
    { label: '0.5 s closer to the target', change: v => (v.finished !== false && n(v, 'time') !== n(v, 'target') ? set(v, 'time', toward(n(v, 'time'), n(v, 'target'), 0.5)) : null) },
    { label: 'One more roll of nickels', change: v => (n(v, 'rolls') < 4.5 && !on(v, 'ramp') ? set(v, 'rolls', Math.min(4.5, n(v, 'rolls') + 1)) : null) },
    { label: '10 cm further down the track', change: v => (v.finished === false ? set(v, 'short', Math.max(0, n(v, 'short') - 10)) : null) },
    { label: 'Running without the ramp', change: v => (on(v, 'ramp') ? set(v, 'ramp', false) : null) },
    { label: 'One less construction violation', change: v => (n(v, 'construction') > 0 ? set(v, 'construction', n(v, 'construction') - 1) : null) },
    { label: 'One less competition violation', change: v => (n(v, 'competition') > 0 ? set(v, 'competition', n(v, 'competition') - 1) : null) },
  ],
};

// ── Boomilever ───────────────────────────────────────────────────────────────

const FULL_LOAD = 15000;
const boomilever: BuildTool = {
  id: 'boomilever', better: 'high', unit: 'points', digits: 0, noun: 'test', tries: 1, counts: 'best',
  day: 'You test one boomilever, once. Its load scored divided by its mass is your score.',
  cols: ['mass', 'load', 'low'],
  groups: [
    {
      title: 'The test',
      fields: [
        { id: 'mass', label: 'Mass of the boomilever', kind: 'number', unit: 'g', min: 0.1, max: 500, step: 0.01, example: 12.4 },
        { id: 'load', label: 'Load it held', kind: 'number', unit: 'g', min: 0, max: FULL_LOAD, step: 1, example: 13200, help: 'Count the loading block, chain and bucket too. 15,000 g is the most.' },
        { id: 'low', label: 'Built for the bonus', kind: 'check', value: false, keep: true, help: 'Touches the wall only above the bonus line' },
      ],
    },
    {
      title: 'For your notes', fold: true, note: 'These don’t change the score.',
      fields: [
        { id: 'guess', label: 'Load you estimated', kind: 'number', unit: 'g', min: 0, max: FULL_LOAD, step: 1, optional: true, help: 'The closer estimate breaks ties' },
        { id: 'reach', label: 'Distance from the wall to the chain', kind: 'number', unit: 'cm', min: 0, max: 60, step: 0.1, optional: true, keep: true, range: () => [40, 45] },
      ],
    },
  ],
  score(v, d) {
    const mass = n(v, 'mass');
    const load = Math.min(FULL_LOAD, n(v, 'load'));
    const extra = d === 'B' ? 5000 : 7500;
    const bonus = on(v, 'low') && load >= FULL_LOAD ? extra : 0;
    const per = (g: number) => (mass > 0 ? g / mass : 0);
    const notes = on(v, 'low') && load < FULL_LOAD ? [`The ${extra.toLocaleString('en-US')} g bonus needs the full 15,000 g. This one is ${t(FULL_LOAD - load, 0)} g short.`] : [];
    return {
      total: per(load + bonus),
      parts: [
        { id: 'load', label: 'Load held', value: per(load), how: `${load.toLocaleString('en-US')} g ÷ ${t(mass)} g` },
        ...(bonus ? [{ id: 'bonus', label: 'Bonus load', value: per(bonus), how: `${bonus.toLocaleString('en-US')} g ÷ ${t(mass)} g` }] : []),
      ],
      notes,
    };
  },
  nudges: [
    { label: '1 g lighter', change: v => (n(v, 'mass') > 1.5 ? set(v, 'mass', n(v, 'mass') - 1) : null) },
    { label: '500 g more load', change: v => (n(v, 'load') < FULL_LOAD ? set(v, 'load', Math.min(FULL_LOAD, n(v, 'load') + 500)) : null) },
    { label: 'Holding the full 15 kg', change: v => (n(v, 'load') < FULL_LOAD - 500 ? set(v, 'load', FULL_LOAD) : null) },
    { label: 'The bonus at the same mass', change: v => (!on(v, 'low') ? { ...v, low: true, load: FULL_LOAD } : null) },
  ],
};

// ── Electric Vehicle ─────────────────────────────────────────────────────────

const electricVehicle: BuildTool = {
  id: 'electric-vehicle', better: 'low', unit: 'points', digits: 1, noun: 'run', tries: 2, counts: 'best',
  day: 'Two runs in 8 minutes, and the lower score counts. Every run starts at 100.',
  planner: 'vehicle',
  cols: ['track', 'off', 'bottleOff', 'time'],
  groups: [
    {
      title: 'The run',
      fields: [
        { id: 'finished', label: 'The run counted', kind: 'check', value: true, help: 'Off means a failed run' },
        { id: 'track', label: 'Target distance', kind: 'number', unit: 'm', min: 1, max: 12, step: 0.01, optional: true, keep: true, range: () => [5, 9] },
        { id: 'target', label: 'Target time', kind: 'number', unit: 's', min: 1, max: 60, step: 0.5, example: 14, keep: true, range: () => [10, 20] },
        { id: 'off', label: 'Car to the target', kind: 'number', unit: 'cm', min: 0, max: 1500, step: 0.1, example: 22.5, show: v => v.finished !== false },
        { id: 'time', label: 'Run time', kind: 'number', unit: 's', min: 0, max: 120, step: 0.01, example: 16.37, timer: true, show: v => v.finished !== false },
      ],
    },
    {
      title: 'The bottle',
      fields: [
        { id: 'valid', label: 'Bottle got past the target, upright', kind: 'check', value: true, help: 'Off counts as 400 cm away', show: v => v.finished !== false },
        { id: 'bottleOff', label: 'Bottle to its line', kind: 'number', unit: 'cm', min: 0, max: 400, step: 0.1, example: 12.1, show: v => v.finished !== false && v.valid !== false },
        { id: 'past', label: 'Completely past the line', kind: 'check', value: true, help: '20 points off', show: v => v.finished !== false && v.valid !== false },
        { id: 'opening', label: 'Pusher opening', kind: 'number', unit: 'cm', min: 0, max: 35, step: 0.1, value: 16, keep: true, help: '35 if there’s no pusher' },
      ],
    },
    {
      title: 'Penalties', fold: true,
      fields: [...VEHICLE_PENALTIES, { id: 'used', label: 'Event time used, Nationals only', kind: 'number', unit: 's', min: 0, max: 600, step: 1, optional: true, help: 'Finishing early takes off 1 point for every 30 seconds left' }],
    },
  ],
  score(v) {
    const done = v.finished !== false;
    const valid = v.valid !== false;
    const car = done ? 2 * n(v, 'off') : 2500;
    const bottle = done ? (valid ? n(v, 'bottleOff') : 400) : 0;
    const off = Math.abs(n(v, 'target') - (done ? n(v, 'time') : 0));
    const past = done && valid && on(v, 'past');
    const parts: Part[] = [
      { id: 'base', label: 'Every run', value: 100 },
      { id: 'distance', label: 'Car distance', value: car, how: done ? `2 × ${t(n(v, 'off'), 1)} cm` : 'A failed run', lost: car },
      ...(done ? [{ id: 'bottle', label: 'Bottle distance', value: bottle, how: valid ? `1 × ${t(bottle, 1)} cm` : 'Counts as 400 cm', lost: bottle }] : []),
      { id: 'time', label: 'Time', value: 0.5 * off, how: `0.5 × ${t(off)} s off`, lost: 0.5 * off },
      ...(done ? [{ id: 'past', label: 'Bottle past its line', value: past ? -20 : 0, how: past ? undefined : 'Not past the line', lost: past ? 0 : 20 }] : []),
      { id: 'pusher', label: 'Pusher bonus', value: 1.5 * (n(v, 'opening') - 35), how: `1.5 × (${t(n(v, 'opening'), 1)} − 35)` },
      ...vehiclePenalties(v),
      ...(has(v, 'used') ? [{ id: 'early', label: 'Event time bonus', value: (n(v, 'used') - 480) / 30, how: `(${t(n(v, 'used'), 0)} − 480) ÷ 30` }] : []),
    ];
    return { total: sum(parts), parts, notes: done && !valid ? ['A bottle that falls, is lifted or stops short of the target counts as 400 cm away, and loses the 20 point bonus.'] : [] };
  },
  nudges: [
    { label: 'Stopping 5 cm closer', change: v => (v.finished !== false && n(v, 'off') > 0 ? set(v, 'off', Math.max(0, n(v, 'off') - 5)) : null) },
    { label: 'Bottle 5 cm closer to its line', change: v => (v.finished !== false && v.valid !== false && n(v, 'bottleOff') > 0 ? set(v, 'bottleOff', Math.max(0, n(v, 'bottleOff') - 5)) : null) },
    { label: 'Bottle completely past its line', change: v => (v.finished !== false && v.valid !== false && !on(v, 'past') ? set(v, 'past', true) : null) },
    { label: '1 s closer to the target time', change: v => (v.finished !== false && n(v, 'time') !== n(v, 'target') ? set(v, 'time', toward(n(v, 'time'), n(v, 'target'), 1)) : null) },
    { label: 'A pusher opening 2 cm narrower', change: v => (n(v, 'opening') > 8 ? set(v, 'opening', n(v, 'opening') - 2) : null) },
  ],
};

// ── Scrambler ────────────────────────────────────────────────────────────────

const scrambler: BuildTool = {
  id: 'scrambler', better: 'low', unit: 'points', digits: 1, noun: 'run', tries: 2, counts: 'best',
  day: 'Two runs in 8 minutes, and the lower score counts. A broken egg ends your turn. Every run starts at 100.',
  planner: 'scrambler',
  cols: ['track', 'off', 'time', 'gap'],
  groups: [
    {
      title: 'The run',
      fields: [
        { id: 'finished', label: 'The run counted', kind: 'check', value: true, help: 'Off means a failed run' },
        { id: 'track', label: 'Target distance', kind: 'number', unit: 'm', min: 1, max: 12, step: 0.01, optional: true, keep: true, range: () => [7, 10] },
        { id: 'off', label: 'Egg to the target', kind: 'number', unit: 'cm', min: 0, max: 1500, step: 0.1, example: 27.6, show: v => v.finished !== false },
        { id: 'time', label: 'Run time', kind: 'number', unit: 's', min: 0, max: 60, step: 0.01, example: 8.67, timer: true, show: v => v.finished !== false },
      ],
    },
    {
      title: 'The cans',
      fields: [
        { id: 'cans', label: 'Went between the cans', kind: 'check', value: true, keep: true, help: 'The whole car, without moving a can', show: v => v.finished !== false },
        { id: 'gap', label: 'Gap between the cans', kind: 'number', unit: 'cm', min: 0, max: 100, step: 0.1, example: 50, keep: true, show: v => v.finished !== false && v.cans !== false },
      ],
    },
    { title: 'Penalties', fold: true, fields: VEHICLE_PENALTIES },
  ],
  score(v) {
    const done = v.finished !== false;
    const cans = done && v.cans !== false;
    const car = done ? 2 * n(v, 'off') : 2500;
    const time = done ? n(v, 'time') : 0;
    const parts: Part[] = [
      { id: 'base', label: 'Every run', value: 100 },
      { id: 'distance', label: 'Distance', value: car, how: done ? `2 × ${t(n(v, 'off'), 1)} cm` : 'A failed run', lost: car },
      { id: 'time', label: 'Run time', value: time, how: done ? '1 a second' : undefined, lost: time },
      { id: 'cans', label: 'Can bonus', value: cans ? -0.5 * (110 - n(v, 'gap')) : 0, how: cans ? `−0.5 × (110 − ${t(n(v, 'gap'), 1)})` : 'No bonus' },
      ...vehiclePenalties(v),
    ];
    return { total: sum(parts), parts, notes: [] };
  },
  nudges: [
    { label: 'Stopping 5 cm closer', change: v => (v.finished !== false && n(v, 'off') > 0 ? set(v, 'off', Math.max(0, n(v, 'off') - 5)) : null) },
    { label: 'One second faster', change: v => (v.finished !== false && n(v, 'time') > 1 ? set(v, 'time', n(v, 'time') - 1) : null) },
    { label: 'Cans 10 cm closer together', change: v => (v.finished !== false && v.cans !== false && n(v, 'gap') > 20 ? set(v, 'gap', n(v, 'gap') - 10) : null) },
    { label: 'Going through a 50 cm gap', change: v => (v.finished !== false && v.cans === false ? { ...v, cans: true, gap: 50 } : null) },
  ],
};

// ── Mission Possible ─────────────────────────────────────────────────────────

const side = (id: string, label: string, example: number): Field => ({ id, label, kind: 'number', unit: 'cm', min: 1, max: 120, step: 0.1, example, keep: true, range: () => [0, 80] });
const missionPossible: BuildTool = {
  id: 'mission-possible', better: 'high', unit: 'points', digits: 1, noun: 'run', tries: 1, counts: 'best',
  day: 'One run. The target is 60 s at Regionals, 61 to 90 s at State and 91 to 120 s at Nationals.',
  cols: ['actions', 'final', 'target', 'time', 'touches'],
  groups: [
    {
      title: 'What worked',
      fields: [
        { id: 'start', label: 'It started with', kind: 'pick', value: '25', keep: true, options: [{ id: '0', label: 'Neither' }, { id: '25', label: '1st coin' }, { id: '50', label: '2nd coin' }, { id: '200', label: 'Only a quarter' }] },
        { id: 'actions', label: 'Actions that worked', kind: 'count', min: 0, max: 12, value: 8, keep: true, help: '50 points each, in the order you listed them' },
        { id: 'final', label: 'Dropped the gum on the tray', kind: 'check', value: true, help: '250 points' },
        { id: 'touches', label: 'Touches', kind: 'count', min: 0, max: 3, value: 0, help: 'None earns 75. Each one costs 25.' },
        { id: 'stopped', label: 'It stopped after the third touch', kind: 'check', value: false, help: 'No time points', show: v => n(v, 'touches') >= 3 },
      ],
    },
    {
      title: 'The clock',
      fields: [
        { id: 'target', label: 'Target time', kind: 'number', unit: 's', min: 1, max: 200, step: 1, example: 60, keep: true, range: () => [60, 120] },
        { id: 'time', label: 'Run time', kind: 'number', unit: 's', min: 0, max: 400, step: 0.01, example: 57.4, timer: true },
        { id: 'water', label: 'Water timer ran for', kind: 'number', unit: 's', min: 0, max: 200, step: 0.1, value: 0, help: 'Only the time before the target' },
      ],
    },
    { title: 'Size', fields: [side('length', 'Length', 62), side('width', 'Width', 55), side('height', 'Height', 70)] },
    {
      title: 'Setup and action list', fold: true,
      fields: [
        { id: 'setup', label: 'Setup took', kind: 'pick', value: '50', keep: true, options: [{ id: '75', label: '15 min or less' }, { id: '50', label: '30 min or less' }, { id: '0', label: 'Longer' }], help: 'The 75 points for 15 minutes start at State' },
        { id: 'list', label: 'Action list boxes earned', kind: 'count', min: 0, max: 4, value: 4, keep: true, help: '25 each for on time, format, complete and labeled' },
      ],
    },
    {
      title: 'Penalties', fold: true,
      fields: [
        { id: 'electric', label: 'Electricity after 30 seconds', kind: 'check', value: false, help: '250 points off, and that action doesn’t count' },
        { id: 'spill', label: 'Something left the device', kind: 'check', value: false, help: '50 points off' },
        { id: 'walls', label: 'Top and two sides not open or clear', kind: 'check', value: false, help: '25 points off' },
      ],
    },
  ],
  score(v) {
    const target = n(v, 'target');
    const touches = n(v, 'touches');
    const dead = touches >= 3 && on(v, 'stopped');
    const run = dead ? 0 : Math.floor(Math.min(n(v, 'time'), 2 * target));
    const late = Math.max(0, Math.floor(Math.min(n(v, 'time'), 2 * target) - target));
    const time = 2 * Math.min(run, target) - (dead ? 0 : 2 * late);
    const sides = ['length', 'width', 'height'].map(id => n(v, id));
    const size = sides.reduce((a, x) => a + Math.min(30, Math.max(0, 80 - x)), 0);
    const big = sides.filter(x => x > 80).length;
    const water = Math.floor(Math.min(n(v, 'water'), target));
    const start = Number(v.start) || 0;
    const setup = Number(v.setup) || 0;
    const cost = 25 * touches + (on(v, 'electric') ? 250 : 0) + (on(v, 'spill') ? 50 : 0) + (on(v, 'walls') ? 25 : 0) + 25 * big;
    const parts: Part[] = [
      { id: 'actions', label: 'Actions', value: 50 * n(v, 'actions'), max: 600, how: `${n(v, 'actions')} × 50` },
      { id: 'final', label: 'Final action', value: on(v, 'final') ? 250 : 0, max: 250 },
      { id: 'start', label: 'Start', value: start, max: 200 },
      { id: 'time', label: 'Running time', value: time, max: 2 * target, how: dead ? 'Stopped after the third touch' : late ? `2 × ${t(target, 0)} s, then −2 × ${late} s over` : `2 × ${run} s` },
      { id: 'water', label: 'Water timer', value: water },
      { id: 'hands', label: 'No adjustments', value: touches === 0 ? 75 : 0, max: 75 },
      { id: 'size', label: 'Small size', value: size, max: 90 },
      { id: 'setup', label: 'Setup and list', value: setup + 25 * n(v, 'list'), max: 175 },
      ...(cost ? [{ id: 'penalty', label: 'Penalties', value: -cost, lost: cost }] : []),
    ].map(p => ('max' in p && p.max !== undefined && !('lost' in p) ? { ...p, lost: p.max - p.value } : p));
    const notes = sides.some(x => x > 82) ? ['A side over 82 cm drops you to Tier 2, below every team in Tier 1.'] : [];
    return { total: sum(parts), parts, notes };
  },
  nudges: [
    { label: 'One more action', change: v => (n(v, 'actions') < 12 ? set(v, 'actions', n(v, 'actions') + 1) : null) },
    { label: 'Dropping the gum', change: v => (!on(v, 'final') ? set(v, 'final', true) : null) },
    { label: 'Starting only for a quarter', change: v => (v.start !== '200' ? set(v, 'start', '200') : null) },
    { label: '5 s closer to the target', change: v => (Math.floor(n(v, 'time')) !== n(v, 'target') ? set(v, 'time', toward(n(v, 'time'), n(v, 'target'), 5)) : null) },
    { label: 'One less touch', change: v => (n(v, 'touches') > 0 ? { ...v, touches: n(v, 'touches') - 1, stopped: false } : null) },
    { label: '5 cm off one side', change: v => { const id = ['length', 'width', 'height'].filter(s => n(v, s) > 55)[0]; return id ? set(v, id, n(v, id) - 5) : null; } },
  ],
};

// ── Roller Coaster ───────────────────────────────────────────────────────────

const rollerCoaster: BuildTool = {
  id: 'roller-coaster', better: 'high', unit: 'points', digits: 1, noun: 'run', tries: 2, counts: 'best',
  day: 'Two scored runs in 8 minutes, and the better one counts. Practice runs are free.',
  cols: ['target', 'time', 'elevators', 'loop'],
  groups: [
    {
      title: 'The run',
      fields: [
        { id: 'finished', label: 'Ball reached the finish line', kind: 'check', value: true, help: 'Off scores no time points' },
        { id: 'target', label: 'Target time', kind: 'number', unit: 's', min: 1, max: 120, step: 1, example: 45, keep: true, range: () => [30, 60] },
        { id: 'time', label: 'Run time', kind: 'number', unit: 's', min: 0, max: 240, step: 0.01, example: 41.3, timer: true, show: v => v.finished !== false },
        { id: 'elevators', label: 'Elevators that worked', kind: 'count', min: 0, max: 2, value: 1, keep: true, help: '50 points for each type' },
        { id: 'loop', label: 'Loop height', kind: 'number', unit: 'cm', min: 0, max: 60, step: 0.1, value: 0, keep: true, help: 'Only if the ball made it round. 3 points a whole cm.' },
      ],
    },
    {
      title: 'Size',
      fields: [
        { id: 'height', label: 'Height', kind: 'number', unit: 'cm', min: 1, max: 80, step: 0.1, example: 52, keep: true, range: () => [0, 60] },
        { id: 'width', label: 'Width', kind: 'number', unit: 'cm', min: 1, max: 50, step: 0.1, example: 26, keep: true, range: () => [0, 30] },
        { id: 'length', label: 'Length', kind: 'number', unit: 'cm', min: 1, max: 110, step: 0.1, example: 70, keep: true, range: () => [0, 80] },
      ],
    },
  ],
  score(v) {
    const target = n(v, 'target');
    const done = v.finished !== false;
    const run = Math.min(n(v, 'time'), 2 * target);
    const late = Math.max(0, Math.floor(run - target));
    const time = done ? 5 * Math.floor(Math.min(run, target)) - 5 * late : 0;
    const h = n(v, 'height'), w = n(v, 'width'), l = n(v, 'length');
    const loop = Math.floor(n(v, 'loop') + 1e-9);
    const parts: Part[] = [
      { id: 'time', label: 'Time', value: time, max: 5 * target, how: !done ? 'The ball has to finish' : late ? `5 × ${t(target, 0)} s, then −5 × ${late} s over` : `5 × ${Math.floor(run)} s`, lost: 5 * target - time },
      { id: 'size', label: 'Size', value: 60 - h + (30 - w) + (80 - l), how: `(60 − ${t(h, 1)}) + (30 − ${t(w, 1)}) + (80 − ${t(l, 1)})` },
      { id: 'elevators', label: 'Elevators', value: 50 * n(v, 'elevators'), max: 100, how: `${n(v, 'elevators')} × 50`, lost: 100 - 50 * n(v, 'elevators') },
      { id: 'loop', label: 'Loop', value: 3 * loop, how: loop ? `${loop} × 3` : 'No loop' },
    ];
    return { total: sum(parts), parts, notes: h > 60 || w > 30 || l > 80 ? ['Over the size limit is a violation, so the run is Tier 2, below every Tier 1 run.'] : [] };
  },
  nudges: [
    { label: '2 s closer to the target', change: v => (v.finished !== false && Math.floor(n(v, 'time')) !== n(v, 'target') ? set(v, 'time', toward(n(v, 'time'), n(v, 'target'), 2)) : null) },
    { label: 'Getting the ball to the finish on time', change: v => (v.finished === false ? { ...v, finished: true, time: n(v, 'target') } : null) },
    { label: 'One more elevator', change: v => (n(v, 'elevators') < 2 ? set(v, 'elevators', n(v, 'elevators') + 1) : null) },
    { label: 'A loop 2 cm taller', change: v => set(v, 'loop', Math.floor(n(v, 'loop')) + 2) },
    { label: '2 cm off one side', change: v => (n(v, 'length') > 10 ? set(v, 'length', n(v, 'length') - 2) : null) },
  ],
};

// ── Flights ──────────────────────────────────────────────────────────────────

const flightTime = (example: number, max: number): Field => ({ id: 'time', label: 'Flight time', kind: 'number', unit: 's', min: 0, max, step: 0.01, example, timer: true });

const elasticLaunchGlider: BuildTool = {
  id: 'elastic-launch-glider', better: 'high', unit: 'points', digits: 2, noun: 'flight', tries: 5, counts: 'top3',
  day: 'Up to five official flights. Your three best are added together.',
  cols: ['time', 'height', 'elastic'],
  log: { need: 10, required: [['height'], ['elastic'], ['time']], choose: { count: 1, from: ['pitch', 'roll', 'stretch'] }, ref: '5.a' },
  groups: [
    { title: 'The flight', fields: [flightTime(15, 300), LOG_BONUS] },
    {
      title: 'For your flight log', note: 'The first two are required, plus one of the others.',
      fields: [
        { id: 'height', label: 'Peak height', kind: 'number', unit: 'm', min: 0, max: 60, step: 0.1, optional: true },
        { id: 'elastic', label: 'Elastic length, relaxed', kind: 'number', unit: 'cm', min: 0, max: 100, step: 0.1, optional: true, keep: true },
        { id: 'stretch', label: 'Elastic stretch', kind: 'number', unit: 'cm', min: 0, max: 200, step: 0.1, optional: true, keep: true },
        { id: 'pitch', label: 'Launch pitch', kind: 'number', unit: '°', min: 0, max: 90, step: 1, optional: true, keep: true },
        { id: 'roll', label: 'Launch roll', kind: 'number', unit: '°', min: 0, max: 90, step: 1, optional: true, keep: true },
      ],
    },
  ],
  score: flightScore,
  nudges: [
    { label: 'One second longer', change: v => set(v, 'time', n(v, 'time') + 1) },
    { label: 'A complete flight log', change: fullLog },
  ],
};

const wrightStuff: BuildTool = {
  id: 'wright-stuff', better: 'high', unit: 'points', digits: 2, noun: 'flight', tries: 2, counts: 'best',
  day: 'Up to two official flights, and the longer one counts.',
  cols: ['time', 'motor', 'turns', 'left'],
  log: { need: 10, required: [['motor'], ['turns', 'torque'], ['time']], choose: { count: 3, from: ['left', 'height', 'endTorque', 'pitch', 'mass'] }, ref: '5.a' },
  groups: [
    { title: 'The flight', fields: [flightTime(68, 900), LOG_BONUS] },
    {
      title: 'For your flight log', note: 'Motor size and turns or torque are required, plus three of the others.',
      fields: [
        { id: 'motor', label: 'Motor size before winding', kind: 'number', unit: 'g', min: 0, max: 5, step: 0.01, optional: true, keep: true, range: () => [0, 1.5] },
        { id: 'turns', label: 'Turns at launch', kind: 'number', min: 0, max: 6000, step: 1, optional: true },
        { id: 'torque', label: 'Torque at launch', kind: 'number', unit: 'units', min: 0, max: 1000, step: 0.01, optional: true },
        { id: 'left', label: 'Turns left at landing', kind: 'number', min: 0, max: 6000, step: 1, optional: true },
        { id: 'height', label: 'Peak height', kind: 'number', unit: 'm', min: 0, max: 60, step: 0.1, optional: true },
        { id: 'endTorque', label: 'Torque at landing', kind: 'number', unit: 'units', min: 0, max: 1000, step: 0.01, optional: true },
        { id: 'pitch', label: 'Propeller pitch', kind: 'number', unit: 'cm', min: 0, max: 200, step: 0.1, optional: true, keep: true },
        { id: 'mass', label: 'Airplane mass', kind: 'number', unit: 'g', min: 0, max: 50, step: 0.01, optional: true, keep: true },
      ],
    },
  ],
  score: flightScore,
  nudges: [
    { label: 'Five seconds longer', change: v => set(v, 'time', n(v, 'time') + 5) },
    { label: 'A complete flight log', change: fullLog },
  ],
};

const pingPongParachute: BuildTool = {
  id: 'ping-pong-parachute', better: 'high', unit: 'seconds', digits: 2, noun: 'launch', tries: 2, counts: 'best',
  day: 'Two launches in 5 minutes, and the longer flight counts.',
  cols: ['time', 'psi', 'height'],
  log: { need: 10, required: [['psi'], ['height'], ['time']], choose: { count: 2, from: ['chute', 'fins', 'mass', 'nose'] }, ref: '4.a' },
  groups: [
    {
      title: 'The launch',
      fields: [
        flightTime(9.4, 300),
        { id: 'split', label: 'Parachute separated', kind: 'check', value: true, help: 'If not, × 0.90' },
        { id: 'ceiling', label: 'Hit the ceiling on the way up', kind: 'check', value: false, help: '× 0.25, and time stops there' },
        { id: 'log', label: 'Practice log', kind: 'pick', value: 'full', keep: true, options: [{ id: 'full', label: 'Complete' }, { id: 'part', label: 'Incomplete' }, { id: 'none', label: 'None' }] },
      ],
    },
    {
      title: 'For your practice log', note: 'Pressure and height are required, plus two of the others.',
      fields: [
        { id: 'psi', label: 'Pressure', kind: 'number', unit: 'psi', min: 0, max: 120, step: 1, optional: true, keep: true },
        { id: 'height', label: 'Estimated height', kind: 'number', unit: 'ft', min: 0, max: 400, step: 1, optional: true },
        { id: 'chute', label: 'Parachute width', kind: 'number', unit: 'cm', min: 0, max: 300, step: 0.5, optional: true, keep: true },
        { id: 'fins', label: 'Number of fins', kind: 'number', min: 0, max: 12, step: 1, optional: true, keep: true },
        { id: 'mass', label: 'Rocket mass', kind: 'number', unit: 'g', min: 0, max: 500, step: 0.1, optional: true, keep: true },
        { id: 'nose', label: 'Nose mass', kind: 'number', unit: 'g', min: 0, max: 200, step: 0.1, optional: true, keep: true },
      ],
    },
  ],
  score(v) {
    const time = n(v, 'time');
    const f: [number, string][] = [];
    if (v.split === false) f.push([0.9, 'didn’t separate']);
    if (v.log === 'part') f.push([0.85, 'incomplete log']);
    if (v.log === 'none') f.push([0.7, 'no log']);
    if (on(v, 'ceiling')) f.push([0.25, 'hit the ceiling']);
    const parts = shrink([{ id: 'time', label: 'Time in the air', value: time }], f.reduce((a, [k]) => a * k, 1), 'Multipliers', f.map(([k, why]) => `× ${k} ${why}`).join(', '));
    return { total: sum(parts), parts, notes: [] };
  },
  nudges: [
    { label: 'One second longer', change: v => set(v, 'time', n(v, 'time') + 1) },
    { label: 'A clean separation', change: v => (v.split === false ? set(v, 'split', true) : null) },
    { label: 'Missing the ceiling', change: v => (on(v, 'ceiling') ? set(v, 'ceiling', false) : null) },
    { label: 'A complete practice log', change: fullLog },
  ],
};

// ── Lab events with a device ─────────────────────────────────────────────────

/** Your result against the best team's. Left blank, or lower than yours, yours is the best. */
const against = (mine: number, best: number) => (mine <= 0 ? 0 : mine / Math.max(mine, best));
const TEST: Field[] = [
  { id: 'test', label: 'Your test score', kind: 'number', unit: '%', min: 0, max: 100, step: 1, example: 72 },
  { id: 'bestTest', label: 'Best team’s test score', kind: 'number', unit: '%', min: 0, max: 100, step: 1, value: 90, keep: true, help: 'A guess. Scores are compared with the best team in the room.' },
];
const deviceFactor = (v: Values, extra = 1) => 0.7 ** n(v, 'construction') * 0.9 ** n(v, 'competition') * extra;

const thermodynamics: BuildTool = {
  id: 'thermodynamics', better: 'high', unit: 'points', digits: 1, perfect: 100, noun: 'test', tries: 1, counts: 'best',
  day: 'One device test and one exam. All three parts are compared with the best team in the room.',
  cols: ['start', 'end', 'guess', 'minutes', 'bulb'],
  groups: [
    {
      title: 'The device',
      fields: [
        { id: 'start', label: 'Starting temperature', kind: 'number', unit: '°C', min: 0, max: 100, step: 0.1, example: 21.5 },
        { id: 'end', label: 'Final temperature', kind: 'number', unit: '°C', min: 0, max: 100, step: 0.1, example: 46.2 },
        { id: 'guess', label: 'Your prediction', kind: 'number', unit: '°C', min: 0, max: 100, step: 0.1, example: 44 },
        { id: 'bestGain', label: 'Best team’s temperature gain', kind: 'number', unit: '°C', min: 0, max: 100, step: 0.1, value: 30, keep: true, help: 'A guess' },
      ],
    },
    { title: 'The exam', fields: TEST },
    {
      title: 'Test conditions', fold: true, note: 'These don’t change the score, but they make your log useful for predictions.',
      fields: [
        { id: 'minutes', label: 'Heating time', kind: 'number', unit: 'min', min: 0, max: 30, step: 0.5, optional: true, keep: true, range: () => [10, 15] },
        { id: 'bulb', label: 'Bulb height', kind: 'number', unit: 'cm', min: 0, max: 100, step: 1, optional: true, keep: true, range: () => [40, 65] },
      ],
    },
    { title: 'Penalties', fold: true, fields: VIOLATIONS },
  ],
  score(v) {
    const end = n(v, 'end');
    const gain = Math.max(0, end - n(v, 'start'));
    const acc = end > 0 ? Math.max(0, 1 - Math.abs(end - n(v, 'guess')) / end) : 0;
    const k = deviceFactor(v);
    const exam = 50 * against(n(v, 'test'), n(v, 'bestTest'));
    const temp = 30 * against(gain, n(v, 'bestGain')) * k;
    // Somebody in the room usually lands within a few tenths, so the best accuracy is taken as 100%
    const pred = 20 * acc * k;
    const parts: Part[] = [
      { id: 'exam', label: 'Exam', value: exam, max: 50, how: `50 × ${t(n(v, 'test'), 0)} ÷ ${t(Math.max(n(v, 'test'), n(v, 'bestTest')), 0)}` },
      { id: 'temp', label: 'Temperature', value: temp, max: 30, how: `30 × ${t(gain, 1)} °C ÷ ${t(Math.max(gain, n(v, 'bestGain')), 1)} °C${k < 1 ? ` × ${t(k)}` : ''}` },
      { id: 'pred', label: 'Prediction', value: pred, max: 20, how: `${t(Math.abs(end - n(v, 'guess')), 1)} °C off, ${t(acc * 100, 1)}% accurate${k < 1 ? ` × ${t(k)}` : ''}` },
    ].map(p => ({ ...p, lost: p.max - p.value }));
    return { total: sum(parts), parts, notes: [] };
  },
  nudges: [
    { label: '2 °C more heat gained', change: v => ({ ...v, end: n(v, 'end') + 2, guess: n(v, 'guess') + 2 }) },
    { label: 'A prediction 1 °C closer', change: v => (n(v, 'guess') !== n(v, 'end') ? set(v, 'guess', toward(n(v, 'guess'), n(v, 'end'), 1)) : null) },
    { label: '5% more on the exam', change: v => (n(v, 'test') < 100 ? set(v, 'test', Math.min(100, n(v, 'test') + 5)) : null) },
    { label: 'One less construction violation', change: v => (n(v, 'construction') > 0 ? set(v, 'construction', n(v, 'construction') - 1) : null) },
  ],
};

const hydraulics: BuildTool = {
  id: 'hydraulics', better: 'high', unit: 'points', digits: 1, perfect: 70, noun: 'run', tries: 1, counts: 'best',
  day: 'One device run of up to 3 minutes and one exam. The most you can score is 70.',
  cols: ['over', 'goal', 'upright', 'time'],
  groups: [
    {
      title: 'The run',
      fields: [
        { id: 'over', label: 'Batteries over the finish line', kind: 'count', min: 0, max: 3, value: 3, help: '3 points each' },
        { id: 'goal', label: 'Completely in the goal box', kind: 'count', min: 0, max: 3, value: 2, help: '2 points each' },
        { id: 'upright', label: 'Still upright', kind: 'count', min: 0, max: 3, value: 3, help: '2 points each' },
        { id: 'time', label: 'Run time', kind: 'number', unit: 's', min: 1, max: 180, step: 0.01, example: 74, timer: true },
        { id: 'fastest', label: 'Fastest team’s run', kind: 'number', unit: 's', min: 1, max: 180, step: 0.01, value: 45, keep: true, help: 'A guess' },
        { id: 'leak', label: 'It leaked', kind: 'check', value: false, help: 'Ends the run, with no time points' },
      ],
    },
    { title: 'The exam', fields: TEST },
    {
      title: 'Penalties', fold: true,
      fields: [
        { id: 'fixed', label: 'Moved the fixed battery', kind: 'check', value: false, help: '7 points off' },
        { id: 'fixes', label: 'Adjustments', kind: 'count', min: 0, max: 2, value: 0, help: '4 points off each' },
        ...VIOLATIONS,
        { id: 'missed', label: 'Missed impound', kind: 'check', value: false, keep: true, help: 'Device points × 0.5' },
      ],
    },
  ],
  score(v) {
    const over = n(v, 'over');
    const goal = Math.min(over, n(v, 'goal'));
    const up = Math.min(over, n(v, 'upright'));
    const k = deviceFactor(v, on(v, 'missed') ? 0.5 : 1);
    const cost = (on(v, 'fixed') ? 7 : 0) + 4 * n(v, 'fixes');
    const batteries = Math.max(0, 3 * over + 2 * goal + 2 * up - cost) * k;
    const timed = over === 3 && !on(v, 'leak') && n(v, 'time') > 0;
    const best = Math.min(n(v, 'time'), n(v, 'fastest') || Infinity);
    const time = timed ? 9 * (best / n(v, 'time')) * k : 0;
    const exam = 40 * against(n(v, 'test'), n(v, 'bestTest'));
    const by = k < 1 ? ` × ${t(k)}` : '';
    const parts: Part[] = [
      { id: 'exam', label: 'Exam', value: exam, max: 40, how: `40 × ${t(n(v, 'test'), 0)} ÷ ${t(Math.max(n(v, 'test'), n(v, 'bestTest')), 0)}` },
      { id: 'batteries', label: 'Batteries', value: batteries, max: 21, how: `${3 * over} + ${2 * goal} + ${2 * up}${cost ? ` − ${cost}` : ''}${by}` },
      { id: 'time', label: 'Time', value: time, max: 9, how: timed ? `9 × ${t(best)} ÷ ${t(n(v, 'time'))}${by}` : on(v, 'leak') ? 'No time points after a leak' : 'Needs all three batteries over the line' },
    ].map(p => ({ ...p, lost: p.max - p.value }));
    return { total: sum(parts), parts, notes: [] };
  },
  nudges: [
    { label: 'One more battery over the line', change: v => (n(v, 'over') < 3 ? { ...v, over: n(v, 'over') + 1, upright: Math.min(3, n(v, 'upright') + 1) } : null) },
    { label: 'One more in the goal box', change: v => (n(v, 'goal') < n(v, 'over') ? set(v, 'goal', n(v, 'goal') + 1) : null) },
    { label: '10 s faster', change: v => (n(v, 'time') > 12 ? set(v, 'time', n(v, 'time') - 10) : null) },
    { label: '5% more on the exam', change: v => (n(v, 'test') < 100 ? set(v, 'test', Math.min(100, n(v, 'test') + 5)) : null) },
    { label: 'One less adjustment', change: v => (n(v, 'fixes') > 0 ? set(v, 'fixes', n(v, 'fixes') - 1) : null) },
  ],
};

export const BUILD_TOOLS: Record<string, BuildTool> = Object.fromEntries([
  hovercraft, boomilever, electricVehicle, scrambler, missionPossible, rollerCoaster,
  elasticLaunchGlider, wrightStuff, pingPongParachute, thermodynamics, hydraulics,
].map(tool => [tool.id, tool]));

/** A score with the decimals its event is usually given in */
export const scoreText = (tool: BuildTool, x: number) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: tool.digits, maximumFractionDigits: tool.digits }).replace('-', '−') : '–');

export const buildTool = (id?: string): BuildTool | undefined => (id ? BUILD_TOOLS[id] : undefined);
