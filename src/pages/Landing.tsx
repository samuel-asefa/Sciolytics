import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, CalendarCheck, ChartColumn, Handshake } from 'lucide-react';
import { EVENTS, MIN_QUESTIONS, eventMeta } from '../lib/events';
import { GUIDE_COUNTS } from '../data/guides/counts';
import { useGoogleSignIn } from '../lib/useGoogleSignIn';
import type { Question } from '../data/questionBank';
import BackgroundRenderer from '../components/BackgroundRenderer';
import Bunsen, { Buddy } from '../components/Bunsen';
import CommandPalette from '../components/CommandPalette';
import EventCard from '../components/EventCard';
import GoogleG from '../components/GoogleG';
import PublicFooter from '../components/PublicFooter';
import PublicNav from '../components/PublicNav';
import Scene from '../components/Scene';
import { Underline } from '../components/Scribble';
import Sticker, { type StickerName } from '../components/Sticker';
import HeroExam from './landing/HeroExam';
import { BANK_SIZE, useSamples } from './landing/bank';
import { sourceOf } from '../lib/questionText';
import QuestionText from '../components/QuestionText';
import {
  BankMock, CalendarMock, CountdownMock, FrqMock, PaceMock, PartnerMock, RosterMock, RushMock,
  StepEvents, StepFix, StepPractice, TopicsMock, TrendMock, WeekMock,
} from './landing/Mocks';
import './Landing.css';

// ─── Copy ─────────────────────────────────────────────────────────────────────

const NOTES: { text: string; who: string; role: string; face: ReactNode }[] = [
  { text: 'Past questions name the tournament they came from. The ones we wrote ourselves say that too.', who: 'Bunsen', role: 'Lab mascot', face: <Bunsen size={52} shadow={false} /> },
  { text: 'Miss a question once and it turns into a flashcard. It keeps coming back until you stop missing it.', who: 'Beaker', role: 'In charge of review', face: <Buddy kind="beaker" size={52} shadow={false} mood="cheer" /> },
  { text: 'It is free for the whole team, from the captain who runs eight events to the sixth grader who just joined.', who: 'Quartz', role: 'Treasurer, budget of $0', face: <Buddy kind="quartz" size={52} shadow={false} /> },
];

const SCHOOLS: [string, string][] = [['mit', 'MIT'], ['stanford', 'Stanford'], ['harvard', 'Harvard'], ['princeton', 'Princeton'], ['yale', 'Yale'], ['columbia', 'Columbia'], ['penn', 'Penn'], ['cornell', 'Cornell'], ['berkeley', 'UC Berkeley'], ['cmu', 'Carnegie Mellon']];

const EXTRAS: { sticker: StickerName; title: string; text: string }[] = [
  { sticker: 'cards', title: 'Flashcards', text: 'Spaced repetition on the questions you miss' },
  { sticker: 'wiki', title: 'Event wiki', text: 'Notes you can highlight and annotate' },
  { sticker: 'rush', title: 'Question Rush', text: 'Ninety seconds, three stars, no mercy' },
  { sticker: 'atom', title: 'Levels', text: 'Climb the periodic table, one element at a time' },
  { sticker: 'trophy', title: 'Leaderboards', text: 'Race your team each week and send them duels' },
  { sticker: 'build', title: 'Build tools', text: 'Score a run and see where the points went' },
  { sticker: 'tutor', title: 'Ask Bunsen', text: 'A tutor that has read the question you’re on' },
  { sticker: 'notes', title: 'Cheat sheets', text: 'A live meter for one page, front and back' },
  { sticker: 'rules', title: '2027 rules', text: 'Every event in plain words, with 3D models' },
  { sticker: 'builder', title: 'Test builder', text: 'Turn your own notes into a practice test' },
  { sticker: 'team', title: 'Team HQ', text: 'Rosters, conflict blocks and assignments' },
  { sticker: 'medal', title: 'Community tests', text: 'Take and rate tests other teams wrote' },
];

const FAQS: { q: string; a: ReactNode }[] = [
  { q: 'Is Sciolytics really free?', a: 'Yes. Practice, analytics, flashcards, cheat sheets, partner mode, teams and the wiki are all free. Sign in with Google and you can start right away.' },
  { q: 'Where do the questions come from?', a: 'Most are our own, marked “Sciolytics original”. The rest come from past invitational tests, Scioly.org Summer Study Session exams and practice tests, each tagged with its source and year where known. Community members publish tests too, and admins review them before anything joins the official bank.' },
  { q: 'How is AI used?', a: 'Multiple choice is graded exactly, with no AI. AI grades free-response answers against the official key, answers follow-up questions when you ask Bunsen, turns your notes into practice questions, and helps edit questions in the test builder. The official key is always shown next to AI feedback.' },
  { q: 'Does it cover Division B and Division C?', a: 'Both. Practice opens on your own division, taken from your team or graduation year, and you can filter by difficulty, subtopic and question type, or only questions you haven’t seen.' },
  { q: 'Can my whole team use it?', a: 'Yes. Captains and coaches get a team with a join code, team chat with a channel for every event, rosters by conflict block, assignments with due dates, roles and a shared calendar.' },
  { q: 'Is this an official Science Olympiad product?', a: 'No. Sciolytics is an independent, student-built project and is not affiliated with or endorsed by Science Olympiad, Inc. Always check the official rules manual for your season.' },
];

// ─── Pieces ───────────────────────────────────────────────────────────────────

function NoteCarousel() {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + NOTES.length) % NOTES.length);
  return (
    <section className="lp-sky" aria-label="Notes from the lab" aria-roledescription="carousel">
      <Scene variant="clouds" className="lp-sky-scene" />
      <div className="lp-sky-rays" />
      <div className="lp-sky-inner">
        <button className="lp-round" onClick={() => go(i - 1)} aria-label="Previous note"><ChevronLeft size={20} /></button>
        <figure key={i} className="lp-note" aria-live="polite">
          <blockquote>{NOTES[i].text}</blockquote>
          <figcaption><span className="lp-note-face">{NOTES[i].face}</span><span><b>{NOTES[i].who}</b>{NOTES[i].role}</span></figcaption>
        </figure>
        <button className="lp-round" onClick={() => go(i + 1)} aria-label="Next note"><ChevronRight size={20} /></button>
      </div>
      <div className="lp-dots">{NOTES.map((n, k) => <button key={n.who} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Note ${k + 1}`} />)}</div>
    </section>
  );
}

function Feature({ id, icon, tone, label, title, text, cta, onCta, children }: { id?: string; icon: ReactNode; tone: string; label: string; title: string; text: string; cta: string; onCta: () => void; children: ReactNode }) {
  return (
    <section className="lp-feature" id={id}>
      <div className="lp-feature-label"><span style={{ background: tone }}>{icon}</span>{label}</div>
      <div className="lp-feature-head">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={onCta}>{cta}</button>
        </div>
      </div>
      {children}
    </section>
  );
}

function Tile({ title, text, className = '', children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <article className={`ui-tray lp-tile ${className}`}>
      <div className="ui-tray-well">{children}</div>
      <div className="ui-tray-text"><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

function Coverflow() {
  const [i, setI] = useState(3);
  const [hold, setHold] = useState(false);
  const n = EXTRAS.length;
  useEffect(() => {
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden) setI(v => (v + 1) % n); }, 2600);
    return () => clearInterval(t);
  }, [hold, n]);
  return (
    <div className="lp-flow" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="lp-flow-track">
        {EXTRAS.map((e, k) => {
          let d = (k - i + n) % n;
          if (d > n / 2) d -= n;
          const a = Math.abs(d);
          return (
            <button
              key={e.title}
              className="lp-flow-item"
              style={{ transform: `translateX(calc(${d} * var(--flow-gap))) scale(${1 - a * 0.16})`, opacity: a > 3 ? 0 : 1 - a * 0.22, zIndex: 10 - a, pointerEvents: a > 3 ? 'none' : undefined }}
              onClick={() => setI(k)}
              aria-label={e.title}
              tabIndex={a > 3 ? -1 : 0}
            >
              <Sticker name={e.sticker} size={168} />
            </button>
          );
        })}
      </div>
      <div className="lp-flow-caption" aria-live="off">
        <span className="lp-flow-pill">{EXTRAS[i].title}</span>
        <p>{EXTRAS[i].text}</p>
      </div>
    </div>
  );
}

function WallCard({ q }: { q: Question }) {
  const [open, setOpen] = useState(false);
  const m = eventMeta(q.event);
  return (
    <article className="lp-wall-card" style={{ ['--ev' as string]: m.color }}>
      <header><span className="ev-glyph"><m.icon size={18} /></span><span><b>{q.event}</b>{q.subtopic}</span></header>
      <p><QuestionText text={q.question} event={q.event} /></p>
      {open
        ? <div className="lp-wall-answer"><b>{q.correctAnswer}</b>{q.explanation && <span>{q.explanation}</span>}</div>
        : <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => setOpen(true)}>Show answer</button>}
      <footer>{sourceOf(q)}</footer>
    </article>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="lp-faq-list">
      {FAQS.map((f, i) => (
        <div key={f.q} className={`lp-faq-item${open === i ? ' is-open' : ''}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{f.q}<ChevronDown size={18} /></button>
          <div className="lp-faq-a" aria-hidden={open !== i}><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Landing() {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const { signIn, signingIn, error } = useGoogleSignIn(from);
  const samples = useSamples();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [allEvents, setAllEvents] = useState(false);

  useEffect(() => { document.title = 'Sciolytics | Free Science Olympiad Practice Tests, Flashcards & Analytics'; }, []);

  useEffect(() => {
    if (!location.hash) return;
    const t = setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120);
    return () => clearTimeout(t);
  }, [location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen(o => !o); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const count = (name: string) => {
    const n = GUIDE_COUNTS[eventMeta(name).wikiId ?? '']?.questions ?? 0;
    return n >= MIN_QUESTIONS ? `${n.toLocaleString()} questions` : 'Guide and flashcards';
  };
  const events = allEvents ? EVENTS : EVENTS.filter(e => e.kind !== 'Build').slice(0, 12);

  return (
    <div className="landing">
      <a href="#main" className="skip-link">Skip to content</a>
      <PublicNav onSearch={() => setPaletteOpen(true)} onSignIn={signIn} signingIn={signingIn} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <main id="main">
        {/* Hero */}
        <section className="lp-hero">
          <BackgroundRenderer hero />
          <div className="lp-hero-inner">
            <div className="lp-hero-copy">
              <Link to="/login" className="lp-announce"><span className="ui-new">New</span> Question Rush and the study planner <ArrowRight size={14} /></Link>
              <h1><Underline>Science Olympiad</Underline> practice your whole team will use</h1>
              <p>
                {BANK_SIZE.toLocaleString()} practice questions across all {EVENTS.length} events, plus flashcards, a study plan
                and analytics. Free for Division B and C.
              </p>
              <div className="lp-cta-row">
                <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={signIn} disabled={signingIn}>
                  <span className="lp-g"><GoogleG size={16} /></span>{signingIn ? 'Opening Google…' : 'Start free'}
                </button>
                <a className="ui-btn ui-btn-outline ui-btn-lg" href="#bank">Question bank</a>
                <a className="ui-btn ui-btn-outline ui-btn-lg" href="#events">Browse events</a>
              </div>
              {error && <p className="lp-error" role="alert">{error}</p>}
            </div>
            <div className="lp-hero-stage">
              <div className="lp-blob lp-blob-a" /><div className="lp-blob lp-blob-b" />
              <Sticker name="cards" size={92} className="lp-st lp-st-1" />
              <Sticker name="rush" size={78} className="lp-st lp-st-2" />
              <Sticker name="chart" size={84} className="lp-st lp-st-3" />
              <HeroExam demo={samples?.demo ?? []} />
              <Bunsen size={104} className="lp-hero-bunsen" label="Bunsen, the Sciolytics mascot" />
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="lp-steps" id="how" aria-label="How it works">
          {[
            { t: 'Pick your events', d: 'Your decks, plan and practice defaults follow the events you compete in.', v: <StepEvents /> },
            { t: 'Practice every event', d: 'Timed tests or endless drills, with past tournament questions marked by name.', v: <StepPractice /> },
            { t: 'Fix what costs points', d: 'See your weakest subtopics first and go straight back to them.', v: <StepFix /> },
          ].map((s, i) => (
            <article key={s.t} className="lp-step">
              <div className="lp-step-well">{s.v}</div>
              <div className="lp-step-text"><span className="ui-tnum">0{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></div>
            </article>
          ))}
        </section>

        <NoteCarousel />

        {/* Invitational hosts */}
        <section className="lp-schools">
          <p>Get ready for invitationals hosted at</p>
          <div>{SCHOOLS.map(([f, n]) => <img key={f} src={`/schools/${f}.svg`} alt={n} width={208} height={60} loading="lazy" />)}</div>
        </section>

        <Feature
          id="bank" icon={<CircleHelp size={22} />} tone="#1f78c8" label="Question bank"
          title="Hundreds of questions for every event"
          text="Filter by event, subtopic, division and difficulty, or only the ones you haven’t seen. Cross out choices, mark questions for review and ask why an answer is right."
          cta="Try the question bank" onCta={signIn}
        >
          <div className="lp-bento">
            <Tile className="is-wide lp-tile-lav" title="Ask Bunsen while you work" text="He has the question, your answer and the official key in front of him, so you can skip the setup and ask."><BankMock /></Tile>
            <Tile className="lp-tile-lime" title="Question Rush" text="Race the clock on one event and earn up to three stars for speed and accuracy."><RushMock /></Tile>
            <Tile className="lp-tile-pink" title="Graded free response" text="Written answers are compared with the official key, point by point."><FrqMock /></Tile>
          </div>
        </Feature>

        <Feature
          icon={<CalendarCheck size={22} />} tone="#d9691a" label="Study planner"
          title="A plan that ends on tournament day"
          text="Tell it the date, your events and how long you have each evening. It spreads the work out and gives weaker events more time."
          cta="Build my plan" onCta={signIn}
        >
          <div className="lp-bento">
            <Tile className="is-wide lp-tile-peach" title="Your week at a glance" text="Tick things off as you go. Move or remove anything, or rebuild the plan when life happens."><WeekMock /></Tile>
            <Tile title="Tournament countdown" text="Always in the sidebar, so the date never sneaks up on you."><CountdownMock /></Tile>
            <Tile title="Calendar export" text="One file that Google, Apple and Outlook calendars can all open."><CalendarMock /></Tile>
          </div>
        </Feature>

        <Feature
          id="teams" icon={<Handshake size={22} />} tone="#c93a7c" label="Partners and teams"
          title="Built for an event you take in pairs"
          text="Share a six-character code and work one answer sheet together. Captains get team chat, rosters, conflict blocks and assignments."
          cta="Bring your team" onCta={signIn}
        >
          <div className="lp-bento is-two">
            <Tile className="lp-tile-pink" title="Partner mode" text="See who answered what, flag questions for each other and finish on a shared clock."><PartnerMock /></Tile>
            <Tile className="lp-tile-mint" title="Rosters by conflict block" text="Two people per event and nobody in two places at once."><RosterMock /></Tile>
          </div>
        </Feature>

        <Feature
          icon={<ChartColumn size={22} />} tone="#7a45e0" label="Analytics"
          title="Know where your next hour should go"
          text="Accuracy by event, subtopic and difficulty, a daily goal, a streak and a list of the skills to practice next."
          cta="See my stats" onCta={signIn}
        >
          <div className="lp-bento">
            <Tile title="Activity trend" text="Right and wrong answers by day, week or season."><TrendMock /></Tile>
            <Tile title="Accuracy by topic" text="Red, amber or green, so a weak category is hard to miss."><TopicsMock /></Tile>
            <Tile title="Pace" text="After every test, see how long each question took you."><PaceMock /></Tile>
          </div>
        </Feature>

        {/* Events */}
        <section className="lp-block" id="events">
          <div className="lp-center"><h2>All {EVENTS.length} events, one place to study</h2><p>Open one for a full guide with worked examples, diagrams and links. No account needed.</p></div>
          <div className="ev-grid lp-events">
            {events.map(e => <EventCard key={e.name} event={e} meta={count(e.name)} action="Open" to={e.wikiId ? `/wiki/${e.wikiId}` : '/wiki'} />)}
          </div>
          {!allEvents && <div className="lp-more"><button className="ui-btn ui-btn-outline ui-btn-lg" onClick={() => setAllEvents(true)}>Show all {EVENTS.length} events</button></div>}
        </section>

        {/* Everything else */}
        <section className="lp-block lp-extras">
          <div className="lp-center"><h2>Everything else built into your study routine</h2></div>
          <Coverflow />
        </section>

        {/* Question wall */}
        <section className="lp-block">
          <div className="lp-center"><h2>Straight from the question bank</h2><p>Different questions every time you load the page. See how many you know.</p></div>
          <div className="lp-wall">
            {samples ? samples.wall.map(q => <WallCard key={q.id} q={q} />) : Array.from({ length: 6 }, (_, i) => <div key={i} className="ui-skeleton" style={{ height: 180 + (i % 3) * 40, borderRadius: 32, marginBottom: 16 }} />)}
          </div>
        </section>

        {/* FAQ */}
        <section className="lp-block lp-faq" id="faq">
          <div className="lp-center"><h2>Frequently asked questions</h2></div>
          <Faq />
          <p className="lp-faq-more">Something else? Read the <Link to="/help">help pages</Link> or <Link to="/contact">send a message</Link>.</p>
        </section>

      </main>
      <PublicFooter>
        <h2>Start with one question</h2>
        <p>Free for every competitor, captain and coach</p>
        <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={signIn} disabled={signingIn}><GoogleG /> {signingIn ? 'Opening Google…' : 'Continue with Google'}</button>
      </PublicFooter>
    </div>
  );
}
