import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import Logo from './Logo';
import Sticker, { type StickerName } from './Sticker';
import LiquidTube from './nav/LiquidTube';
import { useHoverMenu } from './nav/useHoverMenu';
import { useScrolled } from './nav/useScrolled';
import '../styles/layout.css';
import '../styles/nav.css';

interface MenuEntry { to: string; title: string; text: string; sticker: StickerName; isNew?: boolean }

const PRACTICE: MenuEntry[] = [
  { to: '/practice', title: 'Question bank', text: 'Filter by event, division and difficulty', sticker: 'questions' },
  { to: '/rush', title: 'Question Rush', text: 'Beat the clock for three stars', sticker: 'rush', isNew: true },
  { to: '/partner', title: 'Partner mode', text: 'One answer sheet, two people', sticker: 'partner' },
  { to: '/build', title: 'Build tools', text: 'Score a run and log your practice', sticker: 'build', isNew: true },
  { to: '/analytics', title: 'Analytics', text: 'See which topics cost you points', sticker: 'chart' },
  { to: '/community', title: 'Community tests', text: 'Take what other teams wrote', sticker: 'medal' },
];

const STUDY: MenuEntry[] = [
  { to: '/planner', title: 'Study planner', text: 'A week built around tournament day', sticker: 'planner', isNew: true },
  { to: '/flashcards', title: 'Flashcards', text: 'Spaced repetition that brings back your misses', sticker: 'cards' },
  { to: '/wiki', title: 'Event wiki', text: 'Notes you can highlight and annotate', sticker: 'wiki' },
  { to: '/rules', title: '2027 rules', text: 'Every event in plain words, with 3D models', sticker: 'rules', isNew: true },
  { to: '/cheatsheets', title: 'Cheat sheets', text: 'Fill one page, front and back', sticker: 'notes' },
];

const PLAIN: { id: string; to: string; label: string }[] = [
  { id: 'events', to: '/#events', label: 'Events' },
  { id: 'teams', to: '/#teams', label: 'For teams' },
  { id: 'about', to: '/about', label: 'About' },
];

export default function PublicNav({ onSearch, onSignIn, signingIn }: { onSearch?: () => void; onSignIn?: () => void; signingIn?: boolean }) {
  const { isDark, toggleDark } = useTheme();
  const { pathname, hash } = useLocation();
  const { open, lean, area, toggle, close } = useHoverMenu(pathname + hash);
  const [menu, setMenu] = useState(false);
  const scrolled = useScrolled();

  useEffect(() => { setMenu(false); }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [menu]);

  // the tube fills for the open menu, or for the page you're reading
  const active = open ?? (/^\/(wiki|rules)/.test(pathname) ? 'study' : pathname === '/about' ? 'about' : null);

  const dropdown = (id: string, label: string, items: MenuEntry[]) => (
    <div className="tube-drop" {...area(id)}>
      <button data-tab={id} className={`tube-tab${active === id ? ' is-active' : ''}`} aria-expanded={open === id} onClick={toggle(id)}>{label}<ChevronDown size={14} /></button>
      {open === id && (
        <div className="tube-panel">
          {items.map(i => (
            <Link key={i.to} to={i.to} className="pn-item" onClick={close}>
              <Sticker name={i.sticker} size={46} />
              <span><span className="pn-item-title">{i.title}{i.isNew && <span className="ui-new">New</span>}</span><span className="pn-item-text">{i.text}</span></span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  const signIn = (cls: string, label: string) => onSignIn
    ? <button className={cls} onClick={onSignIn} disabled={signingIn}>{label}</button>
    : <Link className={cls} to="/login" state={{ from: pathname }}>{label}</Link>;

  return (
    <header className={`pn${scrolled ? ' is-scrolled' : ''}${menu ? ' is-open' : ''}`}>
      <div className="pn-inner">
        <Link to="/" aria-label="Sciolytics home" className="pn-logo"><Logo size={30} /></Link>
        <LiquidTube active={active} lean={lean} label="Main" className="pn-tube">
          {dropdown('practice', 'Practice', PRACTICE)}
          {dropdown('study', 'Study', STUDY)}
          {PLAIN.map(l => <Link key={l.id} data-tab={l.id} className={`tube-tab${active === l.id ? ' is-active' : ''}`} to={l.to} {...area(l.id, false)}>{l.label}</Link>)}
        </LiquidTube>
        <div className="pn-actions">
          {onSearch && <button className="pn-icon" onClick={onSearch} aria-label="Search"><Search size={18} /></button>}
          <button className="pn-icon" onClick={toggleDark} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <Link className="ui-btn ui-btn-outline ui-btn-sm pn-login" to="/login">Log in</Link>
          {signIn('ui-btn ui-btn-ink ui-btn-sm', signingIn ? 'Opening…' : 'Sign up')}
          <button className="pn-icon pn-burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(m => !m)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menu && (
        <div className="pn-sheet">
          {[['Practice', PRACTICE], ['Study', STUDY]].map(([t, items]) => (
            <div key={t as string}>
              <span className="pn-sheet-title">{t as string}</span>
              {(items as MenuEntry[]).map(i => <Link key={i.to} to={i.to} className="pn-sheet-link"><Sticker name={i.sticker} size={38} />{i.title}{i.isNew && <span className="ui-new">New</span>}</Link>)}
            </div>
          ))}
          <div className="pn-sheet-foot">
            <Link to="/#events">Events</Link><Link to="/#teams">For teams</Link><Link to="/about">About</Link><Link to="/help">Help</Link>
          </div>
          <Link to="/login" className="ui-btn ui-btn-ink ui-btn-lg">Log in</Link>
        </div>
      )}
    </header>
  );
}
