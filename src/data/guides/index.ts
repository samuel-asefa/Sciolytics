/**
 * Small guide index for list pages, plus loaders that fetch one event's text at a time.
 * The text itself is in ./text (guides) and ./cards (flashcards); src/lib/guideFormat.ts explains the format.
 */
import { EVENTS } from '../../lib/events';
import { guideOfCard, isConceptId, parseDeck, parseGuide, type ConceptCard, type Guide } from '../../lib/guideFormat';

/** One line per event, used on the guide index and under each guide's title. */
export const BLURBS: Record<string, string> = {
  'anatomy': 'How the respiratory, digestive and immune systems work, and what happens when they fail.',
  'botany': 'Plant structure, growth, transport, reproduction, classification and the ways people use plants.',
  'designer-genes': 'DNA to protein, gene regulation, inheritance and the lab methods used to read and edit genomes.',
  'disease-detectives': 'Investigating outbreaks: study design, risk, bias, prevention and how disease spreads.',
  'heredity': 'Punnett squares, pedigrees, chromosomes, and how DNA turns into traits.',
  'water-quality': 'Aquatic ecology, water chemistry and pollution, with a salinity-measuring device you build yourself.',
  'astronomy': 'Stars from birth to remnant, the tools used to measure them, and the objects on this year’s list.',
  'dynamic-planet': 'The forces that shape Earth, read from maps, profiles, cross-sections and data.',
  'meteorology': 'The atmosphere, fronts, clouds, storms and the maps forecasters read.',
  'remote-sensing': 'How satellites see Earth, and what their images say about land, ocean and climate.',
  'rocks-and-minerals': 'Identify specimens by hand and explain how each one formed.',
  'solar-system': 'Planets, moons and small bodies: their surfaces, histories and the missions that visited.',
  'chemistry-lab': 'Lab technique and calculations on this year’s chemistry topics.',
  'circuit-lab': 'Voltage, current, resistance and magnetism, on paper and with a multimeter.',
  'crime-busters': 'Identify powders, liquids, metals, plastics and fibres, then name the suspect.',
  'food-science': 'The chemistry of food: nutrients, tests, reactions, labels and kitchen lab work.',
  'forensics': 'Analyse chemical, physical and trace evidence, and write the case that fits it.',
  'hovercraft': 'Build a self-propelled air-cushion vehicle that holds a steady pace down a track.',
  'protein-modeling': 'Protein structure and the chemistry that folds it, on paper, on screen and in a physical model.',
  'thermodynamics': 'Heat, temperature and energy, plus an insulated device that keeps water hot.',
  'boomilever': 'A light wooden cantilever that hangs off a wall and holds as much as it can.',
  'elastic-launch-glider': 'Small gliders launched by rubber band, trimmed to stay up as long as possible.',
  'electric-vehicle': 'A battery car that must stop on a target point at a distance you learn on the day.',
  'mission-possible': 'A chain-reaction machine that runs a list of energy transfers against the clock.',
  'roller-coaster': 'A track that carries a ball or marble down, over gaps and to the end at a target time.',
  'scrambler': 'A gravity-powered car that races an egg at a wall and stops as close as it dares.',
  'wright-stuff': 'A rubber-powered indoor plane, built light and trimmed for the longest flight.',
  'codebusters': 'Break and encode messages in classical and mathematical ciphers, fast.',
  'engineering-cad': 'Read a drawing, then model the part or assembly in CAD against the clock.',
  'experimental-design': 'Design, run and write up a full experiment in one sitting.',
  'ping-pong-parachute': 'A bottle rocket that carries a ping pong ball up and brings it down slowly.',
  'write-it-do-it': 'One partner describes a model in words, the other builds it without seeing it.',
  'code-craze': 'A trial event: read, trace, debug and write short programs.',
};

const guideFiles = import.meta.glob<string>('./text/*.md', { query: '?raw', import: 'default' });
const deckFiles = import.meta.glob<string>('./cards/*.txt', { query: '?raw', import: 'default' });

export const guideExists = (id: string) => `./text/${id}.md` in guideFiles;

const nameOf = (id: string) => EVENTS.find(e => e.wikiId === id)?.name ?? id;
const guideCache = new Map<string, Promise<Guide | null>>();
const deckCache = new Map<string, Promise<ConceptCard[]>>();

/** Keeps a finished load, but forgets a failed one so the next visit tries again. */
function once<T>(cache: Map<string, Promise<T>>, id: string, load: () => Promise<T>): Promise<T> {
  let p = cache.get(id);
  if (!p) {
    p = load();
    p.catch(() => cache.delete(id));
    cache.set(id, p);
  }
  return p;
}

export function loadGuide(id: string): Promise<Guide | null> {
  const file = guideFiles[`./text/${id}.md`];
  return once(guideCache, id, async () => (file ? parseGuide(id, nameOf(id), await file()) : null));
}

export function loadDeck(id: string): Promise<ConceptCard[]> {
  const file = deckFiles[`./cards/${id}.txt`];
  return once(deckCache, id, async () => (file ? parseDeck(id, await file()) : []));
}

/** Decks for whichever events these saved card ids belong to. */
export async function loadDecksFor(cardIds: string[]): Promise<Record<string, ConceptCard[]>> {
  const ids = [...new Set(cardIds.filter(isConceptId).map(guideOfCard))];
  const decks = await Promise.all(ids.map(id => loadDeck(id).catch(() => [])));
  return Object.fromEntries(ids.map((id, i) => [id, decks[i]]));
}
