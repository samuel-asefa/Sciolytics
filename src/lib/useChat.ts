import { useCallback, useEffect, useRef, useState } from 'react';
import { chatService, PAGE, type Channel, type ChatMessage, type ReadState } from '../services/chatService';

export interface Unread { count: number; mentioned: boolean }

const ms = (t?: { toMillis: () => number }) => t?.toMillis() ?? 0;

/** What someone hasn't read in each channel of a team. */
export function unreadIn(channels: Channel[] | undefined, state: ReadState | undefined, uid: string): Record<string, Unread> {
  const out: Record<string, Unread> = {};
  // Before a first visit there's nothing to catch up on
  if (!channels || !state?.read) return out;
  for (const c of channels) {
    const seen = state.read[c.id];
    const count = state.muted?.[c.id] ? 0 : Math.max(0, (c.count ?? 0) - (seen?.n ?? 0));
    const mentioned = Math.max(ms(c.mentions?.[uid]), c.lastBy !== uid && count ? ms(c.mentionAll) : 0) > ms(seen?.at);
    if (count || mentioned) out[c.id] = { count, mentioned };
  }
  return out;
}

const byTime = (a: ChatMessage, b: ChatMessage) => a.timestamp.toMillis() - b.timestamp.toMillis();

/** Live messages of one channel, with older ones added as you scroll up. */
export function useMessages(teamId: string, channelId: string) {
  const store = useRef(new Map<string, ChatMessage>());
  const live = useRef(new Set<string>());
  const [list, setList] = useState<ChatMessage[]>([]);
  const [ready, setReady] = useState(false);
  const [more, setMore] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const busy = useRef(false);
  const tell = useCallback(() => setList([...store.current.values()].sort(byTime)), []);

  useEffect(() => {
    store.current = new Map();
    live.current = new Set();
    busy.current = false;
    setList([]); setReady(false); setMore(false); setError(null);
    let first = true;
    return chatService.watchLatest(teamId, channelId, (docs, removed) => {
      const full = docs.length === PAGE;
      // After a long time offline the newest page may not touch what's on screen, so start over from it
      if (!first && full && !docs.some(m => live.current.has(m.id))) { store.current = new Map(); setMore(true); }
      const oldest = docs[0]?.timestamp.toMillis() ?? 0;
      // A message leaves the live page when newer ones push it out, or when it's deleted
      for (const m of removed) if (!(full && m.timestamp.toMillis() < oldest)) store.current.delete(m.id);
      docs.forEach(m => store.current.set(m.id, m));
      live.current = new Set(docs.map(m => m.id));
      if (first) setMore(full);
      first = false;
      setReady(true);
      tell();
    }, e => { setError(e); setReady(true); });
  }, [teamId, channelId, tell]);

  /** Returns the time of the oldest message now on hand, or null when there was nothing to load. */
  const loadOlder = useCallback(async (n = PAGE): Promise<number | null> => {
    const at = [...store.current.values()].sort(byTime)[0]?.timestamp;
    if (busy.current || !at) return null;
    busy.current = true;
    const from = store.current;
    try {
      const got = await chatService.older(teamId, channelId, at, n);
      if (store.current !== from) return null;
      got.forEach(m => store.current.set(m.id, m));
      setMore(got.length === n);
      tell();
      return got[0]?.timestamp.toMillis() ?? null;
    } finally { busy.current = false; }
  }, [teamId, channelId, tell]);

  /** Messages above the live page don't update by themselves, so read one again after changing it. */
  const refresh = useCallback(async (id: string) => {
    if (live.current.has(id) || !store.current.has(id)) return;
    const m = await chatService.one(teamId, channelId, id);
    if (m) store.current.set(id, m); else store.current.delete(id);
    tell();
  }, [teamId, channelId, tell]);

  return { list, ready, more, error, loadOlder, refresh };
}

/** Who is writing in this channel right now. */
export function useTyping(teamId: string, channelId: string, uid: string) {
  const [people, setPeople] = useState<{ uid: string; name: string; at: number }[]>([]);
  const [, tick] = useState(0);
  useEffect(() => chatService.watchTyping(teamId, channelId, setPeople), [teamId, channelId]);
  const now = Date.now();
  const active = people.filter(p => p.uid !== uid && now - p.at < 9000);
  useEffect(() => {
    if (!active.length) return;
    const t = window.setTimeout(() => tick(n => n + 1), 3000);
    return () => window.clearTimeout(t);
  });
  return active.map(p => p.name);
}
