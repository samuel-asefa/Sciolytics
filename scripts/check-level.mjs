/**
 * Checks XP, levels, streaks, quests, leagues and badges, including ways to cheat.
 * Run with `npm run level`. Exits with an error if anything is off.
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lib = f => import(path.join(root, 'src/lib', f));
const { shift, toKey, weekOf } = await lib('days.ts');
const { ELEMENTS, shellsOf } = await lib('level/elements.ts');
const E = await lib('level/engine.ts');
const { questsOf, weekQuestOf } = await lib('level/quests.ts');
const { LEAGUES, leagueOf } = await lib('level/league.ts');
const { badgesOf, nearest } = await lib('level/badges.ts');
const { FACES, guessName, nameProblem, schoolProblem, shortName, shownName } = await lib('level/names.ts');

const problems = [];
let checks = 0;
const is = (what, got, want) => { checks++; if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${what}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); };
const ok = (what, yes) => { checks++; if (!yes) problems.push(what); };

// ── Elements ──
is('elements', ELEMENTS.length, 118);
is('unique symbols', new Set(ELEMENTS.map(e => e.symbol)).size, 118);
ok('every element has a fact', ELEMENTS.every(e => e.name && e.fact?.length > 15 && e.fact.length <= 90));
is('unique places', new Set(ELEMENTS.map(e => `${e.row}/${e.col}`)).size, 118);
for (const [s, row, col, family] of [['H', 1, 1, 'nonmetal'], ['He', 1, 18, 'noble'], ['B', 2, 13, 'metalloid'], ['Al', 3, 13, 'post'], ['Fe', 4, 8, 'transition'], ['Br', 4, 17, 'halogen'], ['La', 8, 3, 'lanthanide'], ['Lu', 8, 17, 'lanthanide'], ['Hf', 6, 4, 'transition'], ['Au', 6, 11, 'transition'], ['Rn', 6, 18, 'noble'], ['U', 9, 6, 'actinide'], ['Rf', 7, 4, 'transition'], ['Og', 7, 18, 'noble']]) {
  const e = ELEMENTS.find(x => x.symbol === s);
  is(`place of ${s}`, [e.row, e.col, e.family], [row, col, family]);
}
for (const e of ELEMENTS) is(`electrons of ${e.symbol}`, shellsOf(e.n).reduce((a, b) => a + b, 0), e.n);
for (const [n, want] of [[1, [1]], [10, [2, 8]], [19, [2, 8, 8, 1]], [24, [2, 8, 13, 1]], [26, [2, 8, 14, 2]], [29, [2, 8, 18, 1]], [46, [2, 8, 18, 18]], [57, [2, 8, 18, 18, 9, 2]], [64, [2, 8, 18, 25, 9, 2]], [79, [2, 8, 18, 32, 18, 1]], [92, [2, 8, 18, 32, 21, 9, 2]], [118, [2, 8, 18, 32, 32, 18, 8]]]) is(`shells of ${n}`, shellsOf(n), want);

// ── Days ──
is('weeks start on Monday', [weekOf('2026-12-28'), weekOf('2027-01-03'), weekOf('2027-01-04')], ['2026-12-28', '2026-12-28', '2027-01-04']);
is('days cross a year', shift('2026-12-31', 1), '2027-01-01');
is('days cross the clock change', [shift('2027-03-14', 1), shift('2026-11-01', 1), shift('2027-03-15', -1)], ['2027-03-15', '2026-11-02', '2027-03-14']);
is('an evening is that evening', toKey(new Date(2026, 11, 29, 23, 59)), '2026-12-29');

// ── Levels ──
is('levels start at 1', E.levelOf(0), { level: 1, into: 0, need: 60, left: 60, share: 0 });
for (let l = 2; l <= 118; l++) {
  is(`level ${l} starts where it should`, [E.levelOf(E.xpAt(l)).level, E.levelOf(E.xpAt(l) - 1).level], [l, l - 1]);
  is(`cost of level ${l - 1}`, E.xpAt(l) - E.xpAt(l - 1), E.costOf(l - 1));
}
is('the last level holds', [E.levelOf(9e6).level, E.levelOf(9e6).share, E.levelOf(9e6).left], [118, 1, 0]);

// ── XP ──
const ans = (o = {}) => ({ kind: 'answer', right: true, difficulty: 'Medium', event: 'Astronomy', before: 'new', row: 1, ...o });
const xp = (act, day) => E.earn(day, act).xp ?? 0;
is('new right answers', [xp(ans({ difficulty: 'Easy' })), xp(ans()), xp(ans({ difficulty: 'Hard' }))], [8, 12, 16]);
is('a comeback', xp(ans({ before: 'missed' })), 16);
is('again later, again today', [xp(ans({ before: 'right' })), xp(ans({ before: 'today' }))], [3, 0]);
is('wrong once, wrong twice', [xp(ans({ right: false })), xp(ans({ right: false, before: 'missed' }))], [1, 0]);
is('too quick to have read it', [xp(ans({ quick: true })), xp(ans({ quick: true, right: false }))], [0, 0]);
is('clicking through', [xp(ans({ guessing: true })), xp(ans({ guessing: true, right: false }))], [2, 0]);
const tries = (n, right, seconds) => Array.from({ length: n }, (_, i) => ({ right: i % 10 < right * 10, seconds }));
is('fast and wrong is guessing', E.isGuessing(tries(20, 0.2, 4)), true);
is('slow and wrong is studying', E.isGuessing(tries(20, 0.2, 22)), false);
is('fast and right is knowing it', E.isGuessing(tries(20, 0.7, 4)), false);
is('too early to tell', E.isGuessing(tries(9, 0, 4)), false);
is('no times, no verdict', E.isGuessing(tries(20, 0, undefined)), false);
is('own test', [xp(ans({ own: true, difficulty: 'Hard' })), xp(ans({ own: true, right: false }))], [4, 0]);
is('own test runs out', xp(ans({ own: true }), { ...E.emptyDay(), own: 25 }), 0);
is('a wrong answer still counts as answered', E.earn(undefined, ans({ right: false, before: 'missed' })).answered, 1);
is('a Rush pays at the end', [xp(ans({ rush: true })), xp({ kind: 'rush', stars: 0, score: 900, earned: 80 }), xp({ kind: 'rush', stars: 2, score: 900, earned: 80 })], [0, 0, 100]);
is('a quest pays once', [xp({ kind: 'quest', id: 'cards', xp: 30 }), xp({ kind: 'quest', id: 'cards', xp: 30 }, { ...E.emptyDay(), quests: ['cards'] })], [30, 0]);
is('half after 1,000', [E.fit(999, 12), E.fit(1000, 12), E.fit(990, 30)], [1 + 6, 6, 10 + 10]);
is('the day fills up', [E.fit(1499, 40), E.fit(1500, 40), E.fit(1500, 0)], [1, 0, 0]);
for (const [act, limit, n] of [[{ kind: 'card' }, 'cards', 60], [{ kind: 'build' }, 'builds', 5], [{ kind: 'task' }, 'tasks', 4], [{ kind: 'perfect' }, 'perfect', 3], [{ kind: 'cheer' }, 'cheers', 5], [{ kind: 'duel', won: true }, 'duels', 5]]) {
  ok(`${limit} pay`, xp(act) > 0);
  is(`${limit} stop paying after ${n}`, xp(act, { ...E.emptyDay(), [limit]: n }), 0);
}

/** Plays a whole day and returns it */
const play = (acts, day) => acts.reduce((d, a) => E.addTo(d, E.earn(d, a)), day ?? E.emptyDay());
is('no day beats the cap', play(Array(3000).fill(ans({ difficulty: 'Hard' }))).xp, 1500);
is('same question all day', play([ans(), ...Array(500).fill(ans({ before: 'today' }))]).xp, 12);

// Guessing shouldn't pay better than studying. Four choices, a few seconds each, against 65% right at 25 seconds each.
let seed = 7;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const rate = (chance, sec, runs = 60) => {
  let got = 0;
  for (let r = 0; r < runs; r++) {
    const recent = [];
    let day = E.emptyDay();
    for (let i = 0; i < 100; i++) { const right = rnd() < chance; day = E.addTo(day, E.earn(day, ans({ right, guessing: E.isGuessing(recent) }))); recent.push({ right, seconds: sec }); }
    got += day.xp;
  }
  return got / runs / (100 * sec / 60);
};
const study = rate(0.65, 25), guess = Math.max(rate(0.25, 4), rate(0.25, 15));
ok(`studying (${study.toFixed(1)} XP a minute) beats guessing (${guess.toFixed(1)})`, study > guess);

// ── Streaks ──
const on = E.addTo(undefined, { xp: 10, answered: 1 });
const week = (from, pattern) => Object.fromEntries([...pattern].flatMap((c, i) => (c === 'x' ? [[shift(from, i), on]] : [])));
const streak = (pattern, from = '2026-10-05') => { const s = E.streakOf(week(from, pattern), shift(from, pattern.length - 1)); return [s.now, s.best, s.freezes, s.frozen.size]; };
is('nothing yet', streak('-'), [0, 0, 0, 0]);
is('first day', streak('x'), [1, 1, 0, 0]);
is('today is still open', streak('xxx-'), [3, 3, 0, 0]);
is('a missed day ends it', streak('xxx-x'), [1, 3, 0, 0]);
is('seven days earn a freeze', streak('xxxxxxx'), [7, 7, 1, 0]);
is('a freeze covers a day', streak('xxxxxxx-x'), [8, 8, 0, 1]);
is('one freeze is one day', streak('xxxxxxx--x'), [1, 7, 0, 1]);
is('two at most', streak('x'.repeat(28)), [28, 28, 2, 0]);
is('two cover a weekend', streak(`${'x'.repeat(14)}--x`), [15, 15, 0, 2]);
is('across the clock change', E.streakOf(week('2027-03-10', 'xxxxxxxxxx'), '2027-03-19').now, 10);
is('flashcards alone count', E.studied(E.addTo(undefined, { cards: 1 })), true);
is('XP from a teammate finishing your duel does not', E.studied(E.addTo(undefined, { xp: 40 })), false);

// ── Past answers ──
const p = (id, right, day, at) => ({ id, event: 'Botany', difficulty: 'Easy', right, day, at });
const built = E.replay([p('a', false, '2026-11-02', 1), p('a', true, '2026-11-02', 2), p('a', true, '2026-11-02', 3), p('a', true, '2026-11-05', 4), p('b', true, '2026-11-05', 5)]);
is('history day one', [built.days['2026-11-02'].xp, built.days['2026-11-02'].fixed, built.days['2026-11-02'].run], [1 + 12 + 0, 1, 2]);
is('history day two', [built.days['2026-11-05'].xp, built.days['2026-11-05'].answered], [3 + 8, 2]);
is('what comes next', [E.beforeOf(built.known.get('a'), '2026-11-05'), E.beforeOf(built.known.get('b'), '2026-11-06'), E.beforeOf(built.known.get('c'), '2026-11-06')], ['today', 'right', 'new']);
const again = new Map(built.known); E.learn(again, 'a', false, '2026-11-07');
is('a miss after getting it right', E.beforeOf(again.get('a'), '2026-11-08'), 'missed');
is('right then missed on one day earns nothing more', E.beforeOf({ right: '2026-11-07', missed: true }, '2026-11-07'), 'today');
is('odd saved data', [E.readDay(null).xp, E.readDay({ xp: -4, events: 'x', run: 'NaN' }).xp, E.readDay({ xp: 5, events: [1, 'A'] }).events], [0, 0, ['A']]);
is('adding deltas', E.join({ xp: 5, run: 3, events: ['a'] }, { xp: 7, run: 2, events: ['a', 'b'], quests: ['row'] }), { xp: 12, run: 3, events: ['a', 'b'], quests: ['row'] });

// ── Quests ──
const seen = new Set();
for (let i = 0; i < 400; i++) {
  const day = shift('2026-09-01', i), q = questsOf('someone', day, {});
  is(`three different quests on ${day}`, new Set(q.map(x => x.id)).size, 3);
  ok('no comebacks without misses', !q.some(x => x.id === 'fix'));
  q.forEach(x => seen.add(x.id));
}
is('every quest turns up', seen.size, 9);
const missy = { '2026-09-01': E.addTo(undefined, { xp: 5, answered: 30, correct: 10 }) };
ok('comebacks come with misses', Array.from({ length: 60 }, (_, i) => questsOf('someone', shift('2026-09-02', i), missy)).some(q => q.some(x => x.id === 'fix')));
is('quests hold still during the day', questsOf('u', '2026-09-03', missy), questsOf('u', '2026-09-03', { ...missy, '2026-09-03': on }));
ok('people get different ones', new Set(Array.from({ length: 40 }, (_, i) => questsOf(`u${i}`, '2026-09-03', {}).map(q => q.id).join())).size > 8);
const w = weekQuestOf('u', '2026-12-30', { '2026-12-28': E.addTo(undefined, { xp: 1, quests: ['week'] }) });
is('a finished week quest stays finished', [w.done, w.have], [true, w.need]);

// ── Leagues ──
const weeks = list => Object.fromEntries(list.map((x, i) => [shift('2026-10-05', i * 7), E.addTo(undefined, { xp: x })]).filter(([, d]) => d.xp));
const league = (list, after = list.length) => leagueOf(weeks(list), shift('2026-10-05', after * 7)).league.name;
is('start in Bronze', league([]), 'Bronze');
is('a week under target stays', league([249]), 'Bronze');
is('reach it and move up', league([250]), 'Silver');
is('one step a week', league([9000]), 'Silver');
is('never drops', league([250, 500, 0, 0, 10]), 'Gold');
is('all the way up', league([250, 500, 800, 1200, 9000]), 'Diamond');
is('moving up waits for Monday', [leagueOf(weeks([300]), '2026-10-11').league.name, leagueOf(weeks([300]), '2026-10-11').moves], ['Bronze', true]);
is('only the top league has no target', LEAGUES.map(l => l.target > 0), [true, true, true, true, false]);

// ── Badges ──
const days = { '2027-03-14': E.addTo(undefined, { xp: 40, answered: 60, correct: 52, hard: 9 }) };
const facts = { all: E.totals(days), days, streak: E.streakOf(days, '2027-03-14'), tier: 0, sweeps: 0 };
const badges = badgesOf(facts), got = badges.filter(b => b.got).map(b => b.id);
is('badges earned', got, ['right-1', 'pi']);
is('no two badges share an id', new Set(badges.map(b => b.id)).size, badges.length);
ok('steps go up', badges.every((b, i) => b.metal === null || !b.metal || b.need > badges[i - 1].need));
is('closest next', nearest(badges, 1)[0].id, 'hard-1');

// ── Names ──
for (const n of ['Priya Shah', 'Elena Kowalczyk-Fernandez', 'Seán O’Brien', "Mary O'Neil", 'J.R. Smith', 'Martin King Jr.', 'José', '李小龙', 'Nguyễn Thị Minh', '  Tom   Okafor ']) is(`${n} is a name`, nameProblem(n), null);
for (const n of ['', ' ', 'A', 'x'.repeat(61), '555 123 4567', 'me@school.org', 'www.site.com', 'Ben 2009', '<b>Ben</b>', '-Ben', 'Ben_S', 'Ben 🔥']) ok(`${n || 'nothing'} isn’t a name`, nameProblem(n));
for (const s of ['', 'Cedar Ridge High School', 'P.S. 118', 'St. Mary’s Prep (Lower)', 'Texas A&M Junior High', 'École Secondaire No. 4', "Bishop O'Dowd"]) is(`${s || 'nothing'} is fine as a school`, schoolProblem(s), null);
for (const s of ['x', 'x'.repeat(81), 'troy.edu', 'https://troy.edu', 'call 5551234567', 'Troy 😀', 'a@b']) ok(`${s} isn’t a school`, schoolProblem(s));
is('school account names', ['Shah, Priya (Student)', 'PRIYA SHAH 27', 'Priya Shah [CRHS]', 'priya.shah', '12345', 'Shah, Priya, M', 'Priya Shah'].map(guessName), ['Priya Shah', 'PRIYA SHAH', 'Priya Shah', '', '', 'Shah Priya M', 'Priya Shah']);
is('last initials', ['Priya Shah', 'Elena Maria Kowalczyk-Fernandez', 'José', 'ben li', '李 小龙'].map(shortName), ['Priya S.', 'Elena K.', 'José', 'ben L.', '李 小.']);
is('what’s shown', [shownName({ name: ' Priya  Shah ', short: false }), shownName({ name: 'Priya Shah', short: true })], ['Priya Shah', 'Priya S.']);
ok('a short name still passes the check', ['Priya Shah', 'Elena Maria Kowalczyk-Fernandez', 'José'].every(n => !nameProblem(shortName(n))));
ok('faces open in order', FACES.every((f, i) => !i || f.level >= FACES[i - 1].level));

if (problems.length) { console.error(problems.slice(0, 40).join('\n')); console.error(`\n${problems.length} of ${checks} checks failed`); process.exit(1); }
console.log(`${checks} checks passed. Studying earns about ${study.toFixed(0)} XP a minute, guessing about ${guess.toFixed(0)}.`);
