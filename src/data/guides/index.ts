/**
 * Small guide index for list pages, plus loaders that fetch one event's text at a time.
 * The text itself is in ./text (guides) and ./cards (flashcards); src/lib/guideFormat.ts explains the format.
 */
import { EVENTS } from '../../lib/events';
import { guideOfCard, isConceptId, parseDeck, parseGuide, type ConceptCard, type Guide } from '../../lib/guideFormat';

export { BLURBS } from './blurbs';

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
