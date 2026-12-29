/**
 * Everything Sciolytics holds about one person: reading it, downloading it and erasing it.
 * When the site starts saving something new about people, add it here and to the privacy policy.
 */
import { deleteUser, reauthenticateWithPopup, type User } from 'firebase/auth';
import {
  collection, collectionGroup, getDocs, Timestamp, writeBatch,
  type DocumentReference,
} from 'firebase/firestore';
import { db, googleProvider } from '../config/firebase';
import { chatService } from './chatService';
import { firestoreService, type Team } from './firestoreService';
import { partnerService } from './partnerService';
import { levelService, type Me } from './levelService';
import { todayKey } from '../lib/days';

/** Every collection under users/{uid} */
const PRIVATE = ['profile', 'progress', 'answers', 'sessions', 'bookmarks', 'study', 'planner', 'cheatsheets', 'wikiNotes', 'notifications', 'partner', 'chat', 'builds', 'level'] as const;

const plain = (v: unknown): unknown => {
  if (v instanceof Timestamp) return v.toDate().toISOString();
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)]));
  return v;
};

async function removeAll(refs: DocumentReference[]) {
  for (let i = 0; i < refs.length; i += 400) {
    const batch = writeBatch(db);
    refs.slice(i, i + 400).forEach(r => batch.delete(r));
    await batch.commit();
  }
}

export const accountService = {
  // ── Download ──
  async download(user: User): Promise<void> {
    const uid = user.uid;
    const [priv, tests, teams] = await Promise.all([
      Promise.all(PRIVATE.map(async name => [name, Object.fromEntries((await getDocs(collection(db, 'users', uid, name))).docs.map(d => [d.id, plain(d.data())]))] as const)),
      firestoreService.getCustomTests(uid),
      firestoreService.getUserTeams(uid),
    ]);
    const data = {
      downloadedAt: new Date().toISOString(),
      account: { name: user.displayName, email: user.email, picture: user.photoURL, created: user.metadata.creationTime, lastSignIn: user.metadata.lastSignInTime },
      ...Object.fromEntries(priv),
      testsYouMade: tests.map(plain),
      teams: await Promise.all(teams.map(async t => ({
        name: t.name, division: t.division, owner: t.ownerId === uid,
        chatMessages: (await chatService.mine(t.id, uid)).map(plain),
      }))),
    };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    a.download = `sciolytics-data-${todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  },

  // ── Delete ──
  /** Teams that would lose their owner. Someone else has to own them, or they have to be deleted, first. */
  async teamsToHandOver(uid: string): Promise<Team[]> {
    return (await firestoreService.getUserTeams(uid)).filter(t => t.ownerId === uid && t.members.length > 1);
  },

  /**
   * Erases the account and everything tied to it. The sign-in goes last, so if a step fails
   * the person can still sign in and try again.
   */
  async deleteAccount(user: User, { onStep = () => {}, confirm = true, handOver = false }: { onStep?: (step: string) => void; confirm?: boolean; handOver?: boolean } = {}): Promise<void> {
    const uid = user.uid;
    // Google asks who they are again. This also stops someone else at an open laptop.
    if (confirm) await reauthenticateWithPopup(user, googleProvider);

    onStep('Leaving your teams');
    for (const t of await firestoreService.getUserTeams(uid)) {
      const next = t.members.find(m => m !== uid);
      if (t.ownerId === uid && !next) { await firestoreService.deleteTeam(t.id); continue; }
      if (t.ownerId === uid) {
        if (!handOver) throw new Error(`Still owns ${t.id}`);
        await firestoreService.giveOwnership(t.id, next!);
      }
      await chatService.deleteMine(t.id, uid);
      await firestoreService.leaveTeam(uid, t.id);
    }

    onStep('Deleting your tests');
    for (const t of await firestoreService.getCustomTests(uid)) if (t.id) await firestoreService.deleteCustomTest(t.id);
    const ratings = await getDocs(collectionGroup(db, 'ratings'));
    await removeAll(ratings.docs.filter(d => d.id === uid).map(d => d.ref));
    await partnerService.forgetAll(uid);

    onStep('Leaving the leaderboards');
    const board = (await levelService.load(uid)).me?.board as Me['board'];
    if (board) {
      await levelService.unpost(board.entries ?? [], board.pid);
      await levelService.releaseBoardId(board.pid);
    }

    onStep('Deleting your answers and notes');
    for (const name of PRIVATE) await removeAll((await getDocs(collection(db, 'users', uid, name))).docs.map(d => d.ref));

    onStep('Closing your account');
    try { await deleteUser(user); } catch (e) {
      if ((e as { code?: string }).code !== 'auth/requires-recent-login') throw e;
      await reauthenticateWithPopup(user, googleProvider);
      await deleteUser(user);
    }
    this.clearDevice();
  },

  /** Study data kept in this browser. Colors and brightness stay. */
  clearDevice(): void {
    for (const name of ['localStorage', 'sessionStorage'] as const) {
      try { const store = window[name]; for (const k of Object.keys(store)) if (/^(sciolytics[:-]|userProgress|dailyStats_|testConfig|answeredIds)/.test(k)) store.removeItem(k); } catch { /* storage unavailable */ }
    }
    try { indexedDB.deleteDatabase('sciolytics-manual'); } catch { /* storage unavailable */ }
  },
};
