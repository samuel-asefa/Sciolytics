import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  User, Settings, LogOut, Bell, CheckCircle2, Calendar, ClipboardList, ChevronsUpDown, Menu, X,
  Search, Moon, Sun, BookOpen, Layers, FileText, Bookmark, HelpCircle, Info, Mail, HeartHandshake,
  House, CircleHelp, ChartColumn, Users, Globe, SquarePen, Handshake, Zap, CalendarCheck, PanelLeft, Flag,
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import BackgroundRenderer from './BackgroundRenderer';
import CommandPalette from './CommandPalette';
import Logo, { LogoMark } from './Logo';
import PublicNav from './PublicNav';
import PublicFooter from './PublicFooter';
import { notificationService } from '../services/notificationService';
import type { AppNotification } from '../services/notificationService';
import { usePlanner } from '../lib/planner';
import '../styles/layout.css';

interface NavItem { to: string; label: string; icon: LucideIcon; isNew?: boolean }

const GROUPS: { title?: string; items: NavItem[] }[] = [
  {
    items: [
      { to: '/dashboard', label: 'Home', icon: House },
      { to: '/practice', label: 'Question bank', icon: CircleHelp },
      { to: '/rush', label: 'Question Rush', icon: Zap, isNew: true },
      { to: '/planner', label: 'Study planner', icon: CalendarCheck, isNew: true },
      { to: '/analytics', label: 'Analytics', icon: ChartColumn },
    ],
  },
  {
    title: 'Study',
    items: [
      { to: '/flashcards', label: 'Flashcards', icon: Layers },
      { to: '/wiki', label: 'Event wiki', icon: BookOpen },
      { to: '/cheatsheets', label: 'Cheat sheets', icon: FileText },
      { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
    ],
  },
  {
    title: 'Together',
    items: [
      { to: '/partner', label: 'Partner mode', icon: Handshake },
      { to: '/teams', label: 'Teams', icon: Users },
      { to: '/community', label: 'Community', icon: Globe },
      { to: '/create', label: 'Create a test', icon: SquarePen },
    ],
  },
];

const MORE: NavItem[] = [
  { to: '/help', label: 'Help and FAQ', icon: HelpCircle },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
  { to: '/join', label: 'Join the team', icon: HeartHandshake },
];

/** Full-focus routes: the sidebar folds to icons so the test has the room. */
const FOCUS_ROUTES = ['/practice/test', '/test/', '/partner/'];
const SIDE_KEY = 'sciolytics:sidebar';

export default function Layout({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  return currentUser ? <AppShell>{children}</AppShell> : <GuestShell>{children}</GuestShell>;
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

function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { isDark, toggleDark } = useTheme();
  const { plan, daysLeft } = usePlanner();

  const [openMenu, setOpenMenu] = useState<null | 'user' | 'notifs'>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [folded, setFolded] = useState(() => {
    try { return localStorage.getItem(SIDE_KEY) === 'folded'; } catch { return false; }
  });

  const shellRef = useRef<HTMLDivElement>(null);
  const syncedUidRef = useRef('');

  useEffect(() => { setOpenMenu(null); setDrawerOpen(false); }, [location.pathname]);

  // Real-time notifications + one-time team sync per session
  useEffect(() => {
    if (!currentUser) return;
    let unsubscribe = () => {};
    try {
      unsubscribe = notificationService.subscribe(currentUser.uid, setNotifications);
    } catch (err) {
      console.error(err);
    }
    if (syncedUidRef.current !== currentUser.uid) {
      syncedUidRef.current = currentUser.uid;
      notificationService.syncFromTeamActivity(currentUser.uid).catch(console.error);
    }
    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest('.side-popover, [data-menu-trigger]')) setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  useShortcuts(setPaletteOpen, () => { setOpenMenu(null); setDrawerOpen(false); });

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  if (!currentUser) return null;

  const toggleFold = () => setFolded(f => {
    try { localStorage.setItem(SIDE_KEY, f ? 'open' : 'folded'); } catch { /* storage unavailable */ }
    return !f;
  });

  const unread = notifications.filter(n => !n.read).length;

  const handleNotifClick = async (notif: AppNotification) => {
    if (!notif.read) await notificationService.markRead(currentUser.uid, notif.id);
    setOpenMenu(null);
    if (notif.teamId) navigate('/teams');
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  const displayName = currentUser.displayName || currentUser.email?.split('@')[0] || 'User';
  const initials = currentUser.displayName
    ? currentUser.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : currentUser.email?.[0].toUpperCase() || 'U';
  const avatar = currentUser.photoURL
    ? <img src={currentUser.photoURL} alt="" className="side-avatar" referrerPolicy="no-referrer" />
    : <span className="side-avatar">{initials}</span>;

  const isFocus = FOCUS_ROUTES.some(r => location.pathname.startsWith(r));
  const isFolded = (folded || isFocus) && !drawerOpen;
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <div ref={shellRef} className={`shell${isFolded ? ' is-folded' : ''}`}>
      <BackgroundRenderer />
      <a href="#main" className="skip-link">Skip to content</a>

      {/* Phone bar */}
      <header className="phone-bar">
        <button className="phone-btn" aria-label="Open menu" onClick={() => setDrawerOpen(true)}><Menu size={20} /></button>
        <Link to="/dashboard" aria-label="Sciolytics home" className="phone-logo"><Logo size={28} /></Link>
        <button className="phone-btn" aria-label="Search" onClick={() => setPaletteOpen(true)}><Search size={20} /></button>
      </header>

      {drawerOpen && <div className="side-scrim" onClick={() => setDrawerOpen(false)} />}

      <aside className={`side${drawerOpen ? ' is-open' : ''}`} aria-label="Main menu">
        <div className="side-head">
          <Link to="/dashboard" className="side-logo" aria-label="Sciolytics home">
            {isFolded ? <LogoMark size={32} /> : <Logo size={30} />}
          </Link>
          {!isFocus && (
            <button className="side-icon side-fold" onClick={toggleFold} aria-label={folded ? 'Expand menu' : 'Collapse menu'} title={folded ? 'Expand menu' : 'Collapse menu'}>
              <PanelLeft size={18} />
            </button>
          )}
          <button className="side-icon side-close" onClick={() => setDrawerOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>

        <button className="side-search" onClick={() => { setDrawerOpen(false); setPaletteOpen(true); }} aria-label="Search">
          <Search size={17} />
          <span className="side-label">Search</span>
          <span className="side-keys">{isMac ? '⌘' : 'Ctrl '}K</span>
        </button>

        <nav className="side-nav" aria-label="Primary">
          {GROUPS.map((g, i) => (
            <div key={i} className="side-group">
              {g.title && <span className="side-title">{g.title}</span>}
              {g.items.map(item => (
                <NavLink key={item.to} to={item.to} data-tip={item.label} className={({ isActive }) => `side-link${isActive ? ' is-active' : ''}`}>
                  <item.icon size={18} strokeWidth={2.1} />
                  <span className="side-label">{item.label}</span>
                  {item.isNew && <span className="side-new">New</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="side-foot">
          {plan.testDate && daysLeft !== null && daysLeft >= 0 && (
            <Link to="/planner" className="side-count" data-tip={`${daysLeft} days left`}>
              <Flag size={16} />
              <span className="side-label"><b>{daysLeft === 0 ? 'Today' : `${daysLeft} day${daysLeft === 1 ? '' : 's'}`}</b> {daysLeft === 0 ? 'is' : 'to'} {plan.testName || 'tournament day'}</span>
            </Link>
          )}
          <div className="side-tools">
            <button className="side-icon" data-menu-trigger aria-label={`Notifications${unread ? ` (${unread} unread)` : ''}`} title="Notifications" onClick={() => setOpenMenu(openMenu === 'notifs' ? null : 'notifs')}>
              <Bell size={18} />{unread > 0 && <span className="side-dot" />}
            </button>
            <button className="side-icon" onClick={toggleDark} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} title={isDark ? 'Light mode' : 'Dark mode'}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/settings" className="side-icon" aria-label="Settings" title="Settings"><Settings size={18} /></Link>
          </div>
          <button className="side-user" data-menu-trigger aria-expanded={openMenu === 'user'} aria-label="Account menu" onClick={() => setOpenMenu(openMenu === 'user' ? null : 'user')}>
            {avatar}
            <span className="side-label side-user-name">{displayName}</span>
            <ChevronsUpDown size={15} className="side-label" />
          </button>
        </div>

        {openMenu === 'user' && (
          <div className="side-popover">
            <div className="user-card">
              <span className="user-card-name">{displayName}</span>
              <span className="user-card-email">{currentUser.email}</span>
            </div>
            <Link to="/profile" className="menu-item"><User size={17} />Profile</Link>
            <Link to="/settings" className="menu-item"><Settings size={17} />Settings</Link>
            <Link to="/upcoming" className="menu-item"><Calendar size={17} />Team calendar</Link>
            <div className="menu-divider" />
            {MORE.map(item => <Link key={item.to} to={item.to} className="menu-item"><item.icon size={17} />{item.label}</Link>)}
            <div className="menu-divider" />
            <button className="menu-item danger" onClick={handleLogout}><LogOut size={17} />Log out</button>
          </div>
        )}

        {openMenu === 'notifs' && (
          <div className="side-popover side-notifs">
            <div className="notifs-head">
              <h3>Notifications</h3>
              {unread > 0 && <button onClick={() => notificationService.markAllRead(currentUser.uid)}>Mark all read</button>}
            </div>
            <div className="notifs-list">
              {notifications.length > 0 ? notifications.map(n => (
                <button key={n.id} className={`notif-item${n.read ? '' : ' unread'}`} onClick={() => handleNotifClick(n)}>
                  <span className="notif-icon">{NOTIF_ICONS[n.type] ?? <Bell size={16} />}</span>
                  <span className="notif-body">
                    <span className="notif-title-row"><span className="notif-title">{n.title}</span><span className="notif-time">{n.time}</span></span>
                    <span className="notif-msg">{n.message}</span>
                  </span>
                </button>
              )) : (
                <div className="notifs-empty"><CheckCircle2 size={26} /><span>You’re all caught up</span></div>
              )}
            </div>
          </div>
        )}
      </aside>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <div className="shell-body">
        <main id="main" className="main-content">{children}</main>
        {!isFocus && <p className="shell-note">Sciolytics is not affiliated with or endorsed by Science Olympiad, Inc.</p>}
      </div>
    </div>
  );
}

const NOTIF_ICONS: Partial<Record<AppNotification['type'], ReactNode>> = {
  team: <Users size={16} />,
  assignment: <ClipboardList size={16} />,
  event: <Calendar size={16} />,
};
