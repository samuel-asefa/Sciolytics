import { useState } from 'react';
import { BookOpen, Microscope, Search, Wrench } from 'lucide-react';
import { wikiData } from '../data/wikiData';
import { eventMeta } from '../lib/events';
import { PageHead } from '../components/PageHead';
import EventCard from '../components/EventCard';
import Bunsen from '../components/Bunsen';
import './Wiki.css';

const CATEGORIES = ['All', 'Study', 'Engineering', 'Hybrid'] as const;

const categoryIcon = {
  Study: <BookOpen size={16} />,
  Engineering: <Wrench size={16} />,
  Hybrid: <Microscope size={16} />,
};

export default function Wiki() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<typeof CATEGORIES[number]>('All');

  const all = Object.values(wikiData).sort((a, b) => {
    const d = b.subtopics.length - a.subtopics.length;
    return d !== 0 ? Math.sign(d) : a.name.localeCompare(b.name);
  });

  const visible = all.filter(ev => {
    const q = query.toLowerCase();
    const matchesSearch = ev.name.toLowerCase().includes(q) || ev.description.toLowerCase().includes(q);
    const matchesCat = filter === 'All' || ev.infobox?.type === filter;
    return matchesSearch && matchesCat;
  });

  const written = all.filter(e => e.subtopics.length > 0).length;

  return (
    <div className="wiki-home ui-page">
      <PageHead icon={BookOpen} title="Event wiki">
        {written} of {all.length} event pages are written so far. Highlight a passage, add a note, or turn a page into a cheat sheet.
      </PageHead>
      <div className="wiki-home-controls">
        <label className="ui-search wiki-home-search">
          <Search size={16} />
          <input className="ui-input" placeholder="Search events" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search the wiki" />
        </label>
        <div className="wiki-home-filters">
          {CATEGORIES.map(cat => (
            <button key={cat} className={`ui-chip${filter === cat ? ' is-active' : ''}`} aria-pressed={filter === cat} onClick={() => setFilter(cat)}>
              {cat !== 'All' && categoryIcon[cat]}
              {cat === 'All' ? 'All events' : cat === 'Engineering' ? 'Build' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="ev-grid">
        {visible.map(event => {
          const n = event.subtopics.length;
          return (
            <EventCard
              key={event.id}
              event={{ ...eventMeta(event.name), name: event.name }}
              to={`/wiki/${event.id}`}
              dimmed={n === 0}
              meta={n ? `${n} section${n === 1 ? '' : 's'}` : 'Outline only'}
              action="Read"
            />
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="ui-empty"><Bunsen size={72} mood="think" /><p>No events match “{query}”.</p></div>
      )}
    </div>
  );
}
