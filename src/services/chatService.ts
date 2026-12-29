/**
 * Team chat.
 *
 * teams/{id}/channels/{cid}            name, topic, kind, event + the activity unread counts come from
 * teams/{id}/channels/{cid}/messages   messages, and replies marked with `thread`
 * teams/{id}/stream                    the messages of #general, where they were before channels existed
 * teams/{id}/typing/{uid}              who is writing, and where
 * teams/{id}/reports                   messages someone asked the moderators to look at
 * users/{uid}/chat/{teamId}            what you have read and muted; only you can see it
 */
import {
  addDoc, arrayUnion, collection, deleteDoc, deleteField, doc, getDoc, getDocs, increment, limit, onSnapshot, orderBy, query,
  serverTimestamp, setDoc, startAfter, Timestamp, updateDoc, where, writeBatch,
  type DocumentData, type DocumentReference, type QueryDocumentSnapshot, type WriteBatch,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Team } from './firestoreService';

export const GENERAL = 'general';
export const MAX_TEXT = 4000;
export const PAGE = 40;

export type ChannelKind = 'chat' | 'news';

export interface Channel {
  id: string;
  name: string;
  topic?: string;
  /** Only moderators can post in "news" */
  kind: ChannelKind;
  /** wikiId of the event this channel is about */
  event?: string;
  createdBy?: string;
  lastAt?: Timestamp;
  lastBy?: string;
  lastName?: string;
  lastText?: string;
  count?: number;
  mentions?: Record<string, Timestamp>;
  mentionAll?: Timestamp;
}

export interface LinkCard { type: 'guide' | 'rules' | 'cards'; id: string }
export interface Poll { options: string[]; many: boolean }

export interface ChatMessage {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: Timestamp;
  editedAt?: Timestamp | null;
  pinnedAt?: Timestamp | null;
  deletedAt?: Timestamp | null;
  customTestId?: string;
  customTestTitle?: string;
  link?: LinkCard;
  poll?: Poll;
  votes?: Record<string, number[]>;
  reactions?: Record<string, string[]>;
  /** The message this one replies to */
  thread?: string;
  replyCount?: number;
  lastReplyAt?: Timestamp;
  lastReplyBy?: string;
  repliers?: string[];
  /** Not on the server yet */
  sending?: boolean;
}

export interface Draft {
  content: string;
  link?: LinkCard;
  test?: { id: string; title: string };
  poll?: Poll;
  /** People to notify, by user id */
  mentions?: string[];
  everyone?: boolean;
}

export interface ReadState {
  read?: Record<string, { at: Timestamp; n: number }>;
  muted?: Record<string, boolean>;
  /** People whose messages you chose not to see */
  hidden?: Record<string, boolean>;
}
export interface Me { uid: string; name: string }
export interface Report { id: string; channelId: string; messageId: string; authorName: string; excerpt: string; reason: string; by: string; byName: string; at: Timestamp }

const team = (teamId: string, ...rest: string[]) => doc(db, 'teams', teamId, ...rest);
const channelRef = (teamId: string, id: string) => team(teamId, 'channels', id);
const messagesCol = (teamId: string, id: string) => id === GENERAL ? collection(db, 'teams', teamId, 'stream') : collection(db, 'teams', teamId, 'channels', id, 'messages');
const readRef = (uid: string, teamId: string) => doc(db, 'users', uid, 'chat', teamId);

const toMessage = (d: QueryDocumentSnapshot<DocumentData>): ChatMessage => {
  const m = d.data({ serverTimestamps: 'estimate' });
  return { ...m, id: d.id, timestamp: m.timestamp ?? Timestamp.now(), sending: d.get('timestamp') === null || undefined } as ChatMessage;
};

/** Plain first line for previews and notifications. Mention codes become names. */
export function plainText(content: string, names: Record<string, string> = {}): string {
  return content
    .replace(/<@([\w-]+)>/g, (_, id: string) => `@${names[id] ?? 'teammate'}`)
    .replace(/<!team>/g, '@team')
    .replace(/```[\s\S]*?```/g, m => m.slice(3, -3).trim())
    .replace(/(\*\*|~~|`|^> ?)/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const preview = (d: Draft, names: Record<string, string>) =>
  (plainText(d.content, names) || (d.test ? d.test.title : d.poll ? 'Poll' : 'Shared a page')).slice(0, 160);

/** Commits deletes in groups Firestore accepts. */
async function removeAll(refs: DocumentReference[]) {
  for (let i = 0; i < refs.length; i += 400) {
    const batch: WriteBatch = writeBatch(db);
    refs.slice(i, i + 400).forEach(r => batch.delete(r));
    await batch.commit();
  }
}

export const chatService = {
  // ── Teams you're on, live ──
  watchTeams(uid: string, cb: (teams: Team[]) => void) {
    return onSnapshot(query(collection(db, 'teams'), where('members', 'array-contains', uid)), s => cb(s.docs.map(d => ({ ...d.data(), id: d.id } as Team))), console.error);
  },

  // ── Channels ──
  watchChannels(teamId: string, cb: (channels: Channel[]) => void, fail: (e: Error) => void) {
    return onSnapshot(collection(db, 'teams', teamId, 'channels'), snap => {
      const list = snap.docs.map(d => {
        const c = d.data({ serverTimestamps: 'estimate' });
        return { ...c, id: d.id, name: c.name ?? d.id, kind: c.kind ?? 'chat' } as Channel;
      });
      // Teams from before channels have no record of #general until someone posts
      if (!list.some(c => c.id === GENERAL)) list.push({ id: GENERAL, name: GENERAL, kind: 'chat' });
      const rank = (c: Channel) => (c.id === GENERAL ? 0 : c.kind === 'news' ? 1 : 2);
      cb(list.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)));
    }, fail);
  },

  async createChannel(teamId: string, uid: string, c: { name: string; topic: string; kind: ChannelKind; event?: string }): Promise<string> {
    const ref = doc(collection(db, 'teams', teamId, 'channels'));
    await setDoc(ref, { name: c.name, topic: c.topic, kind: c.kind, ...(c.event ? { event: c.event } : {}), createdBy: uid, createdAt: serverTimestamp() });
    return ref.id;
  },

  async updateChannel(teamId: string, uid: string, before: Channel, c: { name: string; topic: string; kind: ChannelKind; event?: string }): Promise<void> {
    const ref = channelRef(teamId, before.id);
    // #general has no record until someone posts
    if (before.id === GENERAL && !(await getDoc(ref)).exists()) {
      await setDoc(ref, { name: GENERAL, topic: c.topic, kind: 'chat', createdBy: uid, createdAt: serverTimestamp() });
      return;
    }
    await setDoc(ref, { name: c.name, topic: c.topic, kind: c.kind, event: c.event ? c.event : deleteField() }, { merge: true });
  },

  /** Deletes the channel and everything said in it. */
  async deleteChannel(teamId: string, id: string): Promise<void> {
    await removeAll((await getDocs(messagesCol(teamId, id))).docs.map(d => d.ref));
    await deleteDoc(channelRef(teamId, id));
  },

  // ── What you've read ──
  now: () => Timestamp.now(),
  watchRead(uid: string, teamId: string, cb: (r: ReadState) => void) {
    return onSnapshot(readRef(uid, teamId), snap => cb((snap.data({ serverTimestamps: 'estimate' }) ?? {}) as ReadState), console.error);
  },
  async markRead(uid: string, teamId: string, seen: Record<string, { at: Timestamp; n: number }>): Promise<void> {
    await setDoc(readRef(uid, teamId), { read: seen }, { merge: true });
  },
  async mute(uid: string, teamId: string, id: string, on: boolean): Promise<void> {
    await setDoc(readRef(uid, teamId), { muted: { [id]: on ? true : deleteField() } }, { merge: true });
  },
  async hide(uid: string, teamId: string, person: string, on: boolean): Promise<void> {
    await setDoc(readRef(uid, teamId), { hidden: { [person]: on ? true : deleteField() } }, { merge: true });
  },

  // ── Messages ──
  watchLatest(teamId: string, id: string, cb: (docs: ChatMessage[], removed: ChatMessage[]) => void, fail: (e: Error) => void) {
    return onSnapshot(query(messagesCol(teamId, id), orderBy('timestamp', 'desc'), limit(PAGE)), { includeMetadataChanges: true }, snap => {
      cb(snap.docs.map(toMessage).reverse(), snap.docChanges().filter(c => c.type === 'removed').map(c => toMessage(c.doc)));
    }, fail);
  },
  async older(teamId: string, id: string, before: Timestamp, n = PAGE): Promise<ChatMessage[]> {
    const snap = await getDocs(query(messagesCol(teamId, id), orderBy('timestamp', 'desc'), startAfter(before), limit(n)));
    return snap.docs.map(toMessage).reverse();
  },
  async one(teamId: string, id: string, messageId: string): Promise<ChatMessage | null> {
    const snap = await getDoc(doc(messagesCol(teamId, id), messageId));
    return snap.exists() ? toMessage(snap) : null;
  },
  watchThread(teamId: string, id: string, parent: string, cb: (parent: ChatMessage | null, replies: ChatMessage[]) => void, fail: (e: Error) => void) {
    let top: ChatMessage | null | undefined;
    let replies: ChatMessage[] | undefined;
    const tell = () => { if (top !== undefined && replies) cb(top, replies); };
    const stops = [
      onSnapshot(doc(messagesCol(teamId, id), parent), s => { top = s.exists() ? toMessage(s) : null; tell(); }, fail),
      onSnapshot(query(messagesCol(teamId, id), where('thread', '==', parent)), { includeMetadataChanges: true }, s => {
        replies = s.docs.map(toMessage).sort((a, b) => a.timestamp.toMillis() - b.timestamp.toMillis());
        tell();
      }, fail),
    ];
    return () => stops.forEach(f => f());
  },
  async pinned(teamId: string, id: string): Promise<ChatMessage[]> {
    const snap = await getDocs(query(messagesCol(teamId, id), where('pinnedAt', '>', Timestamp.fromMillis(0)), orderBy('pinnedAt', 'desc'), limit(50)));
    return snap.docs.map(toMessage);
  },
  async threads(teamId: string, id: string): Promise<ChatMessage[]> {
    const snap = await getDocs(query(messagesCol(teamId, id), orderBy('lastReplyAt', 'desc'), limit(30)));
    return snap.docs.map(toMessage).filter(m => (m.replyCount ?? 0) > 0);
  },

  async send(teamId: string, id: string, me: Me, d: Draft, names: Record<string, string> = {}, parent?: ChatMessage): Promise<void> {
    const batch = writeBatch(db);
    batch.set(doc(messagesCol(teamId, id)), {
      authorId: me.uid,
      authorName: me.name.slice(0, 100),
      content: d.content.slice(0, MAX_TEXT),
      timestamp: serverTimestamp(),
      editedAt: null,
      pinnedAt: null,
      ...(d.test ? { customTestId: d.test.id, customTestTitle: d.test.title.slice(0, 300) } : {}),
      ...(d.link ? { link: d.link } : {}),
      ...(d.poll ? { poll: d.poll } : {}),
      ...(parent ? { thread: parent.id } : {}),
    });
    const pinged = new Set(d.mentions ?? []);
    if (parent) {
      batch.update(doc(messagesCol(teamId, id), parent.id), { replyCount: increment(1), lastReplyAt: serverTimestamp(), lastReplyBy: me.uid, repliers: arrayUnion(me.uid) });
      // A reply reaches everyone already in the thread
      [parent.authorId, ...(parent.repliers ?? [])].forEach(u => pinged.add(u));
    }
    pinged.delete(me.uid);
    const mentions = pinged.size ? { mentions: Object.fromEntries([...pinged].slice(0, 60).map(u => [u, serverTimestamp()])) } : {};
    if (!parent) {
      batch.set(channelRef(teamId, id), {
        lastAt: serverTimestamp(), lastBy: me.uid, lastName: me.name.slice(0, 100), lastText: preview(d, names), count: increment(1),
        ...mentions, ...(d.everyone ? { mentionAll: serverTimestamp() } : {}),
      }, { merge: true });
    } else if (pinged.size && (id !== GENERAL || (await getDoc(channelRef(teamId, id))).exists())) {
      batch.set(channelRef(teamId, id), mentions, { merge: true });
    }
    await batch.commit();
  },
  /** The channel keeps a preview of its latest message, which has to change along with it. */
  async isLatest(teamId: string, id: string, m: ChatMessage): Promise<boolean> {
    if (m.thread) return false;
    const last = (await getDoc(channelRef(teamId, id))).data()?.lastAt as Timestamp | undefined;
    return !!last && last.isEqual(m.timestamp);
  },
  async edit(teamId: string, id: string, m: ChatMessage, content: string, names: Record<string, string> = {}): Promise<void> {
    const latest = await this.isLatest(teamId, id, m);
    const batch = writeBatch(db);
    batch.update(doc(messagesCol(teamId, id), m.id), { content: content.slice(0, MAX_TEXT), editedAt: serverTimestamp() });
    if (latest) batch.update(channelRef(teamId, id), { lastText: preview({ content }, names) });
    await batch.commit();
  },
  /** A message with replies is emptied instead, so the replies keep their place. */
  async remove(teamId: string, id: string, m: ChatMessage): Promise<void> {
    const latest = await this.isLatest(teamId, id, m);
    const ref = doc(messagesCol(teamId, id), m.id);
    const batch = writeBatch(db);
    if (m.replyCount) {
      const gone = Object.fromEntries((['link', 'customTestId', 'customTestTitle', 'poll', 'votes', 'reactions'] as const).filter(k => m[k] !== undefined).map(k => [k, deleteField()]));
      batch.update(ref, { authorName: '', content: '', deletedAt: serverTimestamp(), pinnedAt: null, ...gone });
    } else batch.delete(ref);
    if (m.thread) {
      const parent = doc(messagesCol(teamId, id), m.thread);
      if ((await getDoc(parent)).exists()) batch.update(parent, { replyCount: increment(-1) });
    } else if (latest) batch.update(channelRef(teamId, id), { lastText: '' });
    await batch.commit();
  },
  async pin(teamId: string, id: string, m: ChatMessage): Promise<void> {
    await updateDoc(doc(messagesCol(teamId, id), m.id), { pinnedAt: m.pinnedAt ? null : serverTimestamp() });
  },
  async react(teamId: string, id: string, m: ChatMessage, uid: string, emoji: string): Promise<void> {
    const mine = m.reactions?.[uid] ?? [];
    const next = mine.includes(emoji) ? mine.filter(e => e !== emoji) : [...mine, emoji].slice(-12);
    await updateDoc(doc(messagesCol(teamId, id), m.id), { [`reactions.${uid}`]: next.length ? next : deleteField() });
  },
  async vote(teamId: string, id: string, m: ChatMessage, uid: string, option: number): Promise<void> {
    const mine = m.votes?.[uid] ?? [];
    const next = mine.includes(option) ? mine.filter(o => o !== option) : m.poll?.many ? [...mine, option] : [option];
    await updateDoc(doc(messagesCol(teamId, id), m.id), { [`votes.${uid}`]: next.length ? next : deleteField() });
  },

  // ── Typing ──
  async typing(teamId: string, me: Me, channel: string): Promise<void> {
    await setDoc(team(teamId, 'typing', me.uid), { name: me.name.slice(0, 100), channel, at: serverTimestamp() });
  },
  async stopTyping(teamId: string, uid: string): Promise<void> {
    await deleteDoc(team(teamId, 'typing', uid));
  },
  watchTyping(teamId: string, channel: string, cb: (people: { uid: string; name: string; at: number }[]) => void) {
    return onSnapshot(query(collection(db, 'teams', teamId, 'typing'), where('channel', '==', channel)), snap => {
      cb(snap.docs.map(d => { const t = d.data({ serverTimestamps: 'estimate' }); return { uid: d.id, name: t.name as string, at: (t.at as Timestamp).toMillis() }; }));
    }, () => cb([]));
  },

  // ── Reports ──
  async report(teamId: string, id: string, m: ChatMessage, me: Me, reason: string, names: Record<string, string>): Promise<void> {
    await addDoc(collection(db, 'teams', teamId, 'reports'), {
      channelId: id, messageId: m.id, authorName: m.authorName, excerpt: plainText(m.content, names).slice(0, 280),
      reason: reason.slice(0, 500), by: me.uid, byName: me.name, at: serverTimestamp(),
    });
  },
  watchReports(teamId: string, cb: (r: Report[]) => void) {
    return onSnapshot(query(collection(db, 'teams', teamId, 'reports'), orderBy('at', 'desc'), limit(50)),
      snap => cb(snap.docs.map(d => ({ ...d.data({ serverTimestamps: 'estimate' }), id: d.id } as Report))), () => cb([]));
  },
  async closeReport(teamId: string, reportId: string): Promise<void> {
    await deleteDoc(team(teamId, 'reports', reportId));
  },

  // ── Clean-up ──
  /** Everything in a team's chat. Runs before the team itself is deleted. */
  async deleteAll(teamId: string): Promise<void> {
    const channels = await getDocs(collection(db, 'teams', teamId, 'channels'));
    for (const c of channels.docs) if (c.id !== GENERAL) await removeAll((await getDocs(messagesCol(teamId, c.id))).docs.map(d => d.ref));
    const rest = await Promise.all(['stream', 'reports', 'typing'].map(n => getDocs(collection(db, 'teams', teamId, n))));
    await removeAll([...channels.docs, ...rest.flatMap(s => s.docs)].map(d => d.ref));
  },
  /** Everything one person wrote in a team. */
  async mine(teamId: string, uid: string): Promise<{ channel: string; text: string; at: Timestamp }[]> {
    const channels = await getDocs(collection(db, 'teams', teamId, 'channels'));
    const names = new Map([[GENERAL, GENERAL], ...channels.docs.map(c => [c.id, (c.data().name as string) ?? c.id] as [string, string])]);
    const lists = await Promise.all([...names].map(async ([id, channel]) =>
      (await getDocs(query(messagesCol(teamId, id), where('authorId', '==', uid)))).docs.map(toMessage).map(m => ({ channel, text: m.content, at: m.timestamp }))));
    return lists.flat().sort((a, b) => a.at.toMillis() - b.at.toMillis());
  },
  /** Your own messages in one team, for when you delete your account. */
  async deleteMine(teamId: string, uid: string): Promise<void> {
    const channels = await getDocs(collection(db, 'teams', teamId, 'channels'));
    for (const id of new Set([GENERAL, ...channels.docs.map(c => c.id)])) {
      const mine = await getDocs(query(messagesCol(teamId, id), where('authorId', '==', uid)));
      // Anything in a thread goes one at a time, so the thread's count stays right
      const threaded = (d: QueryDocumentSnapshot<DocumentData>) => !!d.data().thread || d.data().replyCount > 0;
      for (const d of mine.docs.filter(threaded)) await this.remove(teamId, id, toMessage(d));
      await removeAll(mine.docs.filter(d => !threaded(d)).map(d => d.ref));
      if (channels.docs.find(c => c.id === id)?.data().lastBy === uid) await updateDoc(channelRef(teamId, id), { lastText: '', lastName: '' });
    }
    await this.stopTyping(teamId, uid).catch(() => {});
    await deleteDoc(readRef(uid, teamId)).catch(() => {});
  },
};
