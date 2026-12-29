import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { unreadIn, type Unread } from '../lib/useChat';
import { chatService, type Channel, type ReadState } from '../services/chatService';
import type { Team } from '../services/firestoreService';

interface Feed { channels?: Channel[]; read?: ReadState; error?: Error }
interface Viewing { teamId: string; channelId: string }
export interface ChatAlert { teamId: string; teamName: string; channel: Channel; count: number; mentioned: boolean }

interface ChatFeed {
  teams: Team[];
  feed: (teamId: string) => Feed;
  unread: (teamId: string) => Record<string, Unread>;
  /** Channels with something new, mentions first */
  alerts: ChatAlert[];
  mentions: number;
  /** The channel on screen doesn't count as unread while you're at the bottom of it */
  setViewing: (v: Viewing | null) => void;
}

const NOTHING: Feed = {};
const NONE: Record<string, Unread> = {};
const Context = createContext<ChatFeed>({ teams: [], feed: () => NOTHING, unread: () => NONE, alerts: [], mentions: 0, setViewing: () => {} });

/** Keeps the channel list of every team you're on live, so unread badges work on every page. */
export function ChatProvider({ uid, children }: { uid: string; children: ReactNode }) {
  const toast = useToast();
  const { pathname } = useLocation();
  const [teams, setTeams] = useState<Team[]>([]);
  const [feeds, setFeeds] = useState<Record<string, Feed>>({});
  const [viewing, setView] = useState<Viewing | null>(null);
  const viewRef = useRef<Viewing | null>(null);
  const setViewing = useCallback((v: Viewing | null) => {
    viewRef.current = v;
    setView(old => (old?.teamId === v?.teamId && old?.channelId === v?.channelId ? old : v));
  }, []);

  useEffect(() => chatService.watchTeams(uid, setTeams), [uid]);

  const ids = teams.map(t => t.id).sort().join(' ');
  useEffect(() => {
    if (!ids) return;
    const put = (id: string, part: Feed) => setFeeds(f => ({ ...f, [id]: { ...f[id], ...part } }));
    const stops = ids.split(' ').flatMap(id => {
      let last: Record<string, number> | null = null;
      return [
        chatService.watchChannels(id, channels => {
          put(id, { channels, error: undefined });
          const now = Object.fromEntries(channels.map(c => [c.id, c.mentions?.[uid]?.toMillis() ?? 0]));
          for (const c of channels) {
            const v = viewRef.current;
            const watching = v?.teamId === id && v.channelId === c.id && document.visibilityState === 'visible';
            if (last && now[c.id] > (last[c.id] ?? 0) && !watching) {
              const direct = c.lastBy !== uid && c.lastAt?.toMillis() === now[c.id];
              toast(direct ? `${c.lastName} mentioned you in #${c.name}` : `New reply for you in #${c.name}`, 'info');
            }
          }
          last = now;
        }, error => put(id, { error })),
        chatService.watchRead(uid, id, read => put(id, { read })),
      ];
    });
    return () => { stops.forEach(f => f()); setFeeds({}); };
  }, [ids, uid, toast]);

  const all = useMemo(() => {
    const out: Record<string, Record<string, Unread>> = {};
    for (const t of teams) {
      const u = unreadIn(feeds[t.id]?.channels, feeds[t.id]?.read, uid);
      if (viewing?.teamId === t.id) delete u[viewing.channelId];
      out[t.id] = u;
    }
    return out;
  }, [teams, feeds, viewing, uid]);

  const value = useMemo<ChatFeed>(() => {
    const alerts = teams.flatMap(t => (feeds[t.id]?.channels ?? []).filter(c => all[t.id]?.[c.id]).map(channel => ({ teamId: t.id, teamName: t.name, channel, ...all[t.id][channel.id] })))
      .sort((a, b) => Number(b.mentioned) - Number(a.mentioned) || (b.channel.lastAt?.toMillis() ?? 0) - (a.channel.lastAt?.toMillis() ?? 0));
    return {
      teams, alerts, setViewing,
      feed: id => feeds[id] ?? NOTHING,
      unread: id => all[id] ?? NONE,
      mentions: alerts.filter(a => a.mentioned).length,
    };
  }, [teams, feeds, all, setViewing]);

  // "(2) Teams | Sciolytics" in the browser tab. Waits a frame because each page sets its own title.
  const { mentions } = value;
  useEffect(() => {
    const t = requestAnimationFrame(() => { document.title = (mentions ? `(${mentions}) ` : '') + document.title.replace(/^\(\d+\) /, ''); });
    return () => cancelAnimationFrame(t);
  }, [mentions, pathname]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useChatFeed = () => useContext(Context);
