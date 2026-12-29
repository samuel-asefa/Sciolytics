import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { elementOf } from '../../lib/level/elements';
import { HALF_AFTER, levelOf } from '../../lib/level/engine';
import { useLevel } from '../../lib/level/store';
import { ElementTile } from './Atom';
import Quests from './Quests';
import { useCount } from './useCount';

/** What a test, a Rush or a deck was worth */
export default function SessionXp() {
  const lv = useLevel();
  const sum = lv.tally.reduce((n, l) => n + l.xp, 0);
  const shown = useCount(sum);
  if (!lv.ready || lv.me.quiet) return null;
  const was = levelOf(Math.max(0, lv.xp - sum)), now = lv.level, up = now.level > was.level;
  const el = elementOf(now.level);
  return (
    <section className="panel session-xp" aria-label="XP from this session">
      <div className="session-main">
        <ElementTile el={el} />
        <div className="session-bar">
          <span className="session-sum"><Zap size={22} fill="currentColor" /><b className="ui-tnum">+{shown}</b> XP</span>
          <span className="ui-progress"><span style={{ width: `${now.share * 100}%` }} /></span>
          <span className="session-next">{up ? `Level ${was.level} to ${now.level}. ` : ''}{now.left ? `${now.left.toLocaleString()} XP to ${elementOf(now.level + 1).name}` : 'You’ve filled the whole table'}</span>
        </div>
        <Link to="/level" className="ui-btn ui-btn-outline ui-btn-sm">Your level</Link>
      </div>
      <div className="session-more">
        <div>
          <h3>Where it came from</h3>
          {lv.tally.length ? (
            <dl className="session-lines">{lv.tally.map(l => <div key={l.label}><dt>{l.label}{l.n > 1 && l.label !== 'Quests' && <span className="ui-tnum"> × {l.n}</span>}</dt><dd className="ui-tnum">+{l.xp}</dd></div>)}</dl>
          ) : <p className="ui-muted">{lv.day.xp >= HALF_AFTER ? 'You’ve earned all the XP a day can hold. Get some rest.' : 'New questions and ones you missed before earn the most. Repeats on the same day don’t earn any.'}</p>}
        </div>
        <div><h3>Today’s quests</h3><Quests lv={lv} compact /></div>
      </div>
    </section>
  );
}
