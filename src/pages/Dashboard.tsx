import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarCheck, Check, ChevronRight, CircleCheck, Flame, Layers, Pencil, Target, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useUserData } from '../contexts/UserDataContext';
import PageLoadingScreen from '../components/PageLoadingScreen';
import Bunsen from '../components/Bunsen';
import EventCard from '../components/EventCard';
import Sticker, { type StickerName } from '../components/Sticker';
import { SkillList, TrendBars } from '../components/StudyBits';
import { eventMeta, hasQuestions } from '../lib/events';
import { TASK_LABEL, taskLink, toKey, toggleTask, usePlanner } from '../lib/planner';
import { estimateScore, rankSkills, useAnswers, useGoal, writeGoal } from '../lib/stats';
import { elementOf } from '../lib/level/elements';
import { useWaitingDuels } from '../lib/level/social';
import { useLevel } from '../lib/level/store';
import { Atom, FAMILY_COLORS } from '../components/level/Atom';
import LeagueBadge from '../components/level/LeagueBadge';
import Quests from '../components/level/Quests';
import './Dashboard.css';

type ChartRange = 7 | 30 | 90;

const TOOLS: { to: string; sticker: StickerName; title: string; desc: string }[] = [
  { to: '/rush', sticker: 'rush', title: 'Question Rush', desc: 'Race the clock for stars' },
  { to: '/flashcards', sticker: 'cards', title: 'Flashcards', desc: 'Review what’s due' },
  { to: '/partner', sticker: 'partner', title: 'Partner mode', desc: 'One answer sheet, two people' },
  { to: '/cheatsheets', sticker: 'notes', title: 'Cheat sheets', desc: 'Fill one page, both sides' },
  { to: '/wiki', sticker: 'wiki', title: 'Event wiki', desc: 'Read and annotate' },
  { to: '/create', sticker: 'builder', title: 'Test builder', desc: 'Make a test from your notes' },
];

const hello = () => {
  const h = new Date().getHours();
  return h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { summary, dailyStats, heatmapData, chartData7, chartData30, chartData90, loaded } = useUserData();
  const { answers, ready } = useAnswers();
  const { plan, daysLeft } = usePlanner();
  const lv = useLevel();
  const duels = useWaitingDuels();
  const [view, setView] = useState<'bars' | 'heatmap'>('bars');
  const [range, setRange] = useState<ChartRange>(30);
  const goal = useGoal();
  const [editingGoal, setEditingGoal] = useState(false);

  const favorites = summary?.favorites ?? [];
  const activeDays = heatmapData.filter(d => d.count > 0).length;
  const maxCount = Math.max(1, ...heatmapData.map(d => d.count));
  const skills = useMemo(() => rankSkills(answers).slice(0, 5), [answers]);
  const est = useMemo(() => estimateScore(answers), [answers]);

  if (!loaded) return <PageLoadingScreen loading label="Loading your home page" />;

  const chart = range === 7 ? chartData7 : range === 30 ? chartData30 : chartData90;
  const hasActivity = chart.some(d => d.questions > 0);
  const total = summary?.questionsAnswered ?? 0;
  const first = currentUser?.displayName?.split(' ')[0];
  const goalPct = Math.min(100, (dailyStats.answered / goal) * 100);
  const saveGoal = (g: number) => { writeGoal(g); setEditingGoal(false); };

  const streak = lv.streak, el = elementOf(lv.level.level);
  const today = toKey(new Date());
  const todays = plan.tasks.filter(t => t.date === today);
  const doneToday = todays.filter(t => t.done).length;

  const weeks: { date: string; count: number }[][] = [];
  heatmapData.forEach((d, i) => { (weeks[Math.floor(i / 7)] ??= []).push(d); });
  const level = (c: number) => (c === 0 ? 0 : Math.min(4, Math.ceil((c / maxCount) * 4)));

  return (
    <div className="dash ui-page">
      <header className="dash-hello">
        <Bunsen size={84} mood={goalPct >= 100 ? 'cheer' : 'happy'} level={goalPct / 100} className="is-filling" />
        <div>
          <h1>{hello()}{first ? `, ${first}` : ''}</h1>
          <p>
            {goalPct >= 100 ? `You’ve hit today’s goal of ${goal} questions.`
              : dailyStats.answered === 0 ? `Today’s goal is ${goal} questions.`
                : `${goal - dailyStats.answered} more question${goal - dailyStats.answered === 1 ? '' : 's'} to reach today’s goal.`}
            {daysLeft !== null && daysLeft >= 0 && ` ${daysLeft === 0 ? 'It’s tournament day. Good luck!' : `${daysLeft} day${daysLeft === 1 ? '' : 's'} until ${plan.testName || 'your tournament'}.`}`}
          </p>
        </div>
        <Link to="/practice" className="ui-btn ui-btn-ink ui-btn-lg">Start practicing</Link>
      </header>

      <section className="ui-stats" aria-label="Your numbers">
        <div className="ui-stat">
          <span className="ui-stat-label">Today</span>
          <span className="ui-stat-value">{dailyStats.answered}<small> of {goal}</small></span>
          {editingGoal ? (
            <form className="dash-goal" onSubmit={e => { e.preventDefault(); saveGoal(parseInt((e.currentTarget.elements.namedItem('g') as HTMLInputElement).value, 10)); }}>
              <input name="g" type="number" min={5} max={500} defaultValue={goal} autoFocus aria-label="Daily goal" onBlur={e => saveGoal(parseInt(e.target.value, 10))} />
            </form>
          ) : <button className="ui-stat-sub dash-goal-edit" onClick={() => setEditingGoal(true)}><Pencil size={12} /> Change goal</button>}
          <Target className="ui-stat-ghost" strokeWidth={1.75} />
        </div>
        <div className="ui-stat">
          <span className="ui-stat-label">Streak</span>
          <span className="ui-stat-value">{streak.now}<small> day{streak.now === 1 ? '' : 's'}</small></span>
          <span className="ui-stat-sub">{streak.now > 0 && !streak.today ? 'Study today to keep it' : `${activeDays} active in 13 weeks`}</span>
          <Flame className="ui-stat-ghost" strokeWidth={1.75} />
        </div>
        <Link to="/analytics" className="ui-stat">
          <span className="ui-stat-label">Accuracy</span>
          <span className="ui-stat-value">{total ? `${summary?.accuracy ?? 0}%` : '–'}</span>
          <span className="ui-stat-sub">{total.toLocaleString()} answered in total</span>
          <CircleCheck className="ui-stat-ghost" strokeWidth={1.75} />
        </Link>
        <Link to="/analytics" className="ui-stat">
          <span className="ui-stat-label">Likely score today</span>
          <span className="ui-stat-value">{est ? <>{est.low}–{est.high}<small> of 50</small></> : '–'}</span>
          <span className="ui-stat-sub">{est ? `From your last ${est.sample} answers` : `${Math.max(0, 20 - total)} more answers to unlock`}</span>
          <TrendingUp className="ui-stat-ghost" strokeWidth={1.75} />
        </Link>
      </section>

      {duels.length > 0 && (
        <Link to="/leaderboard?tab=duels" className="dash-duel">
          <Sticker name="duel" size={58} />
          <span><b>{duels[0].from} sent you a duel{duels.length > 1 ? `, and ${duels.length - 1} more ${duels.length === 2 ? 'is' : 'are'} waiting` : ''}</b><span>{duels[0].duel.scores[duels[0].duel.from]?.score.toLocaleString()} to beat in {duels[0].duel.event}. Same questions, one try.</span></span>
          <ArrowRight size={20} />
        </Link>
      )}

      <div className="dash-row is-level">
        <section className="panel">
          <div className="panel-head"><div><h2>Today’s quests</h2></div><Link to="/level" className="ui-btn ui-btn-outline ui-btn-sm">All quests</Link></div>
          {lv.ready ? <Quests lv={lv} compact /> : <div className="ui-skeleton" style={{ height: 160 }} />}
        </section>
        {lv.ready ? (
          <div className="dash-level">
            <Link to="/level" className="dash-level-top" style={{ ['--el' as string]: FAMILY_COLORS[el.family] }}>
              <Atom n={el.n} color="#fff" size={128} />
              <span className="dash-level-text"><span>Level {lv.level.level}</span><b>{el.name}</b><span className="lv-tube"><i style={{ width: `${Math.max(3, lv.level.share * 100)}%` }} /></span><span className="ui-tnum">{lv.level.left ? `${lv.level.left.toLocaleString()} XP to ${elementOf(lv.level.level + 1).name}` : 'The whole table is yours'}</span></span>
            </Link>
            <Link to="/leaderboard" className="dash-level-league">
              <LeagueBadge tier={lv.league.league.tier} size={42} />
              <span><b>{lv.league.league.name} league</b><span className="ui-tnum">{lv.league.xp.toLocaleString()} XP this week</span></span>
              <span className="ui-btn ui-btn-ghost ui-btn-sm">Leaderboard <ChevronRight size={15} /></span>
            </Link>
          </div>
        ) : <div className="ui-skeleton" style={{ minHeight: 210, borderRadius: 20 }} />}
      </div>

      <div className="dash-row">
        <section className="panel">
          <div className="panel-head">
            <div><h2>Today’s plan</h2><p>{todays.length ? `${doneToday} of ${todays.length} done` : plan.tasks.length ? 'Nothing scheduled today' : 'You don’t have a plan yet'}</p></div>
            <Link to="/planner" className="ui-btn ui-btn-outline ui-btn-sm">{plan.tasks.length ? 'Open planner' : 'Set up'}</Link>
          </div>
          {todays.length ? (
            <div className="dash-tasks">
              {todays.map(t => {
                const link = taskLink(t);
                const color = t.event ? eventMeta(t.event).color : undefined;
                return (
                  <div key={t.id} className={`task${t.done ? ' is-done' : ''}`} style={color ? { ['--ev' as string]: color } : undefined}>
                    <button className="task-check" onClick={() => toggleTask(t.id)} aria-label={t.done ? `Mark “${t.title}” not done` : `Mark “${t.title}” done`} aria-pressed={t.done}><Check size={15} strokeWidth={3.2} /></button>
                    <span className="task-body"><b>{t.title}</b><span>{TASK_LABEL[t.kind]} · {t.minutes} min</span></span>
                    {!t.done && <button className="ui-btn ui-btn-ghost ui-btn-sm dash-go" onClick={() => navigate(link.to, { state: link.state })}>Start <ChevronRight size={15} /></button>}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="dash-plan-empty">
              <CalendarCheck size={26} />
              <p>{plan.tasks.length ? 'Take the day off, or pull something forward from the planner.' : 'Give the planner your tournament date and events. It fills in the evenings and leans toward your weaker events.'}</p>
            </div>
          )}
        </section>

        <section className="panel">
          <div className="panel-head">
            <div><h2>Skills to practice</h2><p>Your lowest accuracy by subtopic</p></div>
            {skills.length > 0 && <Link to="/analytics" className="ui-btn ui-btn-outline ui-btn-sm">See all</Link>}
          </div>
          {!ready ? <div className="ui-skeleton" style={{ height: 200 }} /> : skills.length ? <SkillList skills={skills} /> : (
            <div className="dash-plan-empty"><Target size={26} /><p>Answer three questions in a subtopic and it gets ranked here, weakest first.</p></div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div><h2>Activity trend</h2></div>
          <div className="dash-controls">
            {view === 'bars' && <div className="ui-segment">{([7, 30, 90] as ChartRange[]).map(r => <button key={r} className={range === r ? 'is-active' : ''} onClick={() => setRange(r)}>{r} days</button>)}</div>}
            <div className="ui-segment">
              <button className={view === 'bars' ? 'is-active' : ''} onClick={() => setView('bars')}>Bars</button>
              <button className={view === 'heatmap' ? 'is-active' : ''} onClick={() => setView('heatmap')}>Heatmap</button>
            </div>
          </div>
        </div>
        {view === 'heatmap' ? (
          <div className="heat-wrap">
            <div className="heat">
              {weeks.map((w, wi) => (
                <div key={wi} className="heat-col">
                  {w.map(d => <span key={d.date} className="heat-cell" data-l={level(d.count)} title={`${new Date(d.date + 'T12:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}: ${d.count} question${d.count === 1 ? '' : 's'}`} />)}
                </div>
              ))}
            </div>
            <div className="heat-legend"><span>Less</span>{[0, 1, 2, 3, 4].map(l => <span key={l} className="heat-cell" data-l={l} />)}<span>More</span></div>
          </div>
        ) : hasActivity ? <TrendBars data={chart} /> : (
          <div className="ui-empty"><Bunsen size={72} mood="sleep" /><h3>Quiet in here</h3><p>Answer a few questions and your right and wrong answers will stack up by day.</p><Link to="/practice" className="ui-btn ui-btn-outline">Open the question bank</Link></div>
        )}
      </section>

      <section>
        <div className="section-head"><h2>Your events</h2><Link to="/practice" className="ui-btn ui-btn-outline ui-btn-sm">{favorites.length ? 'Manage' : 'Pick events'}</Link></div>
        {favorites.length ? (
          <div className="ev-grid">
            {favorites.map(ev => {
              const m = eventMeta(ev);
              const s = summary?.byEvent?.[ev];
              return (
                <EventCard
                  key={ev}
                  event={m}
                  meta={s?.answered ? `${s.answered} answered · ${Math.round((s.correct / s.answered) * 100)}%` : 'Not started yet'}
                  action={hasQuestions(ev) ? 'Practice' : 'Read'}
                  onClick={() => (hasQuestions(ev) || !m.wikiId ? navigate('/practice', { state: { selectedEvent: ev } }) : navigate(`/wiki/${m.wikiId}`))}
                  extra={<>
                    {m.wikiId && <Link to={`/flashcards/${m.slug}`} className="ev-round" title="Flashcards" aria-label={`${ev} flashcards`} onClick={e => e.stopPropagation()}><Layers size={15} /></Link>}
                    {m.wikiId && <Link to={`/wiki/${m.wikiId}`} className="ev-round" title="Guide" aria-label={`${ev} guide`} onClick={e => e.stopPropagation()}><BookOpen size={15} /></Link>}
                  </>}
                />
              );
            })}
          </div>
        ) : (
          <Link to="/practice" className="dash-pick">
            <span>Heart the events you compete in and they’ll show up here, one click from practice, flashcards and the wiki.</span><ArrowRight size={18} />
          </Link>
        )}
      </section>

      <section>
        <div className="section-head"><h2>Study tools</h2></div>
        <div className="dash-tools">
          {TOOLS.map(t => (
            <Link key={t.to} to={t.to} className="dash-tool">
              <Sticker name={t.sticker} size={62} />
              <span><b>{t.title}</b><span>{t.desc}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
