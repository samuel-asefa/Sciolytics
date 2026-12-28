import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, X } from 'lucide-react';
import type { Question } from '../../data/questionBank';
import QuestionText from '../../components/QuestionText';
import { BANK_SIZE } from './bank';

/**
 * Exam card that works through real questions by itself. The first click hands
 * it over: from then on it waits for the visitor.
 */
export default function HeroExam({ demo }: { demo: Question[] }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [auto, setAuto] = useState(true);
  const [marked, setMarked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  const q = demo.length ? demo[idx % demo.length] : undefined;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const answer = (opt: string) => {
    if (!q || picked) return;
    setPicked(opt);
    if (!auto) setScore(s => ({ right: s.right + (opt === q.correctAnswer ? 1 : 0), total: s.total + 1 }));
  };
  const next = () => { setPicked(null); setMarked(false); setIdx(i => i + 1); };

  useEffect(() => {
    if (!auto || !q || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => {
      if (!visible.current || document.hidden) return;
      if (picked) { next(); return; }
      // every third question is missed, so both states get shown
      const wrong = q.options!.find(o => o !== q.correctAnswer)!;
      setPicked(idx % 3 === 1 ? wrong : q.correctAnswer);
    }, picked ? 2800 : 2600);
    return () => clearTimeout(t);
  });

  const take = (opt: string) => {
    if (!q) return;
    if (auto) {
      // the visitor's first pick counts, even if the demo had already answered
      setAuto(false);
      if (picked) { next(); return; }
      setPicked(opt);
      setScore({ right: opt === q.correctAnswer ? 1 : 0, total: 1 });
      return;
    }
    answer(opt);
  };

  const right = q && picked === q.correctAnswer;
  const letter = q ? String.fromCharCode(65 + q.options!.indexOf(q.correctAnswer)) : '';

  return (
    <div className="exam-wrap" ref={box} id="try">
      <div className="exam">
        <div className="exam-title">{q ? <>{q.event}<span>{q.subtopic}</span></> : 'Loading a question'}</div>
        <div className="exam-bar">
          <span className="exam-num ui-tnum">{idx + 1}</span>
          <button className={`exam-mark${marked ? ' is-on' : ''}`} onClick={() => setMarked(m => !m)} aria-pressed={marked}><Bookmark size={15} fill={marked ? 'currentColor' : 'none'} /> Mark for review</button>
          <span className="exam-strike" aria-hidden="true">ABC</span>
        </div>
        {q ? (
          <div className="exam-body" key={q.id}>
            <p className="exam-q"><QuestionText text={q.question} event={q.event} /></p>
            <div className="exam-opts" role="radiogroup" aria-label="Answer choices">
              {q.options!.map((o, i) => {
                const isRight = picked && o === q.correctAnswer;
                const isWrong = picked === o && !isRight;
                return (
                  <button key={o} role="radio" aria-checked={picked === o} className={`exam-opt${isRight ? ' is-right' : ''}${isWrong ? ' is-wrong' : ''}`} onClick={() => take(o)}>
                    <span className="exam-letter">{isRight ? <Check size={14} strokeWidth={3} /> : isWrong ? <X size={14} strokeWidth={3} /> : String.fromCharCode(65 + i)}</span>
                    {o}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="exam-body" aria-busy="true">
            <div className="ui-skeleton" style={{ height: 18, width: '94%' }} />
            <div className="ui-skeleton" style={{ height: 18, width: '62%', margin: '10px 0 18px' }} />
            {[0, 1, 2, 3].map(i => <div key={i} className="ui-skeleton" style={{ height: 46, marginTop: 8, borderRadius: 12 }} />)}
          </div>
        )}
        <div className="exam-foot">
          <span className="ui-tnum">{(idx % Math.max(1, demo.length)) + 1} of {demo.length || 6}</span>
          <button className={`exam-pill${picked ? (right ? ' is-right' : ' is-wrong') : ''}`} onClick={() => { if (picked) { setAuto(false); next(); } }} disabled={!picked} aria-live="polite">
            {!picked ? 'Pick an answer' : right ? 'Correct. Next question' : `The answer is ${letter}. Next question`}
          </button>
        </div>
      </div>
      <div className="exam-score">
        <span className="exam-score-label">{score.total ? 'Your score' : 'In the bank'}</span>
        <b className="ui-tnum">{score.total ? <>{score.right}<small>/{score.total}</small></> : BANK_SIZE.toLocaleString()}</b>
        <span className="exam-score-sub">{score.total ? 'so far' : 'questions'}</span>
      </div>
    </div>
  );
}
