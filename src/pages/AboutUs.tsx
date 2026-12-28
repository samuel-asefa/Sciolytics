import { Link } from 'react-router-dom';
import { CircleHelp, Users, ChartColumn } from 'lucide-react';
import { useState } from 'react';
import Bunsen, { Buddy } from '../components/Bunsen';
import Scene from '../components/Scene';
import './Info.css';

const HOW = [
  { id: 'questions', icon: CircleHelp, label: 'Questions', body: [
    ['Where they come from', 'Past invitational tests, Scioly.org Summer Study Session exams and practice tests. Each question carries its source, and its year where that’s known.'],
    ['How they load', 'The bank is split by event and fetched as you need it, then kept in memory so moving between questions is instant.'],
    ['How they’re graded', 'Multiple choice is checked exactly. Free response is compared with the answer key by an AI model, and the key is always shown beside the feedback.'],
  ] },
  { id: 'teams', icon: Users, label: 'Teams', body: [
    ['Signing in', 'Google sign-in through Firebase Authentication. Sciolytics never sees your password.'],
    ['Rosters and roles', 'Teams, subteams and assignments live in Firestore. Security rules limit what each role can change.'],
    ['Partner mode', 'Two people listen to one shared answer sheet, so an answer shows up on both screens as it’s picked.'],
  ] },
  { id: 'analytics', icon: ChartColumn, label: 'Analytics', body: [
    ['Your answers', 'Every answer is saved with its event, subtopic and difficulty. The charts and the weakest-skills list are worked out from those in your browser.'],
    ['Flashcard timing', 'Cards move through boxes. The better you know one, the longer it stays away.'],
    ['Likely score', 'A range from your last 100 answers. It’s wide on purpose, because tournament tests vary a lot.'],
  ] },
];

export default function AboutUs() {
  const [tab, setTab] = useState(HOW[0].id);
  const active = HOW.find(h => h.id === tab)!;
  return (
    <div className="ui-page info">
      <section className="info-hero">
        <Scene variant="banner" />
        <h1>Made by a competitor, for competitors</h1>
      </section>

      <section className="info-story">
        <Bunsen size={150} mood="cheer" />
        <div>
          <p>Hey! I’m Sammy. I built Sciolytics to give Science Olympiad competitors the high-quality, centralized practice platform I always wished I had.</p>
          <div className="info-row"><a className="ui-btn ui-btn-ink" href="https://github.com/samuel-asefa/Sciolytics" target="_blank" rel="noreferrer">See the code</a><Link to="/join" className="ui-btn ui-btn-outline">Help build it</Link></div>
        </div>
      </section>

      <section>
        <div className="section-head"><h2>How it works</h2><div className="ui-segment">{HOW.map(h => <button key={h.id} className={tab === h.id ? 'is-active' : ''} aria-pressed={tab === h.id} onClick={() => setTab(h.id)}><h.icon size={15} /> {h.label}</button>)}</div></div>
        <div className="ui-tray info-how" key={tab}>
          {active.body.map(([t, d]) => <div key={t} className="ui-well"><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="info-ask">
        <Buddy kind="beaker" size={84} shadow={false} />
        <div><h2>Found a mistake in a question?</h2><p>Tell us which one and what’s wrong. That’s how the bank gets better.</p></div>
        <Link to="/contact" className="ui-btn ui-btn-white ui-btn-lg">Contact us</Link>
      </section>
    </div>
  );
}
