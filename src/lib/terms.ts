import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

/** Raise this when the terms change in a way people should see. Everyone is asked again. */
export const TERMS_VERSION = 1;
export const LEGAL_UPDATED = 'December 29, 2026';

const key = (uid: string) => `sciolytics:terms:${uid}`;
const remember = (uid: string) => { try { localStorage.setItem(key(uid), String(TERMS_VERSION)); } catch { /* storage unavailable */ } };

/** Whether this person still has to agree to the current terms. */
export async function needsTerms(uid: string): Promise<boolean> {
  try { if (Number(localStorage.getItem(key(uid))) >= TERMS_VERSION) return false; } catch { /* storage unavailable */ }
  const saved = (await getDoc(doc(db, 'users', uid, 'profile', 'data'))).data()?.terms as { version?: number } | undefined;
  const agreed = (saved?.version ?? 0) >= TERMS_VERSION;
  if (agreed) remember(uid);
  return !agreed;
}

export async function agreeToTerms(uid: string): Promise<void> {
  await setDoc(doc(db, 'users', uid, 'profile', 'data'), { terms: { version: TERMS_VERSION, at: serverTimestamp() } }, { merge: true });
  remember(uid);
}
