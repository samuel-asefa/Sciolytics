import { Link } from 'react-router-dom';
import Logo from './Logo';
import Scene from './Scene';

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: 'Practice', links: [['Question bank', '/practice'], ['Question Rush', '/rush'], ['Partner mode', '/partner'], ['Analytics', '/analytics'], ['Community tests', '/community']] },
  { title: 'Study', links: [['Event wiki', '/wiki'], ['Study planner', '/planner'], ['Flashcards', '/flashcards'], ['Cheat sheets', '/cheatsheets'], ['Bookmarks', '/bookmarks']] },
  { title: 'Teams', links: [['Team HQ', '/teams'], ['Build a test', '/create'], ['Load a shared test', '/load-test'], ['Team calendar', '/upcoming']] },
  { title: 'About', links: [['About Sciolytics', '/about'], ['Join the team', '/join'], ['Contact us', '/contact'], ['Help and FAQ', '/help']] },
];

/** Link columns that run into the illustrated valley at the bottom of the page. */
export default function PublicFooter() {
  return (
    <footer className="pf">
      <div className="pf-inner">
        <div className="pf-brand">
          <Logo size={30} />
          <p>Free Science Olympiad practice for competitors, captains and coaches.</p>
          <p className="pf-legal">© {new Date().getFullYear()} Sciolytics. Science Olympiad is a trademark of Science Olympiad, Inc., which is not affiliated with and does not endorse this site.</p>
        </div>
        {COLUMNS.map(c => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            {c.links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
        ))}
      </div>
      <Scene variant="footer" className="pf-scene" />
    </footer>
  );
}
