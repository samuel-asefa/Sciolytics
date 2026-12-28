import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import Logo from './Logo';
import Sticker, { type StickerName } from './Sticker';
import '../styles/layout.css';

interface MenuEntry { to: string; title: string; text: string; sticker: StickerName; isNew?: boolean }

const PRACTICE: MenuEntry[] = [
  { to: '/practice', title: 'Question bank', text: 'Filter by event, division and difficulty', sticker: 'questions' },
  { to: '/rush', title: 'Question Rush', text: 'Beat the clock for three stars', sticker: 'rush', isNew: true },
  { to: '/partner', title: 'Partner mode', text: 'One answer sheet, two people', sticker: 'partner' },
  { to: '/analytics', title: 'Analytics', text: 'See which topics cost you points', sticker: 'chart' },
];

const STUDY: MenuEntry[] = [
  { to: '/planner', title: 'Study planner', text: 'A week built around tournament day', sticker: 'planner', isNew: true },
  { to: '/flashcards', title: 'Flashcards', text: 'Spaced repetition that brings back your misses', sticker: 'cards' },
  { to: '/wiki', title: 'Event wiki', text: 'Notes you can highlight and annotate', sticker: 'wiki' },
  { to: '/cheatsheets', title: 'Cheat sheets', text: 'Fill one page, front and back', sticker: 'notes' },
];

export default function PublicNav({ onSearch, onSignIn, signingIn }: { onSearch?: () => void; onSignIn?: () => void; signingIn?: boolean }) {
  const { isDark, toggleDark } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState<null | 'practice' | 'study'>(null);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { setOpen(null); setMenu(false); }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setMenu(false); } };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);

  const hover = (k: 'practice' | 'study') => ({
    onMouseEnter: () => { clearTimeout(closeTimer.current); setOpen(k); },
    onMouseLeave: () => { closeTimer.current = setTimeout(() => setOpen(null), 140); },
  });

  const dropdown = (k: 'practice' | 'study', label: string, items: MenuEntry[]) => (
    <div className="pn-drop" {...hover(k)}>
      <button className={`pn-link${open === k ? ' is-open' : ''}`} aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)}>
        {label}<span className="ui-new">New</span><ChevronDown size={14} />
      </button>
      {open === k && (
        <div className="pn-panel">
          {items.map(i => (
            <Link key={i.to} to={i.to} className="pn-item">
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
    : <Link className={cls} to="/login" state={{ from: location.pathname }}>{label}</Link>;

  return (
    <header className={`pn${scrolled || menu ? ' is-scrolled' : ''}`}>
      <div className="pn-inner">
        <Link to="/" aria-label="Sciolytics home" className="pn-logo"><Logo size={30} /></Link>
        <nav className="pn-links" aria-label="Main">
          {dropdown('practice', 'Practice', PRACTICE)}
          {dropdown('study', 'Study', STUDY)}
          <Link className="pn-link" to="/#events">Events</Link>
          <Link className="pn-link" to="/#teams">For teams</Link>
          <Link className="pn-link" to="/about">About</Link>
        </nav>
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
