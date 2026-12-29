import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CloudOff, Download, Pencil, Printer, Target, Trash2, TrendingDown, TrendingUp } from 'lucide-react';
import type { Division } from '../../lib/events';
import type { BuildTool, Field, Run } from '../../lib/buildTools/types';
import { better, fieldsOf, scoreRun } from '../../lib/buildTools/run';
import { chanceOf, ENOUGH, leaks, logged, mean, outlook, RECENT, toCsv, trend } from '../../lib/buildTools/stats';
import { scoreText, tidy } from '../../lib/buildTools/tools';
import { useAuth } from '../../contexts/AuthContext';
import Bunsen from '../Bunsen';
import RunChart, { type Point } from './RunChart';
import { NumberInput } from './RunForm';

const FIRST = 8;
const day = (at: number) => new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(new Date(at).getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) });
const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : noun.endsWith('ch') ? 'es' : 's'}`;

/** A field's value the way you'd write it down */
function shown(f: Field, run: Run): string {
  const x = run.v[f.id];
  if (f.show && !f.show(run.v)) return '–';
  if (x === null || x === undefined) return '–';
  if (typeof x === 'boolean') return x ? 'Yes' : 'No';
  if (typeof x === 'string') return f.options?.find(o => o.id === x)?.label ?? x;
  return `${tidy(x)}${f.unit === '°' || f.unit === '%' ? f.unit : f.unit ? ` ${f.unit}` : ''}`;
}

export default function RunLog({ tool, name, division, runs, goal, waiting, failed, editing, onEdit, onRemove, onGoal, onAdopt }: {
  tool: BuildTool; name: string; division: Division; runs: Run[]; goal: number | null; waiting: number; failed: boolean; editing: string | null;
  onEdit: (run: Run) => void; onRemove: (id: string) => void; onGoal: (goal: number | null) => void; onAdopt: () => void;
}) {
  const { currentUser } = useAuth();
  const [build, setBuild] = useState('');
  const [all, setAll] = useState(false);
  const [sure, setSure] = useState<string | null>(null);

  const mine = useMemo(() => runs.filter(r => r.d === division), [runs, division]);
  const builds = useMemo(() => [...new Set(mine.map(r => r.build).filter((b): b is string => !!b))], [mine]);
  const picked = builds.includes(build) ? build : '';
  const list = useMemo(() => mine.filter(r => !picked || r.build === picked), [mine, picked]);
  const scored = useMemo(() => list.flatMap(run => { const score = scoreRun(tool, run.v, run.d); return score ? [{ run, score }] : []; }), [list, tool]);
  const points: Point[] = scored.map(({ run, score }) => ({ run, total: score.total, failed: tool.better === 'low' && run.v.finished === false }));
  const totals = points.map(p => p.total);
  const good = points.filter(p => !p.failed).map(p => p.total);
  const recent = good.slice(-RECENT);
  const best = good.reduce<number | null>((b, x) => (b === null || better(tool, x, b) ? x : b), null);
  const look = useMemo(() => outlook(tool, totals), [tool, totals.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const chance = useMemo(() => (goal !== null && look ? chanceOf(tool, totals, goal) : null), [tool, goal, look]); // eslint-disable-line react-hooks/exhaustive-deps
  const gone = leaks(scored.map(s => s.score)).slice(0, 4);
  const better5 = trend(tool, good);
  const fails = points.slice(-RECENT).filter(p => p.failed).length;
  const cols = tool.cols.map(id => fieldsOf(tool).find(f => f.id === id)!);
  const rows = [...scored].reverse();
  const fields = fieldsOf(tool).filter(f => list.some(r => r.v[f.id] !== null && r.v[f.id] !== undefined && r.v[f.id] !== false));
  const Trend = better5 !== null && better5 < 0 ? TrendingDown : TrendingUp;

  const download = () => {
    const head = ['Date', 'Division', 'Version', ...fields.map(f => (f.unit ? `${f.label} (${f.unit})` : f.label)), `Score (${tool.unit})`, 'Note'];
    const body = scored.map(({ run, score }) => [
      new Date(run.at).toLocaleString('en-US'), run.d, run.build ?? '',
      ...fields.map(f => { const x = run.v[f.id]; return x === null || x === undefined || (f.show && !f.show(run.v)) ? '' : typeof x === 'number' ? x : shown(f, run); }),
      Number(score.total.toFixed(3)), run.note ?? '',
    ]);
    const a = document.createElement('a');
    // The mark at the start tells Excel the file has degree signs and accents in it
    a.href = URL.createObjectURL(new Blob([`\ufeff${toCsv([head, ...body])}`], { type: 'text/csv' }));
    a.download = `${tool.id}-log.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };

  return (
    <section className="bt-log" aria-labelledby="bt-log-title">
      <div className="section-head">
        <h2 id="bt-log-title">Your log</h2>
        <div className="bt-log-tools">
          {builds.length > 1 && (
            <select className="ui-input bt-pick" value={picked} onChange={e => setBuild(e.target.value)} aria-label="Show one version">
              <option value="">Every version</option>
              {builds.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          )}
          {list.length > 0 && <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={download}><Download size={16} /> Spreadsheet</button>}
          {list.length > 0 && <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => window.print()}><Printer size={16} /> Print</button>}
        </div>
      </div>

      {waiting > 0 && (
        <div className="bt-banner">
          <p>{plural(waiting, tool.noun)} saved in this browser before you signed in. Are they yours?</p>
          <button className="ui-btn ui-btn-ink ui-btn-sm" onClick={onAdopt}>Add to my log</button>
        </div>
      )}
      {failed && <p className="bt-saved is-bad"><CloudOff size={16} /> We can’t reach your account right now. New {tool.noun === 'launch' ? 'launches' : `${tool.noun}s`} are kept in this browser and sent when you’re back online.</p>}

      {!scored.length ? (
        <div className="ui-empty bt-empty">
          <Bunsen size={72} />
          <h3>Nothing logged yet</h3>
          <p>Save a {tool.noun} and it shows up here. After {ENOUGH}, you’ll see what you’d likely score on the day.</p>
        </div>
      ) : (
        <>
          <div className="ui-stats bt-stats">
            <div className="ui-stat"><span className="ui-stat-label">Best</span><span className="ui-stat-value">{best === null ? '–' : scoreText(tool, best)}</span><span className="ui-stat-sub">of {plural(scored.length, tool.noun)}</span></div>
            <div className="ui-stat"><span className="ui-stat-label">Average</span><span className="ui-stat-value">{recent.length ? scoreText(tool, mean(recent)) : '–'}</span><span className="ui-stat-sub">{fails ? `last ${recent.length} that finished` : `last ${recent.length}`}</span></div>
            <div className="ui-stat"><span className="ui-stat-label">Spread</span><span className="ui-stat-value">{recent.length > 1 ? scoreText(tool, Math.max(...recent) - Math.min(...recent)) : '–'}</span><span className="ui-stat-sub">best to worst, last {recent.length}</span></div>
            <div className="ui-stat">
              <span className="ui-stat-label">Lately</span>
              <span className="ui-stat-value">{better5 === null ? '–' : <>{scoreText(tool, Math.abs(better5))} <small>{Math.abs(better5) < 0.5 * 10 ** -tool.digits ? 'no change' : better5 > 0 ? 'better' : 'worse'}</small></>}</span>
              <span className="ui-stat-sub">{better5 === null ? 'shows after 6' : <><Trend size={14} /> than before that</>}</span>
            </div>
          </div>

          <div className="bt-two">
            <div className="panel">
              <div className="panel-head"><div><h2>Score by {tool.noun}</h2><p>{tool.better === 'high' ? 'Higher' : 'Lower'} is better{points.some(p => p.failed) ? '. Failed runs are the crosses along the top' : ''}</p></div></div>
              <RunChart tool={tool} points={points} goal={goal} />
            </div>

            <div className="panel bt-day">
              <div className="panel-head"><div><h2>On the day</h2><p>{tool.tries === 1 ? `One ${tool.noun}` : tool.counts === 'top3' ? `Best three of ${tool.tries} ${tool.noun}s, added up` : `Better of two ${tool.noun === 'launch' ? 'launches' : `${tool.noun}s`}`}</p></div></div>
              {look ? (
                <>
                  <p className="bt-likely"><b className="ui-tnum">{scoreText(tool, look.mid)}</b> <span>is a usual day</span></p>
                  <Range tool={tool} bad={look.bad} mid={look.mid} good={look.good} goal={goal} />
                  <p className="bt-day-note">Four days in five land in this range, going by your last {look.from}.{fails > 0 && ` ${fails} of them failed.`}{look.from < 6 && ' More runs will make this steadier.'}</p>
                </>
              ) : <p className="bt-day-note">{plural(ENOUGH - scored.length, `more ${tool.noun}`)} and you’ll see a likely score here.</p>}
              <div className="bt-goal-row">
                <label htmlFor="bt-goal"><Target size={16} /> Your goal</label>
                <NumberInput id="bt-goal" value={goal} onChange={onGoal} max={tool.perfect ?? 1e6} placeholder={best !== null ? String(Math.round(tool.better === 'high' ? Math.min(tool.perfect ?? Infinity, best * 1.05) : best * 0.95)) : ''} />
                {chance !== null && <p><b>{chance <= 0.05 ? 'Under 1 in 20' : chance >= 0.95 ? 'Over 19 in 20' : `About ${Math.round(chance * 20) * 5}%`}</b> chance, going by those {tool.noun === 'launch' ? 'launches' : `${tool.noun}s`}</p>}
              </div>
            </div>
          </div>

          {(gone.length > 0 || tool.log) && (
            <div className={`bt-two${gone.length > 0 && tool.log ? '' : ' is-one'}`}>
              {gone.length > 0 && (
                <div className="panel">
                  <div className="panel-head"><div><h2>Where your points go</h2><p>Average left behind in each {tool.noun}, last {Math.min(RECENT, scored.length)}</p></div></div>
                  <ul className="bt-gone">
                    {gone.map(l => <li key={l.id}><span>{l.label}</span><i aria-hidden="true"><i style={{ width: `${(l.lost / gone[0].lost) * 100}%` }} /></i><b className="ui-tnum">{tidy(l.lost, 1)}</b></li>)}
                  </ul>
                </div>
              )}
              {tool.log && <FlightLogCheck tool={tool} runs={list} />}
            </div>
          )}

          <div className="rl-table-wrap bt-table">
            <table className="rl-table">
              <thead><tr><th>Date</th>{cols.map(f => <th key={f.id}>{f.label}</th>)}<th>Score</th><th><span className="sr-only">Change</span></th></tr></thead>
              <tbody>
                {(all ? rows : rows.slice(0, FIRST)).map(({ run, score }) => (
                  <tr key={run.id} className={editing === run.id ? 'is-editing' : ''}>
                    <th scope="row"><span>{day(run.at)}</span>{(run.build || run.note) && <span className="bt-row-note">{[run.build, run.note].filter(Boolean).join(', ')}</span>}</th>
                    {cols.map(f => <td key={f.id} data-label={f.label} className="ui-tnum">{shown(f, run)}</td>)}
                    <td data-label="Score" className="bt-row-score ui-tnum">{scoreText(tool, score.total)}{best !== null && score.total === best && <span className="ui-chip ui-chip-success">Best</span>}</td>
                    <td className="bt-row-tools">
                      {sure === run.id ? (
                        <><button className="ui-btn ui-btn-danger ui-btn-sm" onClick={() => { onRemove(run.id); setSure(null); }}>Delete</button><button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => setSure(null)}>Keep</button></>
                      ) : (
                        <>
                          <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => onEdit(run)} aria-label={`Change the ${tool.noun} from ${day(run.at)}`} title="Change"><Pencil size={16} /></button>
                          <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => setSure(run.id)} aria-label={`Delete the ${tool.noun} from ${day(run.at)}`} title="Delete"><Trash2 size={16} /></button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > FIRST && <button className="ui-btn ui-btn-ghost bt-more" onClick={() => setAll(a => !a)}>{all ? `Show the last ${FIRST}` : `Show all ${rows.length}`}</button>}
        </>
      )}

      {!currentUser && <p className="bt-saved">Saved in this browser only. <Link to="/login" state={{ from: `/build/${tool.id}` }}>Sign in</Link> to keep your log in your account and open it on your phone.</p>}

      <PrintLog tool={tool} name={name} division={division} runs={scored} fields={fields} />
    </section>
  );
}

/** A bad day to a good day on one line, with the usual one marked */
function Range({ tool, bad, mid, good, goal }: { tool: BuildTool; bad: number; mid: number; good: number; goal: number | null }) {
  const ends = [bad, good, ...(goal !== null ? [goal] : [])];
  let lo = Math.min(...ends), hi = Math.max(...ends);
  const room = Math.max((hi - lo) * 0.12, Math.abs(hi) * 0.01, 0.2);
  lo -= room; hi += room;
  const at = (x: number) => `${((x - lo) / (hi - lo)) * 100}%`;
  const [a, b] = bad < good ? [bad, good] : [good, bad];
  return (
    <div className="bt-range">
      <div className="bt-range-bar">
        <span className="bt-range-band" style={{ left: at(a), right: `calc(100% - ${at(b)})` }} />
        <span className="bt-range-mid" style={{ left: at(mid) }} />
        {goal !== null && <span className="bt-range-goal" style={{ left: at(goal) }} title={`Goal ${scoreText(tool, goal)}`} />}
      </div>
      <div className="bt-range-ends"><span><b className="ui-tnum">{scoreText(tool, a)}</b> {tool.better === 'high' ? 'a bad day' : 'a good day'}</span><span><b className="ui-tnum">{scoreText(tool, b)}</b> {tool.better === 'high' ? 'a good day' : 'a bad day'}</span></div>
    </div>
  );
}

/** How close the log is to earning the flight log bonus */
function FlightLogCheck({ tool, runs }: { tool: BuildTool; runs: Run[] }) {
  const log = tool.log!;
  const full = runs.filter(r => logged(log, r)).length;
  const name = (id: string) => fieldsOf(tool).find(f => f.id === id)!.label;
  const done = full >= log.need;
  return (
    <div className="panel">
      <div className="panel-head"><div><h2>{tool.id === 'ping-pong-parachute' ? 'Practice log' : 'Flight log'}</h2><p>The rules ask for {log.need} or more</p></div><span className={`ui-chip${done ? ' ui-chip-success' : ''}`}>{done && <Check size={14} />} {Math.min(full, log.need)} of {log.need}</span></div>
      <div className="ui-progress bt-progress" role="progressbar" aria-valuemin={0} aria-valuemax={log.need} aria-valuenow={Math.min(full, log.need)} aria-label="Complete entries"><span style={{ width: `${Math.min(1, full / log.need) * 100}%` }} /></div>
      <p className="bt-day-note">
        {done
          ? 'You have a complete log. Print it and pack it.'
          : <>An entry counts once it has {log.required.map(any => any.map(name).join(' or ').toLowerCase()).join(', ')} and {log.choose.count === 1 ? 'one' : log.choose.count === 2 ? 'two' : 'three'} of these: {log.choose.from.map(id => name(id).toLowerCase()).join(', ')}.{runs.length > full && ` ${runs.length - full} ${runs.length - full === 1 ? 'is' : 'are'} missing something.`}</>}
      </p>
    </div>
  );
}

/** Only on paper. Units go in the headings, the way the rules ask. */
function PrintLog({ tool, name, division, runs, fields }: { tool: BuildTool; name: string; division: Division; runs: { run: Run; score: { total: number } }[]; fields: Field[] }) {
  const cols = fields.filter(f => f.kind === 'number' || f.kind === 'count' || !f.keep);
  return (
    <div className="bt-print">
      <h1>{name} {tool.log ? 'flight log' : 'practice log'}</h1>
      <p>Division {division}. {plural(runs.length, tool.noun)}. Team: ______________________</p>
      <table>
        <thead><tr><th>#</th><th>Date</th>{cols.map(f => <th key={f.id}>{f.label}{f.unit ? ` (${f.unit})` : ''}</th>)}<th>Score</th><th>Note</th></tr></thead>
        <tbody>
          {runs.map(({ run, score }, i) => (
            <tr key={run.id}><td>{i + 1}</td><td>{day(run.at)}</td>{cols.map(f => { const x = run.v[f.id]; return <td key={f.id}>{typeof x === 'number' && (!f.show || f.show(run.v)) ? tidy(x) : shown(f, run)}</td>; })}<td>{scoreText(tool, score.total)}</td><td>{[run.build, run.note].filter(Boolean).join(', ')}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
