import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Search } from 'lucide-react';
import { BLURBS } from '../data/guides';
import { GUIDE_COUNTS } from '../data/guides/counts';
import { EVENTS, divisionLabel } from '../lib/events';
import { useAuth } from '../contexts/AuthContext';
import { readSavedDivision, type Division } from '../lib/division';
import { PageHead } from '../components/PageHead';
import EventCard from '../components/EventCard';
import Bunsen from '../components/Bunsen';
import './Wiki.css';

const TYPES = [
  { id: 'all', label: 'All types' },
  { id: 'study', label: 'Study and lab' },
  { id: 'build', label: 'Build' },
] as const;

/** Minutes to read a guide at a student's pace */
const minutes = (words: number) => Math.max(1, Math.round(words / 200));

export default function Wiki() {
  const { currentUser } = useAuth();
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState<Division | 'all'>('all');
  const [type, setType] = useState<typeof TYPES[number]['id']>('all');

  // Start from the division the student already picked elsewhere
  useEffect(() => {
    const saved = currentUser ? readSavedDivision(currentUser.uid) : null;
    if (saved) setDivision(saved);
  }, [currentUser]);

  const q = query.trim().toLowerCase();
  const visible = EVENTS
    .filter(e => e.wikiId)
    .filter(e => division === 'all' || e.divisions.includes(division))
    .filter(e => type === 'all' || (type === 'build') === (e.kind === 'Build'))
    .filter(e => !q || `${e.name} ${BLURBS[e.wikiId!] ?? ''}`.toLowerCase().includes(q));

  return (
    <div className="wiki-home ui-page">
      <PageHead icon={BookOpen} title="Event wiki">
        One guide for every event. Highlight a passage, add a note, or turn a guide into a cheat sheet.
      </PageHead>
      <div className="wiki-home-controls">
        <label className="ui-search wiki-home-search">
          <Search size={16} />
          <input className="ui-input" placeholder="Search guides" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search the guides" />
        </label>
        <div className="ui-segment" role="group" aria-label="Division">
          <button className={division === 'B' ? 'is-active' : ''} aria-pressed={division === 'B'} onClick={() => setDivision('B')} title="Middle school">Division B</button>
          <button className={division === 'C' ? 'is-active' : ''} aria-pressed={division === 'C'} onClick={() => setDivision('C')} title="High school">Division C</button>
          <button className={division === 'all' ? 'is-active' : ''} aria-pressed={division === 'all'} onClick={() => setDivision('all')}>Both</button>
        </div>
        <div className="wiki-home-filters">
          {TYPES.map(t => (
            <button key={t.id} className={`ui-chip${type === t.id ? ' is-active' : ''}`} aria-pressed={type === t.id} onClick={() => setType(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>

      <div className="ev-grid">
        {visible.map(e => {
          const n = GUIDE_COUNTS[e.wikiId!];
          return (
            <EventCard
              key={e.name}
              event={e}
              to={`/wiki/${e.wikiId}`}
              dimmed={!n}
              meta={<><span className="wiki-card-div"><GraduationCap size={14} /> {divisionLabel(e.divisions)}</span>{n ? `${minutes(n.words)} min · ${n.cards} cards` : 'Guide on the way'}</>}
              action="Read"
            />
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="ui-empty"><Bunsen size={72} mood="think" /><p>No guides match {q ? `“${query}”` : 'those filters'}.</p></div>
      )}
    </div>
  );
}
