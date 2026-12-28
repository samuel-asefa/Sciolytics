import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Clock, Check, X, Bookmark, Loader2, Flag, PenLine, Keyboard, ChevronUp, Highlighter, Pause, Play, EyeOff, Undo2, MessageCircle,
} from 'lucide-react';
import type { Question } from '../data/questionBank';
import { aiGradingService } from '../services/aiGradingService';
import { eventMeta } from '../lib/events';
import AskBunsen from './AskBunsen';
import Bunsen from './Bunsen';
import '../styles/test-runner.css';

export interface ReviewItem {
  question: Question;
  answer: string;
  isCorrect: boolean | null; // null = skipped
  feedback?: string;
  /** seconds spent on the question */
  seconds?: number;
  flagged?: boolean;
}

interface TestRunnerProps {
  questions: Question[];
  title: string;
  /** seconds; null/0 → untimed */
  timeLimitSec?: number | null;
  onAnswer?: (q: Question, isCorrect: boolean) => void;
  onFinish: (review: ReviewItem[], meta: { elapsedSec: number }) => void;
  onExit?: () => void;
  bookmarkedIds?: Set<string>;
  onToggleBookmark?: (q: Question) => void;
}

interface AnswerState { answer: string; isCorrect: boolean; feedback?: string }
type Span = [number, number];

/** Merge overlapping highlight ranges. */
function mergeSpans(spans: Span[]): Span[] {
  const out: Span[] = [];
  [...spans].sort((a, b) => a[0] - b[0]).forEach(s => {
    const last = out[out.length - 1];
    if (last && s[0] <= last[1]) last[1] = Math.max(last[1], s[1]);
    else out.push([...s]);
  });
  return out;
}

function Highlighted({ text, spans, onRemove }: { text: string; spans: Span[]; onRemove: (i: number) => void }) {
  if (!spans.length) return <>{text}</>;
  const parts: ReactNode[] = [];
  let at = 0;
  spans.forEach(([a, b], i) => {
    if (a > at) parts.push(text.slice(at, a));
    parts.push(<mark key={i} onClick={() => onRemove(i)} title="Click to remove">{text.slice(a, b)}</mark>);
    at = b;
  });
  parts.push(text.slice(at));
  return <>{parts}</>;
}

export default function TestRunner({
  questions, title, timeLimitSec, onAnswer, onFinish, onExit, bookmarkedIds, onToggleBookmark,
}: TestRunnerProps) {
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState<Record<number, string>>({});
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [cut, setCut] = useState<Record<number, string[]>>({});
  const [marks, setMarks] = useState<Record<number, Span[]>>({});
  const [cutMode, setCutMode] = useState(false);
  const [markMode, setMarkMode] = useState(false);
  const [grading, setGrading] = useState(false);
  const [remaining, setRemaining] = useState<number>(timeLimitSec || 0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hideTime, setHideTime] = useState(false);
  const [showKeys, setShowKeys] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [panel, setPanel] = useState<null | 'why' | 'chat'>(null);
  const seconds = useRef<Record<number, number>>({});
  const finishedRef = useRef(false);
  const qRef = useRef<HTMLHeadingElement>(null);

  const q = questions[index];
  const state = answers[index];
  const selected = state?.answer ?? draft[index] ?? '';
  const timed = !!timeLimitSec;
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter(a => a.isCorrect).length;
  const meta = eventMeta(q?.event ?? '');
  const struck = cut[index] ?? [];

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const review: ReviewItem[] = questions.map((question, i) => ({
      question,
      answer: answers[i]?.answer ?? draft[i] ?? '',
      isCorrect: answers[i] ? answers[i].isCorrect : null,
      feedback: answers[i]?.feedback,
      seconds: seconds.current[i] ?? 0,
      flagged: !!flags[i],
    }));
    onFinish(review, { elapsedSec: elapsed });
  }, [answers, draft, flags, questions, onFinish, elapsed]);

  // One clock: total time, time left, and time on the current question.
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setElapsed(e => e + 1);
      if (timed) setRemaining(r => Math.max(0, r - 1));
      if (!answers[index]) seconds.current[index] = (seconds.current[index] ?? 0) + 1;
    }, 1000);
    return () => clearInterval(t);
  }, [timed, paused, index, answers]);

  useEffect(() => {
    if (timed && remaining === 0) finish();
  }, [timed, remaining, finish]);

  const submit = useCallback(async () => {
    if (!q || state || grading || paused) return;
    const answer = draft[index] ?? '';
    if (!answer.trim()) return;
    let isCorrect = false;
    let feedback: string | undefined;
    if (q.type === 'MCQ') {
      isCorrect = answer === q.correctAnswer;
    } else {
      setGrading(true);
      try {
        const g = await aiGradingService.gradeFRQ(q.question, q.correctAnswer, q.explanation || '', answer);
        isCorrect = g.isCorrect;
        feedback = g.feedback;
      } finally {
        setGrading(false);
      }
    }
    setAnswers(a => ({ ...a, [index]: { answer, isCorrect, feedback } }));
    onAnswer?.(q, isCorrect);
  }, [q, state, grading, paused, draft, index, onAnswer]);

  const go = useCallback((i: number) => {
    if (i < 0 || i >= questions.length || grading) return;
    setIndex(i);
    setNavOpen(false);
    window.scrollTo({ top: 0 });
  }, [questions.length, grading]);

  const next = useCallback(() => {
    if (index < questions.length - 1) go(index + 1);
    else if (answeredCount === questions.length) finish();
    else setConfirmEnd(true);
  }, [index, questions.length, answeredCount, go, finish]);

  const strike = useCallback((opt: string) => {
    setCut(c => {
      const cur = c[index] ?? [];
      return { ...c, [index]: cur.includes(opt) ? cur.filter(o => o !== opt) : [...cur, opt] };
    });
    setDraft(d => (d[index] === opt ? { ...d, [index]: '' } : d));
  }, [index]);

  const choose = useCallback((opt: string) => {
    if (state) return;
    setCut(c => ({ ...c, [index]: (c[index] ?? []).filter(o => o !== opt) }));
    setDraft(d => ({ ...d, [index]: opt }));
  }, [state, index]);

  const flag = useCallback(() => setFlags(f => ({ ...f, [index]: !f[index] })), [index]);

  const highlight = () => {
    const sel = window.getSelection();
    const el = qRef.current;
    if (!markMode || !sel || sel.isCollapsed || !el || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    if (!el.contains(range.startContainer) || !el.contains(range.endContainer)) return;
    const before = range.cloneRange();
    before.selectNodeContents(el);
    before.setEnd(range.startContainer, range.startOffset);
    const start = before.toString().length;
    const end = start + range.toString().length;
    if (end > start) setMarks(m => ({ ...m, [index]: mergeSpans([...(m[index] ?? []), [start, end]]) }));
    sel.removeAllRanges();
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === 'TEXTAREA' || t.tagName === 'INPUT';
      if (e.key === 'Escape') { setNavOpen(false); setConfirmEnd(false); setShowKeys(false); if (!typing) setPanel(null); return; }
      if (typing) {
        if (t.tagName === 'TEXTAREA' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); if (state) next(); else submit(); }
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || confirmEnd || paused) return;
      const k = e.key.toLowerCase();
      if (q?.type === 'MCQ' && q.options && !state) {
        const n = '123456'.indexOf(k);
        const l = 'abcdef'.indexOf(k);
        const i = n >= 0 ? n : l;
        if (i >= 0 && i < q.options.length) { if (e.shiftKey) strike(q.options[i]); else choose(q.options[i]); return; }
      }
      if (e.key === 'Enter' && t.tagName !== 'BUTTON') { e.preventDefault(); if (state) next(); else submit(); }
      else if (e.key === 'ArrowRight') go(index + 1);
      else if (e.key === 'ArrowLeft') go(index - 1);
      else if (k === 'r') flag();
      else if (k === 'x') setCutMode(m => !m);
      else if (k === 'h') setMarkMode(m => !m);
      else if (k === 'm' && onToggleBookmark && q) onToggleBookmark(q);
      else if (k === '?') setShowKeys(s => !s);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, state, choose, strike, submit, next, go, flag, index, onToggleBookmark, confirmEnd, paused]);

  // Warn before leaving mid-test
  useEffect(() => {
    const onBefore = (e: BeforeUnloadEvent) => {
      if (!finishedRef.current && answeredCount > 0) { e.preventDefault(); e.returnValue = ''; }
    };
    window.addEventListener('beforeunload', onBefore);
    return () => window.removeEventListener('beforeunload', onBefore);
  }, [answeredCount]);

  if (!q) return null;
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const isBookmarked = bookmarkedIds?.has(q.id) ?? false;
  const lowTime = timed && remaining <= 60;
  const answerLetter = q.type === 'MCQ' && q.options ? String.fromCharCode(65 + q.options.indexOf(q.correctAnswer)) : '';
  const source = [q.tournament, q.year].filter(Boolean).join(' ');

  return (
    <div className={`runner${panel ? ' has-panel' : ''}`} style={{ ['--ev' as string]: meta.color }}>
      <header className="runner-bar">
        <div className="runner-titles">
          <span className="ev-glyph"><meta.icon size={19} /></span>
          <span><span className="runner-title">{title}</span><span className="runner-sub ui-tnum">{correctCount} right of {answeredCount} answered</span></span>
        </div>
        <div className={`runner-clock${lowTime ? ' is-low' : ''}`}>
          {hideTime
            ? <button className="runner-time" onClick={() => setHideTime(false)} aria-label="Show timer"><Clock size={19} /></button>
            : <span className="runner-time ui-tnum" aria-live={lowTime && remaining % 15 === 0 ? 'polite' : 'off'}>{fmt(timed ? remaining : elapsed)}</span>}
          <span className="runner-clock-row">
            <button onClick={() => setHideTime(h => !h)}>{hideTime ? <Clock size={13} /> : <EyeOff size={13} />}{hideTime ? 'Show' : 'Hide'}</button>
            <button onClick={() => setPaused(true)}><Pause size={13} /> Pause</button>
          </span>
        </div>
        <div className="runner-bar-right">
          <button className="ui-btn ui-btn-ghost ui-btn-icon runner-keys-btn" title="Keyboard shortcuts (?)" aria-label="Keyboard shortcuts" onClick={() => setShowKeys(s => !s)}><Keyboard size={18} /></button>
          <button className={`ui-btn ${panel ? 'ui-btn-soft' : 'ui-btn-outline'}`} aria-label="Ask Bunsen" aria-pressed={!!panel} onClick={() => setPanel(p => (p ? null : state ? 'why' : 'chat'))}><MessageCircle size={16} /><span>Ask Bunsen</span></button>
          <button className="ui-btn ui-btn-ink" onClick={() => setConfirmEnd(true)}>Finish</button>
        </div>
      </header>

      <div className="runner-main">
        <article className="runner-sheet" key={index}>
          <div className="exam-tools">
            <span className="exam-tools-num ui-tnum">{index + 1}</span>
            <button className={flags[index] ? 'is-flagged' : ''} aria-pressed={!!flags[index]} onClick={flag} title="Mark for review (R)"><Flag size={15} fill={flags[index] ? 'currentColor' : 'none'} /> {flags[index] ? 'Marked' : 'Mark for review'}</button>
            <span className="exam-tools-gap" />
            {onToggleBookmark && <button className={isBookmarked ? 'is-saved' : ''} aria-pressed={isBookmarked} aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'} title="Bookmark (M)" onClick={() => onToggleBookmark(q)}><Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} /></button>}
            <button className={markMode ? 'is-on' : ''} aria-pressed={markMode} aria-label="Highlight text" title="Highlight (H), then select text in the question" onClick={() => setMarkMode(m => !m)}><Highlighter size={16} /></button>
            {q.type === 'MCQ' && <button className={cutMode ? 'is-on' : ''} aria-pressed={cutMode} aria-label="Cross out choices" title="Cross out choices (X)" onClick={() => setCutMode(m => !m)}><s>ABC</s></button>}
          </div>

          <div className="runner-tags">
            <span className={`ui-chip ${q.difficulty === 'Hard' ? 'ui-chip-danger' : q.difficulty === 'Easy' ? 'ui-chip-success' : 'ui-chip-warning'}`}>{q.difficulty}</span>
            {q.subtopic && <span className="ui-chip ui-chip-event">{q.subtopic}</span>}
            {source && <span className="runner-source">{source}</span>}
          </div>

          <h2 ref={qRef} className={`runner-question${markMode ? ' is-marking' : ''}`} onMouseUp={highlight} onTouchEnd={highlight}>
            <Highlighted text={q.question} spans={marks[index] ?? []} onRemove={i => setMarks(m => ({ ...m, [index]: (m[index] ?? []).filter((_, k) => k !== i) }))} />
          </h2>

          {q.type === 'MCQ' && q.options && (
            <div className="runner-options" role="radiogroup" aria-label="Answer choices">
              {q.options.map((opt, i) => {
                const isSel = selected === opt;
                const isRight = !!state && opt === q.correctAnswer;
                const isWrong = !!state && isSel && !isRight;
                const isCut = struck.includes(opt) && !isRight;
                const letter = String.fromCharCode(65 + i);
                return (
                  <div key={i} className="runner-option-row">
                    <button
                      role="radio"
                      aria-checked={isSel}
                      className={`option-button runner-option${isSel ? ' selected' : ''}${isRight ? ' correct' : ''}${isWrong ? ' wrong' : ''}${isCut ? ' is-cut' : ''}${state && !isRight && !isWrong ? ' is-dim' : ''}`}
                      onClick={() => choose(opt)}
                      disabled={!!state}
                    >
                      <span className="runner-letter">{isRight ? <Check size={16} strokeWidth={3} /> : isWrong ? <X size={16} strokeWidth={3} /> : letter}</span>
                      <span className="runner-option-text">{opt}</span>
                    </button>
                    {cutMode && !state && (
                      <button className="runner-cut" onClick={() => strike(opt)} aria-label={isCut ? `Restore choice ${letter}` : `Cross out choice ${letter}`}>{isCut ? <Undo2 size={15} /> : <s>{letter}</s>}</button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {q.type === 'FRQ' && (
            <div className="runner-frq">
              <textarea className="ui-input" value={selected} onChange={e => setDraft(d => ({ ...d, [index]: e.target.value }))} placeholder="Type your answer" aria-label="Your answer" rows={6} disabled={!!state || grading} autoFocus />
              {state && (
                <>
                  <div className={`runner-verdict ${state.isCorrect ? 'is-right' : 'is-wrong'}`}>{state.isCorrect ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}{state.isCorrect ? 'Marked correct' : 'Marked incorrect'}</div>
                  <div className="runner-panel"><h4>Answer key</h4><p>{q.correctAnswer}</p></div>
                </>
              )}
              {state?.feedback && <div className="runner-panel is-ai"><h4><PenLine size={16} /> Feedback on your answer</h4><p>{state.feedback}</p></div>}
            </div>
          )}

          {state && !panel && (
            <div className={`runner-after ${state.isCorrect ? 'is-right' : 'is-wrong'}`}>
              <Bunsen size={46} mood={state.isCorrect ? 'cheer' : 'think'} shadow={false} />
              <div>
                <b>{state.isCorrect ? 'Correct' : q.type === 'MCQ' ? `The answer is ${answerLetter}` : 'Not quite'}</b>
                {q.explanation && <p>{q.explanation}</p>}
                <button onClick={() => setPanel('chat')}>{state.isCorrect ? 'Ask a follow-up' : 'Ask why I was wrong'}</button>
              </div>
            </div>
          )}
        </article>

        {panel && <AskBunsen key={index} question={q} chosen={state?.answer} isCorrect={state?.isCorrect} tab={panel} onTab={setPanel} onClose={() => setPanel(null)} />}
      </div>

      <footer className="runner-foot">
        <div className="runner-foot-inner">
          <button className="runner-where ui-tnum" aria-expanded={navOpen} aria-label={`Question ${index + 1} of ${questions.length}. Open question list`} onClick={() => setNavOpen(o => !o)}>{index + 1} of {questions.length} <ChevronUp size={15} /></button>
          <div className="runner-foot-right">
            <button className="ui-btn ui-btn-outline ui-btn-lg" onClick={() => go(index - 1)} disabled={index === 0 || grading}>Back</button>
            {!state && <button className="ui-btn ui-btn-ghost ui-btn-lg runner-skip" onClick={next} disabled={grading}>Skip</button>}
            {state
              ? <button className={`ui-btn ui-btn-lg runner-go ${state.isCorrect ? 'is-right' : 'is-wrong'}`} onClick={next}>{index < questions.length - 1 ? 'Next question' : 'See results'}</button>
              : <button className="ui-btn ui-btn-primary ui-btn-lg runner-go" onClick={submit} disabled={!selected.trim() || grading}>{grading ? <><Loader2 size={17} className="spin" /> Grading</> : 'Check'}</button>}
          </div>
        </div>
        {navOpen && (
          <div className="runner-nav" role="dialog" aria-label="Questions">
            <div className="runner-nav-head"><b>Questions</b><button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => setNavOpen(false)} aria-label="Close"><X size={16} /></button></div>
            <div className="runner-nav-key"><span><i className="is-right" />Right</span><span><i className="is-wrong" />Wrong</span><span><i />Unanswered</span><span><Flag size={12} fill="currentColor" className="is-flagged" />For review</span></div>
            <div className="runner-nav-grid">
              {questions.map((_, i) => {
                const a = answers[i];
                return (
                  <button key={i} aria-current={i === index} aria-label={`Question ${i + 1}${a ? (a.isCorrect ? ', right' : ', wrong') : ', unanswered'}${flags[i] ? ', marked for review' : ''}`} className={`runner-dot${i === index ? ' is-current' : ''}${a ? (a.isCorrect ? ' is-right' : ' is-wrong') : draft[i] ? ' is-draft' : ''}`} onClick={() => go(i)}>
                    {i + 1}{flags[i] && <Flag size={11} fill="currentColor" />}
                  </button>
                );
              })}
            </div>
            <button className="ui-btn ui-btn-outline" onClick={() => { setNavOpen(false); setConfirmEnd(true); }}>Finish and see results</button>
          </div>
        )}
      </footer>

      {paused && (
        <div className="runner-paused" role="dialog" aria-label="Test paused">
          <Bunsen size={110} mood="sleep" />
          <h3>Paused</h3>
          <p>The question is hidden and the clock is stopped{timed ? ` at ${fmt(remaining)}` : ''}.</p>
          <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={() => setPaused(false)} autoFocus><Play size={16} fill="currentColor" /> Resume</button>
        </div>
      )}

      {showKeys && (
        <div className="runner-keys">
          <div className="runner-nav-head"><b>Keyboard shortcuts</b><button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => setShowKeys(false)} aria-label="Close"><X size={16} /></button></div>
          <ul>
            {[['A – D', 'Pick a choice'], ['Shift A – D', 'Cross it out'], ['↵', 'Check, then next'], ['← →', 'Move between questions'], ['R', 'Mark for review'], ['H', 'Highlighter'], ['M', 'Bookmark'], ['⌘ ↵', 'Submit free response']].map(([k, t]) => <li key={k}>{t}<kbd className="ui-kbd">{k}</kbd></li>)}
          </ul>
        </div>
      )}

      {confirmEnd && (
        <div className="ui-modal-backdrop" onMouseDown={() => setConfirmEnd(false)}>
          <div className="ui-modal runner-confirm" onMouseDown={e => e.stopPropagation()} role="dialog" aria-label="Finish test">
            <h3>Finish this test?</h3>
            <p>
              You’ve answered {answeredCount} of {questions.length}.
              {answeredCount < questions.length ? ' The rest will be marked as skipped.' : ''}
              {Object.values(flags).some(Boolean) ? ` ${Object.values(flags).filter(Boolean).length} marked for review.` : ''}
            </p>
            <div className="runner-confirm-actions">
              {onExit && <button className="ui-btn ui-btn-ghost" onClick={onExit}>Exit without results</button>}
              <button className="ui-btn ui-btn-outline" onClick={() => setConfirmEnd(false)}>Keep going</button>
              <button className="ui-btn ui-btn-ink" onClick={finish} autoFocus>See results</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
