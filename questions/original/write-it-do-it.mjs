export default k => {
  const R = '2027 Rules & Scoring', G = 'Directions & Grids', W = 'Writing', B = 'Building', P = 'Practice & Strategy', D = 'Shapes & Vocabulary';
  k.rules(R, `
E | How long does the writer have? | 25 minutes | 10 minutes ; 20 minutes ; 50 minutes
E | How long does the builder have? | 20 minutes | 10 minutes ; 25 minutes ; 45 minutes
M | What happens if the writer sketches part of the model? | The team drops to Tier 2 | Nothing ; The team loses 5 points ; The builder gets less time
M | What happens if the writer draws the whole model? | The team is disqualified | The team gets a bonus ; The team loses 10 points ; Nothing
E | May the writer use abbreviations? | Yes, with or without a key | No ; Only with a key ; Only three of them
E | What is the penalty for pieces the builder does not use? | None | 1 point each ; 5 points each ; Tier 2
E | What breaks a tie? | The shorter building time | The shorter writing time ; Neater handwriting ; Fewer words
E | What may the team bring? | Writing utensils only | A ruler and tape ; A practice model ; Notes
M | When may the writer touch the model? | Only if the supervisor allows it | Any time ; Never, under any rule ; In the last five minutes
E | What may the builder ask the writer? | Nothing | One question ; Only yes or no questions ; Anything about color`);
  k.table(G, { 'direction': { ask: n => `Looking straight down, which way does ${n} o'clock point?`, back: v => `Looking straight down, which clock number points ${v}?` } }, `
12 | to the back
3 | to the right
6 | toward you
9 | to the left`);
  k.terms(D, 'word', `
flush | two edges line up exactly
perpendicular | meeting at a right angle
parallel | running side by side without meeting
vertical | standing straight up and down
horizontal | lying level
centered | the same distance from both sides
overhang | the part that sticks out past what is below
diagonal | running corner to corner
upright | standing on its smallest end
adjacent | sharing a side
offset | moved over by a set amount
concentric | circles inside each other with one middle
a cube | six equal square faces
a cylinder | two equal round ends joined by a curved side
a cone | one round base rising to a point
a rectangular prism | a box shape with six flat faces
a triangular prism | a wedge shape with two three-sided ends
a stud | the round bump on top of a building brick
a plate | a building brick one third the normal height
a dowel | a thin wooden rod`);
  k.lines(W, `
E | What should the writer do before writing? | Look at the whole model, count pieces and find the layers | Start with the top piece ; Draw it ; Guess its name | A plan saves rewriting.
E | In what order should pieces be described? | From the bottom up, in building order | By color ; From the top down ; Largest letters first | The builder can then follow line by line.
E | Which is clearest? | "Red 2×4 brick, touching the right side of the blue one" | "Red one next to blue" ; "Put the red thing there" ; "Red brick, sideways" | It says what, where and how it touches.
M | Which is clearest? | "Flat, with the long side from 9 to 3 o'clock" | "Laid sideways" ; "Going across, kind of" ; "Turned like the other one" | Everyone reads a clock the same way.
M | Which word should never change once chosen? | The name of each part | The page number ; The ink color ; The writer's handwriting | Two names for one part look like two parts.
M | What should every line about a piece include? | The piece, where it goes, which way it faces and how it is attached.
M | What is a check line? | A count or height the builder can compare with after a group of steps.
M | Why finish with an overview? | It lets the builder catch a mirror-image mistake.
H | Rewrite this: "Put the stick in the ball sideways." | Name the stick and ball, the hole or spot used, and the clock direction the stick points. For example: "Push the 5 cm blue stick into the red ball so it points level to 3 o'clock."
H | Two minutes are left and the top decoration is not described. The base is done. What is the best use of the time? | One short line for each remaining piece with its color, place and direction, largest first.
M | How do you describe a leaning piece? | Say which clock direction it leans toward and how far, such as "halfway to flat".`);
  k.lines(B, `
E | What should the builder do first? | Read the whole description | Start with the tallest piece ; Throw out extra parts ; Glue the base | It shows how the pieces fit together.
E | What should the builder do before joining anything? | Sort and count the parts | Set a timer ; Color the parts ; Turn the table | Counts often show which parts are decoys.
M | Why must the builder keep the model facing one way? | Every left, right and clock direction depends on the same front | It saves glue ; Judges stand in front ; It is lighter | Turning it by mistake mirrors or rotates everything after.
M | A line makes no sense. What do you do? | Build the rest, then come back with the leftover parts | Stop building ; Ask the writer ; Take the model apart | Later lines often explain it.
M | You have six leftover pieces of one kind that no line mentions. What are they? | Most likely decoys, which cost nothing.
H | The check line says "tallest point is 5 bricks high" but yours is 4. What do you do? | Go back through the last group of lines, count the layers and find the missing one before going on.`);
  k.lines(P, `
E | Why should partners swap roles in practice? | The writer learns what a builder needs to know.
M | How do you decide what to practice next? | Sort your mistakes into kinds and work on the most common | Practice only the fastest part ; Build the same model again ; Use harder words | Kinds include missing, wrong place, wrong direction and wrong connection.
M | Why agree on a shared code before the event? | Short codes save writing time, and both partners read them the same way.
M | Which practice models help most? | A mix of materials, sizes and odd angles made by someone else.
H | Your builds score full points for color and size but lose points for direction. What do you change? | Use clock directions on every line and state the front of the model first.`);
  const col = ['red', 'blue', 'yellow', 'green', 'white', 'black', 'orange'];
  const cell = (x, y) => `(${x}, ${y})`;
  k.calc(G, 'M', 34, r => { const x = r.int(1, 8), y = r.int(1, 8), l = r.pick([3, 4, 6]), s = r.pick([0, 1]), c = r.pick(col); const ex = s ? x + l - 1 : x + 1, ey = s ? y + 1 : y + l - 1; return { q: `In (3, 2), the 3 counts studs from the left and the 2 counts from the front. A ${c} 2×${l} brick has its front left stud at ${cell(x, y)} and its long side from ${s ? '9 to 3' : '12 to 6'} o'clock. Where is its back right stud?`, a: cell(ex, ey), w: [s ? cell(x + 1, y + l - 1) : cell(x + l - 1, y + 1), cell(s ? x + l : x + 2, s ? y + 2 : y + l), cell(ey, ex), cell(ex, y)], x: `The long side runs ${s ? 'left to right' : 'front to back'}, so add ${s ? l - 1 : 1} across and ${s ? 1 : l - 1} back.` }; });
  k.calc(G, 'M', 30, r => { const n = r.int(1, 12), t = r.pick([['a quarter turn clockwise', 3], ['a quarter turn counterclockwise', 9], ['a half turn', 6]]); const f = z => ((z - 1) % 12 + 12) % 12 + 1; return { q: `Seen from above, a stick points to ${n} o'clock. The model is given ${t[0]}. Where does the stick point now?`, a: `${f(n + t[1])} o'clock`, w: [f(n - t[1]), f(n + 6), n, f(n + t[1] + 1)].map(z => `${z} o'clock`), x: `${t[1] === 6 ? 'A half turn is 6 hours' : 'A quarter turn is 3 hours'}.` }; });
  k.calc(G, 'H', 30, r => { const N = r.pick([8, 10, 12, 16]), x = r.int(1, N), y = r.int(1, N); return x === y || x === N + 1 - x ? null : { q: `A square base is ${N} by ${N} studs. A pin stands at ${cell(x, y)}, counted from the front left. The builder has the base turned a half turn by mistake. Counted from the front left as the builder sees it, where will the finished pin be on the correct model?`, a: cell(N + 1 - x, N + 1 - y), w: [cell(N - x, N - y), cell(y, x), cell(N + 1 - x, y), cell(x, N + 1 - y)], x: `A half turn swaps both counts: ${N + 1} − ${x} and ${N + 1} − ${y}.` }; });
  k.calc(G, 'E', 26, r => { const x = r.int(1, 7), y = r.int(1, 7), a = r.int(1, 5), b = r.int(1, 5); return { q: `A pin is at ${cell(x, y)}, counted across from the left and then back from the front. The next one is ${a} to the right and ${b} toward the back. Where is it?`, a: cell(x + a, y + b), w: [cell(x + b, y + a), cell(x + a, Math.max(1, y - b)), cell(y + b, x + a), cell(x + a + 1, y + b)], x: `${x} + ${a}, and ${y} + ${b}.` }; });
  k.calc(B, 'E', 24, r => { const a = r.int(2, 6), b = r.int(2, 6), c = r.int(1, 5), h = r.pick([0, 1]); return { q: `A tower has ${a} normal bricks and ${b * 3 - (h ? 0 : 0)} plates stacked in one column. Three plates are as tall as one brick. How many bricks high is it?`, a: `${a + b}`, w: [a + b * 3, a + b + c, a, b].map(String), x: `${b * 3} plates make ${b} bricks of height.` }; });
  k.calc(B, 'M', 22, r => { const w = r.int(3, 7), l = r.int(3, 7), h = r.int(2, 4); const all = w * l * h, inn = Math.max(0, w - 2) * Math.max(0, l - 2) * h; return { q: `A hollow box made of small cubes has walls one cube thick. It is ${w} wide, ${l} deep and ${h} high, with no floor or roof. How many cubes does it use?`, a: `${all - inn}`, w: [all, 2 * (w + l) * h, all - inn + 4, 2 * (w + l - 1) * h].map(String), x: `Each layer has 2 × (${w} + ${l}) − 4 = ${2 * (w + l) - 4} cubes.` }; });
  k.calc(B, 'H', 20, r => { const n = r.int(3, 7), b = r.pick([0, 1]); const v = b ? n * (n + 1) * (2 * n + 1) / 6 : n * (n + 1) / 2; return { q: b ? `A square pyramid of cubes has a ${n} by ${n} bottom layer, then ${n - 1} by ${n - 1}, down to a single cube on top. How many cubes is that?` : `A flat staircase of cubes has ${n} cubes in the first column, then one fewer in each column down to 1. How many cubes is that?`, a: `${v}`, w: [b ? n * n * n : n * n, v + n, v - n, b ? n * n + (n - 1) ** 2 : n + (n - 1)].map(String), x: b ? 'Add the square of each layer.' : `${Array.from({ length: n }, (_, i) => n - i).join(' + ')}.` }; });
  k.calc(P, 'M', 20, r => { const p = r.int(24, 60), t = 25, a = r.pick([4, 5, 6]); return { q: `A model has ${p} pieces. The writer has ${t} minutes and saves ${a} for planning and checking. About how many seconds are there for each piece?`, a: (t - a) * 60 / p, u: 's', sig: 2, w: [t * 60 / p, (t - a) / p * 100, p / (t - a) * 10], x: `${t - a} minutes × 60 ÷ ${p}.` }; });
  k.calc(G, 'M', 24, r => { const c = r.some(col, 3), s = r.pick([['left to right', 'left', 'right'], ['front to back', 'front', 'back']]); return { q: `Three bricks stand in a row from ${s[0]}. ${c[0][0].toUpperCase() + c[0].slice(1)} touches the ${s[2]} side of ${c[1]}. ${c[2][0].toUpperCase() + c[2].slice(1)} touches the ${s[1]} side of ${c[1]}. What is the order from ${s[0]}?`, a: `${c[2]}, ${c[1]}, ${c[0]}`, w: [`${c[0]}, ${c[1]}, ${c[2]}`, `${c[1]}, ${c[2]}, ${c[0]}`, `${c[2]}, ${c[0]}, ${c[1]}`], x: `${c[1][0].toUpperCase() + c[1].slice(1)} is in the middle.` }; });
};
