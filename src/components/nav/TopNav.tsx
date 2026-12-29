import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bell, ChevronDown, Flag, Moon, Search, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import type { AppNotification } from '../../services/notificationService';
import { usePlanner } from '../../lib/planner';
import Logo from '../Logo';
import Sticker from '../Sticker';
import GoalFlask from './GoalFlask';
import LiquidTube from './LiquidTube';
import { AccountMenu, Avatar, ChatBadge, NotifMenu } from './menus';
import LevelRing from '../level/LevelRing';
import { useWaitingDuels } from '../../lib/level/social';
import { useChatFeed } from '../../contexts/ChatContext';
import { TABS, tabOf } from './links';
import { useHoverMenu } from './useHoverMenu';
import { useScrolled } from './useScrolled';

export type OpenMenu = null | 'user' | 'notifs';

interface TopNavProps {
  focus: boolean;
  notifications: AppNotification[];
  menu: OpenMenu;
  setMenu: (m: OpenMenu) => void;
  onSearch: () => void;
}

/** The bench: logo, the glass tube of tabs, and today's flask. */
export default function TopNav({ focus, notifications, menu, setMenu, onSearch }: TopNavProps) {
  const { pathname } = useLocation();
  const { isDark, toggleDark } = useTheme();
  const { plan, daysLeft } = usePlanner();
  const { open, lean, area, toggle, close } = useHoverMenu(pathname);
  const active = tabOf(pathname);
  const scrolled = useScrolled();
  const { mentions } = useChatFeed();
  const unread = notifications.filter(n => !n.read).length + mentions + useWaitingDuels().length;

  return (
    <header className={`top${focus ? ' is-focus' : ''}${scrolled ? ' is-scrolled' : ''}`}>
      <div className="top-inner">
        <Link to="/dashboard" className="top-logo" aria-label="Sciolytics home"><Logo size={32} /></Link>

        {!focus && (
          <LiquidTube active={active} lean={lean} label="Primary" className="top-tube">
            {TABS.map(t => t.to ? (
              <NavLink key={t.id} to={t.to} data-tab={t.id} className={`tube-tab${active === t.id ? ' is-active' : ''}`} {...area(t.id, false)}>{t.label}</NavLink>
            ) : (
              <div key={t.id} className="tube-drop" {...area(t.id)}>
                <button data-tab={t.id} className={`tube-tab${active === t.id ? ' is-active' : ''}`} aria-expanded={open === t.id} onClick={toggle(t.id)}>{t.label}{t.id === 'team' && <ChatBadge dot />}<ChevronDown size={14} /></button>
                {open === t.id && (
                  <div className="tube-panel">
                    {t.items!.map(i => (
                      <NavLink key={i.to} to={i.to} onClick={close} className={({ isActive }) => `pn-item${isActive ? ' is-here' : ''}`}>
                        <Sticker name={i.sticker} size={46} />
                        <span><span className="pn-item-title">{i.label}{i.isNew && <span className="ui-new">New</span>}{i.to === '/teams' && <ChatBadge />}</span><span className="pn-item-text">{i.text}</span></span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </LiquidTube>
        )}

        <div className="top-tools">
          {!focus && plan.testDate && daysLeft !== null && daysLeft >= 0 && (
            <Link to="/planner" className="top-count" title={`${daysLeft === 0 ? 'Today is' : `${daysLeft} day${daysLeft === 1 ? '' : 's'} to`} ${plan.testName || 'tournament day'}`}>
              <Flag size={15} /><span className="ui-tnum">{daysLeft === 0 ? 'Today' : `${daysLeft}d`}</span>
            </Link>
          )}
          {!focus && <GoalFlask />}
          {!focus && <button className="top-icon" onClick={onSearch} aria-label="Search" title="Search (press /)"><Search size={18} /></button>}
          {!focus && (
            <button className="top-icon top-wide" data-menu-trigger aria-expanded={menu === 'notifs'} aria-label={`Notifications${unread ? ` (${unread} unread)` : ''}`} title="Notifications" onClick={() => setMenu(menu === 'notifs' ? null : 'notifs')}>
              <Bell size={18} />{unread > 0 && <span className="top-dot" />}
            </button>
          )}
          <button className="top-icon top-wide" onClick={toggleDark} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} title={isDark ? 'Light mode' : 'Dark mode'}>{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>
          {!focus && <button className="top-avatar" data-menu-trigger aria-expanded={menu === 'user'} aria-label="Account menu" onClick={() => setMenu(menu === 'user' ? null : 'user')}><LevelRing><Avatar /></LevelRing></button>}
          {menu === 'user' && <AccountMenu />}
          {menu === 'notifs' && <NotifMenu items={notifications} onDone={() => setMenu(null)} />}
        </div>
      </div>
    </header>
  );
}
