export default k => {
  const R = '2027 Rules & Scoring', H = 'How a Hovercraft Works', K = 'Kinematics', F = "Newton's Laws & Forces", E = 'Energy, Work & Power', M = 'Momentum', C = 'Circuits', T = 'Building & Tuning', G = 'Motion Graphs', A = 'Fluids & Pressure';
  k.rules(R, `
E | How long is the timed part of the 2027 Hovercraft track? | 185 cm | 150 cm ; 200 cm ; 240 cm
E | How many points can the distance score reach? | 40 | 20 ; 50 ; 100 | Time is also worth 40 and mass 20.
M | How many points is one full roll of nickels worth? | 4 | 1 ; 2 ; 10 | Five rolls reach the most, 20.
M | How many points is one loose nickel worth? | 0.1 | 0.01 ; 0.5 ; 1
M | How large may the craft be while hovering? | It must fit in a 40.0 cm cube | It must fit in a 30.0 cm cube ; It must fit in a 50.0 cm cube ; Any size that fits the track
M | What is the highest voltage allowed between any two points, going by labels? | 12.0 V | 9.0 V ; 14.4 V ; 24.0 V
H | How soon after launch must the dowel cross the start line? | Within 3 seconds | Within 1 second ; Within 5 seconds ; Within 10 seconds
H | How tall must the timing dowel stand above the track? | At least 20.0 cm | At least 10.0 cm ; At least 30.0 cm ; Exactly 15.0 cm
H | How far from the front of the craft may the timing dowel be? | 3.0 cm | 1.0 cm ; 5.0 cm ; 10.0 cm`);
  k.terms(H, 'part or idea', `
the skirt | the flexible wall that holds pressurized air under the craft
a bag skirt | a tube that fills with air and feeds holes around the edge
a segmented skirt | separate fingers that bend over bumps one at a time
a wall skirt | a simple curtain hanging straight down
the plenum | the chamber where fan air builds up pressure
the lift fan | pushes air down to raise the craft
the thrust fan | pushes air back to move the craft forward
the hover gap | the thin space where air escapes at the bottom
the air cushion | pressurized air that carries the weight
a rudder | a flap in the airstream that turns the craft
Christopher Cockerell | the British inventor who tested the idea with cans and a hair dryer
the splitter | sends part of one fan's air down and part backward`);
  k.terms(F, 'term', `
Newton's first law | an object keeps its motion unless a net force acts
Newton's second law | acceleration equals net force divided by mass
Newton's third law | forces come in equal and opposite pairs on different objects
inertia | the tendency to keep doing the same thing, which depends on mass
the normal force | a surface pushing back at right angles
static friction | the grip that must be beaten before something slides
kinetic friction | the drag between surfaces already sliding
air drag | a force that grows with the square of speed
net force | the sum of every push and pull with direction
a free-body diagram | a sketch with an arrow for every force on one object
weight | gravity's pull, in newtons
mass | the amount of matter, in kilograms
terminal speed | the steady speed when drag balances the driving force`);
  k.terms(E, 'term', `
kinetic energy | energy of motion, half the mass times speed squared
gravitational potential energy | energy from height
work | force times distance in the direction of the force
power | how fast energy is used, in watts
efficiency | useful energy out divided by energy in
the work-energy theorem | net work equals the change in energy of motion
conservation of energy | the total never changes, it only moves or changes form
a conservative force | one, such as gravity, whose work does not depend on path
a nonconservative force | one, such as friction, that turns motion into heat`);
  k.terms(M, 'term', `
momentum | mass times velocity
impulse | force times time, which equals the change in mass times velocity
an elastic collision | total kinetic energy stays the same
an inelastic collision | some kinetic energy turns into heat or bending
a perfectly inelastic collision | the objects stick together
conservation of momentum | with no outside force the total before equals the total after
the center of mass | the balance point of an object or system`);
  k.table(G, { 'slope': { ask: n => `What does the slope of a ${n} graph give?`, d: 'E' }, 'area underneath': { ask: n => `What does the area under a ${n} graph give?` } }, `
position-time | velocity | nothing useful
velocity-time | acceleration | displacement
acceleration-time | how fast acceleration changes | change in velocity
force-time | how fast force changes | impulse
force-distance | stiffness, for a spring | work`);
  k.terms(A, 'idea', `
pressure | force divided by area
Pascal's principle | a push on a trapped fluid spreads equally in all directions
Bernoulli's principle | where air moves faster along a flow, its pressure is lower
the continuity equation | area times speed stays the same along a pipe
gauge pressure | how far above the outside air a reading is
airflow | the volume of air moved each second
the Coanda effect | a jet of air clinging to a curved surface
turbulence | swirling, uneven flow that wastes energy`);
  k.lines(R, `
E | Is there a written test in 2027 Hovercraft? | No. A judge asks about design, construction and operation.
M | What does using the ramp cost? | Half the distance score and all of the mass score | Nothing ; 10 points ; The whole run | It is a big price for getting over the barrier.
M | How is the time score worked out for a full run? | 40 × (1 − error ÷ target time) | 40 − error ; 40 × error ; Target time ÷ error | A perfect time earns 40.
E | Which batteries are banned? | Lithium and lead-acid | Alkaline ; NiMH ; All rechargeable | Labels must show the voltage.
M | How is a fan guard checked? | A 3/8 inch dowel must not be able to touch the blades.`);
  k.lines(T, `
E | Which system should you build and test first? | The lift system and skirt | The nickels holder ; The paint ; The timing dowel | Nothing else matters until it floats well.
M | The craft tips to the left. Name two likely causes. | The mass is off center, or the skirt leaks or is uneven on one side.
M | Why put the thrust fan near the height of the center of mass? | So its push does not tip the nose up or down | So it looks balanced ; To save battery ; To make more lift | A push above or below makes a turning effect.
M | Why log battery voltage before every run? | Thrust drops as the battery weakens | It changes the mass ; The judge scores it ; It makes the fan quieter | Your dial setting only works for one voltage.
M | Why start behind the start line? | So the craft reaches a steady speed before the clock starts.
H | The craft is steady but always 2 s too fast at every setting. What two changes slow it without hurting lift? | Reduce thrust with a lower voltage or partly blocked fan, or add drag such as a small vane facing the airflow.`);
  const t = r => r.step(10, 25, 0.5);
  k.calc(R, 'M', 22, r => { const T0 = t(r), e = r.step(0.2, 6, 0.1), s = r.pick([-1, 1]); const a = +(T0 + s * e).toFixed(1); return { q: `Target time is ${T0} s and the craft takes ${a} s for the whole track. Find the time score.`, a: 40 * (1 - e / T0), u: 'points', w: [40 - e, 40 * e / T0, 40 * T0 / (T0 + e) - 5], x: `40 × (1 − ${e} ÷ ${T0}).` }; });
  k.calc(R, 'E', 16, r => { const a = r.int(0, 5), b = r.int(0, 39); return a > 4 && b ? null : { q: `A craft carries ${a} full roll${a === 1 ? '' : 's'} and ${b} loose nickels. How many mass points is that?`, a: +(4 * a + 0.1 * b).toFixed(1), u: 'points', w: [4 * a + b, a + 0.1 * b, 0.4 * a + b], x: `4 × ${a} + 0.1 × ${b}.` }; });
  k.calc(K, 'E', 22, r => { const x = r.pick([1.85, 1.85, 1, 2, 3, 4.5, 6]), s = r.step(4, 25, 0.5); return { q: `A craft covers ${x} m in ${s} s. What is its average speed?`, a: x / s, u: 'm/s', w: [s / x, x * s, x / s / 60], x: `${x} ÷ ${s}.` }; });
  k.calc(K, 'M', 20, r => { const a = r.step(0, 6, 0.5), b = r.step(0, 9, 0.5), s = r.step(1, 12, 0.5); return Math.abs(a - b) < 1 ? null : { q: `A craft goes from ${a} m/s to ${b} m/s in ${s} s. Find its acceleration.`, a: (b - a) / s, u: 'm/s²', w: [(a - b) / s, (a + b) / s, (b - a) * s], x: `(${b} − ${a}) ÷ ${s}.` }; });
  k.calc(K, 'M', 22, r => { const v = r.step(0, 5, 0.5), a = r.step(0.1, 3, 0.1), s = r.step(1, 10, 0.5); return { q: `A craft starts at ${v} m/s and speeds up at ${a} m/s². How far does it go in ${s} s?`, a: v * s + 0.5 * a * s * s, u: 'm', w: [v * s + a * s * s, v * s + 0.5 * a * s === v * s + 0.5 * a * s * s ? v + a * s + 3 : v * s + 0.5 * a * s, v + a * s], x: `v₀t + ½at² = ${v} × ${s} + ½ × ${a} × ${s}².` }; });
  k.calc(K, 'H', 18, r => { const v = r.step(0.5, 6, 0.5), d = r.step(0.2, 5, 0.1); return { q: `A craft moving at ${v} m/s stops evenly in ${d} m. What is its deceleration?`, a: v * v / (2 * d), u: 'm/s²', w: [v / d, v * v / d, v / (2 * d)], x: `v² ÷ 2d = ${v}² ÷ ${2 * d}.` }; });
  k.calc(F, 'E', 20, r => { const m = r.step(0.5, 3, 0.1), a = r.step(0.1, 4, 0.1), b = r.pick([0, 1]); const f = +(m * a).toFixed(3); return b ? { q: `What net force gives a ${m} kg craft an acceleration of ${a} m/s²?`, a: f, u: 'N', w: [a / m, m / a, m + a], x: `F = ma = ${m} × ${a}.` } : { q: `A net force of ${f} N acts on a ${m} kg craft. Find its acceleration.`, a, u: 'm/s²', w: [f * m, m / f, f - m], x: `a = F/m = ${f} ÷ ${m}.` }; });
  k.calc(F, 'M', 18, r => { const m = r.step(0.6, 3, 0.1), p = r.step(0.3, 3, 0.1), d = r.step(0.05, p - 0.1, 0.05); return { q: `A ${m} kg craft has ${p} N of thrust and ${d} N of drag. Find its acceleration.`, a: (p - d) / m, u: 'm/s²', w: [p / m, (p + d) / m, (p - d) * m], x: `(${p} − ${d}) ÷ ${m}.` }; });
  k.calc(F, 'M', 16, r => { const m = r.step(0.5, 8, 0.1), u = r.step(0.05, 0.8, 0.05); return { q: `A ${m} kg craft with its fans off slides on a floor with μ = ${u}. How large is the friction force? (g = 9.81 m/s²)`, a: u * m * 9.81, u: 'N', w: [u * m, m * 9.81, m * 9.81 / u / 10], x: `μmg = ${u} × ${m} × 9.81.` }; });
  k.calc(A, 'M', 22, r => { const m = r.step(0.6, 3, 0.1), w = r.step(20, 38, 1), l = r.step(20, 38, 1); return { q: `A ${m} kg hovercraft has a skirt that covers ${l} cm by ${w} cm. What cushion pressure holds it up?`, a: m * 9.81 / (w * l / 1e4), u: 'Pa', w: [m / (w * l / 1e4), m * 9.81 * (w * l / 1e4), m * 9.81 / (2 * (w + l) / 100)], x: `Weight ${(m * 9.81).toFixed(2)} N ÷ area ${(w * l / 1e4).toFixed(4)} m².` }; });
  k.calc(A, 'H', 16, r => { const A0 = r.step(0.002, 0.012, 0.001), v = r.step(4, 20, 1); return { q: `A thrust fan blows air (1.2 kg/m³) at ${v} m/s through an opening of ${A0} m². Estimate its thrust on a craft that is barely moving.`, a: 1.2 * A0 * v * v, u: 'N', w: [1.2 * A0 * v, 0.5 * 1.2 * A0 * v, 1.2 * v * v * A0 ** 0.5], x: `ρAv² = 1.2 × ${A0} × ${v}².` }; });
  k.calc(E, 'M', 20, r => { const m = r.step(0.5, 3, 0.1), v = r.step(0.2, 6, 0.2); return { q: `Find the kinetic energy of a ${m} kg craft at ${v} m/s.`, a: 0.5 * m * v * v, u: 'J', w: [m * v * v, 0.5 * m * v, m * v], x: `½ × ${m} × ${v}².` }; });
  k.calc(E, 'M', 16, r => { const f = r.step(0.2, 6, 0.1), d = r.step(0.5, 10, 0.5), s = r.step(1, 20, 1); return { q: `A fan pushes a craft with ${f} N over ${d} m in ${s} s. Find the average useful power.`, a: f * d / s, u: 'W', w: [f * d, f * d * s, f * s / d], x: `Work ${(f * d).toFixed(2)} J ÷ ${s} s.` }; });
  k.calc(M, 'E', 16, r => { const m = r.step(0.5, 4, 0.1), v = r.step(0.2, 5, 0.2); return { q: `What is the momentum of a ${m} kg craft moving at ${v} m/s?`, a: m * v, u: 'kg·m/s', w: [m / v, 0.5 * m * v * v, v / m], x: `${m} × ${v}.` }; });
  k.calc(M, 'H', 18, r => { const a = r.step(0.5, 3, 0.1), b = r.step(0.5, 3, 0.1), v = r.step(0.5, 5, 0.5); return { q: `A ${a} kg craft at ${v} m/s hits a ${b} kg craft at rest, and they stick. How fast do they move together?`, a: a * v / (a + b), u: 'm/s', w: [v / 2, b * v / (a + b), a * v / b], x: `${a} × ${v} ÷ (${a} + ${b}).` }; });
  k.calc(M, 'M', 14, r => { const m = r.step(0.5, 3, 0.1), v = r.step(0.5, 5, 0.5), s = r.step(0.05, 0.8, 0.05); return { q: `A ${m} kg craft at ${v} m/s is stopped by a bumper in ${s} s. What average force does the bumper apply?`, a: m * v / s, u: 'N', w: [m * v * s, m * v, m * v * v / s], x: `Change in momentum ÷ time = ${(m * v).toFixed(2)} ÷ ${s}.` }; });
  k.calc(C, 'M', 18, r => { const v = r.pick([3, 4.5, 6, 7.2, 9, 12]), i = r.step(0.2, 3, 0.1); const w = r.pick([0, 1, 2]); return [{ q: `A fan motor draws ${i} A at ${v} V. How much power is that?`, a: v * i, u: 'W', w: [v / i, i / v, v * i * i * 1.3], x: `P = IV = ${i} × ${v}.` }, { q: `A fan motor draws ${i} A at ${v} V. What is its effective resistance?`, a: v / i, u: 'Ω', w: [v * i, i / v, v / i / i], x: `R = V/I = ${v} ÷ ${i}.` }, { q: `A ${Math.round(i * 1000)} mAh battery feeds a motor that draws ${v / 10} A. How long does it last at best?`, a: i / (v / 10) * 60, u: 'minutes', w: [i / (v / 10), i * v * 6, v / 10 / i * 60], x: `${i} Ah ÷ ${v / 10} A, in minutes.` }][w]; });
};
