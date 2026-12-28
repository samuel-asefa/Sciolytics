export default k => {
  const R = '2027 Rules & Scoring', L = 'Launch & Pressure', S = 'Rocket Stability', C = 'Parachutes', X = 'Separation', H = 'Measuring Height', T = 'Testing & Data', B = 'Building';
  k.rules(R, `
E | What pushes the rocket? | Compressed air only | Water and air ; Baking soda and vinegar ; A small engine
E | What bottle is allowed? | A plastic carbonated drink bottle of 1 L or less | Any bottle up to 2 L ; A glass bottle ; A metal can | Its label must be shown.
E | How may parts be attached to the bottle? | With tape only | With hot glue ; With screws ; With any glue | Cutting, sanding and heating are not allowed.
M | How far above the bottle opening must the fins be? | At least 5 cm | At least 1 cm ; At least 10 cm ; Any distance
E | How many launches do you get? | Two | One ; Three ; Five | They must be done in five minutes.
M | Which launch counts? | The better one | The first ; The average ; The sum
M | What happens if the payload never separates? | Timing stops when the rocket lands and the time is × 0.90 | The score is zero ; The time is × 0.25 ; The launch is repeated
H | What happens if the rocket hits the ceiling on the way up? | Timing stops there and the time is × 0.25 | The team is disqualified ; The time is × 0.90 ; Nothing
M | What multiplier does having no log give? | 0.70 | 0.25 ; 0.85 ; 0.90 | An incomplete log gives 0.85.
M | What multiplier does an incomplete log give? | 0.85 | 0.70 ; 0.90 ; 0.95
H | Which three parameters must the log include? | Launch pressure, estimated peak height and time aloft | Mass, fin size and wind ; Bottle size, tape length and time aloft ; Canopy size, color and pressure
H | What must the log justify? | The launch pressure you chose | The bottle's brand ; The canopy's color ; The team's roles
E | How is the ball joined to the parachute? | With tape only | With glue ; Through a drilled hole ; With a staple | The ball may not be changed.
M | Which parachute material is banned? | Mylar | Plastic bag film ; Tissue paper ; Cloth
E | Which kind of material is banned on the rocket? | Metal | Plastic ; Paper ; Tape`);
  k.terms(L, 'term', `
gauge pressure | how far the bottle's air is above the air outside
absolute pressure | the reading plus the air outside
adiabatic expansion | air cooling as it rushes out with no time to take in heat
the thrust phase | the very short time while air is pushing
the coast | the climb after the air is gone
momentum | mass times velocity, which carries a rocket through drag
Newton's third law | the bottle pushes air back and the air pushes the bottle up
drag | resistance that grows with the square of speed
apogee | the highest point of a flight`);
  k.terms(S, 'term', `
the center of mass | the point where the rocket balances
the center of pressure | the point where side forces from the air act
the swing test | whirling the rocket on a string to see if it points into the wind
fins | flat surfaces at the back that correct the direction of flight
a stability margin | how many body widths separate the balance point and the air force point
nose weight | mass at the front that moves the balance point forward
weathercocking | turning into the wind because the tail is pushed
spin stabilization | slowly rotating so small errors even out
tumbling | what a rocket does when the air force point is ahead of the balance point`);
  k.terms(C, 'part or idea', `
the canopy | the part that catches air
shroud lines | the strings from the edge to the load
terminal velocity | the steady speed when drag equals weight
a spill hole | a small opening at the center that stops swinging
gores | shaped panels joined to make a dome
the drag coefficient | a number for how well a shape catches air
a snag | lines caught on each other so the chute stays shut
reefing | holding a chute partly closed so it opens slowly
a drogue | a small chute that slows or pulls out a larger one`);
  k.terms(X, 'idea', `
apogee release | letting go at the top, where the rocket is slowest
a friction fit | a nose held only by a light squeeze
early separation | the canopy opens at high speed and tears or stops the climb
late separation | the payload rides down with the rocket and loses time
the tip-over test | the nose stays on upright and slides off when turned`);
  k.lines(C, `
E | You double a canopy's diameter with the same load. What happens to its falling speed? | It halves | It doubles ; It stays the same ; It drops to one quarter | Area grows four times and speed goes with 1 ÷ √area.
M | The load gets four times heavier. What happens to the falling speed? | It doubles | It halves ; It becomes four times faster ; It stays the same | Speed goes with the square root of weight.
M | Why not use the biggest canopy that fits? | It weighs more, opens later and is harder to pack | It falls faster ; The rules cap it at 10 cm ; It turns the rocket | A late opening wastes height.
M | How long should the shroud lines be? | At least about as long as the canopy is wide, and all equal | As short as possible ; Of different lengths ; Exactly 5 cm | Short lines pull the edge in and shrink the opening.
M | How should you fold the canopy? | Into a wedge, then back and forth like a fan, never rolled tight.
E | When should you pack the parachute? | Just before launch | The night before ; A week before ; After launch | Plastic holds its creases.
H | A canopy opens but swings hard from side to side. Give two fixes. | Add a small center hole, lengthen the lines or even out their lengths.`);
  k.lines(S, `
E | Where must the center of mass be for stable flight? | Ahead of the center of pressure | Behind the center of pressure ; At the fins ; At the opening | The tail then trails like an arrow.
M | A rocket tumbles after launch. Give two fixes. | Add nose mass, or use larger fins or fins set farther back.
M | Why is the lightest rocket not always the highest? | It has little momentum, so drag stops it quickly | Light rockets have less pressure ; Light rockets have no thrust ; Gravity pulls it harder | There is a best mass in between.`);
  k.lines(X, `
E | When is the best time for the payload to separate? | At the top of the flight | At launch ; Halfway up ; Just above the floor | The rocket is slowest there.
M | The nose comes off at launch. What do you do? | Add a layer of tape inside to tighten the fit | Remove the fins ; Lower the ball's mass ; Use longer lines | It should slide off only when tipped over.
M | The nose stays on all the way down. What do you do? | Loosen the fit, or add a little mass to the nose so it pulls away at the top.`);
  k.lines(B, `
E | Why put clear packing tape edges down smoothly? | Loose edges add drag and can peel off.
M | How many fins give the least drag while still steering in all directions? | Three | One ; Two ; Eight | Four also works with a little more drag.
M | Why should fins be stiff? | Bending fins flutter, which adds drag and can turn the rocket.`);
  k.lines(T, `
E | Why test at several pressures? | To find the height each gives and stay under the ceiling | To warm the bottle ; To stretch the bottle ; Rules require ten pressures | A ceiling hit costs most of the score.
M | Which graph makes the log useful on the day? | Peak height against launch pressure | Mass against date ; Bottle color against time ; Fin count against temperature
H | Drop tests from 5 m give 3.6, 3.5 and 3.7 s. Real flights that reach 9 m last only 5 s. What does that suggest? | The chute falls at about 1.4 m/s, so 9 m should give over 6 s. It is opening late or not fully.`);
  k.calc(L, 'M', 26, r => { const p = r.step(20, 60, 5), d = r.pick([2.1, 2.2, 2.17, 2.5]); const A = Math.PI * (d / 200) ** 2; return { q: `A bottle is at ${p} psi above the air outside. Its opening is ${d} cm across. About what push does it get at release? (1 psi = 6,895 Pa)`, a: p * 6895 * A, u: 'N', w: [p * 6895 * A * 4, p * A * 1e4, p * 6895 * Math.PI * d / 100 / 10], x: `F = PA = ${(p * 6895).toLocaleString('en-US')} × ${(A * 1e4).toFixed(2)} × 10⁻⁴.` }; });
  k.calc(L, 'E', 18, r => { const b = r.pick([0, 1]), p = r.step(10, 70, 5); return b ? { q: `Convert ${p} psi to kilopascals.`, a: p * 6.895, u: 'kPa', w: [p / 6.895, p * 14.7, p * 68.95], x: `${p} × 6.895.` } : { q: `A gauge reads ${p} psi. What is the absolute pressure at sea level?`, a: `${(p + 14.7).toFixed(1)} psi`, w: [`${p}.0 psi`, `${(p * 14.7).toFixed(1)} psi`, `${Math.abs(p - 14.7).toFixed(1)} psi`], x: `${p} + 14.7.` }; });
  k.calc(L, 'M', 20, r => { const v = r.step(8, 22, 0.5); return { q: `A rocket has a speed of ${v} m/s when its air runs out. How much higher would it coast with no drag?`, a: v * v / 19.62, u: 'm', w: [v * v / 9.81, v / 9.81, v * v / 19.62 * 0.6], x: `v² ÷ 2g.` }; });
  const chute = (m, d, c = 1.5) => Math.sqrt(2 * m / 1000 * 9.81 / (1.2 * c * Math.PI * (d / 200) ** 2));
  k.calc(C, 'H', 28, r => { const m = r.step(3, 20, 0.5), d = r.step(20, 90, 5), c = r.pick([0.8, 1.2, 1.5, 1.75]); return { q: `A payload of ${m} g hangs from a round canopy ${d} cm across with a drag coefficient of ${c}. How fast does it fall? (Air is 1.2 kg/m³.)`, a: chute(m, d, c), u: 'm/s', w: [chute(m, d, c) ** 2, chute(m, d * 2, c), chute(m, d, c) * Math.SQRT1_2], x: `v = √(2mg ÷ ρCA), with A = ${(Math.PI * (d / 200) ** 2).toFixed(4)} m².` }; });
  k.calc(C, 'E', 24, r => { const h = r.step(4, 14, 0.5), v = r.step(0.6, 3, 0.1); return { q: `A parachute falls steadily at ${v} m/s from ${h} m. How long is it in the air on the way down?`, a: h / v, u: 's', w: [h * v, v / h, h - v], x: `${h} ÷ ${v}.` }; });
  k.calc(C, 'M', 20, r => { const d = r.step(20, 90, 5); return { q: `What is the area of a flat round canopy ${d} cm across?`, a: Math.PI * d * d / 4, u: 'cm²', w: [Math.PI * d * d, Math.PI * d, d * d], x: `π × ${d / 2}².` }; });
  k.calc(C, 'M', 20, r => { const v = r.step(1, 4, 0.1), f = r.pick([1.5, 2, 2.5, 3]), b = r.pick([0, 1]); return { q: b ? `A chute falls at ${v} m/s. The canopy is replaced by one ${f} times wider with the same load. What is the new speed?` : `A chute falls at ${v} m/s. The canopy's area becomes ${f} times larger with the same load. What is the new speed?`, a: b ? v / f : v / Math.sqrt(f), u: 'm/s', w: [b ? v / Math.sqrt(f) : v / f, v * f, v], x: b ? 'Speed goes with 1 ÷ diameter.' : 'Speed goes with 1 ÷ √area.' }; });
  k.calc(H, 'M', 28, r => { const d = r.step(8, 30, 1), a = r.int(18, 62), e = r.pick([1.4, 1.5, 1.6]); return { q: `A tracker ${d} m from the launcher sees the peak at ${a}°. Eye height is ${e} m. How high did the rocket go?`, a: d * Math.tan(a * Math.PI / 180) + e, u: 'm', w: [d * Math.tan(a * Math.PI / 180) - e, d * Math.sin(a * Math.PI / 180) + e, d / Math.tan(a * Math.PI / 180) + e], x: `${d} × tan ${a}° + ${e}.` }; });
  k.calc(R, 'M', 26, r => { const a = r.step(3, 14, 0.1), b = r.step(3, 14, 0.1), f = r.pick([['The log is complete and both payloads separate', 1, 1], ['There is no log and both payloads separate', 0.7, 0.7], ['The log is incomplete and both payloads separate', 0.85, 0.85], ['The log is complete, but in the first launch the payload never separates', 0.9, 1], ['The log is complete, but the first launch hits the ceiling', 0.25, 1]]); const s = Math.max(a * f[1], b * f[2]); return Math.abs(a - b) < 0.4 ? null : { q: `Launches last ${a.toFixed(1)} s and ${b.toFixed(1)} s. ${f[0]}. What is the score?`, a: s.toFixed(2), w: [Math.max(a, b) * (f[1] === 1 ? 0.9 : f[1] === f[2] ? 1 : 1.1), a * f[1] + b * f[2], Math.min(a * f[1], b * f[2])].map(v => v.toFixed(2)), x: `Compare ${(a * f[1]).toFixed(2)} and ${(b * f[2]).toFixed(2)}, and keep the larger.` }; });
  k.calc(S, 'H', 20, r => { const m = r.step(40, 90, 5), x = r.step(12, 24, 1), n = r.step(5, 30, 1), L0 = r.step(30, 45, 1); return { q: `A ${m} g rocket balances ${x} cm from its base. You add ${n} g at a point ${L0} cm from the base. Where does it balance now?`, a: (m * x + n * L0) / (m + n), u: 'cm from the base', w: [(x + L0) / 2, x + n / 10 + 4, (m * L0 + n * x) / (m + n)], x: `(${m} × ${x} + ${n} × ${L0}) ÷ ${m + n}.` }; });
};
