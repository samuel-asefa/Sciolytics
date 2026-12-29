import { useMemo } from 'react';
import { CircleCheck, OctagonAlert, Play, RotateCcw, TriangleAlert } from 'lucide-react';
import { HOVER, hoverOdds, hoverRun, hoverWindow, poseAt, type Craft } from '../../lib/buildTools/track';
import { tidy } from '../../lib/buildTools/tools';
import { Reads, Slide, Sliders, Verdict } from './trackBits';
import { usePlay, useSaved } from './useTrack';
import '../models/models.css';

const START = { width: 30, length: 34, offset: 0, aim: 1.5, drift: 0, grip: 0.4, aimMost: 3, placeMost: 2 };
const TRAVEL = HOVER.length + HOVER.behind;

const sideways = (x: number, unit: string, middle: string) => (Math.abs(x) < 0.05 ? middle : `${tidy(Math.abs(x), 1)}${unit} ${x > 0 ? 'left' : 'right'}`);
const percent = (p: number) => (p <= 0.01 ? 'under 1%' : p >= 0.99 ? 'over 99%' : `${Math.round(p * 100)}%`);

/** The craft at some point of its run, sliding along or stuck to a rail once it has met one */
function craftAt(c: Craft, run: ReturnType<typeof hoverRun>, t: number) {
  const hit = run.touch === null ? null : run.touch + HOVER.behind;
  if (hit === null) return poseAt(c, TRAVEL * t);
  // Time is shared out so the slower stretch after contact looks slower
  const whole = 1 + run.slower;
  const s = run.digs ? Math.min(hit, TRAVEL * t * 1.02) : t * whole <= hit / TRAVEL ? t * whole * TRAVEL : hit + ((t * whole - hit / TRAVEL) / (whole - hit / TRAVEL)) * (TRAVEL - hit);
  if (s < hit) return poseAt(c, s);
  const at = poseAt(c, hit);
  if (run.digs) {
    const turn = Math.min(1, Math.max(0, (TRAVEL * t * 1.02 - hit) / 25));
    return { ...at, a: at.a + (run.side === 'left' ? 1 : -1) * 16 * turn, y: at.y - (run.side === 'left' ? 1 : -1) * 2.5 * turn };
  }
  const ease = Math.min(1, (s - hit) / 14);
  const flat = (run.side === 'left' ? 1 : -1) * (HOVER.half - c.width / 2);
  return { x: poseAt(c, s).x, y: at.y + (flat - at.y) * ease, a: at.a * (1 - ease) };
}

function CraftShape({ c, pose, ghost }: { c: Craft; pose: { x: number; y: number; a: number }; ghost?: boolean }) {
  const { length: l, width: w } = c;
  return (
    <g className={ghost ? 'bt-craft is-ghost' : 'bt-craft'} transform={`translate(${pose.x.toFixed(2)} ${(-pose.y).toFixed(2)}) rotate(${(-pose.a).toFixed(2)})`}>
      <rect x={-l / 2} y={-w / 2} width={l} height={w} rx={Math.min(6, w / 4)} />
      {!ghost && (
        <>
          <rect className="bt-craft-top" x={-l / 2 + 2.4} y={-w / 2 + 2.4} width={l - 4.8} height={w - 4.8} rx={Math.min(4, w / 5)} />
          <circle className="bt-fan" cx={-l * 0.04} cy="0" r={Math.min(l, w) * 0.2} />
          <path className="bt-fan-blade" d={`M${-l * 0.04} ${-Math.min(l, w) * 0.17}V${Math.min(l, w) * 0.17}M${-l * 0.04 - Math.min(l, w) * 0.17} 0h${Math.min(l, w) * 0.34}`} />
          <path className="bt-fan-blade" d={`M${-l / 2 + 3.4} ${-w * 0.2}v${w * 0.4}`} />
          <circle className="bt-dowel" cx={l / 2 - HOVER.dowel} cy="0" r="1.3" />
        </>
      )}
    </g>
  );
}

export default function HoverTrack() {
  const [s, set] = useSaved('sciolytics:track:hovercraft', START);
  const { at, playing, play, reset } = usePlay(2.8);
  const edit = (p: Partial<typeof START>) => { reset(); set(p); };
  const craft: Craft = useMemo(() => ({ width: s.width, length: s.length, offset: s.offset, aim: s.aim, drift: s.drift, grip: s.grip }), [s]);
  const run = useMemo(() => hoverRun(craft), [craft]);
  const most = useMemo(() => ({ aim: s.aimMost, place: s.placeMost }), [s]);
  const odds = useMemo(() => hoverOdds(craft, most), [craft, most]);
  const window_ = useMemo(() => hoverWindow(craft), [craft]);

  const help = useMemo(() => {
    const tries: { label: string; chance: number }[] = [];
    const add = (label: string, c: Craft, m = most) => tries.push({ label, chance: hoverOdds(c, m).chance });
    const mid = window_ ? (window_[0] + window_[1]) / 2 : null;
    if (mid !== null && Math.abs(mid - s.aim) >= 0.3) add(`Aiming ${sideways(mid, '°', 'straight ahead')}`, { ...craft, aim: mid });
    if (Math.abs(s.offset) >= 0.5 && Math.abs(s.drift) < 0.5) add('Starting in the center', { ...craft, offset: 0 });
    if (Math.abs(s.drift) >= 1) add('Trimming out the drift', { ...craft, drift: 0 });
    if (s.width > 20) add('A craft 4 cm narrower', { ...craft, width: s.width - 4 });
    if (s.length > 26) add('A craft 6 cm shorter', { ...craft, length: s.length - 6 });
    if (s.aimMost > 0.5) add('Aiming twice as steadily', craft, { ...most, aim: s.aimMost / 2 });
    return tries.filter(t => t.chance < odds.chance - 0.02).sort((a, b) => a.chance - b.chance).slice(0, 4);
  }, [craft, most, odds.chance, s, window_]);

  const digsIn = s.grip * s.width > s.length;
  const start = poseAt(craft, 0);
  const now = at === null ? start : craftAt(craft, run, at);
  const stop = run.touch === null ? null : poseAt(craft, run.touch + HOVER.behind);
  const steps = Array.from({ length: 41 }, (_, i) => (i / 40) * (run.touch === null ? TRAVEL : run.touch + HOVER.behind));
  const path = steps.map((d, i) => { const p = poseAt(craft, d); return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${(-p.y).toFixed(1)}`; }).join('');
  const band = `M${odds.band.map(b => `${b.x.toFixed(1)} ${(-b.hi).toFixed(1)}`).join('L')}L${[...odds.band].reverse().map(b => `${b.x.toFixed(1)} ${(-b.lo).toFixed(1)}`).join('L')}Z`;
  // Where on the rail it first touches: the front corner on that side
  const mark = stop && { x: stop.x + (craft.length / 2) * Math.cos((stop.a * Math.PI) / 180) - (craft.width / 2) * Math.sin((Math.abs(stop.a) * Math.PI) / 180), y: run.side === 'left' ? -HOVER.half : HOVER.half };
  const fits = run.touch === null || run.touch > -HOVER.behind;
  const span = Math.max(4, Math.ceil(Math.max(Math.abs(s.aim) + s.aimMost, ...(window_ ?? [0]).map(Math.abs)) + 0.5));
  const pos = (deg: number) => `${((Math.max(-span, Math.min(span, -deg)) + span) / (2 * span)) * 100}%`;

  return (
    <div className="bt-plan">
      <section className="panel bt-stage-panel">
        <div className="panel-head">
          <div><h2>Will it touch the rails?</h2><p>Your track from above, to scale. The shaded lane is where 9 launches in 10 go.</p></div>
          <button className="ui-btn ui-btn-ink" onClick={play} disabled={playing || !fits}>{at === 1 ? <RotateCcw size={16} /> : <Play size={16} />} {at === 1 ? 'Launch again' : 'Launch'}</button>
        </div>
        <svg className="bt-track" viewBox="-46 -35 240 63" role="img" aria-label={run.touch === null ? 'The craft reaches the finish without touching a rail' : `The craft touches the ${run.side} rail ${Math.max(0, Math.round(run.touch))} cm past the start line`}>
          <rect className="bt-floor" x="-46" y={-HOVER.half} width="240" height={2 * HOVER.half} />
          <line className="bt-mid" x1="-46" x2="194" y1="0" y2="0" />
          <rect className="bt-timed" x="0" y={-HOVER.half} width={HOVER.length} height={2 * HOVER.half} />
          <path className="bt-band" d={band} />
          <rect className="bt-rail" x="-46" y={-HOVER.half - 2.6} width="240" height="2.6" />
          <rect className="bt-rail" x="-46" y={HOVER.half} width="240" height="2.6" />
          {[0, HOVER.length].map(x => <line key={x} className="bt-tape" x1={x} x2={x} y1={-HOVER.half} y2={HOVER.half} />)}
          <path className="bt-path" d={path} />
          {at === null && <CraftShape c={craft} pose={stop ?? poseAt(craft, TRAVEL)} ghost />}
          <CraftShape c={craft} pose={now} />
          {mark && fits && <g className="bt-hit" transform={`translate(${mark.x.toFixed(1)} ${mark.y})`}><circle r="3.4" /><path d="M-1.3 -1.3L1.3 1.3M1.3 -1.3L-1.3 1.3" /></g>}
          <text x="0" y="-26.4" textAnchor="middle">Start</text>
          <text x={HOVER.length} y="-26.4" textAnchor="middle" className="bt-text-end">Finish</text>
        </svg>
        {!fits
          ? <Verdict kind="bad" icon={OctagonAlert} title="It’s already against a rail">Move it toward the center, straighten it or make it smaller.</Verdict>
          : run.touch === null
            ? <Verdict kind={odds.chance > 0.2 ? 'warn' : 'good'} icon={odds.chance > 0.2 ? TriangleAlert : CircleCheck} title={`This launch clears both rails with ${tidy(run.spare, 1)} cm to spare`}>With how much your launches vary, {percent(odds.chance)} of them would still touch.</Verdict>
            : run.digs
              ? <Verdict kind="bad" icon={OctagonAlert} title={`A corner digs into the ${run.side} rail ${Math.max(0, Math.round(run.touch))} cm in and the run ends`}>That costs about {tidy(run.lost, 0)} points against a clean run with a full load.</Verdict>
              : <Verdict kind="warn" icon={TriangleAlert} title={`This launch rubs the ${run.side} rail ${Math.max(0, Math.round(run.touch))} cm in`}>It would finish about {tidy(run.slower * 100, 1)}% slower, which costs {tidy(run.lost, 1)} {run.lost < 1.05 && run.lost >= 0.95 ? 'point' : 'points'} if your time was set for a clean run.</Verdict>}
      </section>

      <div className="bt-plan-two">
        <section className="panel" aria-label="Settings">
          <Sliders title="Your craft">
            <Slide label="Width" value={s.width} min={15} max={40} step={0.5} show={`${s.width} cm`} onChange={width => edit({ width })} />
            <Slide label="Length" value={s.length} min={15} max={40} step={0.5} show={`${s.length} cm`} onChange={length => edit({ length })} />
          </Sliders>
          <Sliders title="This launch">
            <Slide middle label="Aim" value={-s.aim} min={-10} max={10} step={0.1} show={sideways(s.aim, '°', 'Straight')} onChange={v => edit({ aim: -v })} />
            <Slide middle label="Starting place" value={-s.offset} min={-10} max={10} step={0.5} show={sideways(s.offset, ' cm', 'Centered')} onChange={v => edit({ offset: -v })} />
            <Slide middle label="Drift by the finish" value={-s.drift} min={-30} max={30} step={1} show={sideways(s.drift, ' cm', 'None')} help="Let it go straight, then measure how far it wanders" onChange={v => edit({ drift: -v })} />
          </Sliders>
          <Sliders title="How much you vary">
            <Slide label="Aim, on most launches" value={s.aimMost} min={0} max={10} step={0.5} show={`± ${s.aimMost}°`} onChange={aimMost => edit({ aimMost })} />
            <Slide label="Starting place, on most launches" value={s.placeMost} min={0} max={8} step={0.5} show={`± ${s.placeMost} cm`} onChange={placeMost => edit({ placeMost })} />
            <Slide label="Rail friction" value={s.grip} min={0.1} max={1} step={0.05} show={s.grip < 0.3 ? 'Slick' : s.grip < 0.6 ? 'Smooth wood' : s.grip < 0.8 ? 'Rough' : 'Grippy'} onChange={grip => edit({ grip })} />
          </Sliders>
          <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => edit(START)}><RotateCcw size={14} /> Start over</button>
        </section>

        <section className="panel" aria-label="Results">
          <Reads items={[
            { label: 'Chance of touching a rail', value: cap(percent(odds.chance)) },
            { label: 'Room on each side when straight', value: `${tidy(HOVER.half - s.width / 2, 1)} cm` },
            { label: 'Points lost to the rails, on average', value: tidy(odds.lost, odds.lost < 10 ? 1 : 0) },
          ]} />
          <div className="bt-aim">
            <h3>Aims that stay clear</h3>
            <div className="bt-aim-bar" role="img" aria-label={window_ ? `From ${sideways(window_[0], '°', 'straight')} to ${sideways(window_[1], '°', 'straight')}. You aim ${sideways(s.aim, '°', 'straight')}.` : 'None'}>
              {window_ && <span className="bt-aim-ok" style={{ left: pos(window_[1]), right: `calc(100% - ${pos(window_[0])})` }} />}
              <span className="bt-aim-most" style={{ left: pos(s.aim + s.aimMost), right: `calc(100% - ${pos(s.aim - s.aimMost)})` }} />
              <span className="bt-aim-you" style={{ left: pos(s.aim) }} />
            </div>
            <div className="bt-aim-ends"><span>{span}° left</span><span>Straight</span><span>{span}° right</span></div>
            <p className="bt-day-note">{window_ ? <><b>{tidy(window_[1] - window_[0], 1)}° of room.</b> The green part is clear. The bracket is where most of your launches point.</> : 'At this size, place and drift, no aim clears both rails.'}</p>
          </div>
          {digsIn && fits && <Verdict kind="bad" icon={OctagonAlert} title="A corner can dig in">This craft is wide for its length. With rails this rough, touching one can turn it and stop it. A longer or narrower craft slides along instead.</Verdict>}
          {help.length > 0 && (
            <div className="bt-gains">
              <h3>What would help</h3>
              <ul>{help.map(h => <li key={h.label} style={{ ['--w' as string]: `${((odds.chance - h.chance) / odds.chance) * 100}%` }}><span>{h.label}</span><b className="ui-tnum">{cap(percent(h.chance))}</b></li>)}</ul>
              <p className="bt-day-note">The chance of touching after each change.</p>
            </div>
          )}
        </section>
      </div>
      <p className="mv-about">How it works: the craft leaves at your aim, drifts steadily, and slides along the rail if it meets one, losing its sideways speed plus some to friction. Real crafts can also bounce or spin, so check it against a few test launches.</p>
    </div>
  );
}

const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
