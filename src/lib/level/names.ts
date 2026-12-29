/**
 * Names and schools on the public leagues. They're real, so people type them. What they can hold is
 * checked here for a clear message, and again in firestore.rules.
 */
export interface Shown {
  name: string;
  /** Empty when they'd rather not say */
  school: string;
  /** "Priya S." instead of "Priya Shah" */
  short: boolean;
}
export const NAME_MAX = 60, SCHOOL_MAX = 80;

export const tidy = (s: string) => s.normalize('NFC').replace(/\s+/g, ' ').trim();
/** A dot with letters right after it is a web address, not an initial */
const LINK = /\.\p{L}{2}/u;

export function nameProblem(raw: string): string | null {
  const name = tidy(raw);
  if (!name) return 'Type your name.';
  if (name.length < 2 || name.length > NAME_MAX) return `Use 2 to ${NAME_MAX} letters.`;
  return /^\p{L}[\p{L}\p{M} .'’-]*$/u.test(name) && !LINK.test(name) ? null : 'Use letters only, the way your name is written.';
}
export function schoolProblem(raw: string): string | null {
  const school = tidy(raw);
  if (!school) return null;
  if (school.length < 2 || school.length > SCHOOL_MAX) return `Use 2 to ${SCHOOL_MAX} characters.`;
  return /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,'’&()/#-]*$/u.test(school) && !LINK.test(school) && !/\d{4}/.test(school) ? null : 'Use the school’s name, with no links or long numbers.';
}

/** The name on a Google account, without the extras schools add: "Shah, Priya (Student) 27" is Priya Shah */
export function guessName(raw: string): string {
  const plain = tidy(raw.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(/[^\p{L}\p{M} .,'’-]/gu, ' '));
  const [last, first, ...more] = plain.split(',').map(tidy);
  const name = first && !more.length ? `${first} ${last}` : tidy(plain.replace(/,/g, ' '));
  return nameProblem(name) ? '' : name;
}

/** First name and last initial. One-word names stay whole. */
export function shortName(full: string): string {
  const words = tidy(full).split(' ');
  return words.length > 1 ? `${words[0]} ${[...words[words.length - 1]][0].toUpperCase()}.` : words[0];
}
export const shownName = (s: Pick<Shown, 'name' | 'short'>) => (s.short ? shortName(s.name) : tidy(s.name));

/** Faces for the board. More open up as you level. */
export const FACES: { name: string; level: number }[] = [
  { name: 'Bunsen', level: 1 }, { name: 'Beaker', level: 1 }, { name: 'Quartz', level: 1 }, { name: 'Sprout', level: 1 },
  { name: 'Comet', level: 5 }, { name: 'Volcano', level: 10 }, { name: 'Tardigrade', level: 16 }, { name: 'Saturn', level: 24 },
  { name: 'Octopus', level: 34 }, { name: 'Trilobite', level: 46 }, { name: 'Astronaut', level: 60 }, { name: 'Black hole', level: 79 },
];
