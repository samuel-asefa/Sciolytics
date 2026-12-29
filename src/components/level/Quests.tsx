import { Check, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ALL_XP } from '../../lib/level/quests';
import type { LevelView } from '../../lib/level/store';
import Sticker from '../Sticker';

/** Today's three quests and the week's */
export default function Quests({ lv, compact = false }: { lv: Pick<LevelView, 'quests' | 'week' | 'day'>; compact?: boolean }) {
  const navigate = useNavigate();
  const all = lv.day.quests.includes('all');
  return (
    <div className={`quests${compact ? ' is-compact' : ''}`}>
      <ul>
        {lv.quests.map(q => (
          <li key={q.id} className={q.done ? 'is-done' : ''}>
            <Sticker name={q.art} size={compact ? 38 : 46} />
            <div>
              <b>{q.text}</b>
              <span className="ui-progress" role="progressbar" aria-valuemin={0} aria-valuemax={q.need} aria-valuenow={q.have} aria-label={q.text}><span style={{ width: `${(q.have / q.need) * 100}%` }} /></span>
            </div>
            <span className="quest-n ui-tnum">{q.done ? <Check size={18} strokeWidth={3} aria-label="Done" /> : `${q.have}/${q.need}`}</span>
            {!compact && (q.done
              ? <span className="quest-xp is-got ui-tnum">+{q.xp} XP</span>
              : <button className="ui-btn ui-btn-soft ui-btn-sm" onClick={() => navigate(q.to)}>{q.go}<ChevronRight size={15} /></button>)}
          </li>
        ))}
      </ul>
      {!compact && (
        <div className={`quest-week${lv.week.done ? ' is-done' : ''}`}>
          <Sticker name="calendar" size={46} />
          <div>
            <b>{lv.week.text}</b>
            <span className="ui-progress" role="progressbar" aria-valuemin={0} aria-valuemax={lv.week.need} aria-valuenow={lv.week.have} aria-label={lv.week.text}><span style={{ width: `${(lv.week.have / lv.week.need) * 100}%` }} /></span>
          </div>
          <span className="quest-n ui-tnum">{lv.week.done ? <Check size={18} strokeWidth={3} aria-label="Done" /> : `${lv.week.have}/${lv.week.need}`}</span>
          <span className={`quest-xp ui-tnum${lv.week.done ? ' is-got' : ''}`}>+{lv.week.xp} XP</span>
        </div>
      )}
      {!compact && <p className="quest-note">{all ? 'All three done. New ones arrive at midnight.' : `Finish all three for ${ALL_XP} more XP. New ones arrive at midnight.`}</p>}
    </div>
  );
}
