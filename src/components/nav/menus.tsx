import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AtSign, Bell, Calendar, CheckCircle2, ClipboardList, HeartHandshake, HelpCircle, Info, LogOut, Mail, MessageSquare, Settings, ShieldCheck, User, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useChatFeed } from '../../contexts/ChatContext';
import { notificationService, type AppNotification } from '../../services/notificationService';

const MORE = [
  { to: '/help', label: 'Help and FAQ', icon: HelpCircle },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
  { to: '/join', label: 'Join the team', icon: HeartHandshake },
  { to: '/privacy', label: 'Privacy and terms', icon: ShieldCheck },
];

const NOTIF_ICONS: Partial<Record<AppNotification['type'], ReactNode>> = {
  team: <Users size={16} />,
  assignment: <ClipboardList size={16} />,
  event: <Calendar size={16} />,
};

export function Avatar() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;
  const { displayName, email, photoURL } = currentUser;
  const initials = displayName ? displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : email?.[0].toUpperCase() || 'U';
  return photoURL
    ? <img src={photoURL} alt="" className="avatar" referrerPolicy="no-referrer" />
    : <span className="avatar">{initials}</span>;
}

/** Unread chat, next to anything that leads to Team HQ: a count for mentions, a dot for the rest. */
export function ChatBadge({ dot = false }: { dot?: boolean }) {
  const { alerts, mentions } = useChatFeed();
  if (!alerts.length) return null;
  return mentions && !dot
    ? <span className="chat-badge" aria-label={`${mentions} ${mentions === 1 ? 'mention' : 'mentions'}`}>{mentions}</span>
    : <span className={`chat-badge is-dot${mentions ? ' is-mention' : ''}`} aria-label="Unread messages" />;
}

export function AccountMenu() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const leave = async () => {
    try { await logout(); navigate('/'); } catch (error) { console.error('Failed to logout:', error); }
  };
  return (
    <div className="menu-pop">
      <div className="user-card">
        <span className="user-card-name">{currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User'}</span>
        <span className="user-card-email">{currentUser?.email}</span>
      </div>
      <Link to="/profile" className="menu-item"><User size={17} />Profile</Link>
      <Link to="/settings" className="menu-item"><Settings size={17} />Appearance</Link>
      <div className="menu-divider" />
      {MORE.map(item => <Link key={item.to} to={item.to} className="menu-item"><item.icon size={17} />{item.label}</Link>)}
      <div className="menu-divider" />
      <button className="menu-item danger" onClick={leave}><LogOut size={17} />Log out</button>
    </div>
  );
}

export function NotifMenu({ items, onDone }: { items: AppNotification[]; onDone: () => void }) {
  const { currentUser } = useAuth();
  const { alerts } = useChatFeed();
  const navigate = useNavigate();
  const uid = currentUser?.uid ?? '';
  const open = async (n: AppNotification) => {
    if (!n.read) await notificationService.markRead(uid, n.id);
    onDone();
    if (n.type === 'event') navigate('/upcoming');
    else if (n.teamId) navigate(`/teams?${new URLSearchParams({ team: n.teamId, tab: n.type === 'assignment' ? 'assignments' : 'chat' })}`);
  };
  return (
    <div className="menu-pop is-notifs">
      <div className="notifs-head">
        <h3>Notifications</h3>
        {items.some(n => !n.read) && <button onClick={() => notificationService.markAllRead(uid)}>Mark all read</button>}
      </div>
      <div className="notifs-list">
        {alerts.map(a => (
          <Link key={`${a.teamId}/${a.channel.id}`} to={`/teams?${new URLSearchParams({ team: a.teamId, tab: 'chat', channel: a.channel.id })}`} className="notif-item unread" onClick={onDone}>
            <span className="notif-icon">{a.mentioned ? <AtSign size={16} /> : <MessageSquare size={16} />}</span>
            <span className="notif-body">
              <span className="notif-title-row"><span className="notif-title">{a.mentioned ? `You were mentioned in #${a.channel.name}` : `#${a.channel.name}`}</span><span className="notif-time">{a.count > 0 && `${a.count} new`}</span></span>
              <span className="notif-msg">{a.count > 0 && a.channel.lastText ? `${a.channel.lastName}: ${a.channel.lastText}` : a.teamName}</span>
            </span>
          </Link>
        ))}
        {items.length > 0 ? items.map(n => (
          <button key={n.id} className={`notif-item${n.read ? '' : ' unread'}`} onClick={() => open(n)}>
            <span className="notif-icon">{NOTIF_ICONS[n.type] ?? <Bell size={16} />}</span>
            <span className="notif-body">
              <span className="notif-title-row"><span className="notif-title">{n.title}</span><span className="notif-time">{n.time}</span></span>
              <span className="notif-msg">{n.message}</span>
            </span>
          </button>
        )) : alerts.length === 0 && <div className="notifs-empty"><CheckCircle2 size={26} /><span>You’re all caught up</span></div>}
      </div>
    </div>
  );
}
