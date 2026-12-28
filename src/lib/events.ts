/**
 * Shared metadata for the 2026 Science Olympiad event list: category, colour and
 * a line icon for each event. Kept separate from the 700 KB question bank so light pages
 * (landing, nav, command palette) can import it without pulling the bank in.
 */
import {
  HeartPulse, Sprout, Dna, Biohazard, Droplets, Telescope, Earth, Satellite, Gem,
  TestTubeDiagonal, Zap, Fingerprint, Wind, Waypoints, Thermometer, Weight, Car, Cog,
  Plane, KeyRound, Cuboid, ChartSpline, Rocket, Code2, Microscope,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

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
  kind: 'Study' | 'Lab' | 'Build' | 'Hybrid';
  icon: LucideIcon;
  color: string;
  /** id in wikiData, when a wiki page exists */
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
  'Astronomy': '#4450ab',
  'Dynamic Planet': '#23748f',
  'Remote Sensing': '#4d62bd',
  'Rocks and Minerals': '#9a4f86',
  'Chemistry Lab': '#6b3f9f',
  'Circuit Lab': '#a16408',
  'Forensics': '#a83e55',
  'Hovercraft': '#2b7f8b',
  'Protein Modeling': '#b84a8d',
  'Thermodynamics': '#bf4f28',
  'Boomilever': '#936032',
  'Electric Vehicle': '#26805f',
  'Mission Possible': '#b84e33',
  'Wright Stuff': '#2d7ab8',
  'Codebusters': '#475470',
  'Engineering CAD': '#3a65b5',
  'Experimental Design': '#24806f',
  'Ping Pong Parachute': '#b95d1f',
  'Code Craze': '#4a55c4',
};

let seq = 0;

const E = (
  name: string,
  category: EventCategory,
  kind: EventMeta['kind'],
  icon: LucideIcon,
  wikiId?: string
): EventMeta => ({
  name,
  number: ++seq,
  slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  category,
  kind,
  icon,
  color: EVENT_COLORS[name] ?? CATEGORY_COLORS[category],
  wikiId,
});

export const EVENTS: EventMeta[] = [
  E('Anatomy & Physiology', 'Life, Personal & Social Science', 'Study', HeartPulse, 'anatomy'),
  E('Botany', 'Life, Personal & Social Science', 'Study', Sprout, 'botany'),
  E('Designer Genes', 'Life, Personal & Social Science', 'Study', Dna, 'designer-genes'),
  E('Disease Detectives', 'Life, Personal & Social Science', 'Study', Biohazard, 'disease-detectives'),
  E('Water Quality', 'Life, Personal & Social Science', 'Hybrid', Droplets, 'water-quality'),
  E('Astronomy', 'Earth & Space Science', 'Study', Telescope, 'astronomy'),
  E('Dynamic Planet', 'Earth & Space Science', 'Study', Earth, 'dynamic-planet'),
  E('Remote Sensing', 'Earth & Space Science', 'Study', Satellite, 'remote-sensing'),
  E('Rocks and Minerals', 'Earth & Space Science', 'Study', Gem, 'rocks-and-minerals'),
  E('Chemistry Lab', 'Physical Science & Chemistry', 'Lab', TestTubeDiagonal, 'chemistry-lab'),
  E('Circuit Lab', 'Physical Science & Chemistry', 'Lab', Zap, 'circuit-lab'),
  E('Forensics', 'Physical Science & Chemistry', 'Lab', Fingerprint, 'forensics'),
  E('Hovercraft', 'Physical Science & Chemistry', 'Hybrid', Wind, 'hovercraft'),
  E('Protein Modeling', 'Physical Science & Chemistry', 'Hybrid', Waypoints, 'protein-modeling'),
  E('Thermodynamics', 'Physical Science & Chemistry', 'Hybrid', Thermometer, 'thermodynamics'),
  E('Boomilever', 'Technology & Engineering Design', 'Build', Weight, 'boomilever'),
  E('Electric Vehicle', 'Technology & Engineering Design', 'Build', Car, 'electric-vehicle'),
  E('Mission Possible', 'Technology & Engineering Design', 'Build', Cog, 'mission-possible'),
  E('Wright Stuff', 'Technology & Engineering Design', 'Build', Plane, 'wright-stuff'),
  E('Codebusters', 'Inquiry & Nature of Science', 'Study', KeyRound, 'codebusters'),
  E('Engineering CAD', 'Inquiry & Nature of Science', 'Build', Cuboid, 'engineering-cad'),
  E('Experimental Design', 'Inquiry & Nature of Science', 'Lab', ChartSpline, 'experimental-design'),
  E('Ping Pong Parachute', 'Inquiry & Nature of Science', 'Build', Rocket, 'ping-pong-parachute'),
  E('Code Craze', 'Featured Trial Event', 'Study', Code2, 'code-craze'),
];

const byName = new Map(EVENTS.map(e => [e.name, e]));

export function eventMeta(name: string): EventMeta {
  return byName.get(name) ?? {
    name,
    number: 0,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: 'Inquiry & Nature of Science',
    kind: 'Study',
    icon: Microscope,
    color: '#64748b',
  };
}

/** Events that have written-test content (worth flashcards / cheat sheets). */
export const STUDY_EVENTS = EVENTS.filter(e => e.kind !== 'Build');
