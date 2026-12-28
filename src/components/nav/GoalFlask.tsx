import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useUserData } from '../../contexts/UserDataContext';
import { useGoal } from '../../lib/stats';

/** Today's goal as a flask that fills up as you answer questions. */
export default function GoalFlask() {
  const id = useId().replace(/:/g, '');
  const { dailyStats } = useUserData();
  const goal = useGoal();
  const done = dailyStats.answered;
  const full = done >= goal;
  // 0 leaves a few drops so the flask never looks broken
  const drop = 26 - Math.min(1, done / goal) * 24;
  return (
    <Link to="/dashboard" className={`goal-flask${full ? ' is-full' : ''}`} aria-label={`${done} of ${goal} questions today`} title={full ? 'Today’s goal is done' : `${goal - done} more to fill today’s flask`}>
      <svg viewBox="0 0 32 36" width="25" height="28" aria-hidden="true" focusable="false">
        <defs><clipPath id={`gf-${id}`}><path d="M12 5V13.500L4.600 26.500C2.400 30.500 4.600 34 9 34H23C27.400 34 29.600 30.500 27.400 26.500L20 13.500V5Z" /></clipPath></defs>
        <g clipPath={`url(#gf-${id})`}>
          <rect width="32" height="36" className="gf-glass" />
          <g className="gf-level" style={{ transform: `translateY(${drop}px)` }}>
            <path className="gf-liquid" d="M-32 8C-28 5 -20 11 -16 8S-4 5 0 8S12 11 16 8S28 5 32 8S44 11 48 8S60 5 64 8V44H-32Z" />
          </g>
        </g>
        <path d="M12 5V13.500L4.600 26.500C2.400 30.500 4.600 34 9 34H23C27.400 34 29.600 30.500 27.400 26.500L20 13.500V5" fill="none" className="gf-line" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9.500 4.500H22.500" className="gf-line" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="ui-tnum"><b>{done}</b>/{goal}</span>
    </Link>
  );
}
