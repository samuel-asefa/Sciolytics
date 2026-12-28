import type { Question } from '../data/questionBank';
import { BANK_INDEX, BANK_TOTAL, PAST_PREFIX, type BankRow } from '../data/bank';
import { EVENTS, eventMeta } from '../lib/events';
import { shuffle, spread } from '../lib/shuffle';
import { firestoreService } from './firestoreService';

export interface QuestionFilter {
  event?: string;
  subtopic?: string;
  division?: 'B' | 'C' | 'Both';
  type?: 'MCQ' | 'FRQ' | 'All';
  difficulty?: 'Easy' | 'Medium' | 'Hard' | 'All';
  limit?: number;
  /** Restrict to exactly these question ids (e.g. "retry missed"). */
  ids?: string[];
  /** Skip these ids (e.g. "only unanswered"). */
  excludeIds?: string[];
}

export interface UserProgress {
  questionsAnswered: number;
  questionsCorrect: number;
  accuracy: number;
  byEvent: Record<string, { answered: number; correct: number }>;
  bySubtopic: Record<string, { answered: number; correct: number }>;
  favorites: string[];
}

type Stored = Omit<Question, 'event'>;

/** One file per event, fetched only when a page needs that event's questions. */
const files = import.meta.glob<Stored[]>(['../data/bank/*.json', '!../data/bank/landing.json'], { import: 'default' });
const nameOfId = new Map(EVENTS.filter(e => e.wikiId).map(e => [e.wikiId!, e.name]));

const loading = new Map<string, Promise<Question[]>>();
/** Every question loaded so far */
const byId = new Map<string, Question>();
const byEvent = new Map<string, Question[]>();
/** Questions published from the test editor. They live in Firestore, not in the files. */
let official: Question[] = [];
let ready: Promise<void> | null = null;

/** Which event a question belongs to, told from its id alone. */
function eventOfId(id: string): string | undefined {
  const past = PAST_PREFIX[id.replace(/_[^_]+$/, '')];
  return nameOfId.get(past ?? id.slice(0, id.lastIndexOf('-'))) ?? official.find(q => q.id === id)?.event;
}

function loadEvent(event: string): Promise<Question[]> {
  const known = loading.get(event);
  if (known) return known;
  const file = files[`../data/bank/${eventMeta(event).wikiId}.json`];
  const job = Promise.all([file ? file() : Promise.resolve([]), questionService.initialize()]).then(([rows]) => {
    const all = [...rows.map(q => ({ ...q, event })), ...official.filter(q => q.event === event)];
    byEvent.set(event, all);
    all.forEach(q => byId.set(q.id, q));
    return all;
  });
  loading.set(event, job);
  // A failed download can be tried again
  job.catch(() => loading.delete(event));
  return job;
}

/** Short enough to read against the clock */
export const fitsRush = (q: Question) =>
  q.type === 'MCQ' && !!q.options?.includes(q.correctAnswer) && q.question.length < 320 && q.options.every(o => o.length < 170);

export const questionService = {
  /** Loads the questions published from the test editor. The bank's own files load per event. */
  initialize(): Promise<void> {
    return (ready ??= firestoreService.getOfficialQuestions().then(
      qs => { official = qs; },
      err => { console.error('Failed to load official questions:', err); ready = null; },
    ));
  },

  loadEvent,
  eventOfId,

  /** Loads the events these questions come from. */
  async loadFor(ids: string[]): Promise<void> {
    await this.initialize();
    const events = new Set(ids.map(eventOfId).filter((e): e is string => !!e));
    await Promise.all([...events].map(loadEvent));
  },

  /** How many questions there are, without loading any of them */
  total: () => BANK_TOTAL + official.length,

  /** How many questions an event has of each kind, without loading them */
  rows(event: string): BankRow[] {
    const own = official.filter(q => q.event === event).map((q): BankRow => [q.subtopic, q.division, q.type, q.difficulty, 1, fitsRush(q) ? 1 : 0]);
    return [...(BANK_INDEX[eventMeta(event).wikiId ?? ''] ?? []), ...own];
  },

  /** Loads what the filter needs, then picks from it. */
  async fetchQuestions(filter: QuestionFilter): Promise<Question[]> {
    if (filter.ids?.length) await this.loadFor(filter.ids);
    else if (filter.event) await loadEvent(filter.event);
    return this.getQuestions(filter);
  },

  /** Picks from the questions loaded so far, in random order. */
  getQuestions(filter: QuestionFilter = {}): Question[] {
    let questions = filter.event ? [...(byEvent.get(filter.event) ?? [])] : [...byId.values()];

    if (filter.ids && filter.ids.length) {
      const wanted = new Set(filter.ids);
      questions = questions.filter(q => wanted.has(q.id));
    }
    if (filter.excludeIds && filter.excludeIds.length) {
      const skip = new Set(filter.excludeIds);
      questions = questions.filter(q => !skip.has(q.id));
    }
    if (filter.subtopic && filter.event) questions = questions.filter(q => q.subtopic === filter.subtopic);
    if (filter.division && filter.division !== 'Both') questions = questions.filter(q => q.division === filter.division || q.division === 'Both');
    if (filter.type && filter.type !== 'All') questions = questions.filter(q => q.type === filter.type);
    if (filter.difficulty && filter.difficulty !== 'All') questions = questions.filter(q => q.difficulty === filter.difficulty);

    questions = spread(shuffle(questions));
    if (filter.limit) questions = questions.slice(0, filter.limit);
    return questions;
  },

  getById(id: string): Question | undefined {
    return byId.get(id);
  },

  getProgress(): UserProgress {
    const saved = localStorage.getItem('userProgress');
    if (saved) return JSON.parse(saved);
    return { questionsAnswered: 0, questionsCorrect: 0, accuracy: 0, byEvent: {}, bySubtopic: {}, favorites: [] };
  },

  saveProgress(progress: UserProgress): void {
    localStorage.setItem('userProgress', JSON.stringify(progress));
  },

  recordAnswer(question: Question, isCorrect: boolean): void {
    const progress = this.getProgress();
    progress.questionsAnswered += 1;
    if (isCorrect) progress.questionsCorrect += 1;
    progress.accuracy = progress.questionsCorrect / progress.questionsAnswered * 100;

    if (!progress.byEvent[question.event]) progress.byEvent[question.event] = { answered: 0, correct: 0 };
    progress.byEvent[question.event].answered += 1;
    if (isCorrect) progress.byEvent[question.event].correct += 1;

    const subtopicKey = `${question.event}:${question.subtopic}`;
    if (!progress.bySubtopic[subtopicKey]) progress.bySubtopic[subtopicKey] = { answered: 0, correct: 0 };
    progress.bySubtopic[subtopicKey].answered += 1;
    if (isCorrect) progress.bySubtopic[subtopicKey].correct += 1;

    this.saveProgress(progress);
  },

  toggleFavorite(event: string): boolean {
    const progress = this.getProgress();
    const index = progress.favorites.indexOf(event);
    if (index > -1) {
      progress.favorites.splice(index, 1);
      this.saveProgress(progress);
      return false;
    } else {
      progress.favorites.push(event);
      this.saveProgress(progress);
      return true;
    }
  },

  isFavorite(event: string): boolean {
    return this.getProgress().favorites.includes(event);
  },

  getDailyStats(): { answered: number; correct: number; accuracy: number } {
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`dailyStats_${today}`);
    if (saved) return JSON.parse(saved);
    return { answered: 0, correct: 0, accuracy: 0 };
  },

  recordDailyAnswer(isCorrect: boolean): void {
    const today = new Date().toDateString();
    const stats = this.getDailyStats();
    stats.answered += 1;
    if (isCorrect) stats.correct += 1;
    stats.accuracy = stats.correct / stats.answered * 100;
    localStorage.setItem(`dailyStats_${today}`, JSON.stringify(stats));
  },
};
