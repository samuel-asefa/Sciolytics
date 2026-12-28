import type { Question } from '../data/questionBank';

/** Events whose questions put code or a cipher on the lines after the first */
const CODE_EVENTS = ['Code Craze', 'Codebusters'];

/** Where the code or cipher starts, or -1 if the question is all plain text. */
export const codeStart = (text: string, event: string) => (CODE_EVENTS.includes(event) ? text.indexOf('\n') + 1 || -1 : -1);

/** Where a question came from: its tournament and year, or us. */
export const sourceOf = (q: Question) =>
  q.group !== undefined ? 'Sciolytics original' : [q.tournament, q.year].filter(Boolean).join(' ') || 'Source not recorded';
