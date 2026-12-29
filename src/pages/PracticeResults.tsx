import { useMemo, useState } from 'react';
import { useNavigate, useLocation, Navigate, Link } from 'react-router-dom';
import { Check, ChevronDown, Flag, Layers, Minus, RotateCcw, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { studyService } from '../services/studyService';
import { useToast } from '../components/Toast';
import type { ReviewItem } from '../components/TestRunner';
import QuestionText from '../components/QuestionText';
import Bunsen from '../components/Bunsen';
import { AccuracyBar } from '../components/StudyBits';
import SessionXp from '../components/level/SessionXp';
import './PracticeResults.css';

interface ResultsState {
  review?: ReviewItem[];
  elapsedSec?: number;
  title?: string;
  source?: 'practice' | 'custom' | 'partner';
}

export default function PracticeResults() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { currentUser } = useAuth();
  const state = (location.state || {}) as ResultsState;
  const review = state.review;
  const [filter, setFilter] = useState<'all' | 'wrong' | 'skipped' | 'flagged'>('all');
  const [open, setOpen] = useState<number | null>(null);

  const stats = useMemo(() => {
    if (!review) return null;
    const correct = review.filter(r => r.isCorrect === true).length;
    const wrong = review.filter(r => r.isCorrect === false).length;
    const skipped = review.filter(r => r.isCorrect === null).length;
    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    const bySub: Record<string, { c: number; t: number }> = {};
    review.forEach(r => {
      if (r.isCorrect === null) return;
      const k = r.question.subtopic || 'General';
      (bySub[k] ??= { c: 0, t: 0 });
      bySub[k].t += 1;
      if (r.isCorrect) bySub[k].c += 1;
    });
    const subtopics = Object.entries(bySub)
      .map(([name, s]) => ({ name, ...s, pct: Math.round((s.c / s.t) * 100) }))
      .sort((a, b) => a.pct - b.pct);
    const flagged = review.filter(r => r.flagged).length;
    const timed = review.filter(r => (r.seconds ?? 0) > 0);
    const seconds = timed.map(r => r.seconds ?? 0).sort((a, b) => a - b);
    const median = seconds.length ? seconds[Math.floor(seconds.length / 2)] : 0;
    return { correct, wrong, skipped, attempted, accuracy, subtopics, flagged, median, hasPace: timed.length > 1 };
  }, [review]);

  if (!review || !stats) return <Navigate to="/practice" replace />;

  const missed = review.filter(r => r.isCorrect !== true).map(r => r.question);
  const headline =
    stats.attempted === 0 ? 'Nothing answered yet' :
    stats.accuracy >= 90 ? 'Medal form' :
    stats.accuracy >= 75 ? 'Strong run' :
    stats.accuracy >= 50 ? 'Halfway there' : 'Now you know what to study';

  const fmt = (s = 0) => (s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`);

  const retryMissed = () => {
    sessionStorage.setItem('testConfig', JSON.stringify({ ids: missed.map(q => q.id) }));
    sessionStorage.setItem('timeLimit', String(Math.max(3, missed.length)));
    sessionStorage.removeItem('unlimitedMode');
    sessionStorage.setItem('unansweredOnly', 'false');
    navigate('/practice/test');
  };

  const toFlashcards = async () => {
    if (!currentUser) return;
    try {
      await studyService.markMissed(currentUser.uid, missed.map(q => q.id));
      toast(`${missed.length} card${missed.length === 1 ? '' : 's'} added to your Mistakes deck`);
      navigate('/flashcards/mistakes');
    } catch {
      toast('Could not create flashcards', 'error');
    }
  };

  const visible = review
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => filter === 'all' || (filter === 'wrong' ? item.isCorrect === false : filter === 'skipped' ? item.isCorrect === null : !!item.flagged));

  return (
    <div className="results ui-page">

      <section className={`results-hero ${stats.accuracy >= 75 ? 'is-great' : stats.accuracy >= 50 ? 'is-ok' : 'is-low'}`}>
        <Bunsen size={128} mood={stats.accuracy >= 75 ? 'cheer' : stats.accuracy >= 50 ? 'happy' : 'think'} />
        <div className="results-summary">
          <span className="results-title">{state.title ?? 'Practice test'}</span>
          <h1>{headline}</h1>
          <div className="results-actions">
            {missed.length > 0 && <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={retryMissed}><RotateCcw size={17} /> Retry {missed.length} missed</button>}
            {missed.length > 0 && <button className="ui-btn ui-btn-white ui-btn-lg" onClick={toFlashcards}><Layers size={17} /> Make flashcards</button>}
            <Link to="/practice" className={`ui-btn ui-btn-lg ${missed.length ? 'ui-btn-ghost' : 'ui-btn-ink'}`}>New test</Link>
          </div>
        </div>
        <div className="results-score"><b className="ui-tnum">{stats.correct}</b><span>of {review.length}</span></div>
      </section>

      <section className="ui-stats results-stats" aria-label="Summary">
        <div className="ui-stat"><span className="ui-stat-label">Accuracy</span><span className="ui-stat-value">{stats.accuracy}%</span></div>
        <div className="ui-stat"><span className="ui-stat-label">Incorrect</span><span className="ui-stat-value">{stats.wrong}</span></div>
        <div className="ui-stat"><span className="ui-stat-label">Skipped</span><span className="ui-stat-value">{stats.skipped}</span></div>
        <div className="ui-stat"><span className="ui-stat-label">{state.elapsedSec ? 'Time' : 'Marked for review'}</span><span className="ui-stat-value">{state.elapsedSec ? fmt(state.elapsedSec) : stats.flagged}</span></div>
      </section>

      <SessionXp />

      {stats.hasPace && (() => {
        const top = Math.max(...review.map(r => r.seconds ?? 0), 1);
        return (
          <section className="panel">
            <div className="panel-head"><div><h2>Pace</h2><p>Seconds on each question. Half of them took you under {fmt(stats.median)}.</p></div></div>
            <div className="pace" role="list">
              {review.map((r, i) => (
                <button key={i} role="listitem" className={r.isCorrect === true ? 'is-right' : r.isCorrect === false ? 'is-wrong' : ''} onClick={() => { setFilter('all'); setOpen(i); setTimeout(() => document.getElementById(`review-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40); }} title={`Question ${i + 1}: ${fmt(r.seconds ?? 0)}`} aria-label={`Question ${i + 1}, ${fmt(r.seconds ?? 0)}, ${r.isCorrect === true ? 'correct' : r.isCorrect === false ? 'incorrect' : 'skipped'}`}>
                  <i style={{ height: `${Math.max(3, ((r.seconds ?? 0) / top) * 100)}%` }} />
                  {review.length <= 30 && <span className="ui-tnum">{i + 1}</span>}
                </button>
              ))}
              <span className="pace-mid" style={{ bottom: `calc(${review.length <= 30 ? 24 : 0}px + (100% - ${review.length <= 30 ? 24 : 0}px) * ${stats.median / top})` }}><em>{fmt(stats.median)}</em></span>
            </div>
          </section>
        );
      })()}

      {stats.subtopics.length > 1 && (
        <section className="panel">
          <div className="panel-head"><h2>By subtopic</h2></div>
          <div className="results-subs">
            {stats.subtopics.map(s => (
              <div key={s.name} className="results-sub">
                <span className="results-sub-name">{s.name}</span>
                <AccuracyBar value={s.pct} />
                <span className="results-sub-pct ui-tnum">{s.c} of {s.t}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="results-review-head">
          <h2>Review</h2>
          <div className="ui-segment">
            <button className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>All {review.length}</button>
            <button className={filter === 'wrong' ? 'is-active' : ''} onClick={() => setFilter('wrong')}>Incorrect {stats.wrong}</button>
            <button className={filter === 'skipped' ? 'is-active' : ''} onClick={() => setFilter('skipped')}>Skipped {stats.skipped}</button>
            {stats.flagged > 0 && <button className={filter === 'flagged' ? 'is-active' : ''} onClick={() => setFilter('flagged')}>Marked {stats.flagged}</button>}
          </div>
        </div>
        <div className="review-list">
          {visible.map(({ item, i }) => {
            const q = item.question;
            const isOpen = open === i;
            return (
              <div key={i} id={`review-${i}`} className={`review-item${isOpen ? ' is-open' : ''}`}>
                <button className="review-row" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                  <span className={`review-status ${item.isCorrect === true ? 'ok' : item.isCorrect === false ? 'bad' : 'skip'}`}>
                    {item.isCorrect === true ? <Check size={15} strokeWidth={3} /> : item.isCorrect === false ? <X size={15} strokeWidth={3} /> : <Minus size={15} strokeWidth={3} />}
                  </span>
                  <span className="review-num ui-tnum">{i + 1}</span>
                  <span className="review-q">{isOpen ? <QuestionText text={q.question} event={q.event} /> : q.question}</span>
                  {item.flagged && <Flag size={14} fill="currentColor" className="review-flag" aria-label="Marked for review" />}
                  {!!item.seconds && <span className="review-time ui-tnum">{fmt(item.seconds)}</span>}
                  <ChevronDown size={16} className="review-chev" />
                </button>
                {isOpen && (
                  <div className="review-body">
                    {q.type === 'MCQ' && q.options && (
                      <ul className="review-opts">
                        {q.options.map((o, oi) => (
                          <li key={oi} className={`${o === q.correctAnswer ? 'is-right' : ''} ${o === item.answer && o !== q.correctAnswer ? 'is-wrong' : ''}`}>
                            <b>{String.fromCharCode(65 + oi)}</b> {o}
                            {o === item.answer && <em>your answer</em>}
                          </li>
                        ))}
                      </ul>
                    )}
                    {q.type === 'FRQ' && (
                      <>
                        <div className="review-block"><h4>Your answer</h4><p>{item.answer || 'No answer'}</p></div>
                        <div className="review-block"><h4>Answer key</h4><p>{q.correctAnswer}</p></div>
                      </>
                    )}
                    {item.feedback && <div className="review-block is-ai"><h4>Bunsen’s feedback</h4><p>{item.feedback}</p></div>}
                    {q.explanation && <div className="review-block"><h4>Explanation</h4><p>{q.explanation}</p></div>}
                  </div>
                )}
              </div>
            );
          })}
          {visible.length === 0 && <div className="ui-empty"><p>No questions in this list.</p></div>}
        </div>
      </section>
    </div>
  );
}
