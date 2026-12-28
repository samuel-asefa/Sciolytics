import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, Heart, Infinity as InfinityIcon, Handshake, BookOpen, Layers, Minus, Plus, CircleHelp, Zap, Mountain } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { questionService } from '../services/questionService';
import { firestoreService } from '../services/firestoreService';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { EVENTS, CATEGORY_SHORT, divisionLabel, eventMeta, type EventCategory } from '../lib/events';
import EventCard from '../components/EventCard';
import EventArt from '../components/EventArt';
import Bunsen from '../components/Bunsen';
import { PageHead } from '../components/PageHead';
import type { Question } from '../data/questionBank';
import type { BankRow } from '../data/bank';
import { readSavedDivision, resolveDivision, saveDivision, type DivisionSource } from '../lib/division';
import './Practice.css';

type QType = 'mcq' | 'mcq-frq' | 'frq';
type Div = 'b' | 'both' | 'c';
type Diff = 'All' | 'Easy' | 'Medium' | 'Hard';

const COUNT_PRESETS = [5, 10, 20, 40];
const TIME_PRESETS = [5, 10, 25, 50];

export default function Practice() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { currentUser } = useAuth();
  const uid = currentUser?.uid ?? '';

  const [loadingQuestions, setLoadingQuestions] = useState(true);
  /** The picked event's questions, needed only to leave out the ones already answered */
  const [loaded, setLoaded] = useState<{ event: string; questions: Question[] } | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(location.state?.selectedEvent || null);
  const [numQuestions, setNumQuestions] = useState(10);
  const [timeLimit, setTimeLimit] = useState(10);
  const [questionType, setQuestionType] = useState<QType>('mcq-frq');
  // Start from the remembered division (no flash), then refine from profile/teams/grad year
  const [division, setDivision] = useState<Div>(() => {
    const saved = uid ? readSavedDivision(uid) : null;
    return saved ? (saved.toLowerCase() as Div) : 'both';
  });
  const [divisionSource, setDivisionSource] = useState<DivisionSource | null>(() => (uid && readSavedDivision(uid) ? 'saved' : null));
  const [divisionTouched, setDivisionTouched] = useState(false);
  const [difficulty, setDifficulty] = useState<Diff>('All');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>(location.state?.selectedSubtopic || 'All Subtopics');
  const configRef = useRef<HTMLElement>(null);
  const [unansweredOnly, setUnansweredOnly] = useState(false);
  const [category, setCategory] = useState<EventCategory | 'All' | 'Favorites'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    questionService.initialize().then(() => setLoadingQuestions(false));
  }, []);

  useEffect(() => {
    if (!uid) return;
    firestoreService.getProgress(uid)
      .then(prog => setFavorites(prog.favorites ?? []))
      .catch(() => setFavorites(questionService.getProgress().favorites));
    firestoreService.getAnsweredQuestionIds(uid).then(setAnsweredIds).catch(console.error);
  }, [uid]);

  useEffect(() => {
    if (!location.state?.selectedEvent) return;
    setSelectedEvent(location.state.selectedEvent);
    setSelectedSubtopic(location.state.selectedSubtopic || 'All Subtopics');
  }, [location.state]);

  useEffect(() => {
    if (!uid) return;
    let cancelled = false;
    resolveDivision(uid).then(guess => {
      if (cancelled || !guess || divisionTouched) return;
      setDivision(guess.division.toLowerCase() as Div);
      setDivisionSource(guess.source);
    });
    return () => { cancelled = true; };
    // only on load; a manual pick wins afterwards
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  const chooseDivision = (d: Div) => {
    setDivisionTouched(true);
    setDivision(d);
    if (d === 'both' || !uid) return;
    setDivisionSource('saved');
    saveDivision(uid, d.toUpperCase() as 'B' | 'C').catch(err => console.warn('Could not save division:', err));
  };

  useEffect(() => {
    if (!selectedEvent) return;
    let alive = true;
    questionService.loadEvent(selectedEvent)
      .then(questions => { if (alive) setLoaded({ event: selectedEvent, questions }); })
      .catch(console.error); // the counts still show, and starting a test tries again
    return () => { alive = false; };
  }, [selectedEvent]);

  /** How many questions each event has of each kind. No questions are loaded for this. */
  const rows = useMemo<Record<string, BankRow[]>>(
    () => (loadingQuestions ? {} : Object.fromEntries(EVENTS.map(e => [e.name, questionService.rows(e.name)]))),
    [loadingQuestions]
  );

  /** Answered questions by event, so "Only unanswered" can count every card without loading its questions */
  const answeredByEvent = useMemo(() => {
    const map: Record<string, number> = {};
    if (!loadingQuestions) answeredIds.forEach(id => { const e = questionService.eventOfId(id); if (e) map[e] = (map[e] ?? 0) + 1; });
    return map;
  }, [answeredIds, loadingQuestions]);

  type Kind = { subtopic: string; division: Question['division']; type: Question['type']; difficulty: Question['difficulty'] };
  const passes = (q: Kind, subtopic = selectedSubtopic, level: Diff = difficulty) =>
    (subtopic === 'All Subtopics' || q.subtopic === subtopic)
    && (division === 'both' || q.division === 'Both' || q.division === division.toUpperCase())
    && (level === 'All' || q.difficulty === level)
    && (questionType === 'mcq-frq' || q.type === (questionType === 'mcq' ? 'MCQ' : 'FRQ'));

  const count = (event: string, subtopic?: string, level?: Diff) => {
    if (unansweredOnly && loaded?.event === event) return loaded.questions.filter(q => !answeredIds.has(q.id) && passes(q, subtopic, level)).length;
    return (rows[event] ?? []).reduce((n, [sub, div, type, diff, many]) => (passes({ subtopic: sub, division: div, type, difficulty: diff }, subtopic, level) ? n + many : n), 0);
  };

  const totals = useMemo(() => Object.fromEntries(Object.entries(rows).map(([e, r]) => [e, r.reduce((n, x) => n + x[4], 0)])), [rows]);

  const eventCounts = useMemo(() => Object.fromEntries(EVENTS.map(e => {
    const n = count(e.name, 'All Subtopics');
    // Exact for the picked event. The rest take away every answered question, so they show the fewest that could be left.
    return [e.name, unansweredOnly && loaded?.event !== e.name ? Math.max(0, n - (answeredByEvent[e.name] ?? 0)) : n];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  })) as Record<string, number>, [rows, division, difficulty, questionType, unansweredOnly, answeredIds, answeredByEvent, loaded]);

  const availableSubtopics = useMemo(() => [...new Set((selectedEvent ? rows[selectedEvent] ?? [] : []).map(r => r[0]))].sort(), [rows, selectedEvent]);
  const availableCount = selectedEvent ? count(selectedEvent) : 0;
  const hardCount = selectedEvent ? count(selectedEvent, selectedSubtopic, 'Hard') : 0;

  const effectiveCount = Math.max(1, Math.min(numQuestions, availableCount || numQuestions));

  if (loadingQuestions) return <PageLoadingScreen loading label="Loading question bank" />;

  const toggleFavorite = async (eventName: string) => {
    const was = favorites.includes(eventName);
    setFavorites(f => (was ? f.filter(x => x !== eventName) : [...f, eventName]));
    try {
      if (uid) await firestoreService.toggleFavorite(uid, eventName);
      else questionService.toggleFavorite(eventName);
      toast(was ? `Removed ${eventName} from your events` : `Added ${eventName} to your events`);
    } catch {
      setFavorites(f => (was ? [...f, eventName] : f.filter(x => x !== eventName)));
      toast('Could not update favorites', 'error');
    }
  };

  const filteredEvents = EVENTS
    .filter(e => {
      if (!e.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      // Hide the other division's events, unless one is hearted or already picked
      if (division !== 'both' && !e.divisions.includes(division.toUpperCase() as 'B' | 'C') && !favorites.includes(e.name) && e.name !== selectedEvent) return false;
      if (category === 'Favorites') return favorites.includes(e.name);
      if (category !== 'All') return e.category === category;
      return true;
    })
    .sort((a, b) => {
      const af = favorites.includes(a.name), bf = favorites.includes(b.name);
      if (af !== bf) return af ? -1 : 1;
      return 0;
    });

  const buildFilter = (unlimited = false, hardOnly = false) => ({
    event: selectedEvent!,
    subtopic: selectedSubtopic !== 'All Subtopics' ? selectedSubtopic : undefined,
    division: division === 'both' ? 'Both' : (division.toUpperCase() as 'B' | 'C'),
    type: questionType === 'mcq' ? 'MCQ' as const : questionType === 'frq' ? 'FRQ' as const : 'All' as const,
    difficulty: hardOnly ? 'Hard' as const : difficulty !== 'All' ? difficulty : undefined,
    ...(unlimited ? {} : { limit: effectiveCount }),
  });

  const ensureReady = () => {
    if (!selectedEvent) { toast('Pick an event first', 'info'); return false; }
    if (availableCount === 0) { toast('No questions match these filters. Try loosening them.', 'error'); return false; }
    return true;
  };

  const persistFilters = (unlimited: boolean, hardOnly = false) => {
    sessionStorage.setItem('testConfig', JSON.stringify(buildFilter(unlimited, hardOnly)));
    sessionStorage.setItem('unansweredOnly', String(unansweredOnly));
    if (unansweredOnly) sessionStorage.setItem('answeredIds', JSON.stringify([...answeredIds]));
    else sessionStorage.removeItem('answeredIds');
  };

  const handleGenerateTest = () => {
    if (!ensureReady()) return;
    persistFilters(false);
    sessionStorage.setItem('timeLimit', String(timeLimit));
    sessionStorage.removeItem('unlimitedMode');
    navigate('/practice/test');
  };

  const handleUnlimited = () => {
    if (!ensureReady()) return;
    persistFilters(true);
    sessionStorage.setItem('unlimitedMode', 'true');
    navigate('/practice/test');
  };

  // Hard questions only, no clock
  const handleChallenge = () => {
    if (!selectedEvent) { toast('Pick an event first', 'info'); return; }
    if (hardCount === 0) { toast('No hard questions match these filters', 'info'); return; }
    persistFilters(true, true);
    sessionStorage.setItem('unlimitedMode', 'true');
    navigate('/practice/test');
  };

  const pickEvent = (name: string) => {
    setSelectedEvent(name);
    setSelectedSubtopic('All Subtopics');
    // on one-column layouts the options sit below every card, so bring them up
    if (window.matchMedia('(max-width: 1180px)').matches) setTimeout(() => configRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const handlePartner = () => {
    if (!ensureReady()) return;
    navigate('/partner', { state: { filter: buildFilter(false), timeLimit } });
  };

  const meta = selectedEvent ? eventMeta(selectedEvent) : null;
  const inBank = selectedEvent ? totals[selectedEvent] ?? 0 : 0;
  const otherDivision = division === 'both' || !selectedEvent ? 0 : inBank - (rows[selectedEvent] ?? []).reduce((n, r) => (r[1] === 'Both' || r[1] === division.toUpperCase() ? n + r[4] : n), 0);
  const categories = Object.keys(CATEGORY_SHORT) as EventCategory[];

  return (
    <div className="practice ui-page">
      <PageHead
        icon={CircleHelp}
        title="Question bank"
        actions={
          <div className="practice-div">
            <div className="ui-segment" role="group" aria-label="Division">
              <button className={division === 'b' ? 'is-active' : ''} onClick={() => chooseDivision('b')} title="Middle school">Division B</button>
              <button className={division === 'c' ? 'is-active' : ''} onClick={() => chooseDivision('c')} title="High school">Division C</button>
              <button className={division === 'both' ? 'is-active' : ''} onClick={() => chooseDivision('both')}>Both</button>
            </div>
            <span className="practice-div-hint">
              {division === 'both'
                ? (divisionSource ? 'Showing both divisions for now' : 'Pick yours and we’ll remember it')
                : divisionSource === 'team' ? 'Set from your team'
                : divisionSource === 'gradYear' ? 'Set from your graduation year'
                : 'Your division, change it anytime'}
            </span>
          </div>
        }
      >
        {questionService.total().toLocaleString()} questions, from past tournaments and written by us. Pick an event, set the filters and start.
      </PageHead>

      <div className="practice-grid">
        {/* Events */}
        <section className="practice-events">
          <div className="practice-toolbar">
            <label className="ui-search practice-search">
              <Search size={16} />
              <input className="ui-input" placeholder="Search events" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} aria-label="Search events" />
            </label>
            <div className="practice-cats">
              <button className={`ui-chip${category === 'All' ? ' is-active' : ''}`} onClick={() => setCategory('All')}>All</button>
              <button className={`ui-chip${category === 'Favorites' ? ' is-active' : ''}`} onClick={() => setCategory('Favorites')}>
                <Heart size={12} /> Mine {favorites.length > 0 && <span className="ui-tnum">{favorites.length}</span>}
              </button>
              {categories.map(c => (
                <button key={c} className={`ui-chip${category === c ? ' is-active' : ''}`} onClick={() => setCategory(c)}>{CATEGORY_SHORT[c]}</button>
              ))}
            </div>
          </div>

          <div className="ev-grid practice-cards">
            {filteredEvents.map(e => {
              const isFav = favorites.includes(e.name);
              const n = eventCounts[e.name] ?? 0;
              return (
                <EventCard
                  key={e.name}
                  event={e}
                  selected={selectedEvent === e.name}
                  dimmed={n === 0}
                  meta={n ? `${n.toLocaleString()} question${n === 1 ? '' : 's'}` : totals[e.name] ? 'None match your filters' : 'Guide and flashcards'}
                  onClick={() => pickEvent(e.name)}
                  corner={
                    <button
                      className={`ev-round${isFav ? ' is-on' : ''}`}
                      aria-label={isFav ? `Remove ${e.name} from my events` : `Add ${e.name} to my events`}
                      aria-pressed={isFav}
                      onClick={ev => { ev.stopPropagation(); toggleFavorite(e.name); }}
                    >
                      <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  }
                />
              );
            })}
            {filteredEvents.length === 0 && (
              <div className="ui-empty" style={{ gridColumn: '1 / -1' }}>
                <Bunsen size={72} mood="think" />
                <p>{category === 'Favorites' ? 'No events of your own yet. Tap the heart on any card.' : 'No events match your search.'}</p>
              </div>
            )}
          </div>
        </section>

        {/* Config */}
        <aside className="practice-config" ref={configRef}>
          {meta ? (
            <div className="config-event" style={{ ['--ev' as string]: meta.color }}>
              <EventArt slug={meta.slug} />
              <span className="config-event-name">{meta.name}</span>
              <span className="config-event-meta">{CATEGORY_SHORT[meta.category]} · {divisionLabel(meta.divisions)}</span>
              <div className="config-event-links">
                {meta.wikiId && <Link to={`/wiki/${meta.wikiId}`}><BookOpen size={14} /> Guide</Link>}
                {meta.wikiId && <Link to={`/flashcards/${meta.slug}`}><Layers size={14} /> Flashcards</Link>}
              </div>
            </div>
          ) : (
            <div className="config-placeholder">
              <Bunsen size={56} mood="wow" />
              <span><b>Pick an event</b>Then choose how you want to practice it.</span>
            </div>
          )}

          {meta && availableCount === 0 && (
            <div className="config-none">
              {inBank === 0 ? (
                <p><b>No questions for {meta.name} yet.</b> The guide and its flashcards cover the whole event in the meantime.</p>
              ) : otherDivision > 0 && otherDivision === inBank ? (
                <><p><b>No Division {division.toUpperCase()} questions for {meta.name} yet.</b> There {otherDivision === 1 ? 'is 1' : `are ${otherDivision}`} from the other division. Much of the science is the same, but some will go further than your rules do.</p>
                  <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => setDivision('both')}>Show both divisions</button></>
              ) : (
                <p><b>Nothing matches these filters.</b> Try another subtopic, difficulty or question type.</p>
              )}
            </div>
          )}

          <div className="config-body">
            <div className="config-field">
              <div className="config-label-row">
                <span className="ui-label">Questions</span>
                {selectedEvent && <span className="config-hint ui-tnum">{availableCount.toLocaleString()} available</span>}
              </div>
              <div className="config-stepper-row">
                <div className="stepper">
                  <button aria-label="Fewer" onClick={() => setNumQuestions(n => Math.max(1, n - 1))}><Minus size={16} /></button>
                  <input
                    type="number"
                    min={1}
                    value={numQuestions}
                    onChange={e => setNumQuestions(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    aria-label="Number of questions"
                  />
                  <button aria-label="More" onClick={() => setNumQuestions(n => n + 1)}><Plus size={16} /></button>
                </div>
                <div className="preset-row">
                  {COUNT_PRESETS.map(p => (
                    <button key={p} className={`preset${numQuestions === p ? ' is-active' : ''}`} onClick={() => setNumQuestions(p)}>{p}</button>
                  ))}
                </div>
              </div>
              {selectedEvent && numQuestions > availableCount && availableCount > 0 && (
                <span className="config-warn">Only {availableCount} match. The test will use all of them.</span>
              )}
            </div>

            <div className="config-field">
              <span className="ui-label">Minutes</span>
              <div className="config-stepper-row">
                <div className="stepper">
                  <button aria-label="Less time" onClick={() => setTimeLimit(t => Math.max(1, t - 1))}><Minus size={16} /></button>
                  <input type="number" min={1} value={timeLimit} onChange={e => setTimeLimit(Math.max(1, parseInt(e.target.value, 10) || 1))} aria-label="Time limit in minutes" />
                  <button aria-label="More time" onClick={() => setTimeLimit(t => t + 1)}><Plus size={16} /></button>
                </div>
                <div className="preset-row">
                  {TIME_PRESETS.map(p => (
                    <button key={p} className={`preset${timeLimit === p ? ' is-active' : ''}`} onClick={() => setTimeLimit(p)}>{p}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="config-field">
              <span className="ui-label">Question type</span>
              <div className="ui-segment config-segment">
                <button className={questionType === 'mcq' ? 'is-active' : ''} onClick={() => setQuestionType('mcq')}>Multiple choice</button>
                <button className={questionType === 'mcq-frq' ? 'is-active' : ''} onClick={() => setQuestionType('mcq-frq')}>Mixed</button>
                <button className={questionType === 'frq' ? 'is-active' : ''} onClick={() => setQuestionType('frq')}>Free response</button>
              </div>
            </div>

            <div className="config-field">
              <span className="ui-label">Difficulty</span>
              <div className="ui-segment config-segment">
                {(['All', 'Easy', 'Medium', 'Hard'] as Diff[]).map(d => (
                  <button key={d} className={difficulty === d ? 'is-active' : ''} onClick={() => setDifficulty(d)}>{d}</button>
                ))}
              </div>
            </div>

            <div className="config-field">
              <label className="ui-label" htmlFor="subtopic">Subtopic</label>
              <select id="subtopic" className="ui-input" value={selectedSubtopic} onChange={e => setSelectedSubtopic(e.target.value)} disabled={!selectedEvent}>
                <option>All Subtopics</option>
                {availableSubtopics.map(s => (
                  <option key={s} value={s}>{s} ({count(selectedEvent!, s)})</option>
                ))}
              </select>
            </div>

            <label className="toggle-row">
              <span>
                <span className="toggle-title">Only unanswered</span>
                <span className="toggle-desc">Skip questions you’ve already seen</span>
              </span>
              <input type="checkbox" className="ui-switch" checked={unansweredOnly} onChange={e => setUnansweredOnly(e.target.checked)} />
            </label>
          </div>

          <div className="config-actions-v2">
            <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={handleGenerateTest} disabled={!selectedEvent || availableCount === 0}>
              {selectedEvent && availableCount > 0 ? `Start ${effectiveCount} question${effectiveCount === 1 ? '' : 's'}` : 'Start'}
            </button>
            <div className="config-modes">
              <button onClick={handleUnlimited} disabled={!selectedEvent || availableCount === 0}><InfinityIcon size={18} /><b>Endless</b><span>No clock</span></button>
              <button onClick={handleChallenge} disabled={!selectedEvent || hardCount === 0}><Mountain size={18} /><b>Challenge</b><span>{selectedEvent ? `${hardCount} hard` : 'Hard only'}</span></button>
              <button onClick={() => navigate('/rush', { state: { event: selectedEvent } })} disabled={!selectedEvent || (totals[selectedEvent] ?? 0) < 5}><Zap size={18} /><b>Rush</b><span>90 seconds</span></button>
              <button onClick={handlePartner} disabled={!selectedEvent || availableCount === 0}><Handshake size={18} /><b>Partner</b><span>Share a sheet</span></button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
