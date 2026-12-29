import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, Calculator, ChevronLeft, Plus, Route, Scale, X } from 'lucide-react';
import type { Division } from '../lib/events';
import { ruleEvent, type RuleEvent } from '../lib/ruleEvents';
import { PLANNER_NAMES } from '../lib/buildTools/events';
import { buildTool, scoreText } from '../lib/buildTools/tools';
import { better, blankRun, exampleRun, gains, missing, scoreRun, totalOf } from '../lib/buildTools/run';
import { MOST_RUNS, newRunId, useBuildLog } from '../lib/buildTools/store';
import type { BuildTool as Tool, Run, Value, Values } from '../lib/buildTools/types';
import { useRulesDivision } from '../lib/useRulesDivision';
import { useToast } from '../components/Toast';
import RunForm from '../components/buildTools/RunForm';
import RunLog from '../components/buildTools/RunLog';
import ScoreCard from '../components/buildTools/ScoreCard';
import './EventWiki.css';
import './Rules.css';
import './BuildTools.css';

const PLANNERS = {
  hover: lazy(() => import('../components/buildTools/HoverTrack')),
  scrambler: lazy(() => import('../components/buildTools/ScramblerTrack')),
  vehicle: lazy(() => import('../components/buildTools/VehicleTrack')),
};

/** "Run time", "Final temperature" → "run time and final temperature" */
const listed = (xs: string[]) => {
  const low = xs.map(x => x[0].toLowerCase() + x.slice(1));
  return low.length < 2 ? low.join('') : `${low.slice(0, -1).join(', ')} and ${low[low.length - 1]}`;
};

export default function BuildTool() {
  const { eventId } = useParams<{ eventId: string }>();
  const event = ruleEvent(eventId);
  const tool = buildTool(eventId);
  if (!event || !tool) {
    return (
      <div className="ui-page"><div className="ui-empty">
        <h2>No build tool here</h2>
        <p>There isn’t a score calculator at this address.</p>
        <Link to="/build" className="ui-btn ui-btn-outline">See every build tool</Link>
      </div></div>
    );
  }
  return <Page key={event.wikiId} event={event} tool={tool} />;
}

function Page({ event, tool }: { event: RuleEvent; tool: Tool }) {
  const [params, setParams] = useSearchParams();
  const [preferred, setDivision] = useRulesDivision();
  const division: Division = event.divisions.includes(preferred) ? preferred : event.divisions[0];
  const onTrack = !!tool.planner && params.get('view') === 'track';
  const Planner = tool.planner && PLANNERS[tool.planner];
  const Icon = event.icon;

  return (
    <div className="wiki-page-wrapper bt-page" style={{ ['--ev' as string]: event.color }}>
      <header className="wiki-hero">
        <Link to="/build" className="wiki-breadcrumb-link"><ChevronLeft size={16} /> Build tools</Link>
        <div className="wiki-hero-row">
          <span className="wiki-hero-icon"><Icon size={26} /></span>
          <div className="wiki-hero-text">
            <h1 className="wiki-page-title">{event.name}</h1>
            <p className="wiki-lead">{tool.day}</p>
          </div>
        </div>
        <div className="rl-bar">
          {tool.planner && (
            <div className="ui-segment" role="group" aria-label="Show">
              <button className={onTrack ? '' : 'is-active'} aria-pressed={!onTrack} onClick={() => setParams({}, { replace: true })}><Calculator size={16} /> Scores</button>
              <button className={onTrack ? 'is-active' : ''} aria-pressed={onTrack} onClick={() => setParams({ view: 'track' }, { replace: true })}><Route size={16} /> {PLANNER_NAMES[tool.planner]}</button>
            </div>
          )}
          {event.divisions.length > 1 ? (
            <div className="ui-segment" role="group" aria-label="Division">
              {event.divisions.map(d => <button key={d} className={division === d ? 'is-active' : ''} aria-pressed={division === d} onClick={() => setDivision(d)}>Division {d}</button>)}
            </div>
          ) : <span className="ui-chip">Division {division} only</span>}
          <span className="rl-bar-end">
            <Link to={`/rules/${event.wikiId}`} className="ui-btn ui-btn-outline ui-btn-sm"><Scale size={16} /> Rules</Link>
            {event.number > 0 && <Link to={`/wiki/${event.wikiId}`} className="ui-btn ui-btn-outline ui-btn-sm"><BookOpen size={16} /> Guide</Link>}
          </span>
        </div>
      </header>
      {onTrack && Planner
        ? <Suspense fallback={<div className="ui-skeleton bt-wait-track" />}><Planner /></Suspense>
        : <Scores event={event} tool={tool} division={division} setDivision={setDivision} />}
    </div>
  );
}

function Scores({ event, tool, division, setDivision }: { event: RuleEvent; tool: Tool; division: Division; setDivision: (d: Division) => void }) {
  const toast = useToast();
  const { runs, goal, ready, failed, waiting, save, remove, setGoal, adopt } = useBuildLog(tool.id);
  const [values, setValues] = useState<Values>(() => blankRun(tool));
  const [touched, setTouched] = useState(false);
  const [editing, setEditing] = useState<Run | null>(null);
  const [build, setBuild] = useState('');
  const [note, setNote] = useState('');
  const form = useRef<HTMLDivElement>(null);

  const mine = useMemo(() => runs.filter(r => r.d === division), [runs, division]);
  const last = mine[mine.length - 1];
  const builds = useMemo(() => [...new Set(runs.map(r => r.build).filter((b): b is string => !!b))], [runs]);

  // Coming back to a log, the target, load and version start where they were left
  const filled = useRef(false);
  useEffect(() => {
    if (filled.current || !ready || !last) return;
    filled.current = true;
    if (touched) return;
    setValues(blankRun(tool, last.v));
    setBuild(last.build ?? '');
  }, [ready, last, tool, touched]);

  const change = (id: string, value: Value) => { setTouched(true); setValues(v => ({ ...v, [id]: value })); };
  const typing = touched || !!editing;
  const typed = scoreRun(tool, values, division);
  const shown = useMemo(() => (typing ? values : last ? { ...blankRun(tool), ...last.v } : exampleRun(tool)), [typing, values, last, tool]);
  const score = typing ? typed : scoreRun(tool, shown, division);
  const worth = useMemo(() => gains(tool, shown, division), [tool, shown, division]);
  const need = missing(tool, values).map(f => f.label);
  const others = mine.filter(r => r.id !== editing?.id && (typing || r.id !== last?.id));
  const best = others.map(r => totalOf(tool, r)).filter(Number.isFinite).reduce<number | null>((b, x) => (b === null || better(tool, x, b) ? x : b), null);
  const canSave = typing && !!typed;

  const finish = (from?: Values) => { setValues(blankRun(tool, from ?? last?.v)); setTouched(false); setEditing(null); setNote(''); };
  const submit = () => {
    if (!typed) return;
    if (!editing && runs.length >= MOST_RUNS) { toast(`This log is full at ${MOST_RUNS}. Download it, then delete some old ones.`, 'error'); return; }
    const run: Run = {
      id: editing?.id ?? newRunId(), at: editing?.at ?? Date.now(), d: division,
      v: Object.fromEntries(Object.entries(values).filter(([, x]) => x !== null)),
      ...(build.trim() ? { build: build.trim() } : {}), ...(note.trim() ? { note: note.trim() } : {}),
    };
    save(run);
    filled.current = true;
    toast(editing ? 'Changes saved' : best !== null && better(tool, typed.total, best) ? `New best: ${scoreText(tool, typed.total)}` : `Saved: ${scoreText(tool, typed.total)}`);
    finish(run.v);
  };
  const edit = (run: Run) => {
    if (run.d !== division) setDivision(run.d);
    setValues({ ...blankRun(tool), ...run.v });
    setBuild(run.build ?? '');
    setNote(run.note ?? '');
    setEditing(run);
    form.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const title = editing ? `Changing the ${tool.noun} from ${new Date(editing.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}` : typing ? `This ${tool.noun}` : last ? `Your last ${tool.noun}` : `An example ${tool.noun}`;
  const wait = need.length ? `Add the ${listed(need)}` : 'Check the numbers';
  const actions = (
    <div className="bt-actions">
      <button type="button" className="ui-btn ui-btn-ink" disabled={!canSave} onClick={submit}>{editing ? 'Save changes' : <><Plus size={16} /> Save to my log</>}</button>
      {(editing || touched) && <button type="button" className="ui-btn ui-btn-ghost" onClick={() => finish()}>{editing ? 'Cancel' : 'Clear'}</button>}
    </div>
  );

  return (
    <>
      <div className="bt-main" ref={form}>
        <form className="panel" onSubmit={e => { e.preventDefault(); submit(); }} aria-label={`Score a ${tool.noun}`}>
          <RunForm key={editing?.id ?? 'new'} tool={tool} values={values} division={division} onChange={change} build={build} builds={builds} note={note} onBuild={setBuild} onNote={setNote} />
          <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">Save</button>
          <div className="bt-bar">
            <span><b className="ui-tnum">{score ? scoreText(tool, score.total) : '–'}</b>{!typing ? title : score ? tool.unit : wait}</span>
            {editing && <button type="button" className="ui-btn ui-btn-ghost ui-btn-icon" onClick={() => finish()} aria-label="Cancel"><X size={18} /></button>}
            {typing && <button type="button" className="ui-btn ui-btn-ink" disabled={!canSave} onClick={submit}>Save</button>}
          </div>
        </form>
        <ScoreCard tool={tool} score={score} title={title} wait={wait} gains={worth} best={typing || last ? best : null}>
          {typing ? actions : <p className="bt-hint">{last ? `Fill in the next ${tool.noun} to score it.` : 'Type your own numbers to score them.'}</p>}
        </ScoreCard>
      </div>
      <RunLog
        tool={tool} name={event.name} division={division} runs={runs} goal={goal} waiting={waiting} failed={failed} editing={editing?.id ?? null}
        onEdit={edit} onGoal={setGoal} onAdopt={adopt}
        onRemove={id => { remove(id); if (editing?.id === id) finish(); toast('Deleted'); }}
      />
    </>
  );
}
