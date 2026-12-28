import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Layers, Search } from 'lucide-react';
import Bunsen from '../components/Bunsen';
import { useAuth } from '../contexts/AuthContext';
import { useUserData } from '../contexts/UserDataContext';
import { questionService } from '../services/questionService';
import { studyService, type CardState } from '../services/studyService';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { PageHead } from '../components/PageHead';
import EventCard from '../components/EventCard';
import Sticker from '../components/Sticker';
import { EVENTS } from '../lib/events';
import { loadDecksFor } from '../data/guides';
import { GUIDE_COUNTS } from '../data/guides/counts';
import { isConceptId, type ConceptCard } from '../lib/guideFormat';
import './Flashcards.css';

interface DeckStats { total: number; terms: number; questions: number; due: number; mastered: number; seen: number }

export default function Flashcards() {
  const { currentUser } = useAuth();
  const { summary } = useUserData();
  const [ready, setReady] = useState(false);
  const [cards, setCards] = useState<Record<string, CardState>>({});
  /** Concept decks this student has opened; the rest only need their card count */
  const [started, setStarted] = useState<Record<string, ConceptCard[]>>({});
  const [query, setQuery] = useState('');
  const [mineOnly, setMineOnly] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    Promise.all([questionService.initialize(), studyService.getCards(currentUser.uid)])
      .then(async ([, c]) => { setCards(c); setStarted(await loadDecksFor(Object.keys(c))); })
      .finally(() => setReady(true));
  }, [currentUser]);

  const { decks, totals, mistakes } = useMemo(() => {
    const now = Date.now();
    const decks: Record<string, DeckStats> = {};
    let mistakes = 0;
    const count = (d: DeckStats, id: string) => {
      const s = cards[id];
      if (!s || s.reviews === 0) { if (s?.missed) { d.due += 1; mistakes += 1; } return; }
      d.seen += 1;
      if (s.due <= now) d.due += 1;
      if (s.box >= 4) d.mastered += 1;
      if (s.missed || s.lapses > 0) mistakes += 1;
    };
    for (const e of EVENTS) {
      const terms = GUIDE_COUNTS[e.wikiId ?? '']?.cards ?? 0;
      const questions = ready ? questionService.rows(e.name).reduce((n, r) => n + r[4], 0) : 0;
      const d = decks[e.name] = { total: terms + questions, terms, questions, due: 0, mastered: 0, seen: 0 };
      started[e.wikiId ?? '']?.forEach(c => count(d, c.id));
    }
    // Question cards the student has met. Their event is in the id, so no questions are loaded here.
    if (ready) for (const id of Object.keys(cards)) {
      const d = isConceptId(id) ? undefined : decks[questionService.eventOfId(id) ?? ''];
      if (d) count(d, id);
    }
    const totals = Object.values(decks).reduce(
      (a, d) => ({ due: a.due + d.due, mastered: a.mastered + d.mastered, seen: a.seen + d.seen }),
      { due: 0, mastered: 0, seen: 0 }
    );
    return { decks, totals, mistakes };
  }, [cards, ready, started]);

  if (!ready) return <PageLoadingScreen loading label="Shuffling decks" />;

  const favorites = summary?.favorites ?? [];
  const visible = EVENTS
    .filter(e => (decks[e.name]?.total ?? 0) >= 5)
    .filter(e => e.name.toLowerCase().includes(query.toLowerCase()))
    .filter(e => !mineOnly || favorites.includes(e.name))
    .sort((a, b) => {
      const af = favorites.includes(a.name), bf = favorites.includes(b.name);
      if (af !== bf) return af ? -1 : 1;
      return (decks[b.name]?.due ?? 0) - (decks[a.name]?.due ?? 0);
    });

  return (
    <div className="ui-page flash-home">
      <PageHead icon={Layers} title="Flashcards">Key terms from every guide, plus every question in the bank. The cards you miss come back sooner.</PageHead>

      <section className="flash-hero">
        <Link to="/flashcards/due" className="flash-hero-main">
          <span className="flash-hero-text">
            <b className="ui-tnum">{totals.due}</b>
            <span>{totals.due ? `card${totals.due === 1 ? '' : 's'} due for review` : 'cards due. You’re all caught up'}</span>
          </span>
          {totals.due > 0 && <span className="ui-btn ui-btn-white ui-btn-lg">Review now</span>}
          <span className="flash-fan" aria-hidden="true"><i /><i /><i><Bunsen size={74} shadow={false} mood={totals.due ? 'happy' : 'sleep'} /></i></span>
        </Link>
        <Link to="/flashcards/mistakes" className="flash-mistakes">
          <Sticker name="notes" size={58} />
          <span><b className="ui-tnum">{mistakes}</b><span>in your mistakes deck</span></span>
        </Link>
        <div className="flash-count"><span><b className="ui-tnum">{totals.mastered}</b>mastered</span><span><b className="ui-tnum">{totals.seen}</b>studied</span></div>
      </section>

      <div className="flash-toolbar">
        <label className="ui-search" style={{ flex: 1, maxWidth: 340 }}>
          <Search size={16} />
          <input className="ui-input" placeholder="Search decks" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
        <button className={`ui-chip${mineOnly ? ' is-active' : ''}`} onClick={() => setMineOnly(m => !m)}>
          <Heart size={12} /> My events
        </button>
      </div>

      <div className="ev-grid">
        {visible.map(e => {
          const d = decks[e.name];
          return (
            <EventCard
              key={e.name}
              event={e}
              to={`/flashcards/${e.slug}`}
              meta={d.terms && d.questions >= 5 ? <>{d.terms} key terms<br />{d.questions.toLocaleString()} questions</> : `${d.total} cards`}
              action={d.due > 0 ? `${d.due} due` : d.seen ? 'Study' : 'Start'}
              progress={d.seen ? Math.round((d.mastered / d.total) * 100) : undefined}
            />
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="ui-empty">
          <Bunsen size={64} mood="think" />
          <p>{mineOnly ? 'None of your favorite events have a deck yet.' : 'No decks match that search.'}</p>
        </div>
      )}
    </div>
  );
}
