/**
 * Title, description and address of every page a visitor can open without signing in.
 * The app uses it when you move between pages. The build (vite.config.ts) uses it to write one
 * HTML file per page and the sitemap, so search engines see each guide as its own page.
 */
import { EVENTS } from './events';
import { BLURBS } from '../data/guides/blurbs';
import { GUIDE_COUNTS } from '../data/guides/counts';
import { RULE_EVENTS } from './ruleEvents';
import { RULE_FACTS } from '../data/rules/facts';
import { BUILD_EVENTS, PLANNER_NAMES, hasBuildTool } from './buildTools/events';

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

const models = RULE_EVENTS.filter(e => RULE_FACTS[e.wikiId].model).length;
const rules: PageMeta[] = RULE_EVENTS.map(e => ({
  path: `/rules/${e.wikiId}`,
  title: `${e.name} rules 2027, explained | Sciolytics`,
  description: `${RULE_FACTS[e.wikiId].sum} The 2027 Science Olympiad rules in plain words with rule numbers${RULE_FACTS[e.wikiId].model ? ' and a 3D model' : ''}, ${e.divisions.length > 1 ? 'Divisions B and C' : `Division ${e.divisions[0]}`}.`,
  heading: `${e.name} rules 2027, explained`,
}));

const build: PageMeta[] = RULE_EVENTS.filter(e => hasBuildTool(e.wikiId)).map(e => {
  const { planner } = BUILD_EVENTS[e.wikiId];
  return {
    path: `/build/${e.wikiId}`,
    title: `${e.name} score calculator 2027 | Sciolytics`,
    description: `Score ${/^[aeiou]/i.test(e.name) ? 'an' : 'a'} ${e.name} run with the 2027 Science Olympiad rules, log your practice and see what you would likely get on tournament day.${planner ? ` With a ${PLANNER_NAMES[planner].toLowerCase()}.` : ''} Free, ${e.divisions.length > 1 ? 'Divisions B and C' : `Division ${e.divisions[0]}`}.`,
    heading: `${e.name} score calculator 2027`,
  };
});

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
    path: '/rules',
    title: 'Science Olympiad 2027 rules, explained | Sciolytics',
    description: `The 2027 rules for ${rules.length} events in plain words, Division B and C, with rule numbers, checklists and ${models} 3D models. Search them all at once.`,
    heading: 'Science Olympiad 2027 rules, explained',
  },
  ...rules,
  {
    path: '/build',
    title: 'Science Olympiad 2027 build event score calculators | Sciolytics',
    description: `Free score calculators and practice logs for ${build.length} Science Olympiad build events, with track simulators for Hovercraft, Scrambler and Electric Vehicle.`,
    heading: 'Science Olympiad 2027 build event score calculators',
  },
  ...build,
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
  {
    path: '/terms',
    title: 'Terms of Service | Sciolytics',
    description: 'The agreement for using Sciolytics: accounts, what you write, teams, study material and AI feedback, in plain language.',
    heading: 'Terms of Service',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Sciolytics',
    description: 'What Sciolytics keeps about you, who can see it, and how to download or delete it. No ads, no trackers, nothing sold.',
    heading: 'Privacy Policy',
  },
  {
    path: '/guidelines',
    title: 'Community Guidelines | Sciolytics',
    description: 'How to treat people in Sciolytics team chat and public tests, and how to report a problem.',
    heading: 'Community Guidelines',
  },
  {
    path: '/copyright',
    title: 'Copyright and Takedowns | Sciolytics',
    description: 'Where Sciolytics material comes from, and how to ask for something of yours to be removed.',
    heading: 'Copyright and Takedowns',
  },
];

const byPath = new Map(PUBLIC_PAGES.map(p => [p.path, p]));

/** The public page at this address, with or without a trailing slash. */
export const publicPage = (pathname: string) => byPath.get(pathname.replace(/\/+$/, '') || '/');

export const canonicalUrl = (page: PageMeta) => SITE_URL + page.path;
