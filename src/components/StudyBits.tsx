import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { eventMeta } from '../lib/events';
import type { Skill } from '../lib/stats';

export function Ring({ value, size = 18, stroke = 3, tone }: { value: number; size?: number; stroke?: number; tone?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="ring-track" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="ring-fill" style={tone ? { stroke: tone } : undefined} strokeDasharray={`${(value / 100) * c} ${c}`} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    </svg>
  );
}

/** Red → amber → green track with a knob where the student sits. */
export function AccuracyBar({ value }: { value: number }) {
  return <span className="acc" role="img" aria-label={`${value}% accuracy`}><i /><i /><i /><b style={{ left: `${Math.min(97, Math.max(3, value))}%` }} /></span>;
}

export const toneOf = (v: number) => (v >= 75 ? 'var(--success)' : v >= 50 ? 'var(--warning)' : 'var(--danger)');

/** Numbered list of the weakest subtopics, each one click from practice. */
export function SkillList({ skills }: { skills: Skill[] }) {
  const navigate = useNavigate();
  return (
    <ol className="skills">
      {skills.map((s, i) => {
        const m = eventMeta(s.event);
        return (
          <li key={`${s.event}|${s.subtopic}`}>
            <span className="skills-n ui-tnum">{i + 1}</span>
            <span className="skills-name"><b>{s.subtopic}</b><span>{m.name}</span></span>
            <span className="skills-acc ui-tnum" title={`${s.correct} of ${s.answered} right`}><Ring value={s.accuracy} size={20} tone={toneOf(s.accuracy)} />{s.accuracy}%</span>
            <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => navigate('/practice', { state: { selectedEvent: s.event, selectedSubtopic: s.subtopic } })}>Practice <ChevronRight size={15} /></button>
          </li>
        );
      })}
    </ol>
  );
}

interface Day { name: string; questions: number; correct: number }

/** Stacked right / wrong bars with a hover readout. */
export function TrendBars({ data, height = 210 }: { data: Day[]; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  // 90 days are grouped into weeks so the bars stay readable
  const bars = useMemo(() => {
    if (data.length <= 31) return data;
    const out: Day[] = [];
    for (let i = 0; i < data.length; i += 7) {
      const chunk = data.slice(i, i + 7);
      const d = new Date();
      d.setDate(d.getDate() - (data.length - 1 - i));
      out.push({ name: `Week of ${d.getMonth() + 1}/${d.getDate()}`, questions: chunk.reduce((a, c) => a + c.questions, 0), correct: chunk.reduce((a, c) => a + c.correct, 0) });
    }
    return out;
  }, [data]);
  const max = Math.max(5, ...bars.map(b => b.questions));
  const right = bars.reduce((a, b) => a + b.correct, 0);
  const total = bars.reduce((a, b) => a + b.questions, 0);
  const h = hover !== null ? bars[hover] : null;
  const every = bars.length > 14 ? Math.ceil(bars.length / 7) : 1;

  return (
    <div className="trend">
      <div className="trend-head">
        <span className="is-right"><b className="ui-tnum">{h ? h.correct : right}</b>correct</span>
        <span className="is-wrong"><b className="ui-tnum">{h ? h.questions - h.correct : total - right}</b>incorrect</span>
        <span className="trend-when">{h ? h.name : 'Whole period'}</span>
      </div>
      <div className="trend-plot" style={{ height }} onMouseLeave={() => setHover(null)} role="img" aria-label={`${right} correct and ${total - right} incorrect answers in this period`}>
        <span className="trend-line" style={{ bottom: '50%' }}><em className="ui-tnum">{Math.round(max / 2)}</em></span>
        <span className="trend-line" style={{ bottom: '100%' }}><em className="ui-tnum">{max}</em></span>
        {bars.map((b, i) => (
          <span key={i} className={`trend-col${hover === i ? ' is-on' : ''}`} onMouseEnter={() => setHover(i)}>
            {b.questions > 0
              ? <><i className="is-wrong" style={{ height: `${((b.questions - b.correct) / max) * 100}%` }} /><i className="is-right" style={{ height: `${(b.correct / max) * 100}%` }} /></>
              : <i className="is-none" />}
          </span>
        ))}
      </div>
      <div className="trend-x">{bars.map((b, i) => <span key={i}>{i % every === 0 ? b.name.replace('Week of ', '') : ''}</span>)}</div>
    </div>
  );
}
