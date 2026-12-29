import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChartColumn, ChevronRight, CircleCheck, CircleHelp, Flame, TrendingUp } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useUserData } from '../contexts/UserDataContext';
import PageLoadingScreen from '../components/PageLoadingScreen';
import Bunsen from '../components/Bunsen';
import { Callout, PageHead } from '../components/PageHead';
import { AccuracyBar, SkillList, TrendBars } from '../components/StudyBits';
import { CATEGORY_SHORT, eventMeta, type EventCategory } from '../lib/events';
import { estimateScore, rankSkills, useAnswers } from '../lib/stats';
import { useLevel } from '../lib/level/store';
import './Analytics.css';

type Tab = 'overview' | 'events' | 'skills' | 'history';
const TABS: [Tab, string][] = [['overview', 'Overview'], ['events', 'Events'], ['skills', 'Skills'], ['history', 'Accuracy over time']];

export default function Analytics() {
  const location = useLocation();
  const navigate = useNavigate();
  const { summary, eventStats, difficultyStats, historyData, heatmapData, chartData7, chartData30, chartData90, loaded } = useUserData();
  const { answers, ready } = useAnswers();
  const [tab, setTab] = useState<Tab>(() => {
    const t = location.state?.activeTab;
    return t === 'difficulty' ? 'overview' : TABS.some(([k]) => k === t) ? t : 'overview';
  });
  const [range, setRange] = useState<7 | 30 | 90>(30);

  const skills = useMemo(() => rankSkills(answers), [answers]);
  const est = useMemo(() => estimateScore(answers), [answers]);
  const byCategory = useMemo(() => {
    const map = new Map<EventCategory, { a: number; c: number }>();
    eventStats.forEach(e => {
      const k = eventMeta(e.event).category;
      const s = map.get(k) ?? { a: 0, c: 0 };
      map.set(k, { a: s.a + e.answered, c: s.c + e.correct });
    });
    return [...map.entries()].filter(([, s]) => s.a > 0).map(([k, s]) => ({ name: CATEGORY_SHORT[k], answered: s.a, accuracy: Math.round((s.c / s.a) * 100) })).sort((a, b) => a.accuracy - b.accuracy);
  }, [eventStats]);

  const streak = useLevel().streak.now;

  if (!loaded || !ready) return <PageLoadingScreen loading label="Adding up your answers" />;

  const total = summary?.questionsAnswered ?? 0;
  const chart = range === 7 ? chartData7 : range === 30 ? chartData30 : chartData90;

  if (total === 0) {
    return (
      <div className="ui-page">
        <PageHead icon={ChartColumn} title="Analytics">Everything here comes from questions you’ve answered.</PageHead>
        <div className="ui-empty an-empty"><Bunsen size={120} mood="think" /><h3>No data yet</h3><p>Answer about twenty questions and you’ll see an activity trend, your weakest subtopics and a likely test score.</p><Link to="/practice" className="ui-btn ui-btn-ink ui-btn-lg">Open the question bank</Link></div>
      </div>
    );
  }

  const events = eventStats.slice().sort((a, b) => a.accuracy - b.accuracy);

  return (
    <div className="ui-page an">
      <PageHead icon={ChartColumn} title="Analytics" actions={<div className="ui-segment an-tabs" role="tablist">{TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>}>
        Everything here comes from questions you’ve answered.
      </PageHead>

      {tab === 'overview' && (
        <>
          <section className="ui-stats">
            <div className="ui-stat"><span className="ui-stat-label">Questions answered</span><span className="ui-stat-value">{total.toLocaleString()}</span><span className="ui-stat-sub">{(summary?.questionsCorrect ?? 0).toLocaleString()} correct</span><CircleHelp className="ui-stat-ghost" strokeWidth={1.75} /></div>
            <div className="ui-stat"><span className="ui-stat-label">Accuracy</span><span className="ui-stat-value">{summary?.accuracy ?? 0}%</span><span className="ui-stat-sub">across {eventStats.length} event{eventStats.length === 1 ? '' : 's'}</span><CircleCheck className="ui-stat-ghost" strokeWidth={1.75} /></div>
            <div className="ui-stat"><span className="ui-stat-label">Streak</span><span className="ui-stat-value">{streak}<small> day{streak === 1 ? '' : 's'}</small></span><span className="ui-stat-sub">{heatmapData.filter(d => d.count > 0).length} active in 13 weeks</span><Flame className="ui-stat-ghost" strokeWidth={1.75} /></div>
            <div className="ui-stat"><span className="ui-stat-label">Likely score today</span><span className="ui-stat-value">{est ? <>{est.low}–{est.high}<small> of 50</small></> : '–'}</span><span className="ui-stat-sub">{est ? `From your last ${est.sample} answers` : `${20 - total} more answers to unlock`}</span><TrendingUp className="ui-stat-ghost" strokeWidth={1.75} /></div>
          </section>

          <section className="panel">
            <div className="panel-head"><h2>Activity trend</h2><div className="ui-segment">{([7, 30, 90] as const).map(r => <button key={r} className={range === r ? 'is-active' : ''} onClick={() => setRange(r)}>{r} days</button>)}</div></div>
            <TrendBars data={chart} height={250} />
          </section>

          <div className="an-row">
            <section className="panel">
              <div className="panel-head"><div><h2>Skills to practice</h2><p>Lowest accuracy first</p></div>{skills.length > 6 && <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => setTab('skills')}>See all {skills.length}</button>}</div>
              {skills.length ? <SkillList skills={skills.slice(0, 6)} /> : <p className="ui-muted">Answer three questions in one subtopic to rank it.</p>}
            </section>
            <div className="an-col">
              <section className="panel">
                <div className="panel-head"><h2>Accuracy by topic</h2></div>
                <div className="an-bars">{byCategory.map(c => <div key={c.name}><span>{c.name}<b className="ui-tnum">{c.accuracy}%</b></span><AccuracyBar value={c.accuracy} /></div>)}</div>
              </section>
              <section className="panel">
                <div className="panel-head"><h2>Accuracy by difficulty</h2></div>
                <div className="an-bars">{difficultyStats.filter(d => d.answered > 0).map(d => <div key={d.difficulty}><span>{d.difficulty}<em className="ui-tnum">{d.correct} of {d.answered}</em><b className="ui-tnum">{d.accuracy}%</b></span><AccuracyBar value={d.accuracy} /></div>)}</div>
              </section>
            </div>
          </div>

          {est && <Callout title="How the likely score works"><p>It takes your last {est.sample} answers and works out where you’d land on a 50-question test of similar difficulty, about four times out of five. Tournament tests vary a lot, so treat it as a rough guide.</p></Callout>}
        </>
      )}

      {tab === 'events' && (
        <section className="an-events">
          {events.map(e => {
            const m = eventMeta(e.event);
            return (
              <article key={e.event} className="an-event" style={{ ['--ev' as string]: m.color }}>
                <span className="ev-glyph"><m.icon size={19} /></span>
                <div className="an-event-name"><b>{e.event}</b><span className="ui-tnum">{e.correct} of {e.answered} right</span></div>
                <AccuracyBar value={e.accuracy} />
                <b className="an-event-pct ui-tnum">{e.accuracy}%</b>
                <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => navigate('/practice', { state: { selectedEvent: e.event } })}>Practice <ChevronRight size={15} /></button>
              </article>
            );
          })}
        </section>
      )}

      {tab === 'skills' && (
        <section className="panel">
          <div className="panel-head"><div><h2>Every skill you’ve practiced</h2><p>Lowest accuracy first, from your latest 40 answers in each</p></div></div>
          {skills.length ? <SkillList skills={skills} /> : <p className="ui-muted">Answer three questions in one subtopic to rank it.</p>}
        </section>
      )}

      {tab === 'history' && (
        <section className="panel">
          <div className="panel-head"><div><h2>Accuracy over time</h2><p>Days in the last month with at least one answer</p></div></div>
          {historyData.length ? (
            <div style={{ height: 340 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={historyData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                  <defs><linearGradient id="anFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--bright)" stopOpacity={0.35} /><stop offset="1" stopColor="var(--bright)" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid vertical={false} strokeDasharray="2 5" />
                  <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} tickMargin={10} tickFormatter={(d: string) => new Date(`${d}T12:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} minTickGap={24} />
                  <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${v}%`} />
                  <ReferenceLine y={summary?.accuracy ?? 0} stroke="var(--ghost)" strokeDasharray="4 4" label={{ value: 'Your average', position: 'insideTopRight', fontSize: 12, fill: 'var(--text-tertiary)' }} />
                  <Tooltip labelFormatter={l => new Date(`${l}T12:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} formatter={(v: number, _n, p) => [`${v}% of ${(p?.payload as { answered: number }).answered} questions`, 'Accuracy']} />
                  <Area type="monotone" dataKey="accuracy" stroke="var(--bright)" strokeWidth={3} fill="url(#anFill)" dot={{ r: 4, fill: 'var(--bg-white)', stroke: 'var(--bright)', strokeWidth: 3 }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : <p className="ui-muted">No answers in the last 30 days.</p>}
        </section>
      )}
    </div>
  );
}
