export default k => {
  const R = '2027 Rules & Scoring', E = 'Energy', L = 'Loops & Circular Motion', V = 'Elevators & Simple Machines', M = 'Motion & Friction', B = 'Building & Testing';
  k.rules(R, `
E | What may power the ball? | Only its own gravitational potential energy | A battery ; A spring ; A magnet | The start height is all you get.
M | How large may the coaster be? | 30.0 cm wide, 80.0 cm long and 60.0 cm high | 50.0 cm in each direction ; 80.0 cm in each direction ; 100.0 cm long and any height
E | What is the range of the Target Time? | 30 to 60 seconds | 5 to 15 seconds ; 10 to 20 seconds ; 90 to 120 seconds
M | How is time scored up to the target? | 5 points for each full second | 1 point for each second ; 2 points for each full second ; 10 points for each second
M | What does each full second past the target cost? | 5 points | 1 point ; 2 points ; 25 points
E | What time score does a ball that never finishes get? | Zero | Half the points ; The target time ; 50 points
M | What is each elevator worth? | 50 points | 10 points ; 25 points ; 100 points | Up to two, of different types.
M | What is the loop worth? | 3 points for each full centimeter of height | 50 points flat ; 1 point per centimeter ; 10 points per loop | Only one loop counts.
M | What is each centimeter smaller than the limit worth? | 1 point | 3 points ; 5 points ; 10 points
H | What breaks a tie first? | The loop score | The lightest coaster ; The fastest build ; A coin toss
E | How is the ball released? | By lifting the supervisor's pencil | By pushing it ; By a timer ; By tilting the coaster
M | How small may the ball be? | 1 cm across | 0.5 cm across ; 2 cm across ; 4 cm across
H | How long may the ball stop before timing ends? | 3 seconds | 1 second ; 5 seconds ; 10 seconds
E | How many scored runs do you get? | Up to two, and the better counts | One ; Three, averaged ; Two, added`);
  k.terms(E, 'term', `
gravitational potential energy | mass times g times height
kinetic energy | half the mass times speed squared
rotational kinetic energy | energy of spinning, two sevenths of a solid rolling ball's total
mechanical energy | potential and kinetic added together
conservation of energy | energy changes form but the total stays the same
thermal energy | where friction sends the ball's energy
work | force times distance along the force
the moment of inertia | how mass is spread around a spin axis
rolling without slipping | the contact point is still for an instant, so speed equals radius times spin rate`);
  k.terms(L, 'term', `
centripetal acceleration | speed squared divided by radius, toward the center
centripetal force | the net inward force that bends a path
a clothoid loop | a teardrop shape with a tighter top, which lowers the force at the bottom
apparent weight | what the track pushes with, felt as heavier or lighter
weightlessness | the feeling when the track pushes with no force
a banked turn | a curve tilted inward so the track itself supplies turning force
critical speed | the slowest speed that keeps a ball on the track at the top`);
  k.terms(V, 'machine or term', `
a first-class lever | the fulcrum sits between effort and load
a second-class lever | the load sits between fulcrum and effort
a third-class lever | the effort sits between fulcrum and load
a wheel and axle | a large and a small cylinder that turn together
a fixed pulley | changes only the direction of a pull
a movable pulley | travels with the load and doubles the force
ideal mechanical advantage | effort distance divided by load distance
actual mechanical advantage | load force divided by effort force
a counterweight | a mass that falls so that another rises
machine efficiency | actual advantage divided by ideal advantage`);
  k.terms(M, 'term', `
average speed | total distance divided by total time
acceleration | how fast velocity changes
static friction | grip that lets a ball roll instead of slide
rolling friction | the slow loss as ball and track flex
the normal force | the push of the track at right angles
terminal speed | the steady speed when losses match the pull of gravity
a switchback | a track that zigzags to use up time`);
  k.lines(L, `
E | At the top of the smallest successful loop, what bends the ball's path? | Gravity alone | The track pushing up ; Friction ; Air | The track pushes with no force there.
M | Why put the loop early in the run? | The ball still has height and energy to spend | It looks better ; The rules require it ; It adds friction | Later tracks have less energy left.
M | A ball falls off the top of the loop. Name two fixes. | Start it higher, make the loop smaller, or cut friction before the loop.
H | Why does a rolling ball need about 2.7 R of height and not 2.5 R? | Part of its energy goes into spinning, so it moves slower for the same drop.`);
  k.lines(V, `
E | What must an elevator's ideal mechanical advantage be? | Less than 1 | Exactly 1 ; More than 1 ; More than 3 | The effort moves a short way and the ball goes far.
M | How far must an elevator lift the ball? | At least 10 cm | At least 1 cm ; At least 5 cm ; At least 30 cm | The lift is measured straight up.
M | What do you trade when the mechanical advantage is below 1? | More effort force for more load distance | Less force for less distance ; Nothing ; Time for mass | Energy in still has to cover energy out.
H | The counterweight falls but the ball does not rise. Name two causes. | The counterweight is too light for the advantage, or friction at the pivot is too high.`);
  k.lines(B, `
E | What is the most repeatable way to use up time? | Long, nearly level zigzag tracks | One steep drop ; Letting the ball bounce ; A tall loop | A gentle slope loses energy evenly.
E | Why always test with the same ball? | Mass, size and finish all change the time | Rules forbid others ; To keep it clean ; It weighs less over time | Even a scratch can matter.
M | Why build one adjustable section? | To set the time for a target you learn on the day.
M | Which is better, runs of 44, 45 and 46 s or runs of 38, 45 and 52 s? | 44, 45 and 46 s, because the spread is small | 38, 45 and 52 s, because the range is wide ; They are equal ; Neither, since both average 45 s | You can shift a steady time but not a random one.
H | What finishing time should you aim for with a target of 45 s? | About 45.4 s. A small slip either way still scores full points.`);
  k.calc(R, 'M', 26, r => { const T0 = r.int(30, 60), t = +(T0 + r.step(-9, 9, 0.1)).toFixed(1), h = r.int(5, 25), e = r.int(0, 2); const full = Math.floor(t + 1e-9); const ts = t <= T0 ? 5 * full : 5 * T0 - 5 * Math.floor(t - T0 + 1e-9); const s = ts + 3 * h + 50 * e; return { q: `Target Time is ${T0} s. The ball finishes in ${t.toFixed(1)} s after a ${h} cm loop and ${e === 0 ? 'no elevators' : e === 1 ? 'one elevator' : 'two different elevators'}. What is the total for time, loop and elevators?`, a: `${s}`, w: [s - 3 * h + h, s + 50, 5 * T0 + 3 * h + 50 * e + (ts === 5 * T0 ? 15 : 0), s - 5].map(String), x: `Time ${ts}, loop 3 × ${h} = ${3 * h}, elevators ${50 * e}.` }; });
  k.calc(E, 'E', 24, r => { const m = r.step(4, 60, 1), h = r.step(10, 60, 1); return { q: `A ${m} g ball starts ${h} cm up. What is its potential energy?`, a: m / 1000 * 9.81 * h / 100 * 1000, u: 'mJ', w: [m * h / 100, m * 9.81 * h / 1000 * 0.5, m * 9.81 * h], x: `mgh = ${m / 1000} × 9.81 × ${h / 100} J.` }; });
  k.calc(E, 'M', 26, r => { const h = r.step(5, 60, 1), b = r.pick([0, 1]); return { q: b ? `A solid ball rolls down ${h} cm without slipping or friction losses. How fast is it going?` : `A small block slides down ${h} cm with no friction. How fast is it going?`, a: Math.sqrt((b ? 10 / 7 : 2) * 9.81 * h / 100), u: 'm/s', w: [Math.sqrt((b ? 2 : 10 / 7) * 9.81 * h / 100), Math.sqrt(9.81 * h / 100), 2 * 9.81 * h / 100], x: b ? 'v = √(10gh ÷ 7).' : 'v = √(2gh).' }; });
  k.calc(E, 'H', 18, r => { const m = r.step(5, 50, 1), h = r.step(30, 60, 2), v = r.step(0.2, 1.4, 0.1); const e0 = m / 1000 * 9.81 * h / 100, k1 = 0.7 * m / 1000 * v * v; return e0 - k1 < 0 ? null : { q: `A ${m} g solid ball drops a total of ${h} cm and ends up rolling at ${v} m/s. How much energy was lost? (A rolling solid ball has 0.7mv² of kinetic energy.)`, a: (e0 - k1) * 1000, u: 'mJ', w: [e0 * 1000, k1 * 1000, (e0 - 0.5 * m / 1000 * v * v) * 1000 * 1.15], x: `Start ${(e0 * 1000).toFixed(1)} mJ, end ${(k1 * 1000).toFixed(1)} mJ.` }; });
  k.calc(L, 'M', 24, r => { const d = r.step(6, 30, 1); return { q: `A loop is ${d} cm across. What is the slowest speed at the top that keeps the ball on the track?`, a: Math.sqrt(9.81 * d / 200), u: 'm/s', w: [Math.sqrt(9.81 * d / 100), 9.81 * d / 200, Math.sqrt(2 * 9.81 * d / 100)], x: `√(gR), with R = ${d / 2} cm.` }; });
  k.calc(L, 'H', 22, r => { const d = r.step(6, 30, 1), b = r.pick([0, 1]); return { q: `What is the lowest release height, with no friction, for a ${b ? 'rolling solid ball' : 'sliding block'} to get around a loop ${d} cm across?`, a: (b ? 2.7 : 2.5) * d / 2, u: 'cm', w: [d, (b ? 2.7 : 2.5) * d, 2 * d * 1.2], x: `${b ? 2.7 : 2.5} × R = ${b ? 2.7 : 2.5} × ${d / 2}.` }; });
  k.calc(L, 'M', 18, r => { const v = r.step(0.5, 3, 0.1), R0 = r.step(3, 20, 1); return { q: `A ball moves at ${v} m/s around a curve of ${R0} cm radius. Find its centripetal acceleration.`, a: v * v / (R0 / 100), u: 'm/s²', w: [v / (R0 / 100), v * v * R0 / 100, v * v / R0], x: `v² ÷ r = ${v}² ÷ ${R0 / 100}.` }; });
  k.calc(V, 'M', 24, r => { const a = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 0.8]), m = r.step(4, 40, 1); return { q: `An elevator has an ideal mechanical advantage of ${a} and lifts a ${m} g ball. With no friction, what is the lightest counterweight that works?`, a: m / a, u: 'g', w: [m * a, m, m / (1 - a)], x: `${m} ÷ ${a}.` }; });
  k.calc(V, 'M', 22, r => { const e = r.step(2, 20, 1), l = r.step(4, 40, 1); return e === l ? null : { q: `A lever has the effort ${e} cm from the fulcrum and the load ${l} cm from it. What is its ideal mechanical advantage?`, a: e / l, w: [l / e, e + l, e * l / 10], x: `${e} ÷ ${l}.` }; });
  k.calc(M, 'E', 22, r => { const s = r.step(80, 900, 10), t = r.step(5, 60, 1); return { q: `A ball covers ${s} cm of track in ${t} s. What is its average speed?`, a: s / t, u: 'cm/s', w: [t / s, s * t / 100, s - t], x: `${s} ÷ ${t}.` }; });
  k.calc(M, 'H', 18, r => { const a = r.step(1, 15, 0.5), L0 = r.step(20, 78, 2); return { q: `A solid ball starts from rest and rolls down ${L0} cm of track tilted at ${a}°. How long does it take? (a = 5/7 × g sin θ)`, a: Math.sqrt(2 * L0 / 100 / (5 / 7 * 9.81 * Math.sin(a * Math.PI / 180))), u: 's', w: [Math.sqrt(2 * L0 / 100 / (9.81 * Math.sin(a * Math.PI / 180))), Math.sqrt(L0 / 100 / (5 / 7 * 9.81 * Math.sin(a * Math.PI / 180))), 2 * L0 / 100 / (5 / 7 * 9.81 * Math.sin(a * Math.PI / 180))], x: `t = √(2L ÷ a), with a = ${(5 / 7 * 9.81 * Math.sin(a * Math.PI / 180)).toFixed(3)} m/s².` }; });
};
