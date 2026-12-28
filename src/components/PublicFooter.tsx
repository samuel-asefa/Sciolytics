import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Fossils from './Fossils';
import Logo from './Logo';
import Scene from './Scene';
import '../styles/footer.css';

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: 'Practice', links: [['Question bank', '/practice'], ['Question Rush', '/rush'], ['Partner mode', '/partner'], ['Analytics', '/analytics'], ['Community tests', '/community']] },
  { title: 'Study', links: [['Event wiki', '/wiki'], ['Study planner', '/planner'], ['Flashcards', '/flashcards'], ['Cheat sheets', '/cheatsheets'], ['Bookmarks', '/bookmarks']] },
  { title: 'Teams', links: [['Team HQ', '/teams'], ['Create a test', '/create'], ['Open a shared test', '/load-test'], ['Team calendar', '/upcoming']] },
  { title: 'About', links: [['About Sciolytics', '/about'], ['Join the team', '/join'], ['Contact us', '/contact'], ['Help and FAQ', '/help']] },
];

/** The wavy top of a rock layer, with a thin pale seam along it. */
const Bed = ({ d }: { d: string }) => (
  <svg className="pf-bed" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path className="pf-seam" d={`${d}V50H0Z`} /><path className="pf-top" d={`${d}V50H0Z`} transform="translate(0 7)" />
  </svg>
);

/**
 * One picture from sky to bedrock. The valley sits on top and the site's links
 * are underground. `children` (the landing page's sign-up) stand in the sky.
 */
export default function PublicFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="pf">
      <div className={`pf-above${children ? ' has-close' : ''}`}>
        {children && <div className="pf-close">{children}</div>}
        <Scene variant="footer" />
      </div>
      <div className="pf-rock">
        <div className="pf-inner">
          <div className="pf-brand">
            <Logo size={30} />
            <p>Free Science Olympiad practice for competitors, captains and coaches.</p>
          </div>
          {COLUMNS.map(c => (
            <nav key={c.title} aria-label={c.title}>
              <h2>{c.title}</h2>
              {c.links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
            </nav>
          ))}
        </div>
      </div>
      <div className="pf-deep">
        <Bed d="M0 22C160 4 330 6 520 18C760 33 930 34 1120 16C1260 3 1360 6 1440 14" />
        <Fossils />
      </div>
      <div className="pf-base">
        <Bed d="M0 10C200 26 380 32 600 20C820 8 1000 4 1180 16C1300 24 1380 26 1440 20" />
        <p>© {new Date().getFullYear()} Sciolytics. Science Olympiad is a trademark of Science Olympiad, Inc., which is not affiliated with and does not endorse this site.</p>
        <svg className="pf-magma" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="pf-magma-a" d="M-240 26C-180 14 -120 14 -60 26S60 38 120 26S240 14 300 26S420 38 480 26S600 14 660 26S780 38 840 26S960 14 1020 26S1140 38 1200 26S1320 14 1380 26S1500 38 1560 26S1680 14 1740 26V44H-240Z" />
          <path className="pf-magma-b" d="M-240 34C-180 26 -120 26 -60 34S60 42 120 34S240 26 300 34S420 42 480 34S600 26 660 34S780 42 840 34S960 26 1020 34S1140 42 1200 34S1320 26 1380 34S1500 42 1560 34S1680 26 1740 34V44H-240Z" />
        </svg>
      </div>
    </footer>
  );
}
