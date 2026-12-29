import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { ChatProvider } from '../contexts/ChatContext';
import { notificationService, type AppNotification } from '../services/notificationService';
import BackgroundRenderer from './BackgroundRenderer';
import CommandPalette from './CommandPalette';
import Dock from './nav/Dock';
import SideNav from './nav/SideNav';
import TopNav, { type OpenMenu } from './nav/TopNav';
import PublicFooter from './PublicFooter';
import PublicNav from './PublicNav';
import WelcomeGate from './WelcomeGate';
import Celebration from './level/Celebration';
import SocialWatch from './level/SocialWatch';
import '../styles/layout.css';
import '../styles/nav.css';
import '../styles/level.css';

/** People can read these before agreeing to anything. */
const OPEN_ROUTES = ['/terms', '/privacy', '/guidelines', '/copyright', '/contact'];

/** Full-focus routes: the menus step back so the test has the room. */
const FOCUS_ROUTES = ['/practice/test', '/test/', '/partner/'];

export default function Layout({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  return currentUser ? <ChatProvider uid={currentUser.uid}><AppShell uid={currentUser.uid}>{children}</AppShell></ChatProvider> : <GuestShell>{children}</GuestShell>;
}

function useShortcuts(setPaletteOpen: (fn: (o: boolean) => boolean) => void, onEscape: () => void) {
  const escRef = useRef(onEscape);
  escRef.current = onEscape;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(o => !o);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setPaletteOpen(() => true);
      } else if (e.key === 'Escape') escRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setPaletteOpen]);
}

/** Visitors keep the public nav and footer on wiki, help and about pages. */
function GuestShell({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  useShortcuts(setPaletteOpen, () => {});
  return (
    <div className="guest">
      <BackgroundRenderer />
      <a href="#main" className="skip-link">Skip to content</a>
      <PublicNav onSearch={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <main id="main" className="guest-main">{children}</main>
      <PublicFooter />
    </div>
  );
}

function AppShell({ uid, children }: { uid: string; children: ReactNode }) {
  const { pathname } = useLocation();
  const { navStyle } = useTheme();
  const [menu, setMenu] = useState<OpenMenu>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  useEffect(() => { setMenu(null); }, [pathname]);

  // Real-time notifications, plus one team sync per session
  useEffect(() => {
    let unsubscribe = () => {};
    try { unsubscribe = notificationService.subscribe(uid, setNotifications); } catch (err) { console.error(err); }
    return () => unsubscribe();
  }, [uid]);
  const synced = useRef('');
  useEffect(() => {
    if (synced.current === uid) return;
    synced.current = uid;
    notificationService.syncFromTeamActivity(uid).catch(console.error);
  }, [uid]);

  useEffect(() => {
    if (!menu) return;
    const away = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest('.menu-pop, [data-menu-trigger]')) setMenu(null); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [menu]);

  useShortcuts(setPaletteOpen, () => setMenu(null));

  const focus = FOCUS_ROUTES.some(r => pathname.startsWith(r));
  const nav = { focus, notifications, menu, setMenu, onSearch: () => { setMenu(null); setPaletteOpen(true); } };

  return (
    <div className={`shell nav-${navStyle}${focus ? ' is-focus' : ''}`}>
      <BackgroundRenderer />
      <a href="#main" className="skip-link">Skip to content</a>
      {navStyle === 'side' && <SideNav {...nav} />}
      <TopNav {...nav} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <div className="shell-body">
        <main id="main" className="main-content">{children}</main>
        {!focus && <p className="shell-note">Sciolytics is not affiliated with or endorsed by Science Olympiad, Inc. <Link to="/terms">Terms</Link> · <Link to="/privacy">Privacy</Link> · <Link to="/guidelines">Guidelines</Link> · <Link to="/copyright">Copyright</Link></p>}
      </div>
      {!focus && <Dock />}
      <SocialWatch uid={uid} quiet={focus} />
      <Celebration quiet={focus} />
      {!OPEN_ROUTES.includes(pathname) && <WelcomeGate uid={uid} />}
    </div>
  );
}
