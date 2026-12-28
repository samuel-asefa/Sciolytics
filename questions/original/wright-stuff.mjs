export default k => {
  const R = '2027 Rules & Log', A = 'Aerodynamics', P = 'Propellers', M = 'Rubber Motors', S = 'Stability & Trim', B = 'Building', T = 'Testing & Data';
  k.rules(R, `
E | What is the least the airframe may weigh without its motor? | 8.0 g | 3.5 g ; 5.0 g ; 10.0 g
E | How much rubber may be on the plane? | 1.5 g at most | 0.5 g at most ; 3.0 g at most ; As much as fits | O-rings count toward it.
E | How many official flights are allowed? | Up to two | One ; Up to three ; Up to five | The longer one is the score.
M | What does the shorter flight do? | It breaks ties | It is added to the longer one ; It is averaged in ; Nothing at all
M | What size box must the plane fit in? | 32.0 × 24.0 × 47.0 cm | 50.0 × 50.0 × 50.0 cm ; 30.0 × 30.0 × 10.0 cm ; 80.0 × 35.0 × 35.0 cm
M | How many motors may you check in? | Up to six | One ; Up to two ; Any number | The supervisor holds them until your Flight Period.
M | What kind of propeller is not allowed? | One that actively changes pitch in flight | One made of plastic ; One with two blades ; One bought in a store
H | Which three parameters must the log include? | Motor size before winding, turns or torque at launch, and flight time | Wingspan, mass and flight time ; Peak height, temperature and flight time ; Pitch, camber and flight time | Three more are your choice.
M | How many flights and parameters make a log complete? | At least 10 flights and 6 parameters | At least 5 flights and 3 parameters ; At least 10 flights and 2 parameters ; At least 20 flights and 10 parameters
M | What multiplier does a complete log earn? | 1.2 | 1.0 ; 1.1 ; 1.5
E | Which material is banned? | Boron | Balsa ; Mylar ; Carbon fiber`);
  k.terms(A, 'term', `
thrust | the forward push from the propeller
lift | the force at right angles to the airflow that holds the plane up
drag | the force that resists motion through air
power for level flight | weight times sink rate
wing loading | weight divided by wing area
aspect ratio | span squared divided by area
induced drag | the cost of making lift, largest at low speed
the angle of attack | the angle between chord and oncoming air
a stall | flow separating from the wing so that lift drops
a low Reynolds number | what small, slow wings fly at, where thin curved sections work best
the lift coefficient | a number showing how hard a wing is working at its angle
ground effect | less induced drag when flying within about a wingspan of the floor`);
  k.terms(P, 'term', `
pitch | how far a propeller would move forward in one turn with no slip
the P/D ratio | how far it would advance per turn, divided by the blade circle's width
blade twist | a steeper angle at the hub than at the tip
slip | the gap between ideal advance and real advance
a flaring propeller | blades that twist under high torque to waste the first burst
propeller efficiency | useful thrust power out divided by shaft power in
blade area | bigger means more grip on the air and slower turning`);
  k.terms(M, 'term', `
torque | the twisting force in the rubber
breaking in | gentle first winds and stretches that make later winds repeatable
backing off | letting out turns to remove the first burst of twisting force
the torque burst | the short, strong twist right after launch
the cruise | the long, steady part of the unwinding
rubber lubricant | lets strands slide without cutting each other
a winder ratio | how many turns the motor gets for each crank
stretch winding | pulling the loop out to several times its length before adding turns
an O-ring | a small ring that makes hooking a motor easier
a torque meter | a wire whose twist shows how hard a motor is pulling
energy density | energy stored for each gram of rubber`);
  k.terms(S, 'term', `
dihedral | upward-angled wings that level the plane after a bump
wash-in | extra angle on one wing panel, often the inside of the turn
wash-out | less angle toward one wing tip
stabilizer tilt | leaning the rear surface to help the plane circle
the center of gravity | the balance point
decalage | the difference between wing angle and tail angle
left thrust | pointing the propeller shaft slightly to the left
wing offset | shifting more span to the inside of the turn
rudder offset | turning the upright tail to steer a circle`);
  k.terms(B, 'part or material', `
the motor stick | the stiff beam that carries the rubber's pull
the tail boom | the light rear stick that carries the tail
Mylar film | a very thin, light covering for wings
condenser paper | a thin tissue covering used on classic indoor planes
the thrust bearing | the small part the propeller shaft turns in
ribs | curved cross pieces that give a wing its shape
the spar | the long strip that runs along the span
wing posts | small uprights that set the wing's height and angle
the rear hook | holds the back end of the rubber`);
  k.table(S, { 'first fix to try': { ask: n => `The plane ${n}. What do you try first?`, back: v => `Which problem calls for this: ${v}?`, dBack: 'M' } }, `
noses up, slows and drops | lower the front wing post or move the wing back a little
will not climb at full turns | raise the front wing post slightly or use thicker rubber
hits the ceiling | back off more turns or use thinner rubber
banks steeply and spirals down | add wash-in to the inside wing
flies a wide path into the wall | add rudder or stabilizer tilt for a tighter circle
lands with many turns left | use wider rubber or less pitch
lands with no turns left, still high | use a longer, thinner loop or more pitch`);
  k.lines(A, `
E | What are the three ways to fly longer? | Weigh less, sink more slowly, and waste less energy | Fly faster, weigh more and turn tighter ; Use more blades, more paint and more glue ; Climb higher, stall and dive | Time is useful energy divided by the power needed.
M | Why does each extra gram cost so much time? | It raises both the weight and the sink rate, and the power needed is their product.
M | Why do indoor planes fly so slowly? | Their wing loading is very low, so little speed makes enough lift | Their motors are weak ; Air is thicker indoors ; Their propellers are small | Slow flight needs little power.
H | Power needed grows with weight to the 1.5 power. A plane goes from 8 g to 9.5 g total. How much more power does it need? | About 29% more | About 19% more ; About 10% more ; About 40% more | (9.5 ÷ 8)^1.5 = 1.29.`.replace('^1.5', ' to the 1.5 power'));
  k.lines(P, `
E | Why does blade angle drop from hub to tip? | So every part moves forward at the same rate | To save plastic ; To make it lighter ; So it folds | The tip travels farther each turn.
M | What does a higher pitch do to a flight? | Turns come out more slowly, but it needs more torque | Turns come out faster ; Nothing changes ; The plane weighs less | Too much pitch stalls the blades.
M | Why are indoor propellers so large and slow? | Moving a lot of air gently wastes less energy than moving a little air fast.`);
  k.lines(M, `
M | You make a loop longer and thinner with the same mass. What changes? | More turns and less torque | Fewer turns and more torque ; More of both ; Less of both | The energy stays about the same.
M | Why break some test loops on purpose? | To learn the most turns a size can take | To stretch them for later ; To save mass ; Rules require it | Then you can wind to a known percentage.
E | Why is rubber kept cool, dark and clean? | Heat, light and dirt weaken it.
H | A plane lands with 600 of 1,400 turns left. Is the rubber too thick or too thin? | Too thin. Torque fell below what flight needs with many turns unused.`);
  k.lines(T, `
E | What is the first trim test? | A hand glide with no power | A full-power launch ; A windy outdoor flight ; A drop from a balcony | It checks balance before the motor adds problems.
E | Why do most indoor planes circle left? | Propeller torque already rolls them left | Gyms are built that way ; The rules require it ; Air spins left indoors | Turning with torque needs less trim.
M | Why change only one thing between flights? | To know what caused the change in time.
M | Your plane is 7.6 g. Where should you add the missing mass? | At the center of gravity | On one wingtip ; On the propeller ; At the tail | The balance then does not change.`);
  k.calc(R, 'M', 22, r => { const a = r.int(60, 260), b = r.int(60, 260), m = r.pick([['a complete', 1.2], ['a partial', 1.1], ['no', 1]]); return a === b ? null : { q: `Flights last ${a} s and ${b} s, with ${m[0]} log. What is the final score?`, a: `${+(Math.max(a, b) * m[1]).toFixed(1)}`, w: [(a + b) * m[1], (a + b) / 2 * m[1], Math.min(a, b) * m[1]].map(v => `${+v.toFixed(1)}`), x: `${Math.max(a, b)} × ${m[1]}.` }; });
  k.calc(M, 'E', 24, r => { const t = r.step(800, 2400, 50), w = r.pick([5, 10, 15, 16, 20]); return { q: `A winder has a ${w}:1 ratio. About how many cranks put ${t.toLocaleString('en-US')} turns in a motor?`, a: `${Math.round(t / w)}`, w: [t * w, t - w, Math.round(t / w * 2), Math.round(t / w / 2)].map(v => v.toLocaleString('en-US')), x: `${t} ÷ ${w}.` }; });
  k.calc(M, 'M', 22, r => { const b = r.step(1200, 2600, 50), p = r.pick([75, 80, 85, 90]), o = r.step(20, 150, 10); return { q: `Loops of one size break at about ${b.toLocaleString('en-US')} turns. You wind to ${p}% and back off ${o}. How many turns are left at launch?`, a: `${Math.round(b * p / 100 - o).toLocaleString('en-US')}`, w: [b * p / 100, b - o, b * p / 100 + o].map(v => Math.round(v).toLocaleString('en-US')), x: `${b} × ${p / 100} − ${o}.` }; });
  k.calc(M, 'H', 20, r => { const t = r.step(700, 1800, 50), left = r.step(50, 500, 25), rpm = r.pick([45, 50, 60, 70, 75, 80, 90]); return { q: `A motor is launched with ${t.toLocaleString('en-US')} turns and lands with ${left}. The propeller averages ${rpm} rpm. How long was the flight?`, a: (t - left) / rpm * 60, u: 's', w: [t / rpm * 60, (t - left) / rpm, (t + left) / rpm * 60], x: `(${t} − ${left}) ÷ ${rpm} minutes, times 60.` }; });
  k.calc(M, 'H', 18, r => { const m = r.step(0.8, 1.5, 0.1), e = r.pick([5, 6, 7, 8]), pe = r.pick([50, 60, 65, 70]), W = r.step(9, 11, 0.5), s = r.step(0.2, 0.5, 0.05); return { q: `A ${m} g motor stores ${e} J per gram. The propeller is ${pe}% efficient. The ${W} g plane sinks at ${s} m/s without power. Estimate the longest level flight.`, a: m * e * pe / 100 / (W / 1000 * 9.81 * s), u: 's', w: [m * e / (W / 1000 * 9.81 * s), m * e * pe / 100 / (W / 1000 * s) / 20, m * e * pe / 100 / (W / 1000 * 9.81) / 2], x: `Energy ${(m * e * pe / 100).toFixed(2)} J ÷ power ${(W / 1000 * 9.81 * s).toFixed(4)} W.` }; });
  k.calc(P, 'M', 24, r => { const R0 = r.step(6, 13, 0.5), a = r.step(18, 48, 1); return { q: `A propeller blade is set at ${a}° at a point ${R0} cm from the shaft. What is its pitch?`, a: 2 * Math.PI * R0 * Math.tan(a * Math.PI / 180), u: 'cm', w: [Math.PI * R0 * Math.tan(a * Math.PI / 180), 2 * Math.PI * R0 * Math.sin(a * Math.PI / 180), 2 * R0 * Math.tan(a * Math.PI / 180)], x: `2π × ${R0} × tan ${a}°.` }; });
  k.calc(P, 'E', 18, r => { const d = r.step(16, 30, 1), p = r.step(18, 50, 1); return d === p ? null : { q: `A propeller is ${d} cm across with a pitch of ${p} cm. Find its P/D ratio.`, a: p / d, w: [d / p, p - d, p / (d / 2)], x: `${p} ÷ ${d}.` }; });
  k.calc(P, 'H', 16, r => { const p = r.step(20, 45, 1), n = r.step(50, 110, 5), v = r.step(0.1, p * n / 6000 * 0.95, 0.02); return { q: `A propeller with a ${p} cm pitch turns at ${n} rpm while the plane flies at ${v.toFixed(2)} m/s. What is the slip?`, a: 100 * (1 - v / (p * n / 6000)), u: '%', w: [100 * v / (p * n / 6000), 100 * (p * n / 6000 - v), 100 * (p * n / 6000 - v) / v], x: `Ideal speed is ${p} × ${n} ÷ 60 = ${(p * n / 60).toFixed(1)} cm/s.` }; });
  k.calc(A, 'M', 20, r => { const m = r.step(8.5, 11, 0.1), a = r.step(200, 600, 10); return { q: `A plane has a flying mass of ${m} g and ${a} cm² of wing. Find its wing loading in N/m².`, a: m / 1000 * 9.81 / (a / 1e4), u: 'N/m²', w: [m / 1000 / (a / 1e4), m / a, m * 9.81 / a * 1.5], x: `${(m * 9.81 / 1000).toFixed(4)} N ÷ ${a / 1e4} m².` }; });
  k.calc(A, 'M', 20, r => { const m = r.step(8.5, 11, 0.1), s = r.step(0.15, 0.6, 0.05); return { q: `A ${m} g plane sinks at ${s} m/s in a glide. How much useful power keeps it level?`, a: m / 1000 * 9.81 * s * 1000, u: 'mW', w: [m * s, m * 9.81 / s / 10, m * 9.81], x: `Weight × sink rate = ${(m / 1000 * 9.81).toFixed(4)} × ${s} W.` }; });
  k.calc(S, 'M', 16, r => { const m = r.step(8, 9.5, 0.1), x = r.step(10, 20, 0.5), n = r.step(0.3, 1.5, 0.1), y = r.step(0, 6, 1); return { q: `An airframe of ${m} g balances ${x} cm from the nose. A ${n} g motor is added with its center ${y + 12} cm from the nose. Where does the whole plane balance?`, a: (m * x + n * (y + 12)) / (m + n), u: 'cm from the nose', sig: 3, w: [(x + y + 12) / 2 * 1.1, x + n * 2, (m * (y + 12) + n * x) / (m + n) * 1.05], x: `(${m} × ${x} + ${n} × ${y + 12}) ÷ ${(m + n).toFixed(1)}.` }; });
};
