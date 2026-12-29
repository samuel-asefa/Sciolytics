/**
 * The official manuals. Science Olympiad doesn't allow them to be copied onto another website, so we
 * link to theirs. A student can also open the copy they downloaded: it's kept in this browser
 * (IndexedDB) and never sent anywhere.
 */
import type { Division } from './events';

const BASE = 'https://www.soinc.org/sites/default/files/uploaded_files/Science_Olympiad_Div_';
export const MANUAL_URL: Record<Division, string> = {
  B: `${BASE}B_Rules_2027_for_Web_Secured.pdf`,
  C: `${BASE}C_Rules_2027_for_Web_Secured.pdf`,
};
export const CORRECTIONS_URL = 'https://www.soinc.org/events/rules-corrections';
export const TRIALS_URL = 'https://www.soinc.org/learn/trial-events';

/** The first five pages have no printed number. */
export const PAGE_OFFSET = 5;

export const officialPage = (d: Division, printed: number) => `${MANUAL_URL[d]}#page=${printed + PAGE_OFFSET}`;

// ─── The student's own copy ───────────────────────────────────────────────────

const DB = 'sciolytics-manual';
const STORE = 'files';
const FLAG = 'sciolytics:manuals';

export interface SavedManual { division: Division; name: string; file: Blob }

function db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'division' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await db();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = d.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error ?? req.error);
    });
  } finally {
    d.close();
  }
}

/** Which divisions have a saved copy, readable without opening the database. */
export function savedManuals(): Division[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(FLAG) ?? '[]');
    return Array.isArray(v) ? v.filter((d): d is Division => d === 'B' || d === 'C') : [];
  } catch {
    return [];
  }
}

function setFlag(list: Division[]) {
  try { localStorage.setItem(FLAG, JSON.stringify([...new Set(list)].sort())); } catch { /* storage unavailable */ }
}

export async function saveManual(m: SavedManual): Promise<void> {
  await run('readwrite', s => s.put(m));
  setFlag([...savedManuals(), m.division]);
}

export async function openManual(d: Division): Promise<SavedManual | undefined> {
  const m = await run<SavedManual | undefined>('readonly', s => s.get(d) as IDBRequest<SavedManual | undefined>);
  if (!m) setFlag(savedManuals().filter(x => x !== d));
  return m;
}

export async function removeManual(d: Division): Promise<void> {
  await run('readwrite', s => s.delete(d));
  setFlag(savedManuals().filter(x => x !== d));
}
