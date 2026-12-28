export default k => {
  const R = '2027 Rules & Log', C = 'Launch & Climb', G = 'Glide & Aerodynamics', S = 'Stability & Trim', B = 'Building & Materials', T = 'Testing & Data';
  k.rules(R, `
E | How many official flights may a team make? | Up to 5 | Up to 2 ; Up to 3 ; Up to 10 | The three longest are added.
E | Which flights count toward the score? | The three longest, added together | Only the longest ; The average of all five ; The first three | A bad flight or two does no harm.
M | What are the mass limits for the glider? | More than 3.5 g and less than 10.0 g | More than 8.0 g with no upper limit ; Less than 3.5 g ; Between 10 and 20 g
M | How large is the box the glider must fit in? | 32.0 × 24.0 × 47.0 cm | 30.0 × 30.0 × 30.0 cm ; 50.0 × 50.0 × 20.0 cm ; 80.0 × 35.0 × 20.0 cm | These are outside sizes, and the box has no lid.
M | How is a blunt nose checked? | It must not touch the bottom of a lip balm cap | It must be wider than a coin ; It must be made of foam ; It is pressed against a scale
E | Which material is banned? | Boron | Balsa ; Carbon fiber ; Foam
M | How many flights must a complete log show? | At least 10 | At least 3 ; At least 5 ; At least 25
M | What multiplier does a complete log earn? | 1.2 | 1.0 ; 1.1 ; 1.5 | A partial log earns 1.1 and no log earns 1.0.
H | Which three parameters must the log include? | Peak height, relaxed elastic length and flight time | Wing area, mass and flight time ; Wind speed, launch angle and mass ; Launch force, wingspan and peak height | The team chooses at least one more.
M | How long may the launch handle be? | Under 1 m in every direction | Under 30 cm ; Under 2 m ; Any length
M | How is each flight timed? | Three timers, using the middle time | One timer ; Two timers, using the average ; Three timers, using the longest
H | What happens to a glider that breaks a construction rule? | It ranks behind every team with no violations | It loses 10 seconds ; It is multiplied by 0.5 ; Nothing if it flies well`);
  k.terms(G, 'term', `
lift | the force at right angles to the oncoming air that holds a wing up
drag | the force that slows a body moving through air
the lift-to-drag ratio | how far a glider goes forward for each unit it drops
sink rate | how fast a glider loses height, in meters per second
wing loading | weight divided by wing area
aspect ratio | span squared divided by wing area
the chord | the straight line from the front edge of a wing to the back edge
camber | the curve of a wing section
angle of attack | the angle between the chord and the oncoming air
a stall | airflow separating from the top of the wing so that lift drops
induced drag | the price of making lift, worst at low speed
parasite drag | skin friction and shape drag, worst at high speed
Reynolds number | speed times size divided by air's kinematic viscosity
a wingtip vortex | air curling from below the wing to above it at the end`);
  k.terms(S, 'part or idea', `
dihedral | wings angled up in a V, which rolls the glider back to level
decalage | the difference in angle between the wing and the horizontal tail
the horizontal stabilizer | the small rear surface that stops pitching
the vertical fin | the upright tail surface that keeps the nose pointed ahead
the rudder | a bent trailing edge that turns the nose left or right
the center of gravity | the balance point of the whole glider
the neutral point | where the balance point must stay ahead of for the glider to be stable
wash-out | a twist that gives the tip a smaller angle than the root, so it stalls last
wash-in | a twist that gives one panel more angle and more lift
pitch | nose up or nose down motion
roll | one wing dropping while the other rises
yaw | the nose swinging left or right`);
  k.table(S, { 'first fix to try': { ask: n => `In testing, the glider ${n}. What do you try first?`, back: v => `Which problem calls for this fix: ${v}?`, dBack: 'M' } }, `
bobs nose up and then drops | add a little nose weight or lower the tail's angle
dives in a hand glide | remove nose weight or raise the tail's trailing edge
spirals into the floor | reduce rudder or add dihedral
rolls the same way at every launch | look for a twisted wing panel
loops right after launch | reduce decalage or launch at a steeper angle
stalls at the top of the climb | bank the launch so it enters a turn as it slows
flies straight into a wall | add a touch of rudder for a gentle circle
flutters its wings at launch | stiffen the wing or pull the elastic less`);
  k.terms(C, 'term', `
elastic potential energy | what the stretched rubber stores before release
the climb | the fast part right after launch, when drag is highest
the transition | the change from fast climb to slow glide
hysteresis | energy the rubber loses as heat between stretch and release
launch force | the pull on the elastic at full stretch
relaxed length | how long the elastic is with no pull on it`);
  k.terms(B, 'material or part', `
balsa | very light wood used for most small wings
carbon fiber rod | a thin, stiff strip that keeps a body or wing edge from bending
foam sheet | a light, smooth plastic that can be curved with gentle heat
the fuselage | the long body that joins wing and tail
the launch hook | the notch or pin where the elastic catches
the leading edge | the front of the wing, best kept thin and sharp on a small glider
the trailing edge | the back of the wing
modeling clay | easy ballast for the nose`);
  k.lines(C, `
M | Why is a heavier glider sometimes better at climbing? | It keeps more momentum against drag, though it will sink faster on the way down.
M | Why launch with the wings banked? | It climbs in a spiral and reaches the top already turning, so it does not stall | It uses less elastic ; It weighs less ; It is required by the rules | The turn carries straight into the glide.
H | You double the stretch and the pull rises in proportion. How much more energy is stored? | Four times as much | Twice as much ; The same ; Eight times as much | E = ½Fd, and both F and d double.
E | What limits how high the glider can go indoors? | The ceiling height, the launch energy and drag.`);
  k.lines(G, `
E | Which two things set the time aloft after the climb? | Peak height and sink rate | Color and mass ; Wing sweep and fin size ; Launch angle and nose shape | Time is height divided by sink rate.
M | Why does a long, narrow wing glide better than a short, wide one of the same area? | Less lift leaks around the tips, so there is less induced drag.
M | What wing section suits a glider at a Reynolds number near 10,000? | Thin with a sharp front and a slight curve | Thick and round like an airliner's ; Perfectly square ; A flat plate 1 cm thick | Thick sections lose their smooth flow at this size.
H | Sink rate rises with the square root of weight. The mass goes from 4 g to 9 g with the same wing. What happens to sink rate? | It becomes 1.5 times larger | It becomes 2.25 times larger ; It becomes 5 times larger ; It does not change | √(9 ÷ 4) = 1.5.`);
  k.lines(T, `
E | Why change only one thing between test flights? | So you know what caused the difference | To save glue ; Because the rules say so ; To keep the log short | Two changes at once can hide each other.
E | What should you check before any powered launch? | The balance point and a straight, level hand glide.
M | How can you estimate peak height in a gym? | Compare with something known, such as a basketball rim at 3.05 m, or use an angle and a distance.
M | Which log graph helps you choose a launch on the day? | Flight time against elastic stretch | Mass against date ; Wing color against time ; Temperature against box size | It shows where more stretch stops helping.
H | Your flights are 31, 45, 44, 12 and 46 s with a complete log. What is your score? | (45 + 44 + 46) × 1.2 = 162`);
  k.calc(R, 'M', 26, r => { const f = Array.from({ length: 5 }, () => r.int(12, 62)); const s = [...f].sort((a, b) => b - a); const t = s[0] + s[1] + s[2], m = r.pick([['a complete', 1.2], ['a partial', 1.1], ['no', 1]]); return { q: `Flights last ${f.join(', ')} seconds, with ${m[0]} log. What is the score?`, a: `${+(t * m[1]).toFixed(1)}`, w: [f.reduce((a, b) => a + b, 0) * m[1], s[0] * m[1], t * (m[1] === 1.2 ? 1 : 1.2)].map(v => `${+v.toFixed(1)}`), x: `${s[0]} + ${s[1]} + ${s[2]} = ${t}, times ${m[1]}.` }; });
  k.calc(C, 'M', 24, r => { const F = r.step(2, 14, 0.5), d = r.step(0.2, 1.2, 0.05); return { q: `The pull on an elastic rises steadily to ${F} N over a stretch of ${d} m. How much energy does it store?`, a: 0.5 * F * d, u: 'J', w: [F * d, F / d, 0.5 * F * d * d === 0.5 * F * d ? F * 2 : 0.5 * F * d * d], x: `½Fd = ½ × ${F} × ${d}.` }; });
  k.calc(C, 'M', 22, r => { const m = r.step(3.6, 9.9, 0.1), h = r.step(4, 15, 0.5); return { q: `How much energy does it take to raise a ${m} g glider ${h} m?`, a: m / 1000 * 9.81 * h, u: 'J', w: [m * 9.81 * h, m / 1000 * h, m / 1000 * 9.81 / h], x: `mgh = ${(m / 1000).toFixed(4)} × 9.81 × ${h}.` }; });
  k.calc(C, 'M', 22, r => { const v = r.step(6, 20, 0.5); return { q: `A glider leaves the elastic straight up at ${v} m/s. How high could it go with no drag?`, a: v * v / 19.62, u: 'm', w: [v * v / 9.81, v / 9.81, v * v * 9.81 / 100], x: `v² ÷ 2g = ${v}² ÷ 19.62.` }; });
  k.calc(C, 'H', 18, r => { const E = r.step(0.8, 4, 0.1), m = r.step(3.6, 9.9, 0.1), e = r.pick([40, 50, 60, 70, 80]); return { q: `An elastic stores ${E} J and passes ${e}% of it to a ${m} g glider. What is its launch speed?`, a: Math.sqrt(2 * E * e / 100 / (m / 1000)), u: 'm/s', w: [Math.sqrt(2 * E / (m / 1000)), Math.sqrt(E * e / 100 / (m / 1000)), Math.sqrt(2 * E * e / 100 / m)], x: `v = √(2 × ${(E * e / 100).toFixed(2)} ÷ ${(m / 1000).toFixed(4)}).` }; });
  k.calc(G, 'E', 24, r => { const h = r.step(4, 14, 0.5), s = r.step(0.2, 0.9, 0.05); return { q: `A glider starts its glide at ${h} m and sinks at ${s} m/s. How long does the glide last?`, a: h / s, u: 's', w: [h * s, s / h, h - s], x: `${h} ÷ ${s}.` }; });
  k.calc(G, 'M', 22, r => { const v = r.step(1.5, 5, 0.1), l = r.step(3, 10, 0.5); return { q: `A glider flies at ${v} m/s with a lift-to-drag ratio of ${l}. About what is its sink rate?`, a: v / l, u: 'm/s', w: [v * l, l / v, v - l > 0 ? v - l : l - v], x: `${v} ÷ ${l}.` }; });
  k.calc(G, 'M', 20, r => { const b = r.step(20, 46, 1), c = r.step(4, 11, 0.5); return { q: `A straight wing has a ${b} cm span and a ${c} cm chord. Find its aspect ratio.`, a: b / c, w: [c / b, b * c / 100, b + c], x: `Span² ÷ area = ${b} ÷ ${c} for a rectangle.` }; });
  k.calc(G, 'M', 20, r => { const m = r.step(3.6, 9.9, 0.1), a = r.step(100, 400, 10); return { q: `A ${m} g glider has ${a} cm² of wing. Find its wing loading in N/m².`, a: m / 1000 * 9.81 / (a / 1e4), u: 'N/m²', w: [m / a, m / 1000 / (a / 1e4), m / 1000 * 9.81 * a], x: `Weight ${(m / 1000 * 9.81).toFixed(4)} N ÷ ${a / 1e4} m².` }; });
  k.calc(G, 'H', 16, r => { const v = r.step(1.5, 6, 0.5), c = r.step(4, 10, 1); return { q: `Find the Reynolds number of a wing with a ${c} cm chord at ${v} m/s. (Air's kinematic viscosity is 1.5 × 10⁻⁵ m²/s.)`, a: v * c / 100 / 1.5e-5, w: [v * c / 1.5e-5 / 1e4, v / (c / 100) / 1.5e-5 / 100, v * c / 100 * 1.5e5 / 1e3], x: `${v} × ${c / 100} ÷ (1.5 × 10⁻⁵).`, sig: 2 }; });
  k.calc(S, 'H', 18, r => { const m = r.step(4, 9, 0.2), x = r.step(6, 14, 0.5), n = r.step(0.2, 1.2, 0.1); return { q: `A ${m} g glider balances ${x} cm behind the nose. You add ${n} g of clay at the nose. Where does it balance now?`, a: m * x / (m + n), u: 'cm behind the nose', w: [x - n, (m + n) * x / m, m * x / n / 10], x: `${m} × ${x} ÷ (${m} + ${n}).` }; });
  k.calc(T, 'M', 18, r => { const d = r.step(8, 25, 1), a = r.int(20, 55), e = r.pick([1.4, 1.5, 1.6]); return { q: `From ${d} m away, a glider's peak is ${a}° above eye level. Your eyes are ${e} m up. How high did it go?`, a: d * Math.tan(a * Math.PI / 180) + e, u: 'm', w: [d * Math.sin(a * Math.PI / 180) + e, d * Math.tan(a * Math.PI / 180) - e, d / Math.tan(a * Math.PI / 180) + e], x: `${d} × tan ${a}° + ${e}.` }; });
};
