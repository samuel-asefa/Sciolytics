/**
 * Flashcards come from two places: questions in the bank, and the concept
 * decks that go with each event guide. Both use the same review schedule, keyed by card id.
 */
import type { Question } from '../data/questionBank';
import { EVENTS } from './events';
import { guideOfCard, type ConceptCard } from './guideFormat';

export interface StudyCard {
  id: string;
  kind: 'term' | 'question';
  event: string;
  subtopic: string;
  front: string;
  options?: string[];
  image?: string;
  back: string;
  note?: string;
  /** Cards about the same fact share a number */
  group?: number;
}

/** Multiple choice questions that only make sense with their options get them on the front of the card. */
const needsOptions = (q: Question) =>
  q.type === 'MCQ' && /which of the following|which of these|following|all of the above|none of the above|except/i.test(q.question);

export const questionCard = (q: Question): StudyCard => ({
  id: q.id,
  kind: 'question',
  event: q.event,
  subtopic: q.subtopic,
  front: q.question,
  options: needsOptions(q) ? q.options : undefined,
  back: q.correctAnswer,
  note: q.explanation,
  group: q.group,
});

const eventOfGuide = new Map(EVENTS.filter(e => e.wikiId).map(e => [e.wikiId!, e.name]));

export const termCard = (c: ConceptCard): StudyCard => ({
  id: c.id,
  kind: 'term',
  event: eventOfGuide.get(guideOfCard(c.id)) ?? '',
  subtopic: c.topic,
  front: c.front,
  image: c.image,
  back: c.back,
  note: c.note,
});
