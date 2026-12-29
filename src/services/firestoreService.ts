import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  collectionGroup,
  Timestamp,
  serverTimestamp,
  writeBatch,
  arrayUnion,
  arrayRemove,
  deleteField,
  orderBy,
  limit,
  onSnapshot,
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import type { Question } from '../data/questionBank';
import { chatService } from './chatService';
import { toKey, todayKey } from '../lib/days';

export const ADMIN_EMAIL = 'samuelasefa20@gmail.com';
export function isAdmin(user: any): boolean {
  return user?.email === ADMIN_EMAIL;
}

export interface Team {
  id: string;
  name: string;
  division: string;
  ownerId: string;
  members: string[]; // UIDs
  joinCode: string;
  bannerColor?: string;
  themeColor?: string;
  memberRoles?: Record<string, string>; // uid -> roleId
}

const CODE_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I/L
function newJoinCode(): string {
  return Array.from(crypto.getRandomValues(new Uint32Array(6)), n => CODE_LETTERS[n % CODE_LETTERS.length]).join('');
}

/** The name a member shows to their teams. Never falls back to the email address. */
async function sharedName(uid: string): Promise<string> {
  const profile = await firestoreService.getProfile(uid);
  return (profile.fullName || auth.currentUser?.displayName || 'Teammate').slice(0, 100);
}

const namesShared = new Set<string>();
async function shareName(uid: string, teamId: string, name?: string): Promise<void> {
  const key = `${teamId}/${uid}`;
  if (!name && namesShared.has(key)) return;
  namesShared.add(key);
  try {
    const ref = doc(db, 'teams', teamId, 'people', uid);
    const next = name ?? await sharedName(uid);
    if ((await getDoc(ref)).data()?.name !== next) await setDoc(ref, { name: next });
  } catch (err) {
    namesShared.delete(key);
    console.warn('Could not share your name with the team:', err);
  }
}

/** Teams made before join codes had their own lookup get one the first time a member loads the team. */
const codesChecked = new Set<string>();
async function registerJoinCode(team: Team): Promise<void> {
  if (!team.joinCode || codesChecked.has(team.id)) return;
  codesChecked.add(team.id);
  try {
    const ref = doc(db, 'teamCodes', team.joinCode);
    if (!(await getDoc(ref)).exists()) await setDoc(ref, { teamId: team.id });
  } catch (err) {
    codesChecked.delete(team.id);
    console.warn('Could not register the join code:', err);
  }
}

export interface Subteam {
  id: string;
  name: string;
  roster: Record<string, string[]>; // event -> [member1, member2]
}

export interface TeamAssignment {
  id?: string;
  title: string;
  description: string;
  dueDate: string;
  createdAt: Timestamp | ReturnType<typeof serverTimestamp>;
  customTestId?: string;
}

export interface CustomTest {
  id?: string;
  title: string;
  description: string;
  creatorId: string;
  createdAt: Timestamp | ReturnType<typeof serverTimestamp>;
  updatedAt: Timestamp | ReturnType<typeof serverTimestamp>;
  questions: Question[];
  isPublic?: boolean;
  /** Primary event (categorisation for Community + Create filters) */
  event?: string;
  division?: 'B' | 'C' | 'Both';
  /** Private organisation on the Create page */
  folder?: string;
  tags?: string[];
  creatorName?: string;
}

export interface RatingSummary {
  avg: number;
  count: number;
  mine?: number;
}

export interface TeamEvent {
  id?: string;
  title: string;
  date: string; // 'YYYY-MM-DD'
  description?: string;
  color?: string;
  createdBy?: string;
}

export interface TeamRole {
  id?: string;
  name: string;
  color: string;
  permissions: {
    manageRoster: boolean;
    manageEvents: boolean;
    manageAssignments: boolean;
    manageStream: boolean;
    manageMembers: boolean;
    manageSettings: boolean;
  };
}

export interface EventCategory {
  id?: string;
  name: string;
  color: string;
  events: string[];
  icon?: string; // optional emoji or short icon string
}

export interface UserSummary {
  questionsAnswered: number;
  questionsCorrect: number;
  accuracy: number;
  favorites: string[];
  byEvent: Record<string, { answered: number; correct: number }>;
  byDifficulty: Record<string, { answered: number; correct: number }>;
}

export interface DaySession {
  date: string;
  answered: number;
  correct: number;
  accuracy: number;
}

export interface AnswerRecord {
  questionId: string;
  event: string;
  subtopic: string;
  difficulty: string;
  type: string;
  isCorrect: boolean;
  timestamp: Timestamp | ReturnType<typeof serverTimestamp>;
}

export interface BookmarkedQuestion extends Question {
  bookmarkedAt: Timestamp | ReturnType<typeof serverTimestamp>;
}

/** Answers save one at a time, because each one reads the running totals before writing them */
let saving: Promise<unknown> = Promise.resolve();

function summaryRef(uid: string) {
  return doc(db, 'users', uid, 'progress', 'summary');
}

function sessionRef(uid: string, date: string) {
  return doc(db, 'users', uid, 'sessions', date);
}

function answersCol(uid: string) {
  return collection(db, 'users', uid, 'answers');
}

function bookmarksCol(uid: string) {
  return collection(db, 'users', uid, 'bookmarks');
}

function bookmarkRef(uid: string, questionId: string) {
  return doc(db, 'users', uid, 'bookmarks', questionId);
}

const defaultSummary: UserSummary = {
  questionsAnswered: 0,
  questionsCorrect: 0,
  accuracy: 0,
  favorites: [],
  byEvent: {},
  byDifficulty: {},
};

export const firestoreService = {
  async getProgress(uid: string): Promise<UserSummary> {
    const snap = await getDoc(summaryRef(uid));
    return snap.exists() ? (snap.data() as UserSummary) : { ...defaultSummary };
  },

  async getDailyStats(uid: string, date?: string): Promise<DaySession> {
    const d = date ?? todayKey();
    const snap = await getDoc(sessionRef(uid, d));
    return snap.exists() ? (snap.data() as DaySession) : { date: d, answered: 0, correct: 0, accuracy: 0 };
  },

  saveAnswer(uid: string, question: Question, isCorrect: boolean): Promise<void> {
    const mine = saving.then(() => this.writeAnswer(uid, question, isCorrect));
    saving = mine.catch(() => {});
    return mine;
  },

  /** Waits for answers that are still on their way */
  async answersSaved(): Promise<void> {
    await saving;
  },

  async writeAnswer(uid: string, question: Question, isCorrect: boolean): Promise<void> {
    const date = todayKey();

    await addDoc(answersCol(uid), {
      questionId: question.id,
      event: question.event,
      subtopic: question.subtopic,
      difficulty: question.difficulty,
      type: question.type,
      isCorrect,
      timestamp: serverTimestamp(),
    });

    const sRef = sessionRef(uid, date);
    const sSnap = await getDoc(sRef);
    if (sSnap.exists()) {
      const s = sSnap.data() as DaySession;
      const newAnswered = s.answered + 1;
      const newCorrect = s.correct + (isCorrect ? 1 : 0);
      await updateDoc(sRef, {
        answered: newAnswered,
        correct: newCorrect,
        accuracy: Math.round((newCorrect / newAnswered) * 100),
      });
    } else {
      await setDoc(sRef, { date, answered: 1, correct: isCorrect ? 1 : 0, accuracy: isCorrect ? 100 : 0 });
    }

    const sumRef = summaryRef(uid);
    const sumSnap = await getDoc(sumRef);
    const currentData = sumSnap.exists() ? sumSnap.data() : {};
    const current: UserSummary = {
      ...defaultSummary,
      ...currentData,
      byEvent: (currentData as any).byEvent || {},
      byDifficulty: (currentData as any).byDifficulty || {},
      favorites: (currentData as any).favorites || [],
    };

    const newAnswered = current.questionsAnswered + 1;
    const newCorrect = current.questionsCorrect + (isCorrect ? 1 : 0);
    const eventStats = current.byEvent[question.event] ?? { answered: 0, correct: 0 };
    const diffStats = current.byDifficulty[question.difficulty] ?? { answered: 0, correct: 0 };

    await setDoc(sumRef, {
      ...current,
      questionsAnswered: newAnswered,
      questionsCorrect: newCorrect,
      accuracy: Math.round((newCorrect / newAnswered) * 100),
      byEvent: {
        ...current.byEvent,
        [question.event]: { answered: eventStats.answered + 1, correct: eventStats.correct + (isCorrect ? 1 : 0) },
      },
      byDifficulty: {
        ...current.byDifficulty,
        [question.difficulty]: { answered: diffStats.answered + 1, correct: diffStats.correct + (isCorrect ? 1 : 0) },
      },
    });
  },

  async getActivityHeatmap(uid: string, days = 91): Promise<{ date: string; count: number }[]> {
    const today = new Date();
    const sessionsSnap = await getDocs(collection(db, 'users', uid, 'sessions'));
    const sessMap: Record<string, number> = {};
    sessionsSnap.forEach(d => { const s = d.data() as DaySession; sessMap[s.date] = s.answered; });

    return Array.from({ length: days }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (days - 1 - i));
      const dateStr = toKey(d);
      return { date: dateStr, count: sessMap[dateStr] ?? 0 };
    });
  },

  async getWeeklyActivity(uid: string): Promise<{ name: string; questions: number; correct: number }[]> {
    return this.getChartActivity(uid, 7);
  },

  async getChartActivity(uid: string, days: 7 | 30 | 90 = 7): Promise<{ name: string; questions: number; correct: number }[]> {
    const today = new Date();
    const sessionsSnap = await getDocs(collection(db, 'users', uid, 'sessions'));
    const sessMap: Record<string, DaySession> = {};
    sessionsSnap.forEach(d => { const s = d.data() as DaySession; sessMap[s.date] = s; });

    return Array.from({ length: days }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (days - 1 - i));
      const dateStr = toKey(d);
      const sess = sessMap[dateStr];
      let label: string;
      if (days === 7) {
        label = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
      } else if (days === 30) {
        label = `${d.getMonth() + 1}/${d.getDate()}`;
      } else {
        label = i % 10 === 0 ? `${d.getMonth() + 1}/${d.getDate()}` : '';
      }
      return { name: label, questions: sess?.answered ?? 0, correct: sess?.correct ?? 0 };
    });
  },

  async getAnsweredQuestionIds(uid: string): Promise<Set<string>> {
    const snap = await getDocs(collection(db, 'users', uid, 'answers'));
    const ids = new Set<string>();
    snap.forEach(doc => {
      const qid = doc.data().questionId;
      if (qid) ids.add(qid);
    });
    return ids;
  },

  /** All answers, newest first, trimmed to what the stats pages need. */
  async getAnswers(uid: string): Promise<{ id: string; event: string; subtopic: string; difficulty: string; isCorrect: boolean; at: number }[]> {
    const snap = await getDocs(answersCol(uid));
    return snap.docs
      .map(d => {
        const a = d.data();
        return { id: a.questionId ?? d.id, event: a.event ?? '', subtopic: a.subtopic ?? '', difficulty: a.difficulty ?? '', isCorrect: !!a.isCorrect, at: a.timestamp?.toMillis?.() ?? Date.now() };
      })
      .sort((a, b) => b.at - a.at);
  },

  async getEventBreakdown(uid: string): Promise<{ event: string; answered: number; correct: number; accuracy: number }[]> {
    const summary = await this.getProgress(uid);
    return Object.entries(summary.byEvent)
      .map(([event, stats]) => ({
        event,
        answered: stats.answered,
        correct: stats.correct,
        accuracy: stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0,
      }))
      .sort((a, b) => b.answered - a.answered);
  },

  async getDifficultyBreakdown(uid: string): Promise<{ difficulty: string; answered: number; correct: number; accuracy: number }[]> {
    const summary = await this.getProgress(uid);
    return ['Easy', 'Medium', 'Hard'].map(difficulty => {
      const stats = summary.byDifficulty[difficulty] ?? { answered: 0, correct: 0 };
      return {
        difficulty,
        answered: stats.answered,
        correct: stats.correct,
        accuracy: stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0,
      };
    });
  },

  async getDailyAccuracyHistory(uid: string, days = 30): Promise<{ date: string; accuracy: number; answered: number }[]> {
    const today = new Date();
    const sessionsSnap = await getDocs(collection(db, 'users', uid, 'sessions'));
    const sessMap: Record<string, DaySession> = {};
    sessionsSnap.forEach(d => { const s = d.data() as DaySession; sessMap[s.date] = s; });

    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = toKey(d);
      const sess = sessMap[dateStr];
      if (sess && sess.answered > 0) result.push({ date: dateStr, accuracy: sess.accuracy, answered: sess.answered });
    }
    return result;
  },

  async toggleFavorite(uid: string, event: string): Promise<boolean> {
    const sumRef = summaryRef(uid);
    const snap = await getDoc(sumRef);
    const currentData = snap.exists() ? snap.data() : {};
    const data: UserSummary = { ...defaultSummary, ...(currentData as any), favorites: (currentData as any).favorites || [] };
    const idx = data.favorites.indexOf(event);
    const newFavorites = idx > -1 ? data.favorites.filter(f => f !== event) : [...data.favorites, event];
    await setDoc(sumRef, { ...data, favorites: newFavorites });
    return idx === -1;
  },

  async isFavorite(uid: string, event: string): Promise<boolean> {
    const snap = await getDoc(summaryRef(uid));
    return snap.exists() ? ((snap.data() as UserSummary).favorites ?? []).includes(event) : false;
  },

  async getBookmarks(uid: string): Promise<BookmarkedQuestion[]> {
    const snap = await getDocs(bookmarksCol(uid));
    return snap.docs.map(d => d.data() as BookmarkedQuestion);
  },

  async toggleBookmark(uid: string, question: Question): Promise<boolean> {
    const ref = bookmarkRef(uid, question.id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await deleteDoc(ref);
      return false;
    }
    await setDoc(ref, { ...question, bookmarkedAt: serverTimestamp() });
    return true;
  },

  async isBookmarked(uid: string, questionId: string): Promise<boolean> {
    return (await getDoc(bookmarkRef(uid, questionId))).exists();
  },

  async getProfile(uid: string): Promise<Record<string, string>> {
    const snap = await getDoc(doc(db, 'users', uid, 'profile', 'data'));
    return snap.exists() ? (snap.data() as Record<string, string>) : {};
  },

  async syncUserAuthData(user: { uid: string; displayName: string | null }): Promise<void> {
    await setDoc(doc(db, 'users', user.uid, 'profile', 'data'), {
      ...(user.displayName ? { displayName: user.displayName } : {}),
      // Google sign-in already holds the email. Older versions saved a copy here, so remove it.
      email: deleteField(),
    }, { merge: true });
  },

  async saveProfile(uid: string, profileData: Record<string, string>): Promise<void> {
    // merge: never wipe fields written elsewhere (displayName sync, division)
    await setDoc(doc(db, 'users', uid, 'profile', 'data'), profileData, { merge: true });
    if ('fullName' in profileData) {
      const [name, teams] = await Promise.all([sharedName(uid), this.getUserTeams(uid).catch(() => [])]);
      await Promise.all(teams.map(t => shareName(uid, t.id, name)));
    }
  },

  // --- Teams Methods ---
  async createTeam(uid: string, name: string, division: string): Promise<Team> {
    const docRef = doc(collection(db, 'teams'));
    let joinCode = '';
    for (let attempt = 1; ; attempt++) {
      joinCode = newJoinCode();
      const batch = writeBatch(db);
      batch.set(docRef, { name, division, ownerId: uid, members: [uid], joinCode });
      batch.set(doc(db, 'teamCodes', joinCode), { teamId: docRef.id });
      // The rules refuse a code another team already uses, so try a new one
      try { await batch.commit(); break; } catch (err) { if (attempt === 3) throw err; }
    }

    // Create default subteam
    await addDoc(collection(db, 'teams', docRef.id, 'subteams'), {
      name: 'Team A',
      roster: {}
    });
    await shareName(uid, docRef.id);

    return { id: docRef.id, name, division, ownerId: uid, members: [uid], joinCode };
  },

  async joinTeam(uid: string, joinCode: string): Promise<Team | null> {
    const code = joinCode.trim().toUpperCase();
    if (!/^[A-Z0-9]{1,8}$/.test(code)) return null;
    const codeSnap = await getDoc(doc(db, 'teamCodes', code));
    if (!codeSnap.exists()) return null;

    const teamRef = doc(db, 'teams', codeSnap.data().teamId as string);
    // Only members can read a team, so join first and read it after
    await updateDoc(teamRef, { members: arrayUnion(uid) });
    const [teamSnap] = await Promise.all([getDoc(teamRef), shareName(uid, teamRef.id)]);
    return teamSnap.exists() ? ({ ...teamSnap.data(), id: teamSnap.id } as Team) : null;
  },

  async getUserTeams(uid: string): Promise<Team[]> {
    const q = query(collection(db, 'teams'), where('members', 'array-contains', uid));
    const snap = await getDocs(q);
    const teams = snap.docs.map(d => ({ ...d.data(), id: d.id } as Team));
    teams.forEach(t => { void registerJoinCode(t); void shareName(uid, t.id); });
    return teams;
  },

  /** Names by user id. Someone who hasn't signed in lately may only be known from their messages. */
  watchMemberNames(team: Team, cb: (names: Record<string, string>) => void): () => void {
    let names: Record<string, string> = {};
    let older: Record<string, string> | undefined;
    return onSnapshot(collection(db, 'teams', team.id, 'people'), snap => {
      names = Object.fromEntries(snap.docs.map(d => [d.id, d.data().name as string]));
      cb({ ...older, ...names });
      if (older || team.members.every(m => names[m])) return;
      older = {};
      void getDocs(query(collection(db, 'teams', team.id, 'stream'), orderBy('timestamp', 'desc'), limit(100))).then(recent => {
        recent.forEach(d => { const m = d.data(); if (m.authorName) older![m.authorId] ??= m.authorName; });
        cb({ ...older, ...names });
      }, console.error);
    }, console.error);
  },

  async getTeamSubteams(teamId: string): Promise<Subteam[]> {
    const snap = await getDocs(collection(db, 'teams', teamId, 'subteams'));
    return snap.docs.map(d => ({ ...d.data(), id: d.id } as Subteam));
  },

  async updateSubteamRoster(teamId: string, subteamId: string, roster: Record<string, string[]>): Promise<void> {
    await updateDoc(doc(db, 'teams', teamId, 'subteams', subteamId), { roster });
  },

  async addSubteam(teamId: string, name: string): Promise<Subteam> {
    const docRef = await addDoc(collection(db, 'teams', teamId, 'subteams'), {
      name,
      roster: {}
    });
    return { id: docRef.id, name, roster: {} };
  },

  async updateSubteamName(teamId: string, subteamId: string, name: string): Promise<void> {
    await updateDoc(doc(db, 'teams', teamId, 'subteams', subteamId), { name });
  },

  /** Takes someone off a team's leaderboard, with the high fives and duels they were part of */
  async clearBoard(teamId: string, uid: string): Promise<void> {
    const found = await Promise.all(['cheers', 'duels'].flatMap(c => ['from', 'to'].map(side => getDocs(query(collection(db, 'teams', teamId, c), where(side, '==', uid))))));
    await Promise.all([doc(db, 'teams', teamId, 'scores', uid), ...found.flatMap(f => f.docs.map(d => d.ref))].map(ref => deleteDoc(ref)));
  },

  async leaveTeam(uid: string, teamId: string): Promise<void> {
    await this.clearBoard(teamId, uid).catch(err => console.error('Could not clear the leaderboard entry:', err));
    const batch = writeBatch(db);
    batch.update(doc(db, 'teams', teamId), { members: arrayRemove(uid) });
    batch.delete(doc(db, 'teams', teamId, 'people', uid));
    await batch.commit();
    namesShared.delete(`${teamId}/${uid}`);
  },

  /** Hands the team to another member. The old owner stays on as a member. */
  async giveOwnership(teamId: string, memberId: string): Promise<void> {
    await updateDoc(doc(db, 'teams', teamId), { ownerId: memberId });
  },

  /** Swaps the join code, so an old one that got around stops working. */
  async changeJoinCode(team: Team, others: Record<string, unknown> = {}): Promise<string> {
    const old = doc(db, 'teamCodes', team.joinCode);
    const registered = (await getDoc(old)).data()?.teamId === team.id;
    for (let attempt = 1; ; attempt++) {
      const joinCode = newJoinCode();
      const batch = writeBatch(db);
      batch.update(doc(db, 'teams', team.id), { ...others, joinCode });
      batch.set(doc(db, 'teamCodes', joinCode), { teamId: team.id });
      if (registered) batch.delete(old);
      try { await batch.commit(); return joinCode; } catch (err) { if (attempt === 3) throw err; }
    }
  },

  /** Takes someone off the team and changes the join code they know. Returns the new code. */
  async removeMember(team: Team, memberId: string): Promise<string> {
    const code = await this.changeJoinCode(team, { members: arrayRemove(memberId), [`memberRoles.${memberId}`]: deleteField() });
    await Promise.all(['people', 'typing'].map(c => deleteDoc(doc(db, 'teams', team.id, c, memberId)).catch(() => {})));
    await this.clearBoard(team.id, memberId).catch(err => console.error('Could not clear the leaderboard entry:', err));
    return code;
  },

  async deleteTeam(teamId: string): Promise<void> {
    // Deleting a team doesn't delete what's stored under it, so clear that first
    await chatService.deleteAll(teamId);
    for (const name of ['assignments', 'events', 'eventConfig', 'subteams', 'roles', 'people', 'scores', 'cheers', 'duels']) {
      const { docs } = await getDocs(collection(db, 'teams', teamId, name));
      for (let i = 0; i < docs.length; i += 400) {
        const group = writeBatch(db);
        docs.slice(i, i + 400).forEach(d => group.delete(d.ref));
        await group.commit();
      }
    }
    const teamRef = doc(db, 'teams', teamId);
    const joinCode = (await getDoc(teamRef)).data()?.joinCode as string | undefined;
    const batch = writeBatch(db);
    if (joinCode) {
      const codeRef = doc(db, 'teamCodes', joinCode);
      const codeSnap = await getDoc(codeRef);
      if (codeSnap.data()?.teamId === teamId) batch.delete(codeRef);
    }
    batch.delete(teamRef);
    await batch.commit();
  },

  // Assignment methods
  async getAssignments(teamId: string): Promise<TeamAssignment[]> {
    const snap = await getDocs(collection(db, 'teams', teamId, 'assignments'));
    return snap.docs
      .map(d => ({ ...d.data(), id: d.id } as TeamAssignment))
      .sort((a, b) => {
        const timeA = (a.createdAt as any)?.toMillis?.() || 0;
        const timeB = (b.createdAt as any)?.toMillis?.() || 0;
        return timeB - timeA;
      });
  },

  async addAssignment(teamId: string, assignment: Omit<TeamAssignment, 'id' | 'createdAt'>): Promise<void> {
    const { customTestId, ...rest } = assignment;
    await addDoc(collection(db, 'teams', teamId, 'assignments'), {
      ...rest,
      // Firestore rejects undefined, so leave the field out when no test is attached
      ...(customTestId ? { customTestId } : {}),
      createdAt: serverTimestamp(),
    });
  },

  async deleteAssignment(teamId: string, assignmentId: string): Promise<void> {
    await deleteDoc(doc(db, 'teams', teamId, 'assignments', assignmentId));
  },

  // Custom Tests Methods
  async getCustomTests(uid: string): Promise<CustomTest[]> {
    const snap = await getDocs(query(collection(db, 'customTests'), where('creatorId', '==', uid)));
    return snap.docs.map(d => ({ ...d.data(), id: d.id } as CustomTest))
      .sort((a, b) => {
        const timeA = (a.updatedAt as any)?.toMillis?.() || 0;
        const timeB = (b.updatedAt as any)?.toMillis?.() || 0;
        return timeB - timeA;
      });
  },

  async getPublicCustomTests(): Promise<CustomTest[]> {
    const snap = await getDocs(query(collection(db, 'customTests'), where('isPublic', '==', true)));
    return snap.docs.map(d => ({ ...d.data(), id: d.id } as CustomTest))
      .sort((a, b) => {
        const timeA = (a.createdAt as any)?.toMillis?.() || 0;
        const timeB = (b.createdAt as any)?.toMillis?.() || 0;
        return timeB - timeA;
      });
  },

  // ── Community ratings (customTests/{testId}/ratings/{uid}) ──
  async rateCustomTest(testId: string, uid: string, stars: number): Promise<void> {
    await setDoc(doc(db, 'customTests', testId, 'ratings', uid), {
      stars: Math.max(1, Math.min(5, Math.round(stars))),
      uid,
      testId,
      updatedAt: serverTimestamp(),
    });
  },

  async getRatingSummaries(uid?: string): Promise<Record<string, RatingSummary>> {
    const snap = await getDocs(collectionGroup(db, 'ratings'));
    const acc: Record<string, { sum: number; count: number; mine?: number }> = {};
    snap.forEach(d => {
      const data = d.data() as { stars?: number; uid?: string };
      const testId = d.ref.parent.parent?.id;
      if (!testId || typeof data.stars !== 'number') return;
      const a = (acc[testId] ??= { sum: 0, count: 0 });
      a.sum += data.stars;
      a.count += 1;
      if (uid && (data.uid === uid || d.id === uid)) a.mine = data.stars;
    });
    const out: Record<string, RatingSummary> = {};
    for (const [id, a] of Object.entries(acc)) out[id] = { avg: a.sum / a.count, count: a.count, mine: a.mine };
    return out;
  },

  async publishQuestionsToBank(test: CustomTest): Promise<void> {
    for (const q of test.questions) {
      await addDoc(collection(db, 'officialQuestions'), {
        ...q,
        sourceTestId: test.id,
        publishedAt: serverTimestamp()
      });
    }
  },

  async getOfficialQuestions(): Promise<Question[]> {
    const snap = await getDocs(collection(db, 'officialQuestions'));
    return snap.docs.map(d => {
      const data = d.data();
      // Remove metadata fields that aren't part of Question
      delete data.sourceTestId;
      delete data.publishedAt;
      return data as Question;
    });
  },

  async getCustomTest(testId: string): Promise<CustomTest | null> {
    const snap = await getDoc(doc(db, 'customTests', testId));
    return snap.exists() ? { ...snap.data(), id: snap.id } as CustomTest : null;
  },

  async createCustomTest(test: Omit<CustomTest, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'customTests'), {
      ...test,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async updateCustomTest(testId: string, updates: Partial<Omit<CustomTest, 'id' | 'createdAt' | 'updatedAt'>>): Promise<void> {
    await updateDoc(doc(db, 'customTests', testId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
  },

  async deleteCustomTest(testId: string): Promise<void> {
    // Its ratings would outlive it otherwise
    const ratings = await getDocs(collection(db, 'customTests', testId, 'ratings'));
    for (const r of ratings.docs) await deleteDoc(r.ref).catch(() => {});
    await deleteDoc(doc(db, 'customTests', testId));
  },

  // Team Events (calendar)
  async getTeamEvents(teamId: string): Promise<TeamEvent[]> {
    const snap = await getDocs(collection(db, 'teams', teamId, 'events'));
    return snap.docs.map(d => ({ ...d.data(), id: d.id } as TeamEvent));
  },

  async addTeamEvent(teamId: string, event: Omit<TeamEvent, 'id'>): Promise<TeamEvent> {
    const docRef = await addDoc(collection(db, 'teams', teamId, 'events'), event);
    return { ...event, id: docRef.id };
  },

  async deleteTeamEvent(teamId: string, eventId: string): Promise<void> {
    await deleteDoc(doc(db, 'teams', teamId, 'events', eventId));
  },

  // Roles
  async getTeamRoles(teamId: string): Promise<TeamRole[]> {
    const snap = await getDocs(collection(db, 'teams', teamId, 'roles'));
    return snap.docs.map(d => ({ ...d.data(), id: d.id } as TeamRole));
  },

  async addTeamRole(teamId: string, role: Omit<TeamRole, 'id'>): Promise<TeamRole> {
    const docRef = await addDoc(collection(db, 'teams', teamId, 'roles'), role);
    return { ...role, id: docRef.id };
  },

  async deleteTeamRole(teamId: string, roleId: string): Promise<void> {
    await deleteDoc(doc(db, 'teams', teamId, 'roles', roleId));
  },

  async assignMemberRole(teamId: string, memberId: string, roleId: string | null): Promise<void> {
    const teamRef = doc(db, 'teams', teamId);
    const snap = await getDoc(teamRef);
    if (!snap.exists()) return;
    const current = (snap.data()?.memberRoles || {}) as Record<string, string>;
    if (roleId === null) {
      delete current[memberId];
    } else {
      current[memberId] = roleId;
    }
    await updateDoc(teamRef, { memberRoles: current });
  },

  // Event Categories (roster config)
  async getEventCategories(teamId: string): Promise<EventCategory[]> {
    const snap = await getDocs(collection(db, 'teams', teamId, 'eventConfig'));
    return snap.docs.map(d => ({ ...d.data(), id: d.id } as EventCategory));
  },

  async addEventCategory(teamId: string, category: Omit<EventCategory, 'id'>): Promise<EventCategory> {
    const docRef = await addDoc(collection(db, 'teams', teamId, 'eventConfig'), category);
    return { ...category, id: docRef.id };
  },

  async updateEventCategory(teamId: string, catId: string, data: Partial<EventCategory>): Promise<void> {
    // An emptied field (such as a removed icon) arrives as undefined
    const fields = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v === undefined ? deleteField() : v]));
    await updateDoc(doc(db, 'teams', teamId, 'eventConfig', catId), fields);
  },

  async deleteEventCategory(teamId: string, catId: string): Promise<void> {
    await deleteDoc(doc(db, 'teams', teamId, 'eventConfig', catId));
  },

  // Team settings
  async updateTeamSettings(teamId: string, settings: Partial<Pick<Team, 'name' | 'bannerColor' | 'themeColor'>>): Promise<void> {
    await updateDoc(doc(db, 'teams', teamId), settings as any);
  },
};

