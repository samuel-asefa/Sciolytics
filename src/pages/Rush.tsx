import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Flame, Layers, RotateCcw, Star, X, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useUserData } from '../contexts/UserDataContext';
import { useToast } from '../components/Toast';
import Bunsen from '../components/Bunsen';
import EventCard from '../components/EventCard';
import QuestionText from '../components/QuestionText';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { PageHead } from '../components/PageHead';
import { EVENTS, eventMeta } from '../lib/events';
import { readSavedDivision } from '../lib/division';
import { firestoreService } from '../services/firestoreService';
import { fitsRush, questionService } from '../services/questionService';
import { studyService } from '../services/studyService';
import type { Question } from '../data/questionBank';
import './Rush.css';

const START_SEC = 90;
const MAX_SEC = 120;
const BONUS = 3;
const PENALTY = 4;

interface Best { score: number; stars: number }
interface Play { q: Question; answer: string; right: boolean }

const starsFor = (right: number, total: number) => {
  const acc = total ? right / total : 0;
  return right >= 12 && acc >= 0.8 ? 3 : right >= 7 && acc >= 0.65 ? 2 : right >= 3 && acc >= 0.5 ? 1 : 0;
};

const bestKey = (uid: string) => `sciolytics:rush:${uid}`;
function readBest(uid: string): Record<string, Best> {
  try { return JSON.parse(localStorage.getItem(bestKey(uid)) || '{}'); } catch { return {}; }
}

function Stars({ n, size = 20 }: { n: number; size?: number }) {
  return <span className="rush-stars" role="img" aria-label={`${n} of 3 stars`}>{[1, 2, 3].map(i => <Star key={i} size={i === 2 ? size * 1.25 : size} fill="currentColor" className={i <= n ? 'is-on' : ''} />)}</span>;
}

/** Timed sprint on one event: right answers buy time, misses cost it. */
export default function Rush() {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const { currentUser } = useAuth();
  const { summary, refresh } = useUserData();
  const uid = currentUser?.uid ?? '';

  const [ready, setReady] = useState(false);
  const [event, setEvent] = useState<string | null>((location.state as { event?: string } | null)?.event ?? null);
  const [phase, setPhase] = useState<'pick' | 'count' | 'play' | 'done'>('pick');
  const [count, setCount] = useState(3);
  const [deck, setDeck] = useState<Question[]>([]);
  const [i, setI] = useState(0);
  const [time, setTime] = useState(START_SEC);
  const [picked, setPicked] = useState<string | null>(null);
  const [plays, setPlays] = useState<Play[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [delta, setDelta] = useState<{ v: number; k: number } | null>(null);
  const [best, setBest] = useState<Record<string, Best>>(() => readBest(uid));
  const [isRecord, setIsRecord] = useState(false);
  const saves = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => { questionService.initialize().then(() => setReady(true)); }, []);

  const division = useMemo(() => (uid ? readSavedDivision(uid) : null) ?? 'Both', [uid]);

  const sizes = useMemo(() => {
    if (!ready) return {};
    return Object.fromEntries(EVENTS.map(e => [e.name, questionService.rows(e.name)
      .reduce((n, [, div, , , , short]) => (division === 'Both' || div === 'Both' || div === division ? n + short : n), 0)])) as Record<string, number>;
  }, [ready, division]);

  const start = async (name: string) => {
    let pool: Question[];
    try { pool = (await questionService.fetchQuestions({ event: name, type: 'MCQ', division })).filter(fitsRush); }
    catch { toast('Could not load the questions. Check your connection and try again.', 'error'); return; }
    if (pool.length < 5) { toast('Not enough multiple choice questions for a rush in this event', 'info'); return; }
    setEvent(name);
    setDeck(pool);
    setI(0); setPlays([]); setScore(0); setStreak(0); setPicked(null); setDelta(null); setIsRecord(false);
    setTime(START_SEC);
    setCount(3);
    setPhase('count');
  };

  useEffect(() => {
    if (phase !== 'count') return;
    const t = setTimeout(() => { if (count > 1) setCount(c => c - 1); else setPhase('play'); }, 700);
    return () => clearTimeout(t);
  }, [phase, count]);

  const finish = useCallback(() => {
    setPhase('done');
    saves.current.then(() => refresh());
  }, [refresh]);

  useEffect(() => {
    if (phase !== 'play') return;
    const t = setInterval(() => setTime(s => Math.max(0, s - 0.1)), 100);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => { if (phase === 'play' && time <= 0) finish(); }, [phase, time, finish]);

  const right = plays.filter(p => p.right).length;
  const stars = starsFor(right, plays.length);

  // Personal best, once per run
  useEffect(() => {
    if (phase !== 'done' || !event) return;
    setBest(b => {
      const old = b[event];
      if (old && old.score >= score) return b;
      if (score > 0) setIsRecord(true);
      const next = { ...b, [event]: { score, stars: Math.max(stars, old?.stars ?? 0) } };
      try { localStorage.setItem(bestKey(uid), JSON.stringify(next)); } catch { /* storage unavailable */ }
      return next;
    });
  }, [phase, event, score, stars, uid]);

  const q = deck[i];

  const answer = useCallback((opt: string) => {
    if (!q || picked || phase !== 'play') return;
    const ok = opt === q.correctAnswer;
    setPicked(opt);
    setPlays(p => [...p, { q, answer: opt, right: ok }]);
    setTime(t => (ok ? Math.min(MAX_SEC, t + BONUS) : Math.max(0, t - PENALTY)));
    setDelta(d => ({ v: ok ? BONUS : -PENALTY, k: (d?.k ?? 0) + 1 }));
    setStreak(s => (ok ? s + 1 : 0));
    if (ok) setScore(s => s + 100 + Math.min(10, streak) * 10);
    // saveAnswer reads then writes running totals, so saves go one at a time
    if (uid) saves.current = saves.current.then(() => firestoreService.saveAnswer(uid, q, ok)).catch(console.error);
  }, [q, picked, phase, uid, streak]);

  useEffect(() => {
    if (!picked || phase !== 'play') return;
    const wasRight = picked === q?.correctAnswer;
    const t = setTimeout(() => {
      if (i + 1 >= deck.length) { finish(); return; }
      setPicked(null);
      setI(n => n + 1);
    }, wasRight ? 420 : 1100);
    return () => clearTimeout(t);
  }, [picked, phase, i, deck.length, q, finish]);

  useEffect(() => {
    if (phase !== 'play') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const n = '12345'.indexOf(k) >= 0 ? '12345'.indexOf(k) : 'abcde'.indexOf(k);
      if (n >= 0 && q?.options && n < q.options.length) answer(q.options[n]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, q, answer]);

  if (!ready) return <PageLoadingScreen loading label="Winding the stopwatch" />;

  const meta = event ? eventMeta(event) : null;

  if (phase === 'count' && meta) {
    return <div className="rush-count" style={{ ['--ev' as string]: meta.color }}><span>{meta.name}</span><b key={count}>{count}</b><p>{START_SEC} seconds. +{BONUS}s for a right answer, −{PENALTY}s for a miss.</p></div>;
  }

  if (phase === 'play' && q && meta) {
    return (
      <div className="rush-play" style={{ ['--ev' as string]: meta.color }}>
        <div className="rush-hud">
          <span className="rush-hud-side"><b className="ui-tnum">{score.toLocaleString()}</b>points</span>
          <span className={`rush-clock ui-tnum${time <= 15 ? ' is-low' : ''}`}>
            {Math.floor(time / 60)}:{String(Math.floor(time % 60)).padStart(2, '0')}
            {delta && <i key={delta.k} className={delta.v > 0 ? 'is-up' : 'is-down'}>{delta.v > 0 ? `+${delta.v}` : `−${-delta.v}`}</i>}
          </span>
          <span className="rush-hud-side is-end"><b className="ui-tnum"><Flame size={20} className={streak >= 3 ? 'is-hot' : ''} fill={streak >= 3 ? 'currentColor' : 'none'} />{streak}</b>in a row</span>
        </div>
        <span className="rush-bar"><i style={{ width: `${(time / MAX_SEC) * 100}%` }} className={time <= 15 ? 'is-low' : ''} /></span>
        <article className="rush-card" key={q.id}>
          <span className="ui-chip ui-chip-event">{q.subtopic}</span>
          <h2><QuestionText text={q.question} event={q.event} /></h2>
          <div className="rush-opts">
            {q.options!.map((o, n) => {
              const isRight = !!picked && o === q.correctAnswer;
              const isWrong = picked === o && !isRight;
              return (
                <button key={o} className={`runner-like${isRight ? ' is-right' : ''}${isWrong ? ' is-wrong' : ''}`} onClick={() => answer(o)} disabled={!!picked}>
                  <span>{isRight ? <Check size={15} strokeWidth={3} /> : isWrong ? <X size={15} strokeWidth={3} /> : String.fromCharCode(65 + n)}</span>{o}
                </button>
              );
            })}
          </div>
        </article>
        <button className="ui-btn ui-btn-ghost rush-quit" onClick={finish}>End rush</button>
      </div>
    );
  }

  if (phase === 'done' && meta) {
    const missed = plays.filter(p => !p.right);
    const toCards = async () => {
      try {
        await studyService.markMissed(uid, missed.map(m => m.q.id));
        toast(`${missed.length} card${missed.length === 1 ? '' : 's'} added to your mistakes deck`);
        navigate('/flashcards/mistakes');
      } catch { toast('Could not create flashcards', 'error'); }
    };
    return (
      <div className="ui-page rush-done" style={{ ['--ev' as string]: meta.color }}>
        <section className="rush-result">
          <Bunsen size={110} mood={stars >= 2 ? 'cheer' : stars === 1 ? 'happy' : 'think'} />
          <Stars n={stars} size={46} />
          <h1>{stars === 3 ? 'Three stars!' : stars === 2 ? 'Two stars' : stars === 1 ? 'One star' : 'No stars this time'}</h1>
          <p>{right} right of {plays.length} in {meta.name}{isRecord ? '. That’s a new personal best.' : best[meta.name] ? `. Your best is ${best[meta.name].score.toLocaleString()}.` : '.'}</p>
          <div className="rush-nums"><span><b className="ui-tnum">{score.toLocaleString()}</b>points</span><span><b className="ui-tnum">{plays.length ? Math.round((right / plays.length) * 100) : 0}%</b>accuracy</span></div>
          {stars < 3 && <p className="rush-next">{stars === 2 ? 'Three stars takes 12 right at 80% accuracy.' : stars === 1 ? 'Two stars takes 7 right at 65% accuracy.' : 'Your first star takes 3 right at 50% accuracy.'}</p>}
          <div className="rush-actions">
            <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={() => start(meta.name)}><RotateCcw size={17} /> Go again</button>
            <button className="ui-btn ui-btn-outline ui-btn-lg" onClick={() => setPhase('pick')}>Change event</button>
          </div>
        </section>
        {missed.length > 0 && (
          <section>
            <div className="section-head"><h2>What you missed</h2><button className="ui-btn ui-btn-outline ui-btn-sm" onClick={toCards}><Layers size={15} /> Make flashcards</button></div>
            <div className="rush-missed">
              {missed.map(m => <article key={m.q.id}><p><QuestionText text={m.q.question} event={m.q.event} /></p><span className="is-wrong"><X size={14} strokeWidth={3} />{m.answer}</span><span className="is-right"><Check size={14} strokeWidth={3} />{m.q.correctAnswer}</span></article>)}
            </div>
          </section>
        )}
      </div>
    );
  }

  const favorites = summary?.favorites ?? [];
  const list = EVENTS.filter(e => (sizes[e.name] ?? 0) >= 5).sort((a, b) => Number(favorites.includes(b.name)) - Number(favorites.includes(a.name)));
  const suggested = event && (sizes[event] ?? 0) >= 5 ? eventMeta(event) : null;
  return (
    <div className="ui-page">
      <PageHead icon={Zap} title="Question Rush">Pick an event and answer as many as you can before the clock runs out.</PageHead>
      <section className="rush-rules">
        <div><b className="ui-tnum">{START_SEC}s</b><span>on the clock to start</span></div>
        <div><b className="ui-tnum">+{BONUS}s</b><span>for every right answer</span></div>
        <div><b className="ui-tnum">−{PENALTY}s</b><span>for every miss</span></div>
        <div><Stars n={3} size={24} /><span>12 right at 80% accuracy</span></div>
      </section>
      {suggested && <button className="ui-btn ui-btn-ink ui-btn-lg rush-suggest" onClick={() => start(suggested.name)}><Zap size={17} fill="currentColor" /> Start {suggested.name}</button>}
      <div className="ev-grid">
        {list.map(e => (
          <EventCard key={e.name} event={e} meta={best[e.name] ? <span className="rush-best"><Stars n={best[e.name].stars} size={13} /> Best {best[e.name].score.toLocaleString()}</span> : `${sizes[e.name]} questions`} action="Go" onClick={() => start(e.name)} />
        ))}
      </div>
      {!list.length && <div className="ui-empty"><p>No multiple choice questions loaded. <Link to="/practice">Open the question bank</Link></p></div>}
    </div>
  );
}
