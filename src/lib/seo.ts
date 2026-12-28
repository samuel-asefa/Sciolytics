/**
 * Title, description and address of every page a visitor can open without signing in.
 * The app uses it when you move between pages. The build (vite.config.ts) uses it to write one
 * HTML file per page and the sitemap, so search engines see each guide as its own page.
 */
import { EVENTS } from './events';
import { BLURBS } from '../data/guides/blurbs';
import { GUIDE_COUNTS } from '../data/guides/counts';

export const SITE_URL = 'https://sciolytics.vercel.app';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  heading: string;
}

export const HOME: PageMeta = {
  path: '/',
  title: 'Sciolytics | Free Science Olympiad Practice Tests, Flashcards & Analytics',
  description: 'Sciolytics is a free Science Olympiad study platform: practice questions for every event, AI-graded free response, flashcards, cheat sheets, event wikis, team tools and deep analytics for Division B and C.',
  heading: 'Sciolytics: free Science Olympiad practice',
};

const guides: PageMeta[] = EVENTS.filter(e => e.wikiId).map(e => ({
  path: `/wiki/${e.wikiId}`,
  title: `${e.name}: Science Olympiad 2027 guide | Sciolytics`,
  description: `${BLURBS[e.wikiId!]} Free guide and ${GUIDE_COUNTS[e.wikiId!].cards} flashcards, ${e.divisions.length > 1 ? 'Divisions B and C' : `Division ${e.divisions[0]}`}.`,
  heading: `${e.name}: Science Olympiad 2027 guide`,
}));

export const PUBLIC_PAGES: PageMeta[] = [
  HOME,
  {
    path: '/wiki',
    title: 'Science Olympiad 2027 event guides | Sciolytics',
    description: `Free guides for all ${guides.length} Science Olympiad events in the 2027 season, Division B and C, with drawings, worked examples and flashcards.`,
    heading: 'Science Olympiad 2027 event guides',
  },
  ...guides,
  {
    path: '/help',
    title: 'Help and FAQ | Sciolytics',
    description: 'Answers about practice tests, AI grading, flashcards, the study planner, teams and partner mode on Sciolytics.',
    heading: 'Help and FAQ',
  },
  {
    path: '/about',
    title: 'About Sciolytics | Free Science Olympiad practice',
    description: 'What Sciolytics is, who it is for and how each study tool works. Free for every Science Olympiad student.',
    heading: 'About Sciolytics',
  },
  {
    path: '/contact',
    title: 'Contact | Sciolytics',
    description: 'Report a wrong question, suggest a feature or ask for help with Sciolytics.',
    heading: 'Contact Sciolytics',
  },
  {
    path: '/join',
    title: 'Join us | Sciolytics',
    description: 'Help build Sciolytics: write questions, improve event guides, design or code.',
    heading: 'Join Sciolytics',
  },
];

const byPath = new Map(PUBLIC_PAGES.map(p => [p.path, p]));

/** The public page at this address, with or without a trailing slash. */
export const publicPage = (pathname: string) => byPath.get(pathname.replace(/\/+$/, '') || '/');

export const canonicalUrl = (page: PageMeta) => SITE_URL + page.path;
