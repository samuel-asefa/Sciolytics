import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, LifeBuoy, Search } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import Bunsen from '../components/Bunsen';
import Sticker, { type StickerName } from '../components/Sticker';
import './Info.css';

const GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  { title: 'Practicing', items: [
    { q: 'Where do the questions come from?', a: 'Most are our own, marked “Sciolytics original”. The rest come from past invitational tests, Scioly.org Summer Study Session exams and practice tests, each tagged with its source, and its year where that’s known. Community tests can be added to the official bank after an admin reviews them.' },
    { q: 'How are questions scored?', a: 'Multiple choice is graded exactly. Free response is graded by an AI model against the official answer key, and the key is always shown next to the feedback so you can disagree with it.' },
    { q: 'What can I do during a test?', a: 'Mark a question for review, cross out answers you’ve ruled out, highlight text, hide or pause the timer, and jump around with the question list at the bottom left. When a question has you stuck, open Ask Bunsen. He gives hints until you’ve answered, then full explanations.' },
    { q: 'How does Question Rush work?', a: 'You start with 90 seconds. A right answer adds 3 and a miss takes 4 away. Three stars takes 12 right at 80% accuracy. Every rush answer counts toward your analytics.' },
    { q: 'How do I level up?', a: 'Studying earns XP. A question you haven’t got right before pays 8 to 16, depending on difficulty, and one you used to miss pays 4 extra. Flashcards, build runs, planner tasks and three daily quests pay too. Each level is the next element on the periodic table. Your level page lists what everything is worth.' },
    { q: 'Why did an answer earn no XP?', a: 'A question pays once a day. Answers given in under two seconds pay nothing outside Question Rush, and a run of fast wrong answers pays very little until you slow down. After 1,000 XP in a day everything pays half, and a day stops at 1,500.' },
    { q: 'What happens if I miss a day?', a: 'Every seventh day of a streak earns a streak freeze, and you can hold two. If you miss a day, a freeze covers it by itself. Your level, badges and league never go down.' },
    { q: 'Who can see me on a leaderboard?', a: 'Nobody until you join. Your team’s board shows your name, weekly XP, level and streak to people on that team. Public leagues show your name, school, weekly XP and level to anyone signed in, and you see exactly how it looks before you join. You can show just your last initial, leave your school off, or leave either board at any time.' },
    { q: 'How do Rush duels work?', a: 'Finish a Question Rush, then send it to a teammate. They get the same questions in the same order and one try to beat your score. It expires after two weeks.' },
    { q: 'How does partner mode work?', a: 'One person hosts a test and shares a six-character code. You both work on one answer sheet, see who answered what, flag questions for each other and submit together.' },
    { q: 'What are the keyboard shortcuts?', a: 'Press ⌘K (Ctrl+K) or / anywhere to search. In a test: A–E or 1–5 to answer, Shift with a letter to cross one out, Enter to check or continue, ← and → to move, R to mark for review, H to highlight, M to bookmark and ? for the full list. In flashcards: Space flips and 1–4 rates.' },
  ] },
  { title: 'Studying', items: [
    { q: 'How does the study planner decide what to schedule?', a: 'It works back from your tournament date and gives more time to events you miss more often. Each event moves from reading to practice, flashcards, a rush and a timed test. The last two days are light. You can move, remove or add anything, and export the plan to your calendar.' },
    { q: 'How do flashcards work?', a: 'Every question is also a card. After you flip one, rate it Again, Hard, Good or Easy. Cards you struggle with come back sooner. After a test, choose Make flashcards to send the ones you missed to your mistakes deck.' },
    { q: 'How do I make a cheat sheet?', a: 'Open Cheat sheets, pick an event, and start from the wiki notes or a blank template. Simple markup works: # for headings, - for lists, **bold**, ==highlight==, H~2~O and x^2^. The fit meter shows whether it fits on one 8.5×11 page, front and back. Always check your event’s rules for what’s allowed.' },
    { q: 'How do the build tools work?', a: 'Pick a build event, type in what happened on a run and you get the score part by part, worked out from the 2027 rules. Save runs to see your trend, where your points go and what you’d likely get on the day. Without an account your runs stay in that browser. Hovercraft, Scrambler and Electric Vehicle also have a track to plan on.' },
    { q: 'Can I take notes in the wiki?', a: 'Yes. Sign in, select text on an event page, then highlight it or attach a note. Your notes can become a cheat sheet in one click.' },
  ] },
  { title: 'Your account', items: [
    { q: 'How do I change the colors and background?', a: 'Open Settings from the menu under your name. There are nine color themes, six brightness modes and nine backgrounds, in any combination.' },
    { q: 'Why don’t my events show up on the home page?', a: 'Tap the heart on an event’s card in the question bank. It appears under Your events on the home page right away.' },
    { q: 'How do I set my division?', a: 'Edit your profile and pick Division B or C. Leave it on Automatic and we’ll use your team, then your graduation year.' },
    { q: 'What is the likely score?', a: 'An estimate of how you’d do on a 50-question test of similar difficulty, from your last 100 answers. About four times out of five you’d land in that range. It needs at least 20 answers.' },
    { q: 'How do teams work?', a: 'Create a team, share its join code, then assign events, talk in team chat, set up roles and keep a shared calendar.' },
    { q: 'What can I do in team chat?', a: 'Make a channel for each event, reply in threads, react, pin messages, run a poll, and mention someone with @ or everyone with @team. The + button shares a test, guide, rule sheet or deck. Press ↑ to edit your last message and Alt with ↑ or ↓ to change channels.' },
    { q: 'Why can’t I message one person privately?', a: 'Teams mix students and adults, so everything is said where the whole team can read it. To report a message, open its menu and choose Report. It goes to the people who manage your team.' },
    { q: 'How do I download or delete my data?', a: 'Open your profile and scroll to Your data. You can download everything as a file, or delete your account and all that’s in it.' },
    { q: 'How old do I have to be?', a: 'You need to be 13 to have an account. The event guides, rules, 3D models and build tools are open to everyone without one.' },
  ] },
];

const LINKS: { to: string; sticker: StickerName; title: string; desc: string }[] = [
  { to: '/practice', sticker: 'questions', title: 'Start practicing', desc: 'Pick an event and go' },
  { to: '/planner', sticker: 'planner', title: 'Make a plan', desc: 'From today to your tournament' },
  { to: '/teams', sticker: 'team', title: 'Set up a team', desc: 'Chat, rosters and assignments' },
];

export default function Help() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(GROUPS[0].items[0].q);
  const q = query.trim().toLowerCase();
  const groups = GROUPS.map(g => ({ ...g, items: g.items.filter(i => !q || `${i.q} ${i.a}`.toLowerCase().includes(q)) })).filter(g => g.items.length);

  return (
    <div className="ui-page info info-narrow">
      <PageHead icon={LifeBuoy} title="Help">Answers to the things people ask most.</PageHead>
      <label className="ui-search info-search"><Search size={18} /><input className="ui-input" placeholder="Search help" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search help" /></label>

      {groups.map(g => (
        <section key={g.title}>
          <div className="section-head"><h2>{g.title}</h2></div>
          <div className="faq">
            {g.items.map(i => {
              const isOpen = open === i.q || (!!q && groups.length === 1 && g.items.length === 1);
              return (
                <div key={i.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                  <button onClick={() => setOpen(isOpen ? null : i.q)} aria-expanded={isOpen}>{i.q}<ChevronDown size={18} /></button>
                  {isOpen && <p>{i.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!groups.length && <div className="ui-empty"><Bunsen size={84} mood="think" /><p>Nothing about “{query}” here yet. <Link to="/contact">Ask us</Link> and we’ll add it.</p></div>}

      <div className="info-links">
        {LINKS.map(l => <Link key={l.to} to={l.to}><Sticker name={l.sticker} size={56} /><span><b>{l.title}</b>{l.desc}</span></Link>)}
      </div>
      <section className="info-ask">
        <Bunsen size={84} shadow={false} mood="wow" />
        <div><h2>Still stuck?</h2><p>Send us a message and tell us what you were trying to do.</p></div>
        <Link to="/contact" className="ui-btn ui-btn-white ui-btn-lg">Contact us</Link>
      </section>
    </div>
  );
}
