import { useEffect, useState } from 'react';
import { Check, CornerDownLeft, Flag, Heart, Zap, CalendarPlus, Star } from 'lucide-react';
import { eventMeta } from '../../lib/events';
import EventArt from '../../components/EventArt';
import Bunsen from '../../components/Bunsen';
import { AccuracyBar, Ring } from '../../components/StudyBits';

/* Product mock-ups for the landing page. Everything here is markup, so it follows the theme. */

export function StepEvents() {
  const picks: [string, boolean][] = [['Anatomy & Physiology', true], ['Dynamic Planet', true], ['Circuit Lab', false], ['Codebusters', true]];
  return (
    <div className="mk-events">
      {picks.map(([n, on]) => {
        const e = eventMeta(n);
        return (
          <div key={n} className="mk-event" style={{ ['--ev' as string]: e.color }}>
            <EventArt slug={e.slug} className="mk-event-art" />
            <span>{e.name}</span>
            <span className={`mk-heart${on ? ' is-on' : ''}`}><Heart size={13} fill={on ? 'currentColor' : 'none'} /></span>
          </div>
        );
      })}
    </div>
  );
}

export function StepPractice() {
  return (
    <div className="mk-paper">
      <p>Which soil horizon collects clay and iron washed down from the layers above it?</p>
      <span className="mk-opt"><i>A</i> A horizon</span>
      <span className="mk-opt is-right"><i><Check size={12} strokeWidth={3} /></i> B horizon</span>
      <span className="mk-opt is-cut"><i>C</i> O horizon</span>
      <span className="mk-opt"><i>D</i> Bedrock</span>
    </div>
  );
}

export function StepFix() {
  const rows: [string, number][] = [['Endocrine system', 48], ['Mineral identification', 61], ['Kirchhoff’s laws', 72], ['Stellar evolution', 90]];
  return (
    <div className="mk-paper mk-skills">
      <b>Skills to practice next</b>
      {rows.map(([n, v]) => (
        <span key={n} className="mk-skill"><Ring value={v} size={20} /><span>{n}</span><em className="ui-tnum">{v}%</em></span>
      ))}
    </div>
  );
}

const CHAT = 'Glaciers pluck rock where meltwater refreezes into cracks and pulls blocks away. Abrasion is the sandpaper version: debris frozen into the base scratches the bed.';

/** Question on the left, tutor chat overlapping on the right. */
export function BankMock() {
  const [n, setN] = useState(CHAT.length);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden) setN(v => (v > CHAT.length + 110 ? 0 : v + 2)); }, 40);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mk-bank">
      <div className="mk-window">
        <div className="mk-window-bar"><span className="exam-num">14</span><span className="mk-chip">Hard</span><span className="mk-chip">Glaciers</span><span className="mk-timer ui-tnum">12:41</span></div>
        <p className="mk-serif">A valley floor shows long parallel scratches in the bedrock, all pointing the same way. Which process made them?</p>
        <span className="mk-opt is-cut"><i>A</i> Frost wedging</span>
        <span className="mk-opt is-wrong"><i>B</i> Plucking</span>
        <span className="mk-opt is-right"><i><Check size={12} strokeWidth={3} /></i> Glacial abrasion</span>
        <span className="mk-opt"><i>D</i> Saltation</span>
      </div>
      <div className="mk-chat">
        <div className="mk-chat-tabs"><span>Explanation</span><span className="is-on">Ask Bunsen</span></div>
        <span className="mk-bubble-me">Why isn’t it plucking?</span>
        <span className="mk-bubble"><Bunsen size={26} shadow={false} /><span>{CHAT.slice(0, n)}<i className="mk-caret" /></span></span>
        <span className="mk-chat-input">Ask a follow-up <i><CornerDownLeft size={13} /></i></span>
      </div>
    </div>
  );
}

export function RushMock() {
  return (
    <div className="mk-rush">
      <div className="mk-rush-top"><Zap size={18} fill="currentColor" /><b className="ui-tnum">0:47</b></div>
      <span className="mk-rush-bar"><i /></span>
      <div className="mk-stars">{[1, 1, 0].map((on, i) => <Star key={i} size={i === 1 ? 46 : 36} fill="currentColor" className={on ? 'is-on' : ''} />)}</div>
      <span className="mk-rush-sub">Right answers add time, misses cost it</span>
    </div>
  );
}

export function FrqMock() {
  return (
    <div className="mk-frq">
      <span className="mk-label">Your answer</span>
      <p>Warm air rises over the land in the day, so the wind blows in <mark>from the sea</mark>.</p>
      <span className="mk-label">Compared with the key</span>
      <span className="mk-check"><Check size={14} strokeWidth={3} /> Land heats faster than water</span>
      <span className="mk-check is-miss"><Flag size={13} /> Name the pressure difference</span>
    </div>
  );
}

const WEEK: [string, string, [string, string, boolean][]][] = [
  ['Mon', '12', [['Read the Astronomy wiki', '#4450ab', true], ['Practice Forensics', '#a83e55', true]]],
  ['Tue', '13', [['Astronomy flashcards', '#4450ab', true]]],
  ['Wed', '14', [['Practice Astronomy', '#4450ab', false], ['Forensics cheat sheet', '#a83e55', false]]],
  ['Thu', '15', [['Botany Question Rush', '#38803f', false]]],
  ['Sat', '17', [['Timed Forensics test', '#a83e55', false], ['Review misses', '#38803f', false]]],
];

export function WeekMock() {
  return (
    <div className="mk-week">
      {WEEK.map(([d, n, tasks], i) => (
        <div key={d} className={`mk-day${i === 2 ? ' is-today' : ''}`}>
          <span className="mk-day-date">{d}<b className="ui-tnum">{n}</b></span>
          <span className="mk-day-tasks">
            {tasks.map(([t, c, done]) => <span key={t} className={`mk-task${done ? ' is-done' : ''}`} style={{ ['--ev' as string]: c }}><i>{done && <Check size={11} strokeWidth={3.5} />}</i>{t}</span>)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function CountdownMock() {
  return (
    <div className="mk-count">
      <b className="ui-tnum">18</b>
      <span>days to your next invitational</span>
      <div className="mk-count-dots">{Array.from({ length: 28 }, (_, i) => <i key={i} className={i < 10 ? 'is-done' : i === 10 ? 'is-now' : i === 27 ? 'is-end' : ''} />)}</div>
    </div>
  );
}

export function CalendarMock() {
  return (
    <div className="mk-cal">
      <span className="mk-cal-row"><i style={{ background: '#4450ab' }} />Practice Astronomy<em>20 min</em></span>
      <span className="mk-cal-row"><i style={{ background: '#a83e55' }} />Forensics cheat sheet<em>25 min</em></span>
      <span className="mk-cal-row"><i style={{ background: '#e0a021' }} />Tournament day<em>All day</em></span>
      <span className="mk-cal-btn"><CalendarPlus size={15} /> Add to my calendar</span>
    </div>
  );
}

export function PartnerMock() {
  return (
    <div className="mk-partner">
      <div className="mk-code">{'SB26QX'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
      <div className="mk-sheet">
        {[['You', 'a', 'B', 3], ['Partner', 'b', 'D', 4], ['You', 'a', 'A', 5], ['Partner', 'b', 'C', 6]].map(([who, cls, ans, n]) => (
          <span key={n as number} className={`mk-sheet-row is-${cls}`}><em className="ui-tnum">{n as number}</em>{['A', 'B', 'C', 'D'].map(l => <i key={l} className={l === ans ? 'is-on' : ''}>{l}</i>)}<small>{who as string}</small></span>
        ))}
      </div>
    </div>
  );
}

export function RosterMock() {
  const rows: [string, string, string][] = [['Astronomy', 'Block 1', '#4450ab'], ['Circuit Lab', 'Block 2', '#a16408'], ['Wright Stuff', 'Block 4', '#2d7ab8'], ['Forensics', 'Block 5', '#a83e55']];
  return (
    <div className="mk-roster">
      {rows.map(([e, b, c], i) => (
        <span key={e}><i style={{ background: c }} /><b>{e}</b><small>{b}</small><em>{[0, 1].map(k => <u key={k} className={`av-${(i + k) % 4}`} />)}</em></span>
      ))}
    </div>
  );
}

const TREND = [[8, 4], [12, 5], [7, 6], [15, 4], [18, 6], [11, 3], [22, 5], [19, 4], [26, 5], [24, 3]];

export function TrendMock() {
  const max = 31;
  return (
    <div className="mk-trend">
      <div className="mk-trend-head"><span><b className="ui-tnum">162</b> correct</span><span className="is-miss"><b className="ui-tnum">45</b> missed</span></div>
      <div className="mk-bars">{TREND.map(([r, w], i) => <span key={i}><i className="is-miss" style={{ height: `${(w / max) * 100}%` }} /><i style={{ height: `${(r / max) * 100}%` }} /></span>)}</div>
    </div>
  );
}

export function TopicsMock() {
  const rows: [string, number][] = [['Life science', 81], ['Earth and space', 64], ['Physical and chem', 38], ['Inquiry', 72]];
  return <div className="mk-topics">{rows.map(([n, v]) => <span key={n}><em>{n}<b className="ui-tnum">{v}%</b></em><AccuracyBar value={v} /></span>)}</div>;
}

export function PaceMock() {
  return (
    <div className="mk-pace">
      <svg viewBox="0 0 260 120" preserveAspectRatio="none" aria-hidden="true">
        <path className="mk-pace-band" d="M0 72H260V46H0Z" />
        <path className="mk-pace-fill" d="M0 96C30 90 44 40 72 48C98 56 108 84 138 74C168 64 176 30 206 36C232 42 244 58 260 52V120H0Z" />
        <path className="mk-pace-line" d="M0 96C30 90 44 40 72 48C98 56 108 84 138 74C168 64 176 30 206 36C232 42 244 58 260 52" />
      </svg>
      <span><b className="ui-tnum">48s</b> per question</span>
    </div>
  );
}
