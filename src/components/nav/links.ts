import type { LucideIcon } from 'lucide-react';
import {
  Bookmark, BookOpen, Calendar, CalendarCheck, Calculator, ChartColumn, CircleHelp, FileText, Globe, Handshake,
  Atom, House, KeyRound, Layers, Scale, SquarePen, TrendingUp, Trophy, Users, Zap,
} from 'lucide-react';
import type { StickerName } from '../Sticker';

export interface NavItem { to: string; label: string; text: string; icon: LucideIcon; sticker: StickerName; isNew?: boolean }
export interface NavTab { id: string; label: string; icon: LucideIcon; to?: string; items?: NavItem[] }

export const TABS: NavTab[] = [
  { id: 'home', label: 'Home', icon: House, to: '/dashboard' },
  {
    id: 'practice', label: 'Practice', icon: CircleHelp, items: [
      { to: '/practice', label: 'Question bank', text: 'Pick an event and build a test', icon: CircleHelp, sticker: 'questions' },
      { to: '/rush', label: 'Question Rush', text: 'Beat the clock for three stars', icon: Zap, sticker: 'rush', isNew: true },
      { to: '/partner', label: 'Partner mode', text: 'One answer sheet, two people', icon: Handshake, sticker: 'partner' },
      { to: '/build', label: 'Build tools', text: 'Score runs and log practice', icon: Calculator, sticker: 'build', isNew: true },
      { to: '/community', label: 'Community tests', text: 'Take what other teams wrote', icon: Globe, sticker: 'medal' },
    ],
  },
  {
    id: 'study', label: 'Study', icon: BookOpen, items: [
      { to: '/planner', label: 'Study planner', text: 'A week built around tournament day', icon: CalendarCheck, sticker: 'planner', isNew: true },
      { to: '/flashcards', label: 'Flashcards', text: 'Your misses come back sooner', icon: Layers, sticker: 'cards' },
      { to: '/wiki', label: 'Event wiki', text: 'Notes you can highlight', icon: BookOpen, sticker: 'wiki' },
      { to: '/rules', label: '2027 rules', text: 'Plain words, with 3D models', icon: Scale, sticker: 'rules', isNew: true },
      { to: '/cheatsheets', label: 'Cheat sheets', text: 'Fill one page, both sides', icon: FileText, sticker: 'notes' },
      { to: '/bookmarks', label: 'Bookmarks', text: 'Questions you saved', icon: Bookmark, sticker: 'bookmark' },
    ],
  },
  {
    id: 'team', label: 'Team', icon: Users, items: [
      { to: '/teams', label: 'Team HQ', text: 'Chat, rosters and assignments', icon: Users, sticker: 'team' },
      { to: '/upcoming', label: 'Team calendar', text: 'Practices, meetings and due dates', icon: Calendar, sticker: 'calendar' },
      { to: '/create', label: 'Create a test', text: 'Write one, or draft it from notes', icon: SquarePen, sticker: 'builder' },
      { to: '/load-test', label: 'Open a shared test', text: 'Paste the link or code', icon: KeyRound, sticker: 'key' },
    ],
  },
  {
    id: 'progress', label: 'Progress', icon: TrendingUp, items: [
      { to: '/level', label: 'Your level', text: 'Quests, streak and badges', icon: Atom, sticker: 'atom', isNew: true },
      { to: '/leaderboard', label: 'Leaderboard', text: 'Your team, leagues and duels', icon: Trophy, sticker: 'trophy', isNew: true },
      { to: '/analytics', label: 'Analytics', text: 'Accuracy by event and skill', icon: ChartColumn, sticker: 'chart' },
    ],
  },
];

const under = (path: string, to: string) => path === to || path.startsWith(`${to}/`);

/** Which tab a page belongs to. */
export function tabOf(path: string): string | null {
  if (under(path, '/test')) return 'practice';
  return TABS.find(t => (t.to ? under(path, t.to) : t.items!.some(i => under(path, i.to))))?.id ?? null;
}
