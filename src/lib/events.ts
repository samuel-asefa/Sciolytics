/**
 * Shared metadata for the Science Olympiad event list: division, category, colour and
 * a line icon for each event. Kept separate from the 700 KB question bank so light pages
 * (landing, nav, command palette) can import it without pulling the bank in.
 */
import {
  HeartPulse, Sprout, Dna, Biohazard, Droplets, Telescope, Earth, Satellite, Gem,
  TestTubeDiagonal, Zap, Fingerprint, Wind, Waypoints, Thermometer, Weight, Car, Cog,
  Plane, KeyRound, Cuboid, ChartSpline, Rocket, Code2, Microscope,
  Network, CloudLightning, Orbit, Footprints, Apple, Send, RollerCoaster, Egg, Blocks,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { GUIDE_COUNTS } from '../data/guides/counts';
import type { Division } from './division';

export type EventCategory =
  | 'Life, Personal & Social Science'
  | 'Earth & Space Science'
  | 'Physical Science & Chemistry'
  | 'Technology & Engineering Design'
  | 'Inquiry & Nature of Science'
  | 'Featured Trial Event';

export interface EventMeta {
  name: string;
  /** Position in the table (1-based) */
  number: number;
  slug: string;
  category: EventCategory;
  /** Division B is middle school (grades 6-9), Division C is high school (9-12) */
  divisions: Division[];
  kind: 'Study' | 'Lab' | 'Build' | 'Hybrid';
  icon: LucideIcon;
  color: string;
  /** Guide and flashcard file name in src/data/guides, when they exist */
  wikiId?: string;
}

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  'Life, Personal & Social Science': '#10b981',
  'Earth & Space Science': '#2563eb',
  'Physical Science & Chemistry': '#f59e0b',
  'Technology & Engineering Design': '#ef4444',
  'Inquiry & Nature of Science': '#0891b2',
  'Featured Trial Event': '#db2777',
};

export const CATEGORY_SHORT: Record<EventCategory, string> = {
  'Life, Personal & Social Science': 'Life Science',
  'Earth & Space Science': 'Earth & Space',
  'Physical Science & Chemistry': 'Physical & Chem',
  'Technology & Engineering Design': 'Engineering',
  'Inquiry & Nature of Science': 'Inquiry',
  'Featured Trial Event': 'Trial',
};

/** Every event has its own card colour (all pass 4.5:1 against white text). */
const EVENT_COLORS: Record<string, string> = {
  'Anatomy & Physiology': '#b83f55',
  'Botany': '#38803f',
  'Designer Genes': '#7450bd',
  'Disease Detectives': '#2b8058',
  'Water Quality': '#1f7cb5',
  'Heredity': '#9a49b0',
  'Astronomy': '#4450ab',
  'Dynamic Planet': '#23748f',
  'Remote Sensing': '#4d62bd',
  'Rocks and Minerals': '#9a4f86',
  'Meteorology': '#3f73a8',
  'Solar System': '#5a4aa8',
  'Chemistry Lab': '#6b3f9f',
  'Circuit Lab': '#a16408',
  'Forensics': '#a83e55',
  'Hovercraft': '#2b7f8b',
  'Protein Modeling': '#b84a8d',
  'Thermodynamics': '#bf4f28',
  'Crime Busters': '#a34a2c',
  'Food Science': '#956610',
  'Boomilever': '#936032',
  'Electric Vehicle': '#26805f',
  'Mission Possible': '#b84e33',
  'Wright Stuff': '#2d7ab8',
  'Elastic Launch Glider': '#1f7a96',
  'Roller Coaster': '#c23a4a',
  'Scrambler': '#87661a',
  'Codebusters': '#475470',
  'Engineering CAD': '#3a65b5',
  'Experimental Design': '#24806f',
  'Ping Pong Parachute': '#b95d1f',
  'Write It Do It': '#3f7a4a',
  'Code Craze': '#4a55c4',
};

let seq = 0;

const B: Division[] = ['B'];
const C: Division[] = ['C'];
const BC: Division[] = ['B', 'C'];

const E = (
  name: string,
  category: EventCategory,
  divisions: Division[],
  kind: EventMeta['kind'],
  icon: LucideIcon,
  wikiId?: string
): EventMeta => ({
  name,
  number: ++seq,
  slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  category,
  divisions,
  kind,
  icon,
  color: EVENT_COLORS[name] ?? CATEGORY_COLORS[category],
  wikiId,
});

const LIFE: EventCategory = 'Life, Personal & Social Science';
const EARTH: EventCategory = 'Earth & Space Science';
const PHYSICAL: EventCategory = 'Physical Science & Chemistry';
const TECH: EventCategory = 'Technology & Engineering Design';
const INQUIRY: EventCategory = 'Inquiry & Nature of Science';
const TRIAL: EventCategory = 'Featured Trial Event';

export const EVENTS: EventMeta[] = [
  E('Anatomy & Physiology', LIFE, BC, 'Study', HeartPulse, 'anatomy'),
  E('Botany', LIFE, BC, 'Study', Sprout, 'botany'),
  E('Designer Genes', LIFE, C, 'Study', Dna, 'designer-genes'),
  E('Disease Detectives', LIFE, BC, 'Study', Biohazard, 'disease-detectives'),
  E('Heredity', LIFE, B, 'Study', Network, 'heredity'),
  E('Water Quality', LIFE, BC, 'Hybrid', Droplets, 'water-quality'),
  E('Astronomy', EARTH, C, 'Study', Telescope, 'astronomy'),
  E('Dynamic Planet', EARTH, BC, 'Study', Earth, 'dynamic-planet'),
  E('Meteorology', EARTH, B, 'Study', CloudLightning, 'meteorology'),
  E('Remote Sensing', EARTH, BC, 'Study', Satellite, 'remote-sensing'),
  E('Rocks and Minerals', EARTH, BC, 'Study', Gem, 'rocks-and-minerals'),
  E('Solar System', EARTH, B, 'Study', Orbit, 'solar-system'),
  E('Chemistry Lab', PHYSICAL, C, 'Lab', TestTubeDiagonal, 'chemistry-lab'),
  E('Circuit Lab', PHYSICAL, BC, 'Lab', Zap, 'circuit-lab'),
  E('Crime Busters', PHYSICAL, B, 'Lab', Footprints, 'crime-busters'),
  E('Food Science', PHYSICAL, B, 'Hybrid', Apple, 'food-science'),
  E('Forensics', PHYSICAL, C, 'Lab', Fingerprint, 'forensics'),
  E('Hovercraft', PHYSICAL, BC, 'Hybrid', Wind, 'hovercraft'),
  E('Protein Modeling', PHYSICAL, C, 'Hybrid', Waypoints, 'protein-modeling'),
  E('Thermodynamics', PHYSICAL, BC, 'Hybrid', Thermometer, 'thermodynamics'),
  E('Boomilever', TECH, BC, 'Build', Weight, 'boomilever'),
  E('Elastic Launch Glider', TECH, B, 'Build', Send, 'elastic-launch-glider'),
  E('Electric Vehicle', TECH, C, 'Build', Car, 'electric-vehicle'),
  E('Mission Possible', TECH, C, 'Build', Cog, 'mission-possible'),
  E('Roller Coaster', TECH, B, 'Build', RollerCoaster, 'roller-coaster'),
  E('Scrambler', TECH, B, 'Build', Egg, 'scrambler'),
  E('Wright Stuff', TECH, C, 'Build', Plane, 'wright-stuff'),
  E('Codebusters', INQUIRY, BC, 'Study', KeyRound, 'codebusters'),
  E('Engineering CAD', INQUIRY, C, 'Build', Cuboid, 'engineering-cad'),
  E('Experimental Design', INQUIRY, BC, 'Lab', ChartSpline, 'experimental-design'),
  E('Ping Pong Parachute', INQUIRY, BC, 'Build', Rocket, 'ping-pong-parachute'),
  E('Write It Do It', INQUIRY, B, 'Hybrid', Blocks, 'write-it-do-it'),
  E('Code Craze', TRIAL, BC, 'Study', Code2, 'code-craze'),
];

const byName = new Map(EVENTS.map(e => [e.name, e]));

export function eventMeta(name: string): EventMeta {
  return byName.get(name) ?? {
    name,
    number: 0,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: 'Inquiry & Nature of Science',
    divisions: BC,
    kind: 'Study',
    icon: Microscope,
    color: '#64748b',
  };
}

/** Guides, flashcards and cheat sheets exist for every event; timed tests need a real set of questions. */
export const MIN_QUESTIONS = 5;
export const hasQuestions = (name: string) => (GUIDE_COUNTS[byName.get(name)?.wikiId ?? '']?.questions ?? 0) >= MIN_QUESTIONS;

/** Events with enough questions in the bank for tests, Rush and partner mode. */
export const TEST_EVENTS = EVENTS.filter(e => hasQuestions(e.name));

/** "Divisions B and C", "Division B"… */
export const divisionLabel = (d: Division[]) => (d.length > 1 ? 'Divisions B and C' : `Division ${d[0]}`);
