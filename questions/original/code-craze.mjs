export default k => {
  const R = 'About the Event', I = 'Programming Ideas', P = 'Python Basics', T = 'Code Tracing', L = 'Lists, Strings & Dictionaries', C = 'Cryptography & Security', A = 'Artificial Intelligence', Q = 'Quantum & Data';
  k.rules(R, `
E | What kind of event is Code Craze in 2027? | A trial event | A lab event ; A build event ; A retired event | It is supported by CodeHS and open to both divisions.
E | May you use AI tools during the event? | No | Yes ; Only for Python ; Only with a citation
M | What happens if a team copies outside code? | It is disqualified | It loses 5 points ; Nothing ; It gets extra time
M | Which language is used in the coding questions? | Python | Java ; C++ ; Scratch`);
  k.terms(I, 'term', `
an algorithm | a clear set of steps that solves a problem
a variable | a named place that holds a value
a function | a named set of steps you can use again
a parameter | a name in a definition that receives a value
an argument | the actual value passed in a call
a loop | steps that repeat
a conditional | steps that run only if a test is true
sequence | steps in order, one after another
a syntax error | broken language rules, so the program does not start
a runtime error | a crash while the program is running
a logic error | the program runs but gives a wrong answer
debugging | finding and fixing mistakes
recursion | a function that calls itself
a base case | the simplest input, where self-calls stop
an infinite loop | repetition whose stopping test never happens
pseudocode | plain-language steps written before real code
decomposition | breaking a big problem into small ones
abstraction | hiding details so you can think about the main idea
Karel | a dog on a grid who moves, turns left and handles balls
binary search | cutting a sorted list in half each time
linear search | checking items one by one
bubble sort | swapping neighbors until everything is in order
a compiler | translates a whole program before it runs
an interpreter | runs a program line by line`);
  k.table(P, { 'type or job': { ask: n => `In Python, what is ${n}?`, back: v => `In Python, which of these is ${v}?`, dBack: 'E' } }, `
42 | a whole number (int)
3.14 | a decimal number (float)
"42" | text (str)
True | a truth value (bool)
[1, 2] | a list, which can change
(1, 2) | a tuple, which cannot change
{"a": 1} | a dictionary of keys and values
{1, 2} | a set with no repeats
None | the value that means nothing is there`);
  k.table(P, { 'job': { ask: n => `What does ${n} do in Python?`, back: v => `Which part of Python does this: ${v}?` } }, `
== | tests whether two values are equal
= | stores a value in a variable
!= | tests whether two values differ
% | gives the remainder of a division
// | divides and rounds down
** | raises to a power
len() | counts the items or characters
input() | reads a line of text from the user
int() | turns text into a whole number
range() | makes a series of numbers for a loop
def | starts a function
return | hands a value back to the caller
break | leaves a loop at once
continue | skips to the next pass of a loop
elif | tests another condition if the ones above failed
import | brings in a module
try | runs code that might fail
except | handles an error if one happens
.append() | adds an item to the end of a list
.pop() | removes the last item and gives it back
.upper() | gives a copy in capital letters
.split() | cuts text into a list of pieces
.join() | glues a list of text together
sorted() | gives a new list in order`);
  k.terms(C, 'term', `
symmetric encryption | the same key locks and unlocks
public-key encryption | one key is shared with everyone and its partner stays secret
a hash function | makes a fixed-length fingerprint that cannot be turned back
SHA-256 | makes a 256-bit fingerprint
AES | a widely used cipher with one shared key
RSA | rests on how hard it is to split a huge number into two primes
a digital signature | shows who sent data and that nothing changed
a digital certificate | an authority's statement that a key belongs to a site
a salt | random data added to a password before it is fingerprinted
a brute-force attack | trying every possible key
phishing | tricking people with fake messages
two-factor authentication | a password plus something you have
a Caesar cipher | shifts every letter by the same amount
a Vigenère cipher | uses a repeating word to pick many shifts
a one-time pad | a truly random key as long as the message, used once
frequency analysis | counting letters to break a substitution
Diffie-Hellman | lets two people agree on a secret over an open line
HTTPS | web traffic protected by encryption
malware | software made to do harm`);
  k.terms(A, 'term', `
machine learning | software that finds patterns from examples
supervised learning | training with the right answers given
unsupervised learning | finding groups in data with no labels
reinforcement learning | learning from rewards and penalties
a neural network | layers of simple units joined by weights
training data | the examples a model learns from
a test set | examples held back to check a model fairly
overfitting | memorizing examples and doing badly on new ones
underfitting | a model too simple to catch the pattern
bias | unfair results, often from unbalanced examples
a hallucination | a false statement given as if it were true
a large language model | predicts the next piece of text
a token | a small piece of text a model reads
a prompt | the instructions given to a model
precision | the share of flagged items that were right
recall | the share of real cases that were found
a confusion matrix | a table of right and wrong predictions by type
k-nearest neighbors | votes among the closest examples
a decision tree | a chain of yes or no questions
clustering | sorting similar items into groups
regression | predicting a number
classification | predicting a category
gradient descent | taking small steps that lower the error`);
  k.terms(Q, 'term', `
a qubit | a unit that can hold a mix of 0 and 1
superposition | being in a combination of states until measured
entanglement | results of two particles staying linked
a bit | a single 0 or 1
a byte | eight 0s and 1s
hexadecimal | base 16, using 0 to 9 and A to F
binary | base 2, using only 0 and 1
ASCII | a code that gives each letter a number
Shor's algorithm | would let a large quantum machine factor numbers fast
metadata | data about data, such as when a photo was taken
lossless compression | makes a file smaller and restores it exactly
lossy compression | makes a file smaller by throwing away some detail`);
  const code = s => s.trim();
  k.calc(T, 'E', 30, r => { const a = r.int(5, 99), b = r.int(2, 12), t = r.pick([['//', Math.floor(a / b)], ['%', a % b], ['*', a * b], ['+', a + b], ['-', a - b], ['**', null]]); if (t[0] === '**') { const x = r.int(2, 5), y = r.int(2, 5); return { q: `What does this print?\nprint(${x} ** ${y})`, a: `${x ** y}`, w: [x * y, y ** x, x + y, x ** y + x].map(String), x: `${x} multiplied by itself ${y} times.` }; } return { q: `What does this print?\nprint(${a} ${t[0]} ${b})`, a: `${t[1]}`, w: [Math.floor(a / b), a % b, a * b, a + b, a - b, (a / b).toFixed(2)].map(String).filter(v => v !== `${t[1]}`).slice(r.int(0, 2)), x: t[0] === '//' ? 'Two slashes divide and round down.' : t[0] === '%' ? 'The percent sign gives the remainder.' : 'Work it out like ordinary arithmetic.' }; });
  k.calc(T, 'M', 32, r => { const a = r.int(0, 6), n = r.int(3, 7), s = r.int(1, 4), z = r.int(0, 5), end = a + n * s; const v = []; for (let i = a; i < end; i += s) v.push(i); const t = z + v.reduce((x, y) => x + y, 0); return { q: code(`What does this print?\ntotal = ${z}\nfor i in range(${a}, ${end}${s > 1 ? `, ${s}` : ''}):\n    total = total + i\nprint(total)`), a: `${t}`, w: [t + end, t - z || t + 3, t - v[v.length - 1], v.length].map(String), x: `i takes the values ${v.join(', ')}.` }; });
  k.calc(T, 'M', 28, r => { const n = r.int(10, 60), s = r.int(2, 9); let x = n, c = 0; while (x > s) { x -= s; c++; } return { q: code(`What does this print?\nx = ${n}\ncount = 0\nwhile x > ${s}:\n    x = x - ${s}\n    count = count + 1\nprint(x, count)`), a: `${x} ${c}`, w: [`${x + s} ${c - 1}`, `${n % s} ${Math.floor(n / s)}`, `${c} ${x}`, `${x} ${c + 1}`], x: `The loop stops once x is ${s} or less.` }; });
  k.calc(T, 'M', 26, r => { const x = r.int(-5, 30), a = r.int(15, 22), b = r.int(5, 12); const w = r.some(['red', 'blue', 'green', 'gold', 'gray', 'pink'], 3); const v = x > a ? 0 : x > b ? 1 : 2; return { q: code(`What does this print?\nx = ${x}\nif x > ${a}:\n    print("${w[0]}")\nelif x > ${b}:\n    print("${w[1]}")\nelse:\n    print("${w[2]}")`), a: w[v], w: [...w.filter((_, i) => i !== v), `${w[1]} ${w[2]}`], x: 'Only the first true branch runs.' }; });
  k.calc(T, 'H', 26, r => { const a = r.int(2, 5), b = r.int(1, 9), n = r.int(2, 9); const m = a * n + b; return { q: code(`What does this print?\ndef f(n):\n    return ${a} * n + ${b}\n\nprint(f(f(${n})))`), a: `${a * m + b}`, w: [m, 2 * m, a * a * n + b, m * m].map(String), x: `f(${n}) = ${m}, then f(${m}) = ${a * m + b}.` }; });
  k.calc(T, 'H', 22, r => { const n = r.int(3, 7), t = r.pick([0, 1, 2]); const f = [x => (x <= 1 ? 1 : x * f[0](x - 1)), x => (x <= 0 ? 0 : x + f[1](x - 1)), x => (x < 2 ? x : f[2](x - 1) + f[2](x - 2))]; const src = ['def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)', 'def f(n):\n    if n <= 0:\n        return 0\n    return n + f(n - 1)', 'def f(n):\n    if n < 2:\n        return n\n    return f(n - 1) + f(n - 2)'][t]; const m = t === 2 ? n + 3 : n; const v = f[t](m); return { q: code(`What does this print?\n${src}\n\nprint(f(${m}))`), a: `${v}`, w: [f[t](m - 1), f[t](m + 1), m * m + 1, v + m].map(String), x: ['Each call multiplies by the next smaller number.', 'Each call adds the next smaller number.', 'Each value is the sum of the two before it.'][t] }; });
  k.calc(T, 'H', 22, r => { const a = r.int(2, 5), b = r.int(2, 6), t = r.pick([0, 1]); let c = 0; for (let i = 0; i < a; i++) for (let j = 0; j < (t ? i + 1 : b); j++) c++; return { q: code(`What does this print?\ncount = 0\nfor i in range(${a}):\n    for j in range(${t ? 'i + 1' : b}):\n        count = count + 1\nprint(count)`), a: `${c}`, w: [t ? a * a : a + b, c + a, (a - 1) * (t ? a : b), c - 1].map(String), x: t ? `The inner loop runs 1, then 2, up to ${a} times.` : `The inner loop runs ${b} times for each of ${a} passes.` }; });
  const words = ['PLANET', 'ROCKET', 'PYTHON', 'SCIENCE', 'GALAXY', 'MAGNET', 'NEUTRON', 'CIRCUIT', 'GLACIER', 'PROTEIN', 'VOLCANO', 'ECLIPSE', 'OXYGEN', 'CRYSTAL', 'FOSSIL', 'COMPASS'];
  k.calc(L, 'M', 32, r => { const w = r.pick(words), i = r.int(0, w.length - 3), j = r.int(i + 1, w.length - 1); return { q: `What does this print?\nprint("${w}"[${i}:${j}])`, a: w.slice(i, j), w: [w.slice(i, j + 1), w.slice(i + 1, j + 1), w.slice(Math.max(0, i - 1), j - 1) || w[0] + w[1], w.slice(i + 1, j) || w.slice(0, 2)], x: `Positions start at 0, and position ${j} is left out.` }; });
  k.calc(L, 'E', 24, r => { const w = r.pick(words), i = r.pick([-1, -2, -3, 0, 1, 2, 3]); const v = w.at(i); return { q: `What does this print?\nprint("${w}"[${i}])`, a: v, w: [...new Set([w.at(i + 1 > w.length - 1 ? 0 : i + 1), w.at(i - 1), w[2], w[4], w[0], w[1]])].filter(z => z !== v).slice(0, 3), x: i < 0 ? 'Negative positions count from the end, and −1 is the last.' : 'Positions start at 0.' }; });
  k.calc(L, 'M', 28, r => { const a = Array.from({ length: r.int(3, 5) }, () => r.int(1, 20)), n = r.int(21, 30), t = r.pick([0, 1, 2]); const b = [...a]; let src, out; if (t === 0) { b.push(n); src = `x.append(${n})`; out = `${b.length}`; } else if (t === 1) { b.pop(); src = 'x.pop()'; out = `${b[b.length - 1]}`; } else { b[1] = n; src = `x[1] = ${n}`; out = `${b.reduce((p, q) => p + q, 0)}`; } const fin = ['len(x)', 'x[-1]', 'sum(x)'][t]; return { q: code(`What does this print?\nx = [${a.join(', ')}]\n${src}\nprint(${fin})`), a: out, w: [t === 0 ? a.length : t === 1 ? a[a.length - 1] : a.reduce((p, q) => p + q, 0), +out + 1, +out + 2, t === 2 ? +out - n : a[0] + 21].map(String), x: `The list becomes [${b.join(', ')}].` }; });
  k.calc(L, 'H', 24, r => { const a = Array.from({ length: 6 }, () => r.int(1, 20)), n = r.int(5, 12), t = r.pick([0, 1]); const v = a.filter(z => (t ? z % 2 === 0 : z > n)); return v.length < 2 || v.length > 5 ? null : { q: code(`What does this print?\nx = [${a.join(', ')}]\nprint([n for n in x if n ${t ? '% 2 == 0' : `> ${n}`}])`), a: `[${v.join(', ')}]`, w: [`[${a.filter(z => (t ? z % 2 : z <= n)).join(', ')}]`, `[${[...v].sort((p, q) => p - q).join(', ')}]`, `[${v.slice(1).join(', ')}]`, `${v.length}`, `[${v.map(z => z + 1).join(', ')}]`], x: 'Items stay in their original order.' }; });
  k.calc(L, 'H', 20, r => { const w = r.pick(['BANANA', 'MISSISSIPPI', 'BALLOON', 'COMMITTEE', 'ASSESS', 'TATTOO', 'PEPPER', 'COFFEE', 'BOOKKEEPER', 'ADDRESSEE']), c = {}; [...w].forEach(z => (c[z] = (c[z] || 0) + 1)); const t = r.pick(Object.keys(c)); return { q: code(`What does this print?\ncounts = {}\nfor c in "${w}":\n    counts[c] = counts.get(c, 0) + 1\nprint(counts["${t}"], len(counts))`), a: `${c[t]} ${Object.keys(c).length}`, w: [`${c[t]} ${w.length}`, `${c[t] + 1} ${Object.keys(c).length}`, `${Object.keys(c).length} ${c[t]}`, `${c[t] - 1} ${Object.keys(c).length}`], x: `"${t}" appears ${c[t]} time${c[t] > 1 ? 's' : ''}, and there are ${Object.keys(c).length} different letters.` }; });
  k.calc(C, 'M', 28, r => { const w = r.pick(words), s = r.int(1, 25), f = n => [...w].map(z => String.fromCharCode((z.charCodeAt(0) - 65 + n + 26) % 26 + 65)).join(''), b = r.pick([0, 1]); return b ? { q: `Encrypt ${w} with a Caesar shift of ${s}.`, a: f(s), w: [f(s + 1), f(-s) === f(s) ? f(s + 3) : f(-s), f(s - 1)], x: `Move each letter ${s} place${s > 1 ? 's' : ''} forward, wrapping from Z to A.` } : { q: `${f(s)} was made with a Caesar shift of ${s}. What is the message?`, a: w, w: r.shuffle(words.filter(z => z.length === w.length && z !== w)).concat(words.filter(z => z !== w && z.length !== w.length)).slice(0, 3), x: `Move each letter ${s} place${s > 1 ? 's' : ''} back.` }; });
  k.calc(C, 'H', 18, r => { const n = r.pick([4, 6, 8, 10]), t = r.pick([['digits', 10], ['lowercase letters', 26], ['upper and lowercase letters', 52], ['letters and digits', 62]]); return { q: `How many passwords of ${n} ${t[0]} are possible?`, a: `${t[1]}${String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`, w: [`${n}${String(t[1]).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`, `${n} × ${t[1]}`, `${t[1]}${String(n - 1).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`], x: `Each of the ${n} places has ${t[1]} choices.` }; });
  k.calc(A, 'M', 28, r => { const tp = r.int(10, 90), fp = r.int(2, 50), fn = r.int(2, 50), b = r.pick([0, 1]); return fp === fn ? null : { q: `A model flags ${tp + fp} emails as spam, and ${tp} of them really are. It misses ${fn} other spam emails. Find its ${b ? 'precision' : 'recall'}.`, a: 100 * tp / (tp + (b ? fp : fn)), u: '%', w: [100 * tp / (tp + (b ? fn : fp)), 100 * tp / (tp + fp + fn), 100 * (b ? fp : fn) / (tp + (b ? fp : fn))], x: `${tp} ÷ ${tp + (b ? fp : fn)}.` }; });
  k.calc(A, 'H', 20, r => { const t = [r.int(1, 9), r.int(1, 9)], p = Array.from({ length: 5 }, () => [r.int(1, 9), r.int(1, 9), r.pick(['cat', 'dog'])]); const d = p.map(z => [(z[0] - t[0]) ** 2 + (z[1] - t[1]) ** 2, z[2]]).sort((a, b) => a[0] - b[0]); if (d[2][0] === d[3][0] || new Set(p.map(z => `${z[0]},${z[1]}`)).size < 5 || d[0][0] === 0 || new Set(p.map(z => z[2])).size < 2) return null; const c = d.slice(0, 3).filter(z => z[1] === 'cat').length; const v = c >= 2 ? 'cat' : 'dog'; return { q: `Labeled points: ${p.map(z => `(${z[0]}, ${z[1]}) ${z[2]}`).join(', ')}. With k-nearest neighbors and k = 3, how is (${t[0]}, ${t[1]}) labeled, and by what vote?`, a: `${v[0].toUpperCase() + v.slice(1)}, ${Math.max(c, 3 - c)} to ${Math.min(c, 3 - c)}`, w: ['Cat, 2 to 1', 'Dog, 2 to 1', 'Cat, 3 to 0', 'Dog, 3 to 0'], x: `The three smallest squared distances are ${d.slice(0, 3).map(z => `${z[0]} (${z[1]})`).join(', ')}.` }; });
  k.calc(Q, 'M', 26, r => { const n = r.int(17, 255), t = r.pick([0, 1, 2, 3]); const h = n.toString(16).toUpperCase(), b = n.toString(2); return [{ q: `Convert ${n} to hexadecimal.`, a: h, w: [(n + 1).toString(16), (n - 16).toString(16), [...h].reverse().join('') === h ? (n + 2).toString(16) : [...h].reverse().join('')].map(z => z.toUpperCase()), x: `${Math.floor(n / 16)} sixteens and ${n % 16} left over.` }, { q: `Convert hexadecimal ${h} to decimal.`, a: `${n}`, w: [n + 16, n - 6, n + 1].map(String), x: `${Math.floor(n / 16)} × 16 + ${n % 16}.` }, { q: `Convert ${n} to binary.`, a: b, w: [(n + 1).toString(2), (n ^ 4).toString(2), (n ^ 9).toString(2)], x: `Subtract the largest power of two each time, starting with ${2 ** (b.length - 1)}.` }, { q: `Convert binary ${b} to decimal.`, a: `${n}`, w: [n + 1, n ^ 2, n ^ 8, n * 2].map(String), x: `The left digit is worth ${2 ** (b.length - 1)}.` }][t]; });
  k.calc(Q, 'E', 12, r => { const n = r.int(2, 12); return { q: `How many different values can ${n} bits hold?`, a: (2 ** n).toLocaleString('en-US'), w: [n * 2, 2 ** n - 1, n * n + 1, 2 ** (n + 1)].map(v => v.toLocaleString('en-US')), x: `2 multiplied by itself ${n} times.` }; });
};
