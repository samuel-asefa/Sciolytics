import { useMemo, useState } from 'react';
import { CircleCheck, OctagonAlert, Play, RotateCcw, TriangleAlert } from 'lucide-react';
import { aimMiss, arcPlan, bestGap, canWorth, clearChance, OUTSIDE_CAN } from '../../lib/buildTools/track';
import { tidy } from '../../lib/buildTools/tools';
import { Reads, Slide, Sliders, Verdict } from './trackBits';
import { usePlay, useSaved } from './useTrack';
import '../models/models.css';

const START = { track: 8.5, gap: 45, cans: true, width: 14, aimMost: 1.5, wheel: 6 };
/** The track is long and thin, so sideways is drawn this many times wider */
const WIDE = 2;
const CAN = 7.5;

export default function ScramblerTrack() {
  const [s, set] = useSaved('sciolytics:track:scrambler', START);
  const { at, playing, play, reset } = usePlay(3);
  const edit = (p: Partial<typeof START>) => { reset(); set(p); };
  const arc = arcPlan(s.track, s.cans ? s.gap : null);
  const clear = clearChance(s.track, s.gap, s.width, s.aimMost);
  const ideal = useMemo(() => bestGap(s.track, s.width, s.aimMost), [s.track, s.width, s.aimMost]);
  const miss = aimMiss(s.track, s.aimMost);
  const worth = canWorth(s.track, s.gap, s.width, s.aimMost);
  const fits = !s.cans || s.gap > s.width;

  const D = s.track * 100;
  // Along the circle: t runs 0 to 1 by distance traveled
  const point = (t: number) => {
    if (!Number.isFinite(arc.radius)) return { x: D * t, y: 0, a: 0 };
    const half = (arc.angle * Math.PI) / 180, R = arc.radius * 100;
    const th = half * (1 - 2 * t);
    return { x: D / 2 - R * Math.sin(th), y: R * (Math.cos(th) - Math.cos(half)), a: th };
  };
  const line = (turn: number) => Array.from({ length: 41 }, (_, i) => {
    const p = point(i / 40), r = (turn * Math.PI) / 180;
    return `${i ? 'L' : 'M'}${(p.x * Math.cos(r) - p.y * Math.sin(r)).toFixed(1)} ${(-(p.x * Math.sin(r) + p.y * Math.cos(r)) * WIDE).toFixed(1)}`;
  });
  const lane = `${line(s.aimMost * 0.82).join('')}${line(-s.aimMost * 0.82).reverse().join('').replace('M', 'L')}Z`;
  const car = point(at ?? 0);
  const tilt = (-Math.atan(Math.tan(car.a) * WIDE) * 180) / Math.PI;
  const inside = OUTSIDE_CAN - s.gap;
  const top = s.cans ? -(OUTSIDE_CAN + CAN + 14) * WIDE : -120;

  return (
    <div className="bt-plan">
      <section className="panel bt-stage-panel">
        <div className="panel-head">
          <div><h2>Your path to the target</h2><p>From above, with sideways drawn twice as wide. The shaded lane is where 9 runs in 10 go.</p></div>
          <button className="ui-btn ui-btn-ink" onClick={play} disabled={playing}>{at === 1 ? <RotateCcw size={16} /> : <Play size={16} />} {at === 1 ? 'Run it again' : 'Run it'}</button>
        </div>
        <svg className="bt-track is-long" viewBox={`-70 ${top} ${D + 110} ${-top + 90}`} role="img" aria-label={s.cans ? `An arc that starts ${tidy(arc.angle, 1)}° left, passes between the cans and comes back to the target` : 'A straight path to the target'}>
          <rect className="bt-floor" x="-70" y={top} width={D + 110} height={-top + 90} />
          <line className="bt-mid" x1="0" x2={D} y1="0" y2="0" />
          <path className="bt-band" d={lane} />
          <path className="bt-path" d={line(0).join('')} />
          <line className="bt-tape" x1={D / 2} x2={D / 2} y1={top + 10} y2="0" />
          {s.cans && [inside - CAN / 2, OUTSIDE_CAN + CAN / 2].map(y => <ellipse key={y} className="bt-can" cx={D / 2} cy={-y * WIDE} rx={CAN} ry={CAN / 2 * WIDE} />)}
          <rect className="bt-wall" x={D} y={-50 * WIDE} width="9" height={100 * WIDE} />
          <circle className="bt-spot" cx="0" cy="0" r="6" />
          <g className="bt-car" transform={`translate(${car.x.toFixed(1)} ${(-car.y * WIDE).toFixed(1)}) rotate(${tilt.toFixed(1)})`}>
            <rect x="-46" y={(-s.width / 2) * WIDE} width="40" height={s.width * WIDE} rx="6" />
            <ellipse className="bt-egg" cx="-3" cy="0" rx="4.5" ry="5.6" />
          </g>
          <text x="0" y="68" textAnchor="middle">Start</text>
          <text x={D - 12} y="68" textAnchor="end">Target</text>
          {s.cans && <text x={D / 2 + 24} y={-(OUTSIDE_CAN + CAN / 2) * WIDE + 6}>{tidy(s.gap, 0)} cm gap</text>}
        </svg>
        {!s.cans
          ? <Verdict kind="good" icon={CircleCheck} title="A straight run, no can bonus">Going between cans {ideal} cm apart would take off about {tidy(canWorth(s.track, ideal, s.width, s.aimMost), 0)} points a run, on average.</Verdict>
          : !fits
            ? <Verdict kind="bad" icon={OctagonAlert} title="The car doesn’t fit between the cans">It’s {tidy(s.width, 1)} cm wide. Widen the gap to {ideal} cm.</Verdict>
            : <Verdict kind={clear < 0.75 ? 'warn' : 'good'} icon={clear < 0.75 ? TriangleAlert : CircleCheck} title={`Clears both cans on ${Math.round(clear * 100)}% of runs`}>{Math.abs(ideal - s.gap) <= 2 ? `That’s about the best gap for you. It takes off ${tidy(worth, 0)} points a run, on average.` : `Worth ${tidy(worth, 0)} points a run on average. ${ideal} cm would be worth ${tidy(canWorth(s.track, ideal, s.width, s.aimMost), 0)}.`}</Verdict>}
      </section>

      <div className="bt-plan-two">
        <section className="panel" aria-label="Settings">
          <Sliders title="The track">
            <Slide label="Target distance" value={s.track} min={7} max={10} step={0.05} show={`${s.track.toFixed(2)} m`} onChange={track => edit({ track })} />
            <label className="bt-check"><span><b>Go for the can bonus</b></span><input type="checkbox" role="switch" className="ui-switch" checked={s.cans} onChange={e => edit({ cans: e.target.checked })} /></label>
            {s.cans && <Slide label="Gap between the cans" value={s.gap} min={10} max={100} step={1} show={`${s.gap} cm`} onChange={gap => edit({ gap })} />}
          </Sliders>
          <Sliders title="Your car">
            <Slide label="Widest part" value={s.width} min={6} max={30} step={0.5} show={`${s.width} cm`} onChange={width => edit({ width })} />
            <Slide label="Wheel diameter" value={s.wheel} min={2} max={20} step={0.1} show={`${tidy(s.wheel, 1)} cm`} help="The wheel that works your brake" onChange={wheel => edit({ wheel })} />
            <Slide label="How much your aim varies" value={s.aimMost} min={0.2} max={6} step={0.1} show={`± ${tidy(s.aimMost, 1)}°`} help="On most runs" onChange={aimMost => edit({ aimMost })} />
          </Sliders>
          <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => edit(START)}><RotateCcw size={14} /> Start over</button>
        </section>

        <section className="panel" aria-label="Results">
          <Reads items={[
            { label: 'Point the car', value: s.cans ? `${tidy(arc.angle, 1)}° left` : 'Straight' },
            { label: 'Path length', value: `${arc.length.toFixed(3)} m`, note: s.cans ? `${tidy((arc.length - s.track) * 100, 1)} cm more than straight` : undefined },
            { label: 'Wheel turns to the stop', value: tidy((arc.length * 100) / (Math.PI * s.wheel), 2) },
            { label: 'Turning radius', value: Number.isFinite(arc.radius) ? `${tidy(arc.radius)} m` : 'None', note: s.cans ? `${tidy(arc.bulge, 0)} cm out at halfway` : undefined },
            { label: 'Missed by, from aim alone', value: `${tidy(miss, 1)} cm`, note: `about ${tidy(2 * miss, 0)} points a run` },
          ]} />
          {s.cans && <GapChart track={s.track} width={s.width} most={s.aimMost} gap={s.gap} ideal={ideal} onPick={gap => edit({ gap })} />}
        </section>
      </div>
      <p className="mv-about">How it works: the path is one circle through the start, the middle of the gap and the target. If your car follows a different curve, trust your test runs. Wheel turns are for the middle of the car.</p>
    </div>
  );
}

/** Average points the cans are worth at each gap */
function GapChart({ track, width, most, gap, ideal, onPick }: { track: number; width: number; most: number; gap: number; ideal: number; onPick: (gap: number) => void }) {
  const [at, setAt] = useState<number | null>(null);
  const W = 420, H = 170, L = 34, B = 26, T = 22;
  const x = (g: number) => L + ((g - 10) / 90) * (W - L - 12);
  const y = (v: number) => T + (1 - v / 50) * (H - T - B);
  const value = (g: number) => canWorth(track, g, width, most);
  const path = Array.from({ length: 91 }, (_, i) => `${i ? 'L' : 'M'}${x(10 + i).toFixed(1)} ${y(value(10 + i)).toFixed(1)}`).join('');
  const seen = at ?? gap;
  const pick = (e: { currentTarget: SVGSVGElement; clientX: number }) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.max(10, Math.min(100, Math.round(10 + ((((e.clientX - r.left) / r.width) * W - L) / (W - L - 12)) * 90)));
  };
  return (
    <div className="bt-gap">
      <h3>What each gap is worth</h3>
      <p className="bt-day-note">Average points off your score, counting the runs that clip a can.</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Best at ${ideal} cm, worth ${tidy(value(ideal), 0)} points on average`} onPointerMove={e => setAt(pick(e))} onPointerLeave={() => setAt(null)} onClick={e => onPick(pick(e))}>
        {[0, 20, 40].map(v => <g key={v}><line className="bt-grid" x1={L} x2={W - 12} y1={y(v)} y2={y(v)} /><text className="bt-axis" x={L - 8} y={y(v) + 4} textAnchor="end">{v}</text></g>)}
        {[20, 40, 60, 80, 100].map(g => <text key={g} className="bt-axis" x={x(g)} y={H - 6} textAnchor="middle">{g} cm</text>)}
        <path className="bt-line" d={path} />
        <line className="bt-cross" x1={x(seen)} x2={x(seen)} y1={T} y2={H - B} />
        <circle className="bt-dot is-on" cx={x(seen)} cy={y(value(seen))} r="6" />
        <text className="bt-best" x={Math.max(L + 60, Math.min(W - 72, x(seen)))} y={T - 8} textAnchor="middle">{seen} cm: {tidy(value(seen), 1)} points</text>
      </svg>
    </div>
  );
}
