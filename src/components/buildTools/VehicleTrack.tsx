import { useMemo } from 'react';
import { CircleCheck, Play, RotateCcw } from 'lucide-react';
import { aimMiss, bestPast, vehiclePlan } from '../../lib/buildTools/track';
import { tidy } from '../../lib/buildTools/tools';
import { Reads, Slide, Sliders, Verdict } from './trackBits';
import { usePlay, useSaved } from './useTrack';
import '../models/models.css';

const START = { track: 7, bottle: 2, line: 1.5, length: 40, time: 14, stopMost: 6, aimMost: 1, wheel: 8 };
const LEVELS = [{ at: 2, label: 'Regionals, 2 m' }, { at: 3, label: 'State, 3 m' }, { at: 4, label: 'Nationals, 4 m' }];

export default function VehicleTrack() {
  const [s, set] = useSaved('sciolytics:track:electric-vehicle', START);
  const { at, playing, play, reset } = usePlay(4.5);
  const edit = (p: Partial<typeof START>) => { reset(); set(p); };
  const past = useMemo(() => bestPast(s.stopMost), [s.stopMost]);
  const plan = vehiclePlan({ track: s.track, line: s.line, length: s.length, past: past.past });
  const miss = aimMiss(s.track, s.aimMost);
  const turns = (m: number) => tidy((m * 100) / (Math.PI * s.wheel), 2);
  const speed = plan.total / s.time;

  // How far the rear has gone, in m: out to the turnaround, then back to the target
  const t = at ?? 0;
  const split = plan.forward / plan.total;
  const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
  const rear = t <= split ? plan.forward * ease(t / split) : plan.forward - plan.back * ease((t - split) / (1 - split));
  const nose = rear + s.length / 100;
  const pushed = t > split ? plan.forward + s.length / 100 : nose;
  const bottle = Math.max(s.bottle, pushed + 0.0325);
  const cm = (m: number) => m * 100;
  const end = cm(s.track + s.line) + 70;

  return (
    <div className="bt-plan">
      <section className="panel bt-stage-panel">
        <div className="panel-head">
          <div><h2>Out with the bottle, then back</h2><p>Distances are to scale. The car and bottle are drawn larger.</p></div>
          <button className="ui-btn ui-btn-ink" onClick={play} disabled={playing}>{at === 1 ? <RotateCcw size={16} /> : <Play size={16} />} {at === 1 ? 'Run it again' : 'Run it'}</button>
        </div>
        <svg className="bt-track is-long" viewBox={`-40 -125 ${end + 40} 215`} role="img" aria-label={`Drive out ${plan.forward.toFixed(2)} m, then back up ${plan.back.toFixed(2)} m`}>
          <rect className="bt-floor" x="-40" y="-125" width={end + 40} height="215" />
          <line className="bt-mid" x1="0" x2={end} y1="0" y2="0" />
          <line className="bt-tape" x1={cm(s.track + s.line)} x2={cm(s.track + s.line)} y1="-60" y2="60" />
          <path className="bt-arrow" d={`M0 -72H${cm(plan.forward).toFixed(0)}m-12 -8l12 8l-12 8`} />
          <path className="bt-arrow" d={`M${cm(plan.forward).toFixed(0)} 78H${cm(s.track).toFixed(0)}m12 -8l-12 8l12 8`} />
          <circle className="bt-spot" cx="0" cy="0" r="6" />
          <circle className="bt-spot is-target" cx={cm(s.track)} cy="0" r="9" />
          <circle className="bt-can" cx={cm(at === null ? s.bottle : bottle)} cy="0" r="9" />
          <g className="bt-car" transform={`translate(${cm(rear).toFixed(1)} 0)`}>
            <rect x="0" y="-21" width={Math.max(14, s.length - 8)} height="42" rx="7" />
            <path className="bt-pusher" d={`M${s.length - 9} -15h9m-9 30h9`} />
          </g>
          <text x="0" y="50" textAnchor="middle">Start</text>
          <text x={cm(s.track)} y="50" textAnchor="middle">Target</text>
          <text x={cm(s.track + s.line)} y="-90" textAnchor="middle" className="bt-text-end">Bottle line</text>
        </svg>
        <Verdict kind="good" icon={CircleCheck} title={`Drive ${plan.forward.toFixed(2)} m, then back up ${plan.back.toFixed(2)} m`}>At {s.time} seconds that’s {tidy(speed, 2)} m/s on average, before you count slowing down and turning around.</Verdict>
      </section>

      <div className="bt-plan-two">
        <section className="panel" aria-label="Settings">
          <Sliders title="The track">
            <Slide label="Target distance" value={s.track} min={5} max={9} step={0.01} show={`${s.track.toFixed(2)} m`} onChange={track => edit({ track })} />
            <Slide label="Bottle line past the target" value={s.line} min={1} max={3} step={0.01} show={`${s.line.toFixed(2)} m`} onChange={line => edit({ line })} />
            <Slide label="Target time" value={s.time} min={10} max={20} step={0.5} show={`${s.time} s`} onChange={time => edit({ time })} />
            <div className="bt-field is-wide">
              <span className="bt-label">Bottle starts at</span>
              <div className="ui-segment" role="group" aria-label="Bottle starts at">{LEVELS.map(l => <button key={l.at} type="button" className={s.bottle === l.at ? 'is-active' : ''} aria-pressed={s.bottle === l.at} onClick={() => edit({ bottle: l.at })}>{l.label}</button>)}</div>
            </div>
          </Sliders>
          <Sliders title="Your car">
            <Slide label="Length with the pusher" value={s.length} min={15} max={80} step={0.5} show={`${s.length} cm`} onChange={length => edit({ length })} />
            <Slide label="Wheel diameter" value={s.wheel} min={2} max={20} step={0.1} show={`${tidy(s.wheel, 1)} cm`} help="The wheel you count turns on" onChange={wheel => edit({ wheel })} />
          </Sliders>
          <Sliders title="How much you vary">
            <Slide label="Where the bottle stops" value={s.stopMost} min={0.5} max={40} step={0.5} show={`± ${s.stopMost} cm`} help="On most runs" onChange={stopMost => edit({ stopMost })} />
            <Slide label="Aim" value={s.aimMost} min={0.1} max={5} step={0.1} show={`± ${tidy(s.aimMost, 1)}°`} help="On most runs" onChange={aimMost => edit({ aimMost })} />
          </Sliders>
          <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => edit(START)}><RotateCcw size={14} /> Start over</button>
        </section>

        <section className="panel" aria-label="Results">
          <Reads items={[
            { label: 'Drive out', value: `${plan.forward.toFixed(2)} m`, note: `${turns(plan.forward)} wheel turns` },
            { label: 'Back up', value: `${plan.back.toFixed(2)} m`, note: `${turns(plan.back)} wheel turns` },
            { label: 'Aim the bottle past its line by', value: `${tidy(past.past, 1)} cm`, note: past.cost < 0 ? `worth ${tidy(-past.cost, 0)} points on average` : 'steadier stops would earn the bonus' },
            { label: 'Average speed', value: `${tidy(speed, 2)} m/s`, note: `${tidy(plan.total)} m in ${s.time} s` },
            { label: 'Missed by, from aim alone', value: `${tidy(miss, 1)} cm`, note: `about ${tidy(2 * miss, 0)} points a run` },
          ]} />
          <div className="bt-gains">
            <h3>Why aim past the line?</h3>
            <p className="bt-day-note">Stopping the bottle just past its line takes 20 points off. Each centimeter further gives 1 back, so a small overshoot is cheap and stopping short isn’t. The more your stops vary, the further past you should aim.</p>
          </div>
        </section>
      </div>
      <p className="mv-about">How it works: distances run from the rear of the car, which is where the rules measure. The bottle is taken as 6.5 cm wide and riding against the front of the pusher.</p>
    </div>
  );
}
