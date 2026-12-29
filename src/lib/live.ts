import { onSnapshot, type Query, type QuerySnapshot } from 'firebase/firestore';

/**
 * A live query that stays open until the database has answered it once, even if the page has already moved on.
 * Closing and reopening one the database is about to refuse crashes the Firebase library, and nothing loads after that.
 */
export function watchQuery(q: Query, next: (snap: QuerySnapshot) => void, fail: (err: Error) => void): () => void {
  let answered = false, closed = false;
  const stop = onSnapshot(q, snap => {
    answered = true;
    if (closed) stop(); else next(snap);
  }, err => {
    answered = true;
    if (!closed) fail(err);
  });
  return () => {
    if (closed) return;
    closed = true;
    if (answered) stop();
  };
}
