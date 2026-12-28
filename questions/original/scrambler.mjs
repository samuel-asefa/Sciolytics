export default k => {
  const R = '2027 Rules & Scoring', E = 'Energy & Speed', B = 'Braking', S = 'Steering & the Can Bonus', G = 'The Egg & Impact', D = 'Building', T = 'Testing & Data';
  k.rules(R, `
E | What does the vehicle carry? | A raw Grade A large egg | A boiled egg ; A ping pong ball ; A water bottle | The supervisor gives it to you.
E | What may drive the vehicle? | Only a falling mass | A motor ; A mousetrap ; Stretched rubber
E | What is the largest falling mass allowed? | 2.00 kg | 1.00 kg ; 1.50 kg ; 5.00 kg
M | What must the falling mass never do? | Touch the floor | Leave the vehicle ; Swing at all ; Be metal
E | Does a high or a low score win? | Low | High ; Closest to 100 ; Closest to 0 from below
M | What does each centimeter short of the target cost? | 2.0 points | 0.5 points ; 1.0 point ; 5.0 points
M | What does each second of run time cost? | 1.0 point | 0.5 points ; 2.0 points ; 10 points
M | What does passing the target cost? | 150 points | 25 points ; 50 points ; 500 points | That is why teams aim a little short.
H | What score does a failed run get before penalties? | 2,600 | 1,000 ; 2,000 ; 2,500
E | What is the range of the Target Distance? | 7.00 to 10.00 m | 3.00 to 5.00 m ; 5.00 to 9.00 m ; 10.00 to 12.00 m
M | How large may the vehicle be when ready? | 100.0 × 50.0 × 100.0 cm high | 80.0 × 35.0 × 35.0 cm high ; 50.0 × 50.0 × 50.0 cm high ; 200.0 × 100.0 × 100.0 cm high
E | What part of the vehicle is distance measured from? | The front tip of the egg | The front wheel ; The brake ; The top of the mass
M | Where do the cans stand? | Halfway down the track, left of the center line | At the target, on the right ; At the start line ; Behind the wall
E | What happens if the egg breaks? | Your event ends | You lose 10 points ; You get a new egg ; The time doubles
M | What must a team that starts from a kit do? | Document at least two changes to how it works | Nothing ; Paint it ; Pay a fee | Without them, each run costs 50 points.
M | What kind of brake is required? | An automatic one with no electronics | A remote control ; A hand on the string ; An electric timer
H | How thick must the backstop be? | At least 1.1 cm of solid wood | At least 5 cm of foam ; Exactly 2.5 cm of wood ; Any padded board | Its face is about 5 cm by 5 cm.`);
  k.terms(E, 'term', `
gravitational potential energy | what a raised mass holds before release
kinetic energy | energy of motion
rotational inertia | how hard it is to change how fast something spins
efficiency | the share of the input that becomes useful motion
rolling resistance | small losses as wheels and floor flex
the drive drum | the cylinder on the axle that the string unwinds from
mechanical advantage | how much force is gained in trade for distance
wheel slip | spinning without gripping the floor
the launch | the short stage when the mass is falling and pulling the string
the coast | the stage after the string comes free`);
  k.terms(B, 'part or idea', `
a wing nut brake | a nut that travels along a threaded axle and jams after set turns
a string brake | a cord that winds up and pulls tight after set turns
the skid | the slide after the wheels lock
thread pitch | how far a nut moves in one full turn
a calibration curve | a graph of brake setting against distance traveled
deceleration | how fast speed drops, in m/s²
static friction | grip while the tire is not sliding
kinetic friction | the weaker force once the tire slides`);
  k.terms(G, 'idea', `
impulse | force times time, equal to the change in momentum
momentum | mass times velocity
crumple distance | how far padding gives, which lowers peak force
the long axis | the egg's strongest direction, end to end
stress concentration | force on a tiny spot, which cracks a shell
the backstop | flat, unpadded wood behind the egg`);
  k.lines(G, `
E | Which way should the egg point? | Long axis forward | Sideways ; Tilted at 45° ; It does not matter | An egg is strongest pushed on its ends.
M | Why does a longer stop protect the egg? | The same change in momentum over more time or distance needs less force.
M | How should the holder touch the egg? | Over a wide, snug area | At one sharp point ; With a tight wire ; Not at all | Spreading force keeps stress low.`);
  k.lines(S, `
E | Why must the vehicle curve to earn the Can Bonus? | The cans stand left of the center line | The wall is curved ; The floor slopes ; A straight run is banned | A straight run passes them on one side with a wide gap.
M | How does a curved path change the brake setting? | The path is longer, so it needs more turns | It is shorter, so it needs fewer turns ; It does not change ; The brake is not needed | You count wheel turns along the curve.
M | Why does a long wheelbase help steering? | The same axle error turns the vehicle less.
H | When is trying for the cans a bad idea? | When the vehicle's sideways spread is larger than the gap you plan for.`);
  k.lines(D, `
E | Why use light wheels? | Less energy goes into spinning them | They look better ; They grip more ; They brake harder | That energy could move the vehicle instead.
M | Why must the string come free of the axle? | Otherwise it winds back up and brakes the vehicle | It would get dirty ; The rules measure it ; It makes noise | A loop over a smooth pin slips off by itself.
M | What goes wrong with a drum that is too large? | The pull is strong and short, so the wheels slip | The mass never falls ; The string is too long ; The brake jams | A smaller drum spreads the push over more distance.
M | How do you guide a tall falling mass so it does not swing? | Run it down a tube or between rails | Drop it by hand ; Hang it from one long string ; Tape it to the wheel`);
  k.lines(T, `
E | What do ten runs at one setting tell you? | The average distance and the spread | The mass of the egg ; The best wheel color ; The track length | You need both to choose an aim point.
M | Why change the brake by exactly one turn in testing? | To learn how many centimeters one turn is worth.
M | Why test on more than one floor? | Skid length changes with the surface | Rules require two floors ; Eggs differ by floor ; Gravity changes | A slick gym floor lets it slide farther.
H | Your runs spread ±4 cm. How far short of the target should you aim, and why? | About 4 cm or a little more. Short costs 2 points a centimeter, but passing costs 150.`);
  const mass = r => r.step(0.8, 2, 0.1);
  k.calc(E, 'E', 24, r => { const m = mass(r), h = r.step(0.3, 0.9, 0.05); return { q: `How much energy does a ${m} kg mass give up when it falls ${h} m?`, a: m * 9.81 * h, u: 'J', w: [m * h, m * 9.81 / h, 0.5 * m * h * h * 9.81], x: `mgh = ${m} × 9.81 × ${h}.` }; });
  k.calc(E, 'H', 24, r => { const m = mass(r), h = r.step(0.4, 0.9, 0.05), M0 = +(m + r.step(0.5, 2, 0.1)).toFixed(1), e = r.pick([40, 50, 60, 70, 80]); const E0 = m * 9.81 * h; return { q: `A ${m} kg mass falls ${h} m on a vehicle with a total moving mass of ${M0} kg. At ${e}% efficiency, what top speed does it reach?`, a: Math.sqrt(2 * E0 * e / 100 / M0), u: 'm/s', w: [Math.sqrt(2 * E0 / M0), Math.sqrt(2 * 9.81 * h), Math.sqrt(E0 * e / 100 / M0)], x: `√(2 × ${(E0 * e / 100).toFixed(2)} ÷ ${M0}).` }; });
  k.calc(E, 'M', 20, r => { const h = r.step(0.3, 0.9, 0.05), d = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), w = r.pick([5, 8, 10, 12, 15]); return h * w / d > 9 ? null : { q: `A mass falls ${h} m and unwinds string from a ${d} cm drum on the axle. The drive wheels are ${w} cm across. How far does the vehicle travel while the mass falls?`, a: h * w / d, u: 'm', w: [h * d / w, h * w, h * Math.PI * w / d], x: `${h} × ${w}/${d}.` }; });
  k.calc(B, 'E', 24, r => { const d = r.pick([5, 6, 8, 10, 12, 12.7, 15]), t = r.step(7, 10, 0.25); return { q: `Wheels are ${d} cm across. How many turns do they make over ${t.toFixed(2)} m?`, a: t * 100 / (Math.PI * d), u: 'turns', w: [t * 100 / d, t * 100 / (2 * Math.PI * d), t * 100 * Math.PI / d], x: `${t * 100} ÷ (π × ${d}).` }; });
  k.calc(B, 'M', 20, r => { const v = r.step(1.5, 5, 0.1), d = r.step(0.1, 1.5, 0.05); return { q: `A vehicle at ${v} m/s stops in ${d} m. Find its average deceleration.`, a: v * v / (2 * d), u: 'm/s²', w: [v * v / d, v / d, v / (2 * d)], x: `${v}² ÷ (2 × ${d}).` }; });
  k.calc(B, 'M', 20, r => { const v = r.step(1.5, 5, 0.1), u = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]); return { q: `The wheels lock at ${v} m/s on a floor with μ = ${u}. How far does the vehicle skid?`, a: v * v / (2 * u * 9.81), u: 'm', w: [v * v / (u * 9.81), v / (u * 9.81), v * v / (2 * 9.81)], x: `v² ÷ 2μg.` }; });
  k.calc(B, 'H', 18, r => { const p = r.pick([0.8, 1, 1.25, 1.27, 1.59]), t = r.step(12, 40, 1); return { q: `A brake nut moves ${p} mm per turn. The wheels must turn ${t} times before it jams. How far from the stop do you set the nut?`, a: p * t, u: 'mm', w: [t / p, p + t, p * t / 2], x: `${p} × ${t}.` }; });
  k.calc(R, 'M', 26, r => { const d = r.step(0, 30, 0.5), t = r.step(2, 8, 0.1), g = r.pick([0, 0, 20, 25, 30, 40, 50, 60, 80]); const b = g ? -0.5 * (110 - g) : 0; const s = 2 * d + t + b; const f = z => (+z.toFixed(2)).toString().replace('-', '−'); return { q: `A vehicle stops ${d} cm short of the target in ${t} s${g ? ` after passing between cans set ${g} cm apart` : ' and does not try for the cans'}. Find the run score.`, a: f(s), w: [d + t + b, 2 * d + t - b + (g ? 0 : 9), 2 * d + 2 * t + b].map(f), x: `2 × ${d} + ${t}${g ? ` − 0.5 × (110 − ${g})` : ''}.` }; });
  k.calc(R, 'E', 14, r => { const g = r.step(15, 100, 1); const f = z => (+z.toFixed(1)).toString().replace('-', '−'); return { q: `What is the Can Bonus for a gap of ${g} cm?`, a: `${f(-0.5 * (110 - g))} points`, w: [0.5 * (110 - g), -0.5 * g, -(110 - g)].map(z => `${f(z)} points`), x: `−0.5 × (110 − ${g}).` }; });
  k.calc(S, 'H', 24, r => { const c = r.step(7, 10, 0.5), s = r.step(0.2, 1.2, 0.05); return { q: `An arc covers a straight distance of ${c} m and bows ${s} m to the side at its middle. Find its radius.`, a: c * c / (8 * s) + s / 2, u: 'm', w: [c * c / (2 * s), c / (8 * s), c * c / (4 * s)], x: `c² ÷ 8s + s ÷ 2 = ${c}² ÷ ${(8 * s).toFixed(2)} + ${s / 2}.` }; });
  k.calc(S, 'M', 18, r => { const w = r.step(30, 90, 5), R0 = r.step(8, 60, 1); return { q: `A vehicle with a ${w} cm wheelbase must follow a curve of ${R0} m radius. About what steering angle does it need?`, a: w / 100 / R0 * 180 / Math.PI, u: '°', w: [w / R0, w / 100 / R0, R0 / (w / 100)], x: `${w / 100} ÷ ${R0} radians, times 57.3.` }; });
  k.calc(G, 'M', 20, r => { const v = r.step(0.5, 4, 0.1), t = r.step(5, 90, 5), m = r.pick([57, 60, 62]); return { q: `A ${m} g egg moving at ${v} m/s stops in ${t} ms. What average force acts on it?`, a: m / 1000 * v / (t / 1000), u: 'N', w: [m * v / t / 10, m / 1000 * v * t, m / 1000 * v * v / (t / 1000) * 2], x: `mΔv ÷ Δt = ${m / 1000} × ${v} ÷ ${t / 1000}.` }; });
  k.calc(T, 'E', 20, r => { const b = r.step(700, 1000, 5), x = Array.from({ length: 5 }, () => b + r.int(-9, 9)); const m = x.reduce((a, c) => a + c, 0) / 5; return { q: `Five runs at one setting go ${x.join(', ')} cm. Find the average distance.`, a: `${m.toFixed(1)} cm`, w: [`${(m + 3.2).toFixed(1)} cm`, `${(Math.max(...x) + Math.min(...x)) / 2 === m ? (m - 2.4).toFixed(1) : ((Math.max(...x) + Math.min(...x)) / 2).toFixed(1)} cm`, `${(m * 5 / 4).toFixed(1)} cm`], x: `Add them and divide by 5. The range is ${Math.max(...x) - Math.min(...x)} cm.` }; });
};
