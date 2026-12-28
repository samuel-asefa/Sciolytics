import { useEffect, useRef, useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import type { Question } from '../data/questionBank';
import { aiTutorService, type TutorTurn } from '../services/aiTutorService';
import Bunsen from './Bunsen';

interface Props {
  question: Question;
  /** the submitted answer; undefined while the question is still open */
  chosen?: string;
  isCorrect?: boolean;
  tab: 'why' | 'chat';
  onTab: (t: 'why' | 'chat') => void;
  onClose: () => void;
}

/** Explanation and tutor chat, side by side with the question. */
export default function AskBunsen({ question: q, chosen, isCorrect, tab, onTab, onClose }: Props) {
  const [turns, setTurns] = useState<TutorTurn[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const answered = chosen !== undefined;

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [turns, busy]);

  const send = async (raw: string) => {
    const msg = raw.trim();
    if (!msg || busy) return;
    const next: TutorTurn[] = [...turns, { role: 'me', text: msg }];
    setTurns(next);
    setText('');
    setBusy(true);
    try {
      const reply = await aiTutorService.ask(q, next, chosen);
      setTurns([...next, { role: 'bunsen', text: reply || 'I lost my train of thought. Try asking that another way.' }]);
    } catch (err) {
      console.error('Ask Bunsen failed:', err);
      setTurns([...next, { role: 'bunsen', text: answered ? 'I can’t reach the AI service right now. The Explanation tab still has the official answer.' : 'I can’t reach the AI service right now. Try again in a minute.' }]);
    } finally {
      setBusy(false);
    }
  };

  const ideas = !answered
    ? ['Give me a hint', 'What concept is this testing?', 'What do the key terms mean?']
    : isCorrect
      ? ['Why are the other choices wrong?', 'Give me a way to remember this', 'What else gets asked about this?']
      : ['Why is my answer wrong?', 'Explain it more simply', 'Give me a way to remember this'];

  return (
    <aside className="ask" aria-label="Help with this question">
      <div className="ask-head">
        <div className="ui-segment ask-tabs">
          <button className={tab === 'why' ? 'is-active' : ''} onClick={() => onTab('why')}>Explanation</button>
          <button className={tab === 'chat' ? 'is-active' : ''} onClick={() => onTab('chat')}>Ask Bunsen</button>
        </div>
        <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={onClose} aria-label="Close panel"><X size={17} /></button>
      </div>

      {tab === 'why' ? (
        <div className="ask-body">
          {answered ? (
            <>
              <span className="ask-label">Official answer</span>
              <p className="ask-answer">{q.correctAnswer}</p>
              {q.explanation
                ? <><span className="ask-label">Why</span><p className="ask-text">{q.explanation}</p></>
                : <p className="ask-text ui-muted">This question came without a written explanation. Bunsen can talk you through it.</p>}
              <button className="ui-btn ui-btn-soft ui-btn-sm" onClick={() => onTab('chat')}>Ask a follow-up</button>
            </>
          ) : (
            <div className="ui-empty ask-empty"><Bunsen size={64} mood="think" /><p>Check your answer first and the explanation shows up here. If you’re stuck, ask for a hint.</p></div>
          )}
        </div>
      ) : (
        <>
          <div className="ask-body ask-chat" aria-live="polite">
            <div className="ask-turn"><Bunsen size={28} shadow={false} /><p>{answered ? 'Ask me anything about this one.' : 'Stuck? I’ll give hints, but I won’t give away the answer until you’ve picked one.'}</p></div>
            {turns.map((t, i) => t.role === 'me'
              ? <p key={i} className="ask-me">{t.text}</p>
              : <div key={i} className="ask-turn"><Bunsen size={28} shadow={false} /><p>{t.text}</p></div>)}
            {busy && <div className="ask-turn"><Bunsen size={28} shadow={false} mood="think" /><p className="ask-dots"><i /><i /><i /></p></div>}
            {turns.length === 0 && <div className="ask-ideas">{ideas.map(t => <button key={t} onClick={() => send(t)}>{t}</button>)}</div>}
            <div ref={endRef} />
          </div>
          <form className="ask-form" onSubmit={e => { e.preventDefault(); send(text); }}>
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Ask a follow-up" aria-label="Message Bunsen" maxLength={500} />
            <button type="submit" disabled={!text.trim() || busy} aria-label="Send"><ArrowUp size={17} /></button>
          </form>
          <span className="ask-note">AI can be wrong. The official key is in Explanation.</span>
        </>
      )}
    </aside>
  );
}
