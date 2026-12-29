import { createContext, useContext } from 'react';
import type { Channel, ChatMessage } from '../../services/chatService';
import type { Team } from '../../services/firestoreService';
import type { FormatContext } from './format';

export interface Person { uid: string; name: string; role?: { name: string; color: string }; owner: boolean }

/** What every message needs to know about where it is and what can be done with it. */
export interface ChatView {
  team: Team;
  channel: Channel;
  me: string;
  moderator: boolean;
  people: Person[];
  person: (uid: string, fallback?: string) => Person;
  format: FormatContext;
  hidden: Record<string, boolean>;
  /** When you last read this channel, in milliseconds */
  seen: number;
  /** When you last had a thread open */
  threadSeen: (id: string) => number;
  react: (m: ChatMessage, emoji: string) => void;
  vote: (m: ChatMessage, option: number) => void;
  openThread: (m: ChatMessage) => void;
  openMenu: (m: ChatMessage, at: DOMRect) => void;
  openEmoji: (m: ChatMessage, at: DOMRect) => void;
  openPerson: (uid: string, at: DOMRect) => void;
}

export const ViewContext = createContext<ChatView | null>(null);
export function useView(): ChatView {
  const v = useContext(ViewContext);
  if (!v) throw new Error('Chat message outside a conversation');
  return v;
}

const TINTS = ['#23506f', '#1f6f78', '#2f6b45', '#7a5a14', '#9a4a1c', '#a53c50', '#8d3468', '#5b3ca8', '#31406b'];
/** The same person gets the same color everywhere. */
export const tint = (uid: string) => TINTS[[...uid].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % TINTS.length];

export const initials = (name: string) => name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

export const clock = (at: number) => new Date(at).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

const dayStart = (at: number) => new Date(at).setHours(0, 0, 0, 0);
export const sameDay = (a: number, b: number) => dayStart(a) === dayStart(b);
export function dayName(at: number): string {
  const days = Math.round((dayStart(Date.now()) - dayStart(at)) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  const d = new Date(at);
  return d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', ...(d.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) });
}
export function ago(at: number): string {
  const min = Math.floor((Date.now() - at) / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min} min ago`;
  if (min < 1440 && sameDay(at, Date.now())) return `today at ${clock(at)}`;
  return new Date(at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

/** Scrolls one message to the middle of its own list, leaving the page where it is. */
export function centerIn(list: HTMLElement | null, el: Element | null | undefined) {
  if (!list || !el) return;
  const a = list.getBoundingClientRect(), b = el.getBoundingClientRect();
  list.scrollTop += b.top - a.top - (a.height - b.height) / 2;
}
