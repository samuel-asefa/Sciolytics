/**
 * Checks the build event scoring against the worked examples in the 2027 rules, then a set of edge cases.
 * Run with `npm run scores`. Exits with an error if a score is off.
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lib = f => import(path.join(root, 'src/lib/buildTools', f));
const { BUILD_TOOLS } = await lib('tools.ts');
const { exampleRun, blankRun, fieldsOf, gains, missing, scoreRun } = await lib('run.ts');
const { chanceOf, days, leaks, logged, outlook, toCsv, trend } = await lib('stats.ts');
const { arcPlan, bestGap, bestPast, clearChance, hoverOdds, hoverRun, hoverWindow, vehiclePlan, within } = await lib('track.ts');

const { BUILD_EVENTS } = await lib('events.ts');

const problems = [];
let checks = 0;
const is = (what, got, want, give = 0.006) => { checks++; if (!(Math.abs(got - want) <= give)) problems.push(`${what}: got ${got}, expected ${want}`); };
const ok = (what, yes) => { checks++; if (!yes) problems.push(what); };
const run = (id, v, d = 'C') => scoreRun(BUILD_TOOLS[id], { ...blankRun(BUILD_TOOLS[id]), ...v }, d)?.total ?? NaN;

// The short list other pages read has to match the full one
ok('Event list matches the tools', JSON.stringify(Object.entries(BUILD_EVENTS).map(([id, e]) => [id, e.planner]).sort()) === JSON.stringify(Object.values(BUILD_TOOLS).map(t => [t.id, t.planner]).sort()));

// ── Worked examples printed in the rules ──
is('Electric Vehicle, example run 1', run('electric-vehicle', { target: 14, off: 17.6, time: 12.27, bottleOff: 10.6, past: false, opening: 16 }), 118.17);
is('Electric Vehicle, example run 2', run('electric-vehicle', { target: 14, off: 22.5, time: 16.37, bottleOff: 12.1, past: true, opening: 16 }), 109.79);
is('Scrambler, example run 1', run('scrambler', { off: 67.6, time: 7.27, cans: false }, 'B'), 242.47);
is('Scrambler, example run 2', run('scrambler', { off: 27.6, time: 8.67, cans: true, gap: 50 }, 'B'), 133.87);
is('Glider, 15 s with a full log', run('elastic-launch-glider', { time: 15 }, 'B'), 18);
is('Wright Stuff, 68 s with a full log', run('wright-stuff', { time: 68 }), 81.6);

// ── Worked out by hand from the rules ──
is('Hovercraft, perfect', run('hovercraft', { target: 12, time: 12 }), 100);
is('Hovercraft, 1.2 s late', run('hovercraft', { target: 12, time: 13.2 }), 96);
is('Hovercraft, half way with a full load', run('hovercraft', { target: 12, finished: false, short: 92.5 }), 30);
is('Hovercraft, ramp', run('hovercraft', { target: 12, time: 12, ramp: true }), 60);
is('Hovercraft, never below zero for time', run('hovercraft', { target: 6, time: 20, rolls: 0, loose: 0 }), 40);
is('Hovercraft, missed impound and one of each', run('hovercraft', { target: 12, time: 12, missed: true, construction: 1, competition: 1 }), 50.4);
is('Hovercraft, 2.5 rolls and 7 loose', run('hovercraft', { target: 10, time: 10, rolls: 2.5, loose: 7 }), 90.7);
is('Boomilever B, bonus', run('boomilever', { mass: 10, load: 15000, low: true }, 'B'), 2000);
is('Boomilever C, bonus', run('boomilever', { mass: 10, load: 15000, low: true }, 'C'), 2250);
is('Boomilever, going for the bonus but short', run('boomilever', { mass: 10, load: 14000, low: true }, 'C'), 1400);
is('Electric Vehicle, failed run', run('electric-vehicle', { target: 14, finished: false, opening: 35 }), 2607);
is('Electric Vehicle, bottle fell', run('electric-vehicle', { target: 14, time: 14, off: 0, valid: false, opening: 35 }), 500);
is('Electric Vehicle, every penalty', run('electric-vehicle', { target: 14, time: 14, off: 0, bottleOff: 0, past: true, opening: 35, competition: true, construction: true, kit: true, unimpounded: true, used: 420 }), 5578);
is('Scrambler, failed run', run('scrambler', { finished: false }, 'B'), 2600);
const mission = { actions: 12, final: true, start: '200', touches: 0, target: 60, time: 60.9, water: 20.7, length: 50, width: 50, height: 50, setup: '75', list: 4 };
is('Mission Possible, everything', run('mission-possible', mission), 600 + 250 + 200 + 120 + 20 + 75 + 90 + 175);
is('Mission Possible, 5 s over', run('mission-possible', { ...mission, time: 65.8 }), 1530 - 10);
is('Mission Possible, twice the target', run('mission-possible', { ...mission, time: 130 }), 1530 - 120);
is('Mission Possible, three touches then stopped', run('mission-possible', { ...mission, touches: 3, stopped: true }), 1530 - 120 - 75 - 75);
is('Mission Possible, one side at 81 cm', run('mission-possible', { ...mission, height: 81 }), 1530 - 30 - 25);
is('Mission Possible, size to the tenth', run('mission-possible', { ...mission, height: 79.3 }), 1530 - 29.3);
is('Roller Coaster, on time', run('roller-coaster', { target: 45, time: 45.9, height: 60, width: 30, length: 80, elevators: 2, loop: 12.9 }, 'B'), 225 + 100 + 36);
is('Roller Coaster, 3 s over', run('roller-coaster', { target: 45, time: 48.2, height: 60, width: 30, length: 80, elevators: 0, loop: 0 }, 'B'), 210);
is('Roller Coaster, never finished', run('roller-coaster', { target: 45, finished: false, height: 50, width: 25, length: 70, elevators: 1, loop: 10 }, 'B'), 25 + 50 + 30);
is('Parachute, stuck, no log, ceiling', run('ping-pong-parachute', { time: 10, split: false, log: 'none', ceiling: true }), 10 * 0.9 * 0.7 * 0.25);
is('Thermodynamics, best of everything', run('thermodynamics', { start: 20, end: 50, guess: 50, bestGain: 30, test: 90, bestTest: 90 }), 100);
is('Thermodynamics, 5 °C off with a construction violation', run('thermodynamics', { start: 20, end: 50, guess: 45, bestGain: 30, test: 90, bestTest: 90, construction: 1 }), 50 + 0.7 * (30 + 18));
is('Hydraulics, best of everything', run('hydraulics', { over: 3, goal: 3, upright: 3, time: 40, fastest: 40, test: 80, bestTest: 80 }), 70);
is('Hydraulics, two over, fixed battery moved', run('hydraulics', { over: 2, goal: 1, upright: 2, time: 40, fastest: 40, fixed: true, test: 80, bestTest: 80 }), 40 + 6 + 2 + 4 - 7);
is('Hydraulics, batteries never go below zero', run('hydraulics', { over: 0, goal: 0, upright: 0, time: 40, fixed: true, fixes: 2, test: 80, bestTest: 80 }), 40);

// ── Every tool holds together ──
for (const tool of Object.values(BUILD_TOOLS)) {
  const ids = fieldsOf(tool).map(f => f.id);
  ok(`${tool.id}: two fields share an id`, new Set(ids).size === ids.length);
  ok(`${tool.id}: the example is missing ${missing(tool, exampleRun(tool)).map(f => f.id)}`, missing(tool, exampleRun(tool)).length === 0);
  ok(`${tool.id}: a column isn't a field`, tool.cols.every(c => ids.includes(c)));
  ok(`${tool.id}: a log column isn't a field`, !tool.log || [...tool.log.required.flat(), ...tool.log.choose.from].every(c => ids.includes(c)));
  for (const d of ['B', 'C']) {
    const s = scoreRun(tool, exampleRun(tool), d);
    ok(`${tool.id}: the example has no score`, s && Number.isFinite(s.total));
    is(`${tool.id}: the parts don't add up to the total`, s.parts.reduce((a, p) => a + p.value, 0), s.total);
    ok(`${tool.id}: something is lost twice over`, s.parts.every(p => p.lost === undefined || p.lost >= -1e-9));
    ok(`${tool.id}: no small change is worth anything`, gains(tool, exampleRun(tool), d).length > 0);
  }
}

// ── Reading a log ──
const hover = BUILD_TOOLS.hovercraft, ev = BUILD_TOOLS['electric-vehicle'], glider = BUILD_TOOLS['elastic-launch-glider'];
is('Two tries beat one', outlook(hover, [50, 60, 70, 80, 90]).mid, 80);
ok('Low score wins the other way round', outlook(ev, [100, 120, 140, 160, 180]).mid === 120 && outlook(ev, [100, 120, 140]).good <= outlook(ev, [100, 120, 140]).bad);
is('Three best flights are added up', outlook(glider, [10, 10, 10]).mid, 30);
ok('Two runs is too few to guess from', outlook(hover, [50, 60]) === null);
is('A goal you always make', chanceOf(hover, [90, 91, 92], 50), 0.95);
is('A goal one run in two makes, over two tries', chanceOf(hover, [50, 90, 50, 90], 80), 0.75, 0.03);
ok('Only the last ten runs count', days(hover, [...Array(10).fill(0), ...Array(10).fill(90)])[0] === 90);
is('Getting better', trend(hover, [50, 50, 50, 60, 60, 60]), 10);
is('Getting better when low wins', trend(ev, [150, 150, 150, 140, 140, 140]), 10);
is('Points left behind', leaks([scoreRun(hover, { ...blankRun(hover), target: 10, time: 11 }, 'B')])[0].lost, 4);
const flight = v => ({ id: 'x', at: 0, d: 'C', v });
ok('A full Wright Stuff entry', logged(BUILD_TOOLS['wright-stuff'].log, flight({ motor: 1.4, torque: 3, time: 60, left: 200, height: 7, mass: 8.1 })));
ok('One short', !logged(BUILD_TOOLS['wright-stuff'].log, flight({ motor: 1.4, torque: 3, time: 60, left: 200, height: 7 })));
ok('Spreadsheet cells stay text', toCsv([['=1+1', 'a,b', 3, -4]]) === `'=1+1,"a,b",3,-4`);

// ── Track geometry ──
const craft = { width: 30, length: 35, offset: 0, aim: 0, drift: 0, grip: 0.3 };
is('Straight down the middle leaves 7.5 cm', hoverRun(craft).spare, 7.5);
ok('Straight down the middle never touches', hoverRun(craft).touch === null);
ok('5° left meets the left rail', hoverRun({ ...craft, aim: 5 }).side === 'left' && hoverRun({ ...craft, aim: 5 }).touch > 40);
{
  // By hand: 22.5 = tan(3°)·s + 15·cos(3°) + 17.5·sin(3°)
  const a = 3 * Math.PI / 180;
  is('Contact point at 3°', hoverRun({ ...craft, aim: 3 }, 0.05).touch, (22.5 - 15 * Math.cos(a) - 17.5 * Math.sin(a)) / Math.tan(a) - 5, 0.06);
}
const w = hoverWindow(craft);
ok('The safe window is even on both sides', w && Math.abs(w[0] + w[1]) < 1e-9 && w[1] > 1 && w[1] < 3);
ok('Drift moves the window the other way', (() => { const x = hoverWindow({ ...craft, drift: 6 }); return x[0] + x[1] < 0; })());
ok('A craft wider than the track has no window', hoverWindow({ ...craft, width: 40, offset: 5 }) === null);
ok('Wide and grippy digs in', hoverRun({ ...craft, width: 36, length: 24, aim: 6, grip: 0.8 }).digs && !hoverRun({ ...craft, aim: 6, grip: 0.8 }).digs);
ok('A steeper hit costs more', hoverRun({ ...craft, aim: 8 }).lost > hoverRun({ ...craft, aim: 3 }).lost);
const tight = hoverOdds(craft, { aim: 1, place: 1 }).chance, loose = hoverOdds(craft, { aim: 6, place: 3 }).chance;
ok(`Sloppier launches touch more often (${tight}, ${loose})`, tight < 0.05 && loose > 0.35 && loose < 0.8);
is('Normal spread, 1 sd', within(1), 0.6827, 0.0002);
const arc = arcPlan(8, 40);
is('Arc: bulge', arc.bulge, 80);
is('Arc: angle', arc.angle, 22.62);
is('Arc: length', arc.length, 8.21);
is('No cans is a straight line', arcPlan(9, null).length, 9);
ok('A car as wide as the gap never fits', clearChance(8, 20, 20, 1) === 0);
ok('A steadier aim wants closer cans', bestGap(8, 15, 0.5) < bestGap(8, 15, 3));
const plan = vehiclePlan({ track: 7, line: 1.5, length: 40, past: 0 });
is('Vehicle: out', plan.forward, 8.1);
is('Vehicle: back', plan.back, 1.1);
ok('A bottle that varies more is aimed further past', bestPast(1).past < bestPast(10).past);

if (problems.length) {
  console.error(problems.map(p => `✗ ${p}`).join('\n'));
  console.error(`\n${problems.length} of ${checks} checks failed`);
  process.exit(1);
}
console.log(`${Object.keys(BUILD_TOOLS).length} build events, ${checks} checks, all fine`);
