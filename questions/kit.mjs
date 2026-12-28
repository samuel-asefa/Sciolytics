/**
 * Helpers for writing original questions. Each file in ./original describes one event with these,
 * and scripts/build-questions.mjs turns them into the bank. Everything is seeded, so the same
 * source always gives the same questions with the same ids.
 */
export const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

export function random(seed) {
  let a = hash(String(seed));
  const next = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    /** A number from lo to hi in even steps */
    step: (lo, hi, by) => +(lo + by * Math.floor(next() * (Math.round((hi - lo) / by) + 1))).toFixed(6),
    pick: list => list[Math.floor(next() * list.length)],
    shuffle: list => { const o = [...list]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },
    some: (list, n) => r.shuffle(list).slice(0, n),
  };
  return r;
}

const DIFF = { E: 'Easy', M: 'Medium', H: 'Hard' };
const SUPER = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** Three significant figures by default, with thousands commas and × 10ⁿ for very large or small values. */
export function num(v, sig = 3) {
  if (!Number.isFinite(v)) throw new Error(`not a number: ${v}`);
  if (v === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(+v.toPrecision(sig))));
  if (e >= 6 || e < -3) return `${+(v / 10 ** e).toPrecision(sig)} × 10${String(e).replace(/-/, '⁻').replace(/\d/g, d => SUPER[d])}`;
  const s = Number((v * (1 + 1e-12)).toPrecision(sig));
  return (e >= sig ? s.toLocaleString('en-US') : s.toFixed(Math.max(0, sig - 1 - e)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '')).replace(/^-/, '−');
}

const cells = line => line.split('|').map(s => s.trim());
const rowsOf = text => text.split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('//'));
const cap = s => (/^[a-z][a-z' -]/.test(s) || /^[a-z]+$/.test(s) ? s[0].toUpperCase() + s.slice(1) : s);
const stem = s => s.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 4).map(w => w.slice(0, 6));
/** Does the description give the name away? */
const leaks = (term, def) => { const d = def.toLowerCase(); return stem(term).some(w => d.includes(w)); };

/** "2 to 2.5" and "2.5 to 3" overlap, so they can't both be choices */
const span = v => { const m = /^([\d,.]+)(?: to ([\d,.]+))?/.exec(v ?? ''); if (!m) return null; const n = x => parseFloat(x.replace(/,/g, '')); return [n(m[1]), n(m[2] ?? m[1])]; };
const overlap = (a, b) => { const p = span(a), q = span(b); return !!p && !!q && p[0] <= q[1] && q[0] <= p[1]; };

/** "A 8 g mass" reads wrong: eight, eleven, eighteen and eighty start with a vowel sound */
const an = s => s.replace(/\b([Aa]) (?=8[\d,.]*[ -]|1[18](?:[.,]\d+)?[ -])/g, '$1n ');

/** `scale` asks for more versions of each calculation, so events with fewer facts still have plenty to practice */
export function eventKit(id, name, division, scale = 1) {
  const items = [];
  const r = random(id);
  let calculations = 0;

  /**
   * One question. With wrong answers it is multiple choice, without them free response.
   * `fact` names what is being tested: a test never asks about one fact twice while others are left.
   */
  function add({ sub, d, q, a, w, x, fact, div }) {
    q = an(q);
    a = an(String(a).trim());
    if (x) x = an(x);
    let options;
    if (w) {
      const seen = new Set([a.toLowerCase()]);
      const wrong = w.map(o => String(o).trim()).filter(o => o && !seen.has(o.toLowerCase()) && seen.add(o.toLowerCase()));
      if (wrong.length < 3) throw new Error(`${id}: fewer than 3 wrong answers for "${q}" (${a})`);
      options = random(q + a).shuffle([a, ...wrong.slice(0, 3)]);
    }
    if (!DIFF[d]) throw new Error(`${id}: no difficulty "${d}" for "${q}"`);
    items.push({ event: name, subtopic: sub, division: div ?? division, type: options ? 'MCQ' : 'FRQ', difficulty: DIFF[d], question: q.trim(), options, correctAnswer: a, explanation: x?.trim() || undefined, fact: `${sub}/${fact ?? q}` });
  }

  return {
    id, name, items, r, add,
    get calculations() { return calculations; },

    /** Hand-written, one per line:  E | question | answer | wrong ; wrong ; wrong | explanation   (no wrong answers = free response) */
    lines(sub, text) {
      for (const line of rowsOf(text)) {
        const [d, q, a, w, x] = cells(line);
        if (!DIFF[d] || !q || !a) throw new Error(`${id}: could not read "${line}"`);
        add({ sub, d, q, a, w: w ? w.split(';').map(s => s.trim()) : undefined, x });
      }
    },

    /** Rules and formulas worth knowing by heart, written like `lines`: asked with choices, and once more from memory. */
    rules(sub, text) {
      for (const line of rowsOf(text)) {
        const [d, q, a, w, x] = cells(line);
        if (!DIFF[d] || !q || !a || !w) throw new Error(`${id}: could not read "${line}"`);
        add({ sub, d, q, a, w: w.split(';').map(s => s.trim()), x });
        add({ sub, d: d === 'E' ? 'M' : 'H', q, a, x });
      }
    },

    /**
     * Terms that belong together, one per line:  term | what it is or does
     * Each gives: name it, describe it (choice and free), a matching question, and one that asks for two at once.
     * `about` adds words such as "in a pedigree" when a term could mean something else.
     */
    terms(sub, noun, text, { about = '' } = {}) {
      const where = about ? ` ${about}` : '';
      const rows = rowsOf(text).map(cells).map(([term, def]) => { if (!def) throw new Error(`${id}: no description for "${term}"`); return { term, def: def.replace(/\.$/, '') }; });
      if (rows.length < 5) throw new Error(`${id}: ${sub} ${noun} needs at least 5 terms`);
      const list = names => `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
      const says = o => `${cap(o.term)}: ${o.def}.`;
      rows.forEach((t, i) => {
        const near = random(`${id}${t.term}`).shuffle(rows.filter((_, j) => j !== i));
        const three = near.slice(0, 3);
        const fact = t.term;
        if (!leaks(t.term, t.def)) add({ sub, d: 'E', q: `Which ${noun} fits this description? ${cap(t.def)}.`, a: cap(t.term), w: three.map(o => cap(o.term)), x: three.map(says).join(' '), fact });
        add({ sub, d: 'M', q: `Which statement best describes ${t.term}${where}?`, a: `${cap(t.def)}.`, w: three.map(o => `${cap(o.def)}.`), x: `The other choices describe ${list(three.map(o => o.term))}.`, fact });
        add({ sub, d: 'M', q: `In one or two sentences, describe ${t.term}${where}.`, a: `${cap(t.def)}.`, fact });
        const pair = (o, other) => `${cap(o.term)}: ${other.def}`;
        add({ sub, d: 'H', q: `Which of these pairs is matched correctly?`, a: pair(t, t), w: [pair(near[0], near[1]), pair(near[1], near[2]), pair(near[2], near[3])], x: `The others are mixed up. ${three.map(says).join(' ')}`, fact });
        if (i % 2 === 0 && rows[i + 1]) {
          const u = rows[i + 1];
          add({ sub, d: 'H', q: `Describe ${t.term} and ${u.term}${where}, one sentence each.`, a: `${says(t)} ${says(u)}`, fact });
        }
      });
    },

    /**
     * Things with properties, one per line:  name | value | value ...   ("-" leaves a value out)
     * cols: { label: { ask?: name => question, back?: value => question, d?, dBack? } }
     * A row with several columns also gives one hard free response asking for all of them.
     */
    table(sub, cols, text) {
      const keys = Object.keys(cols);
      const rows = rowsOf(text).map(cells).map(c => { if (c.length !== keys.length + 1) throw new Error(`${id}: ${c.length - 1} values, expected ${keys.length}: ${c.join(' | ')}`); return { name: c[0], ...Object.fromEntries(keys.map((k, i) => [k, c[i + 1] === '-' ? undefined : c[i + 1]])) }; });
      for (const row of rows) {
        const known = keys.filter(k => row[k]);
        for (const k of known) {
          const c = cols[k];
          const rr = random(`${id}${k}${row.name}`);
          const have = rr.shuffle(rows.filter(o => o[k] && o[k] !== row[k] && !overlap(o[k], row[k])));
          const others = [...new Set(have.map(o => o[k]))];
          if (c.ask && others.length >= 3) add({ sub, d: c.d ?? 'M', q: c.ask(row.name, row), a: cap(row[k]), w: others.map(cap), x: `The others go with ${others.slice(0, 3).map(v => have.find(o => o[k] === v).name).join('; ')}.`, fact: row.name });
          if (c.back && have.length >= 3 && !leaks(row.name, row[k])) add({ sub, d: c.dBack ?? 'E', q: c.back(row[k], row), a: cap(row.name), w: have.map(o => cap(o.name)), x: have.slice(0, 3).map(o => `${cap(o.name)}: ${o[k]}.`).join(' '), fact: row.name });
        }
        if (known.length > 1) add({ sub, d: 'H', q: `For ${row.name}, give each of these: ${known.join('; ')}.`, a: known.map(k => `${cap(k)}: ${row[k]}`).join('. ') + '.', fact: row.name });
      }
      return rows;
    },

    /** "Which of these is the most ...?" from a list of [name, value]. The explanation shows the values. */
    rank(sub, d, n, list, most, least, show = v => String(v)) {
      const rr = random(`${id}${most}`);
      const seen = new Set();
      for (let tries = 0, made = 0; made < n && tries < n * 40; tries++) {
        const four = rr.some(list, 4);
        if (new Set(four.map(o => o[1])).size < 4) continue;
        const up = made % 2 === 0;
        const key = four.map(o => o[0]).sort().join() + up;
        if (seen.has(key)) continue;
        seen.add(key);
        const sorted = [...four].sort((p, q) => q[1] - p[1]);
        const best = up ? sorted[0] : sorted[3];
        add({ sub, d, q: `${up ? most : least} ${four.map(o => o[0]).join(', ')}`, a: cap(best[0]), w: four.filter(o => o !== best).map(o => cap(o[0])), x: `${sorted.map(o => `${o[0]} ${show(o[1])}`).join(' > ')}.`, fact: most });
        made++;
        calculations++;
      }
    },

    /**
     * Worked problems. make(r) returns { q, a, u: unit, w: [common mistakes], x: working }, or nothing to try again.
     * They alternate between multiple choice and free response. `fact` keeps look-alikes apart in one test.
     */
    calc(sub, d, n, make, { sig = 3, div } = {}) {
      const want = Math.round(n * scale);
      const fact = `calc ${hash(sub + String(make))}`;
      const rr = random(id + fact);
      const seen = new Set();
      let made = 0;
      for (let tries = 0; made < want && tries < want * 60; tries++) {
        const c = make(rr);
        if (!c || seen.has(c.q)) continue;
        const show = v => (typeof v === 'number' ? `${num(v, c.sig ?? sig)}${c.u ? (c.u === '%' || c.u === '°' ? c.u : ` ${c.u}`) : ''}` : String(v));
        const a = show(c.a);
        const near = typeof c.a === 'number' ? [c.a * 2, c.a / 2, c.a * 10, c.a * 1.5, c.a / 10] : [];
        const wrong = [...new Set([...(c.w ?? []), ...near].filter(v => typeof v !== 'number' || (Number.isFinite(v) && Math.abs(v - c.a) > Math.abs(c.a) * 0.04)).map(show))].filter(v => v !== a);
        const mcq = c.free ? false : c.mcq ?? made % 2 === 0;
        if (mcq && wrong.length < 3) continue;
        seen.add(c.q);
        add({ sub, d: c.d ?? d, q: c.q, a, w: mcq ? wrong : undefined, x: c.x, fact, div });
        made++;
        calculations++;
      }
      if (made < n * 0.6) console.warn(`${id}: only ${made} of ${n} for a problem in ${sub}`);
    },
  };
}
