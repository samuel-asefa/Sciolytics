import { useCallback, useEffect, useMemo, useState } from 'react';
import { BellOff, Check, ChevronsUpDown, Hash, Megaphone, Plus, Users } from 'lucide-react';
import EventArt from '../EventArt';
import { useToast } from '../Toast';
import { useChatFeed } from '../../contexts/ChatContext';
import { ruleEvent } from '../../lib/ruleEvents';
import { chatService, GENERAL, type Channel, type Report } from '../../services/chatService';
import type { Team, TeamRole } from '../../services/firestoreService';
import Conversation from './Conversation';
import { ChannelDialog } from './Dialogs';
import Pop from './Pop';
import { ago, initials, type Person } from './view';
import './chat.css';

interface Props {
  team: Team;
  uid: string;
  myName: string;
  names: Record<string, string>;
  roles: TeamRole[];
  channelId: string | null;
  message: string | null;
  onChannel: (id: string | null, message?: string) => void;
  onTeam: (id: string) => void;
  /** Join or create another team */
  onAdd: () => void;
}

const PHONE = '(max-width: 760px)';
function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const m = window.matchMedia(PHONE), on = () => setPhone(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return phone;
}

/** The part of the screen the phone keyboard leaves free. */
function useVisibleHeight(on: boolean) {
  useEffect(() => {
    const v = window.visualViewport;
    if (!on || !v) return;
    const root = document.documentElement;
    const set = () => { root.style.setProperty('--ch-vh', `${v.height}px`); root.style.setProperty('--ch-top', `${v.offsetTop}px`); };
    set();
    v.addEventListener('resize', set);
    v.addEventListener('scroll', set);
    root.classList.add('ch-open');
    return () => { v.removeEventListener('resize', set); v.removeEventListener('scroll', set); root.classList.remove('ch-open'); };
  }, [on]);
}

export default function TeamChat({ team, uid, myName, names, roles, channelId, message, onChannel, onTeam, onAdd }: Props) {
  const toast = useToast();
  const phone = usePhone();
  const chat = useChatFeed();
  const { channels, read, error } = chat.feed(team.id);
  const unread = chat.unread(team.id);
  const [dialog, setDialog] = useState<null | 'new' | Channel>(null);
  const [teamsAt, setTeamsAt] = useState<DOMRect | null>(null);
  const [reports, setReports] = useState<Report[]>([]);

  const mine = roles.find(r => r.id === team.memberRoles?.[uid]);
  const moderator = team.ownerId === uid || !!mine?.permissions.manageStream || !!mine?.permissions.manageSettings;
  useEffect(() => { if (moderator) return chatService.watchReports(team.id, setReports); }, [moderator, team.id]);

  // The first visit starts from now instead of marking every old message as new
  const fresh = !!channels && !!read && !read.read;
  useEffect(() => {
    if (!fresh || !channels) return;
    chatService.markRead(uid, team.id, Object.fromEntries([GENERAL, ...channels.map(c => c.id)].map(id => {
      const c = channels.find(x => x.id === id);
      return [id, { at: chatService.now(), n: c?.count ?? 0 }];
    }))).catch(console.error);
  }, [fresh, channels, uid, team.id]);

  const people = useMemo<Person[]>(() => {
    const used = new Set<string>();
    return team.members.map(id => {
      const base = id === uid ? myName : names[id] || 'Teammate';
      let name = base;
      // Two people with one name need telling apart when someone mentions them
      for (let n = 2; used.has(name.toLowerCase()); n++) name = `${base} ${n}`;
      used.add(name.toLowerCase());
      const role = roles.find(r => r.id === team.memberRoles?.[id]);
      return { uid: id, name, owner: id === team.ownerId, role: role && { name: role.name, color: role.color } };
    });
  }, [team.members, team.memberRoles, team.ownerId, names, roles, uid, myName]);

  const open = channels?.find(c => c.id === channelId) ?? (phone ? undefined : channels?.find(c => c.id === GENERAL));
  useVisibleHeight(phone && !!open);
  const go = useCallback((id: string, m?: string) => onChannel(id, m), [onChannel]);
  const targetDone = useCallback(() => { if (channelId) onChannel(channelId); }, [channelId, onChannel]);

  // Alt+↑ and Alt+↓ move through the channels
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || !channels || !open) return;
      e.preventDefault();
      const i = channels.findIndex(c => c.id === open.id);
      go(channels[(i + (e.key === 'ArrowDown' ? 1 : -1) + channels.length) % channels.length].id);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [channels, open, go]);

  const removeChannel = async (c: Channel) => {
    if (!window.confirm(`Delete #${c.name} and every message in it? This can’t be undone.`)) return;
    setDialog(null);
    try { onChannel(null); await chatService.deleteChannel(team.id, c.id); toast(`Deleted #${c.name}`); } catch { toast('Could not delete the channel', 'error'); }
  };

  if (error) {
    return <div className="ui-card ch is-message"><h3>Chat isn’t available right now</h3><p>Check your connection and reload the page.</p></div>;
  }

  const others = chat.teams.filter(t => t.id !== team.id);
  const elsewhere = others.some(t => Object.keys(chat.unread(t.id)).length > 0);
  const groups: { title: string; list: Channel[] }[] = [
    { title: 'Channels', list: (channels ?? []).filter(c => !c.event) },
    { title: 'Events', list: (channels ?? []).filter(c => c.event) },
  ];

  return (
    <div className={`ch ui-card${open && phone ? ' is-open' : ''}`}>
      <nav className="ch-list" aria-label="Channels">
        <button className="ch-team" onClick={e => setTeamsAt(e.currentTarget.getBoundingClientRect())} aria-haspopup="menu">
          <span className="tm-team-badge" style={{ background: team.bannerColor || 'var(--deep)' }}>{initials(team.name)}</span>
          <span className="ch-team-text"><b>{team.name}</b><span>{team.members.length} {team.members.length === 1 ? 'member' : 'members'}</span></span>
          {elsewhere && <i className="ch-dot" />}<ChevronsUpDown size={16} />
        </button>
        <div className="ch-list-scroll">
          {!channels ? <div className="ch-list-skel">{[70, 55, 82].map(w => <span key={w} className="ui-skeleton" style={{ width: `${w}%` }} />)}</div> : groups.map(g => (g.list.length > 0 || g.title === 'Channels') && (
            <div key={g.title} className="ch-group">
              <h3>{g.title}{g.title === 'Channels' && <button onClick={() => setDialog('new')} aria-label="New channel" title="New channel"><Plus size={16} /></button>}</h3>
              {g.list.map(c => {
                const u = unread[c.id], ev = ruleEvent(c.event), muted = !!read?.muted?.[c.id];
                return (
                  <button key={c.id} className={`ch-item${open?.id === c.id ? ' is-active' : ''}${u?.count ? ' is-unread' : ''}${muted ? ' is-muted' : ''}`} aria-current={open?.id === c.id} onClick={() => onChannel(c.id)}>
                    <span className="ch-item-icon" style={ev && { ['--ev' as string]: ev.color }}>{ev ? <EventArt slug={ev.slug} /> : c.kind === 'news' ? <Megaphone size={16} /> : <Hash size={16} />}</span>
                    <span className="ch-item-text"><b>{c.name}</b>{phone && c.lastText && <span>{c.lastBy === uid ? 'You' : c.lastName}: {c.lastText}</span>}</span>
                    {phone && c.lastAt && <time>{ago(c.lastAt.toMillis())}</time>}
                    {muted && <BellOff size={14} aria-label="Muted" />}
                    {u && <span className={`ch-badge${u.mentioned ? ' is-mention' : ''}`} aria-label={u.mentioned ? 'You were mentioned' : `${u.count} unread`}>{u.mentioned ? `@${u.count > 1 ? ` ${u.count}` : ''}` : u.count > 99 ? '99+' : u.count}</span>}
                  </button>
                );
              })}
            </div>
          ))}
          {channels && channels.length === 1 && <button className="ch-suggest" onClick={() => setDialog('new')}><Plus size={16} /><span><b>Add a channel</b><span>One per event keeps build talk out of study talk.</span></span></button>}
        </div>
      </nav>

      {open && channels && read
        ? <Conversation key={`${team.id}/${open.id}`} team={team} channel={open} channels={channels} me={{ uid, name: myName }} moderator={moderator} people={people} reports={reports}
            target={message} onTargetDone={targetDone} onBack={() => onChannel(null)} onChannel={go} onEdit={() => setDialog(open)} onDelete={() => void removeChannel(open)} />
        : !phone && <section className="ch-main" />}

      {teamsAt && (
        <Pop at={teamsAt} label="Your teams" className="ch-menu ch-teams" onClose={() => setTeamsAt(null)}>
          {[team, ...others].map(t => (
            <button key={t.id} role="menuitem" onClick={() => { setTeamsAt(null); if (t.id !== team.id) onTeam(t.id); }}>
              <span className="tm-team-badge" style={{ background: t.bannerColor || 'var(--deep)' }}>{initials(t.name)}</span>
              <span className="ch-team-text"><b>{t.name}</b><span>Division {t.division}</span></span>
              {t.id === team.id ? <Check size={16} /> : Object.keys(chat.unread(t.id)).length > 0 && <i className="ch-dot" />}
            </button>
          ))}
          <button role="menuitem" onClick={() => { setTeamsAt(null); onAdd(); }}><Users size={17} />Join or create a team</button>
        </Pop>
      )}
      {dialog && (
        <ChannelDialog channel={dialog === 'new' ? undefined : dialog} channels={channels ?? []} moderator={moderator} onClose={() => setDialog(null)}
          onDelete={dialog !== 'new' && moderator && dialog.id !== GENERAL ? () => void removeChannel(dialog) : undefined}
          onSave={async c => {
            try {
              if (dialog === 'new') { const id = await chatService.createChannel(team.id, uid, c); setDialog(null); onChannel(id); }
              else { await chatService.updateChannel(team.id, uid, dialog, c); setDialog(null); toast('Channel updated'); }
            } catch (e) { console.error(e); toast('That didn’t save. Try again.', 'error'); }
          }} />
      )}
    </div>
  );
}
