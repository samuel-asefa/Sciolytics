import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bell, ChevronsUpDown, Flag, Moon, PanelLeft, Search, Settings, Sun } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { usePlanner } from '../../lib/planner';
import type { AppNotification } from '../../services/notificationService';
import Logo, { LogoMark } from '../Logo';
import { AccountMenu, Avatar, ChatBadge, NotifMenu } from './menus';
import { useWaitingDuels } from '../../lib/level/social';
import { useChatFeed } from '../../contexts/ChatContext';
import { TABS } from './links';
import type { OpenMenu } from './TopNav';

const SIDE_KEY = 'sciolytics:sidebar';

interface SideNavProps {
  focus: boolean;
  notifications: AppNotification[];
  menu: OpenMenu;
  setMenu: (m: OpenMenu) => void;
  onSearch: () => void;
}

/** Every page listed down the left, for people who prefer it (Settings → Menu). Desktop only. */
export default function SideNav({ focus, notifications, menu, setMenu, onSearch }: SideNavProps) {
  const { currentUser } = useAuth();
  const { isDark, toggleDark } = useTheme();
  const { plan, daysLeft } = usePlanner();
  const [folded, setFolded] = useState(() => {
    try { return localStorage.getItem(SIDE_KEY) === 'folded'; } catch { return false; }
  });
  const isFolded = folded || focus;
  const { mentions } = useChatFeed();
  const unread = notifications.filter(n => !n.read).length + mentions + useWaitingDuels().length;
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
  const toggleFold = () => setFolded(f => {
    try { localStorage.setItem(SIDE_KEY, f ? 'open' : 'folded'); } catch { /* storage unavailable */ }
    return !f;
  });

  return (
    <aside className={`side${isFolded ? ' is-folded' : ''}`} aria-label="Main menu">
      <div className="side-head">
        <Link to="/dashboard" className="side-logo" aria-label="Sciolytics home">{isFolded ? <LogoMark size={32} /> : <Logo size={30} />}</Link>
        {!focus && <button className="side-icon" onClick={toggleFold} aria-label={folded ? 'Expand menu' : 'Collapse menu'} title={folded ? 'Expand menu' : 'Collapse menu'}><PanelLeft size={18} /></button>}
      </div>

      <button className="side-search" onClick={onSearch} aria-label="Search">
        <Search size={17} /><span className="side-label">Search</span><span className="side-keys">{isMac ? '⌘' : 'Ctrl '}K</span>
      </button>

      <nav className="side-nav" aria-label="Primary">
        {TABS.map(t => (
          <div key={t.id} className="side-group">
            {t.items && <span className="side-title">{t.label}</span>}
            {(t.items ?? [{ to: t.to!, label: t.label, icon: t.icon, isNew: false }]).map(i => (
              <NavLink key={i.to} to={i.to} data-tip={i.label} className={({ isActive }) => `side-link${isActive ? ' is-active' : ''}`}>
                <i.icon size={18} strokeWidth={2.1} />
                <span className="side-label">{i.label}</span>
                {i.isNew && <span className="side-new">New</span>}
                {i.to === '/teams' && <ChatBadge />}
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
          <button className="side-icon" data-menu-trigger aria-expanded={menu === 'notifs'} aria-label={`Notifications${unread ? ` (${unread} unread)` : ''}`} title="Notifications" onClick={() => setMenu(menu === 'notifs' ? null : 'notifs')}>
            <Bell size={18} />{unread > 0 && <span className="top-dot" />}
          </button>
          <button className="side-icon" onClick={toggleDark} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} title={isDark ? 'Light mode' : 'Dark mode'}>{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <Link to="/settings" className="side-icon" aria-label="Settings" title="Settings"><Settings size={18} /></Link>
        </div>
        <button className="side-user" data-menu-trigger aria-expanded={menu === 'user'} aria-label="Account menu" onClick={() => setMenu(menu === 'user' ? null : 'user')}>
          <Avatar /><span className="side-label side-user-name">{currentUser?.displayName || currentUser?.email?.split('@')[0]}</span><ChevronsUpDown size={15} className="side-label" />
        </button>
      </div>

      {menu === 'user' && <AccountMenu />}
      {menu === 'notifs' && <NotifMenu items={notifications} onDone={() => setMenu(null)} />}
    </aside>
  );
}
