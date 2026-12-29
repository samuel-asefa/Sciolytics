import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Fossils from './Fossils';
import Logo from './Logo';
import Scene from './Scene';
import '../styles/footer.css';

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: 'Practice', links: [['Question bank', '/practice'], ['Question Rush', '/rush'], ['Partner mode', '/partner'], ['Build tools', '/build'], ['Analytics', '/analytics'], ['Community tests', '/community']] },
  { title: 'Study', links: [['2027 rules', '/rules'], ['Event wiki', '/wiki'], ['Study planner', '/planner'], ['Flashcards', '/flashcards'], ['Cheat sheets', '/cheatsheets'], ['Bookmarks', '/bookmarks']] },
  { title: 'Teams', links: [['Team HQ', '/teams'], ['Create a test', '/create'], ['Open a shared test', '/load-test'], ['Team calendar', '/upcoming']] },
  { title: 'About', links: [['About Sciolytics', '/about'], ['Join the team', '/join'], ['Contact us', '/contact'], ['Help and FAQ', '/help']] },
];

/** The wavy top of a rock layer, with a thin pale seam along it. */
const Bed = ({ d }: { d: string }) => (
  <svg className="pf-bed" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path className="pf-seam" d={`${d}V50H0Z`} /><path className="pf-top" d={`${d}V50H0Z`} transform="translate(0 7)" />
  </svg>
);

/** Six identical waves. The animation slides it by exactly one, so the loop has no seam. */
const Lava = ({ className, y, h }: { className: string; y: number; h: number }) => (
  <svg className={className} viewBox="0 0 2160 44" preserveAspectRatio="none" focusable="false">
    <path d={`M0 ${y}${`c60 ${-h} 120 ${-h} 180 0s120 ${h} 180 0`.repeat(6)}V44H0Z`} />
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
        <nav className="pf-legal" aria-label="Policies"><Link to="/terms">Terms</Link><Link to="/privacy">Privacy</Link><Link to="/guidelines">Guidelines</Link><Link to="/copyright">Copyright</Link></nav>
        <p>© {new Date().getFullYear()} Sciolytics. Science Olympiad is a trademark of Science Olympiad, Inc., which is not affiliated with and does not endorse this site.</p>
        <div className="pf-magma" aria-hidden="true"><Lava className="pf-magma-a" y={26} h={12} /><Lava className="pf-magma-b" y={34} h={8} /></div>
      </div>
    </footer>
  );
}
