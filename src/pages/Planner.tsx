import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, CalendarPlus, Check, ChevronLeft, ChevronRight, Flag, Plus, SlidersHorizontal, Trash2, X } from 'lucide-react';
import { useUserData } from '../contexts/UserDataContext';
import { useToast } from '../components/Toast';
import Bunsen from '../components/Bunsen';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { PageHead } from '../components/PageHead';
import { Ring } from '../components/StudyBits';
import { EVENTS, eventMeta } from '../lib/events';
import { TASK_LABEL, addDays, buildTasks, daysUntil, fromKey, taskLink, toICS, toKey, toggleTask, updatePlan, usePlanner } from '../lib/planner';
import './Planner.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MINUTES = [20, 30, 45, 60, 90];

function Setup({ onDone, onCancel }: { onDone: () => void; onCancel?: () => void }) {
  const { plan } = usePlanner();
  const { summary, eventStats } = useUserData();
  const toast = useToast();
  const [name, setName] = useState(plan.testName);
  const [date, setDate] = useState(plan.testDate);
  const [minutes, setMinutes] = useState(plan.minutesPerDay);
  const [days, setDays] = useState(plan.weekdays);
  const [events, setEvents] = useState<string[]>(plan.events.length ? plan.events : summary?.favorites ?? []);

  const flip = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);

  const build = (e: React.FormEvent) => {
    e.preventDefault();
    if (!events.length) { toast('Pick at least one event', 'info'); return; }
    if (!days.length) { toast('Pick at least one study day', 'info'); return; }
    const settings = { testName: name.trim(), testDate: date, minutesPerDay: minutes, weekdays: days, events };
    const today = toKey(new Date());
    // finished work and things you added yourself survive a rebuild
    const kept = plan.tasks.filter(t => t.done || t.date < today || t.kind === 'custom');
    updatePlan({ ...settings, tasks: [...kept, ...buildTasks(settings, eventStats)] });
    toast(plan.tasks.length ? 'Plan rebuilt' : 'Your plan is ready');
    onDone();
  };

  return (
    <form className="plan-setup" onSubmit={build}>
      <div className="plan-setup-main">
        <div className="plan-fields">
          <label><span className="ui-label">Next tournament</span><input className="ui-input" value={name} onChange={e => setName(e.target.value)} placeholder="Regionals" maxLength={60} /></label>
          <label><span className="ui-label">Date</span><input className="ui-input" type="date" value={date} min={toKey(new Date())} onChange={e => setDate(e.target.value)} /></label>
        </div>
        <fieldset>
          <legend className="ui-label">Time per study day</legend>
          <div className="plan-chips">{MINUTES.map(m => <button type="button" key={m} className={`ui-chip${minutes === m ? ' is-active' : ''}`} aria-pressed={minutes === m} onClick={() => setMinutes(m)}>{m} min</button>)}</div>
        </fieldset>
        <fieldset>
          <legend className="ui-label">Study days</legend>
          <div className="plan-chips">{WEEKDAYS.map((d, i) => <button type="button" key={d} className={`ui-chip${days.includes(i) ? ' is-active' : ''}`} aria-pressed={days.includes(i)} onClick={() => setDays(flip(days, i))}>{d}</button>)}</div>
        </fieldset>
        <fieldset>
          <legend className="ui-label">Your events {events.length > 0 && <span className="ui-muted">({events.length})</span>}</legend>
          <div className="plan-events">
            {EVENTS.map(e => (
              <button type="button" key={e.name} className={events.includes(e.name) ? 'is-on' : ''} style={{ ['--ev' as string]: e.color }} aria-pressed={events.includes(e.name)} onClick={() => setEvents(flip(events, e.name))}><e.icon size={16} />{e.name}</button>
            ))}
          </div>
        </fieldset>
        <div className="plan-setup-foot">
          <button className="ui-btn ui-btn-ink ui-btn-lg">{plan.tasks.length ? 'Rebuild my plan' : 'Build my plan'}</button>
          {onCancel && <button type="button" className="ui-btn ui-btn-ghost ui-btn-lg" onClick={onCancel}>Cancel</button>}
        </div>
      </div>
      <aside className="plan-setup-side">
        <Bunsen size={120} mood="think" />
        <h2>How it decides</h2>
        <ul>
          <li>Events you miss more often come up more often.</li>
          <li>Each event goes from reading to practice, flashcards, a rush and then a timed test.</li>
          <li>The last two days are light: cards and your cheat sheet.</li>
        </ul>
      </aside>
    </form>
  );
}

export default function Planner() {
  const navigate = useNavigate();
  const toast = useToast();
  const { plan, ready, daysLeft } = usePlanner();
  const { loaded } = useUserData();
  const [editing, setEditing] = useState(false);
  const [week, setWeek] = useState(0);
  const [adding, setAdding] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const today = toKey(new Date());
  const days = useMemo(() => {
    const now = fromKey(today);
    const monday = addDays(now, -((now.getDay() + 6) % 7) + week * 7);
    return Array.from({ length: 7 }, (_, i) => toKey(addDays(monday, i)));
  }, [today, week]);

  if (!ready || !loaded) return <PageLoadingScreen loading label="Opening your planner" />;

  const setUp = plan.tasks.length > 0 || !!plan.testDate;
  if (!setUp || editing) {
    return (
      <div className="ui-page">
        <PageHead icon={CalendarCheck} title="Study planner">Tell it when you compete and how long you have. You can change every task afterwards.</PageHead>
        <Setup onDone={() => { setEditing(false); setWeek(0); }} onCancel={setUp ? () => setEditing(false) : undefined} />
      </div>
    );
  }

  const inWeek = plan.tasks.filter(t => days.includes(t.date));
  const doneWeek = inWeek.filter(t => t.done).length;
  const late = plan.tasks.filter(t => !t.done && t.date < today);
  const minutesLeft = inWeek.filter(t => !t.done).reduce((a, t) => a + t.minutes, 0);
  const short = (k: string) => fromKey(k).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  const exportICS = () => {
    const url = URL.createObjectURL(new Blob([toICS(plan)], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sciolytics-plan.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Calendar file saved. Open it to add the events');
  };

  const add = (date: string) => {
    const title = draft.trim();
    if (title) updatePlan({ tasks: [...plan.tasks, { id: `c${Date.now().toString(36)}`, date, kind: 'custom', title, minutes: 20, done: false }] });
    setDraft('');
    setAdding(null);
  };

  return (
    <div className="ui-page planner">
      <PageHead
        icon={CalendarCheck}
        title="Study planner"
        actions={<>
          <button className="ui-btn ui-btn-outline" onClick={exportICS}><CalendarPlus size={16} /> Add to calendar</button>
          <button className="ui-btn ui-btn-outline" onClick={() => setEditing(true)}><SlidersHorizontal size={16} /> Edit plan</button>
        </>}
      >
        {plan.events.length} event{plan.events.length === 1 ? '' : 's'}, {plan.minutesPerDay} minutes on study days
      </PageHead>

      <section className="plan-top">
        <div className="plan-countdown">
          {daysLeft !== null && daysLeft >= 0 ? <>
            <b className="ui-tnum">{daysLeft}</b>
            <span>{daysLeft === 0 ? 'It’s today. Good luck!' : `day${daysLeft === 1 ? '' : 's'} to ${plan.testName || 'your tournament'}`}<small>{fromKey(plan.testDate).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</small></span>
          </> : <span className="plan-nodate">{plan.testDate ? 'That tournament is over.' : 'No tournament date set.'}<button onClick={() => setEditing(true)}>Set the next one</button></span>}
          <Flag className="plan-flag" strokeWidth={1.5} />
        </div>
        <div className="plan-week-stat"><Ring value={inWeek.length ? (doneWeek / inWeek.length) * 100 : 0} size={64} stroke={8} /><span><b className="ui-tnum">{doneWeek} of {inWeek.length}</b>done this week</span></div>
        <div className="plan-week-stat"><span><b className="ui-tnum">{Math.floor(minutesLeft / 60) ? `${Math.floor(minutesLeft / 60)}h ` : ''}{minutesLeft % 60}m</b>left this week</span></div>
      </section>

      {late.length > 0 && week === 0 && (
        <div className="plan-late">
          <span>{late.length} unfinished task{late.length === 1 ? '' : 's'} from earlier days</span>
          <button className="ui-btn ui-btn-white ui-btn-sm" onClick={() => updatePlan({ tasks: plan.tasks.map(t => (!t.done && t.date < today ? { ...t, date: today } : t)) })}>Move to today</button>
          <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => updatePlan({ tasks: plan.tasks.filter(t => t.done || t.date >= today) })}>Let them go</button>
        </div>
      )}

      <div className="plan-nav">
        <h2>{week === 0 ? 'This week' : week === 1 ? 'Next week' : `${short(days[0])} – ${short(days[6])}`}</h2>
        <div>
          {week !== 0 && <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => setWeek(0)}>Today</button>}
          <button className="ui-btn ui-btn-outline ui-btn-sm ui-btn-icon" onClick={() => setWeek(w => w - 1)} aria-label="Previous week"><ChevronLeft size={17} /></button>
          <button className="ui-btn ui-btn-outline ui-btn-sm ui-btn-icon" onClick={() => setWeek(w => w + 1)} aria-label="Next week"><ChevronRight size={17} /></button>
        </div>
      </div>

      <div className="plan-days">
        {days.map(k => {
          const d = fromKey(k);
          const tasks = plan.tasks.filter(t => t.date === k);
          const isTest = k === plan.testDate;
          const past = k < today;
          return (
            <section key={k} className={`plan-day${k === today ? ' is-today' : ''}${past ? ' is-past' : ''}`}>
              <header><span>{WEEKDAYS[d.getDay()]}</span><b className="ui-tnum">{d.getDate()}</b>{k === today && <em>Today</em>}</header>
              <div className="plan-day-body">
                {isTest && <div className="plan-test"><Flag size={18} fill="currentColor" />{plan.testName || 'Tournament day'}</div>}
                {tasks.map(t => {
                  const link = taskLink(t);
                  const color = t.event ? eventMeta(t.event).color : undefined;
                  return (
                    <div key={t.id} className={`task${t.done ? ' is-done' : ''}`} style={color ? { ['--ev' as string]: color } : undefined}>
                      <button className="task-check" onClick={() => toggleTask(t.id)} aria-pressed={t.done} aria-label={t.done ? `Mark “${t.title}” not done` : `Mark “${t.title}” done`}><Check size={15} strokeWidth={3.2} /></button>
                      <span className="task-body"><b>{t.title}</b><span>{TASK_LABEL[t.kind]} · {t.minutes} min</span></span>
                      <span className="plan-task-tools">
                        {!t.done && k !== today && <button onClick={() => updatePlan({ tasks: plan.tasks.map(x => (x.id === t.id ? { ...x, date: today } : x)) })} title="Move to today" aria-label={`Move “${t.title}” to today`}><CalendarCheck size={15} /></button>}
                        <button onClick={() => updatePlan({ tasks: plan.tasks.filter(x => x.id !== t.id) })} title="Remove" aria-label={`Remove “${t.title}”`}><Trash2 size={15} /></button>
                      </span>
                      {!t.done && t.kind !== 'custom' && <button className="ui-btn ui-btn-white ui-btn-sm plan-start" onClick={() => navigate(link.to, { state: link.state })}>Start <ChevronRight size={15} /></button>}
                    </div>
                  );
                })}
                {!tasks.length && !isTest && adding !== k && <span className="plan-free">{past ? 'Nothing planned' : (daysUntil(k) ?? 0) >= 0 ? 'Free' : ''}</span>}
                {adding === k ? (
                  <form className="plan-add-form" onSubmit={e => { e.preventDefault(); add(k); }}>
                    <input className="ui-input" autoFocus value={draft} onChange={e => setDraft(e.target.value)} placeholder="Build session, notes, anything" aria-label="New task" maxLength={90} />
                    <button className="ui-btn ui-btn-ink">Add</button>
                    <button type="button" className="ui-btn ui-btn-ghost ui-btn-icon" aria-label="Cancel" onClick={() => { setAdding(null); setDraft(''); }}><X size={17} /></button>
                  </form>
                ) : !past && <button className="plan-add" onClick={() => { setAdding(k); setDraft(''); }} aria-label={`Add a task on ${short(k)}`}><Plus size={16} /></button>}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
