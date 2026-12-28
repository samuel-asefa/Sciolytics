import { num } from '../kit.mjs';
export default k => {
  const D = 'DC Circuits', A = 'AC Circuits', C = 'Components', L = 'Digital Logic', E = 'Electrostatics & Electric Fields', M = 'Magnetism & Electromagnetism', H = 'Historical Figures & Discoveries', O = 'Op-Amps', B = 'Lab Skills';
  k.terms(D, 'term', `
current | the rate at which charge flows, in amperes
voltage | energy per unit of charge, in volts
resistance | how strongly something opposes the flow of charge, in ohms
resistivity | a property of a material itself, whatever its shape
conductance | the inverse of resistance, in siemens
electric power | energy used each second, in watts
a series circuit | one path, so the same current passes through everything
a parallel circuit | several branches with the same voltage across each
Kirchhoff's current law | what flows into a junction flows out
Kirchhoff's voltage law | rises and drops around any closed loop add to zero
a short circuit | a path of almost no resistance that lets dangerous current flow
an open circuit | a broken path where nothing flows
electromotive force | the voltage a battery gives with nothing connected
internal resistance | the reason a battery's terminal voltage drops under load
a Thevenin equivalent | any linear network replaced by one source and one series resistor
a Norton equivalent | any linear network replaced by a current source and one parallel resistor
a voltage divider | two resistors in series that split a source in proportion
conventional current | the direction positive charge would move, from + to −`);
  k.terms(C, 'component', `
a resistor | limits current and turns electrical energy to heat
a capacitor | stores energy in an electric field between plates
an inductor | stores energy in a magnetic field and resists changes in current
a diode | lets current flow in one direction
an LED | gives off light when current passes the right way
a Zener diode | holds a steady voltage when run backward past breakdown
a transistor | a small signal controls a larger current
a MOSFET | voltage on an insulated gate controls the channel
a potentiometer | a three-terminal device with a sliding contact
a photoresistor | its resistance falls in bright light
a thermistor | its resistance changes a lot with temperature
a fuse | melts to break the path when current is too high
a relay | an electromagnet that works a switch
a transformer | changes AC voltage using two coils on a core
a circuit breaker | a switch that trips and can be reset
a bridge rectifier | four one-way devices that turn AC into pulsing DC`);
  k.table(C, { 'unit': { ask: n => `What is the SI unit of ${n}?`, back: v => `Which quantity is measured in ${v}?`, d: 'E' }, 'symbol': { ask: n => `Which letter usually stands for ${n} in equations?`, d: 'E' } }, `
capacitance | farads | C
inductance | henries | L
electric charge | coulombs | Q
electrical resistance | ohms | R
magnetic flux density | teslas | B
magnetic flux | webers | Φ
electrical power | watts | P
frequency | hertz | f
electric field strength | volts per meter | E`);
  k.terms(E, 'term', `
Coulomb's law | force grows with both charges and falls with the square of distance
an electric field | force per unit of positive charge at a point
electric potential | potential energy per unit of charge
a conductor | a material in which charge moves freely
an electrical insulator | a material that holds charge in place
charging by friction | rubbing moves electrons from one object to another
charging by conduction | touching shares charge of the same sign
charging by induction | a nearby charge and a ground leave the opposite sign without touching
polarization | charge shifts within a neutral object so it is attracted
a Faraday cage | a metal shell with no field inside from outside charges
grounding | connecting to Earth so charge can flow away
an electroscope | two thin leaves that spread when charged
a dielectric | an insulator placed between plates to raise capacitance
the triboelectric series | a list of materials by how readily they give up electrons`);
  k.terms(M, 'law or idea', `
Faraday's law | a changing magnetic flux creates a voltage
Lenz's law | the induced current fights the change that made it
the right-hand rule | thumb along the current and curled fingers show the field around a wire
an electromagnet | a coil around iron that is magnetic only while current flows
a solenoid | a long coil with a nearly even field inside
a generator | turns motion into electricity by spinning a coil in a field
a motor | turns electricity into motion using force on a current
a commutator | split rings that reverse current each half turn
eddy currents | loops of induced current in solid metal that waste energy or brake motion
a magnetic domain | a region where atomic magnets line up
the Curie temperature | above it a permanent magnet loses its magnetism
ferromagnetic materials | iron, nickel and cobalt, which are strongly attracted
diamagnetic materials | weakly pushed away by any magnet
the Hall effect | a sideways voltage across a current-carrying strip in a magnetic field`);
  k.terms(A, 'term', `
impedance | total opposition to alternating current, including resistance and reactance
capacitive reactance | opposition that falls as frequency rises
inductive reactance | opposition that rises with frequency
resonance | the frequency where the two kinds of reactance cancel
RMS voltage | the steady DC value that gives the same heating
the power factor | real power divided by apparent power
a low-pass filter | blocks fast signals and keeps slow ones
a high-pass filter | blocks slow signals and keeps fast ones
phase shift | how far one wave leads or lags another
a time constant | the time to charge to about 63%, equal to RC
a step-up transformer | more turns on the output coil, so voltage rises and current falls`);
  k.table(L, { 'when its output is 1': { ask: n => `When does ${n} gate output 1?`, back: v => `Which gate outputs 1 in this case: ${v}?` } }, `
an AND | only when every input is 1
an OR | when at least one input is 1
a NOT | when its single input is 0
a NAND | unless every input is 1
a NOR | only when every input is 0
an XOR | when exactly one of two inputs is 1
an XNOR | when two inputs match`);
  k.table(H, { 'known for': { ask: n => `What is ${n} known for?`, back: v => `Who is known for this: ${v}?` } }, `
Alessandro Volta | the first battery, a pile of zinc and copper or silver discs
Georg Ohm | the link between voltage, current and resistance
André-Marie Ampère | forces between current-carrying wires
Hans Christian Ørsted | seeing a compass needle move near a current
Michael Faraday | electromagnetic induction and the first electric motor idea
James Clerk Maxwell | uniting electricity, magnetism and light in one set of equations
Charles-Augustin de Coulomb | measuring force between charges with a torsion balance
Nikola Tesla | the AC induction motor and polyphase power
Thomas Edison | a practical light bulb and early DC power stations
Joseph Henry | strong electromagnets and self-induction
Benjamin Franklin | the lightning rod and the names positive and negative
Luigi Galvani | twitching frog legs
Heinrich Hertz | proving radio waves exist
Gustav Kirchhoff | the junction and loop rules
Robert Millikan | measuring the electron's charge with oil drops
Shockley, Bardeen and Brattain | the transistor
Jack Kilby and Robert Noyce | the integrated circuit
Heinrich Lenz | the direction of induced current`);
  k.lines(O, `
E | What are the two rules of an ideal op amp with negative feedback? | No current flows into the inputs, and both inputs sit at the same voltage.
M | What is the gain formula of an inverting op amp? | −Rf/Rin | 1 + Rf/Rin ; Rin/Rf ; Rf × Rin | The minus sign means the output is flipped.
M | What is the gain formula of a noninverting op amp? | 1 + Rf/R1 | −Rf/R1 ; R1/Rf ; Rf − R1 | It is never below 1.
M | What does a voltage follower do? | Copies the input voltage while drawing almost no current | Doubles the input voltage ; Inverts the signal ; Turns AC to DC | It keeps one stage from loading another.
H | An op amp with ±12 V supplies has a gain of 100 and an input of 0.5 V. What comes out? | About +12 V, because the output cannot pass its supply. This is saturation.`);
  k.lines(B, `
E | How is an ammeter connected? | In series with the part being measured | In parallel with the part ; Across the battery ; To ground only | It has very low resistance, so putting it across a source is a short circuit.
E | How is a voltmeter connected? | In parallel with the part being measured | In series with the part ; In place of the battery ; Through a fuse only | It has very high resistance so little current passes through it.
M | Why must power be off when you measure resistance? | An ohmmeter supplies its own small current, so an outside voltage gives a wrong reading and can damage the meter.
M | A bulb in a series string burns out. What happens to the rest? | They all go out | They get brighter ; Nothing changes ; They flicker | The single path is broken.
M | One bulb in parallel burns out. What happens to the rest? | They stay as bright as before | They all go out ; They get much dimmer ; They burn out too | Each branch still has the full voltage.
H | You double a wire's length and double its diameter. What happens to resistance? | It is cut in half | It doubles ; It stays the same ; It drops to one fourth | Length doubles it, and four times the area divides it by four.`);
  const ohm = r => r.pick([10, 12, 15, 20, 22, 30, 33, 40, 47, 50, 60, 68, 75, 82, 100, 120, 150, 180, 200, 220, 330, 470]);
  k.calc(D, 'E', 24, r => { const i = r.step(0.1, 5, 0.1), R = ohm(r), v = +(i * R).toFixed(2); const w = r.int(0, 2); return [{ q: `A ${R} Ω resistor carries ${i} A. What is the voltage across it?`, a: v, u: 'V', w: [R / i, i / R, i * i * R], x: `V = IR = ${i} × ${R}.` }, { q: `${v} V is placed across a ${R} Ω resistor. What current flows?`, a: v / R, u: 'A', w: [v * R, R / v, v * v / R], x: `I = V/R = ${v} ÷ ${R}.` }, { q: `${v} V drives ${i} A through a resistor. What is its resistance?`, a: v / i, u: 'Ω', w: [v * i, i / v, v / i / i], x: `R = V/I = ${v} ÷ ${i}.` }][w]; });
  k.calc(D, 'E', 20, r => { const n = r.pick([2, 3]), R = Array.from({ length: n }, () => ohm(r)); const s = R.reduce((a, b) => a + b, 0), p = 1 / R.reduce((a, b) => a + 1 / b, 0), b = r.pick([0, 1]); return { q: `Resistors of ${R.slice(0, -1).join(', ')} and ${R[n - 1]} Ω are in ${b ? 'series' : 'parallel'}. Find the total resistance.`, a: b ? s : p, u: 'Ω', w: [b ? p : s, s / n * (b ? 1 : 1), b ? s / 2 : 1 / p], x: b ? 'Add them.' : 'Add the inverses, then invert the sum.' }; });
  k.calc(D, 'H', 20, r => { const V = r.pick([6, 9, 12, 15, 18, 24]), a = ohm(r), b = ohm(r), c = ohm(r); const p = b * c / (b + c), I = V / (a + p); const w = r.pick([['total current', I * 1000, 'mA', [V / (a + b + c) * 1000, V / a * 1000, V / p * 1000]], [`voltage across the ${b} Ω resistor`, I * p, 'V', [I * a, V * b / (a + b + c), V * b / (a + b)]]]); return b === c || a === b ? null : { q: `A ${V} V battery feeds a ${a} Ω resistor in series with a parallel pair of ${b} Ω and ${c} Ω. Find the ${w[0]}.`, a: w[1], u: w[2], w: w[3], x: `The pair equals ${p.toFixed(1)} Ω, so the total is ${(a + p).toFixed(1)} Ω and the current is ${(I * 1000).toFixed(1)} mA.` }; });
  k.calc(D, 'M', 18, r => { const V = r.pick([5, 9, 12, 15, 24]), a = ohm(r), b = ohm(r); return a === b ? null : { q: `A ${a} Ω and a ${b} Ω resistor are in series across ${V} V. What is the voltage across the ${b} Ω one?`, a: V * b / (a + b), u: 'V', w: [V * a / (a + b), V * b / a, V / 2], x: `${V} × ${b}/${a + b}.` }; });
  k.calc(D, 'M', 20, r => { const V = r.pick([1.5, 3, 5, 6, 9, 12, 24, 120]), R = ohm(r); const w = r.pick([0, 1]); const I = V / R; return w ? { q: `How much power does a ${R} Ω resistor use across ${V} V?`, a: V * V / R, u: 'W', w: [V / R, V * R, V * R * R / 1000], x: `P = V²/R = ${V}² ÷ ${R}.` } : { q: `A ${R} Ω resistor carries ${num(I)} A. How much power does it turn to heat?`, a: (+num(I).replace(/,/g, '')) ** 2 * R, u: 'W', w: [I * R, I / R, I * R * R], x: `P = I²R.` }; });
  k.calc(D, 'M', 16, r => { const e = r.pick([1.5, 3, 6, 9, 12]), i = r.step(0.1, 1.5, 0.1), R = r.step(2, 20, 1); return { q: `A battery has an EMF of ${e} V and an internal resistance of ${i} Ω. What is its terminal voltage when it feeds a ${R} Ω load?`, a: e * R / (R + i), u: 'V', w: [e * i / (R + i), e * (R + i) / R, e], x: `Current is ${e} ÷ ${(R + i).toFixed(1)} A, so the terminal voltage is ${e} × ${R}/${(R + i).toFixed(1)}.` }; });
  k.calc(D, 'E', 12, r => { const w = r.pick([40, 60, 75, 100, 200, 750, 1000, 1500]), h = r.step(1, 24, 1), c = r.pick([10, 12, 15, 18, 20]); return { q: `A ${w.toLocaleString('en-US')} W device runs for ${h} hours at ${c} cents per kWh. What does it cost?`, a: w * h / 1000 * c, u: 'cents', w: [w * h * c / 100, w / h * c / 10, h * c], x: `${(w * h / 1000).toFixed(2)} kWh × ${c}.` }; });
  k.calc(C, 'M', 18, r => { const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), b = r.pick([1, 2, 3, 4, 6, 9, 10, 15, 20]), s = r.pick([0, 1]); return a === b ? null : { q: `A ${a} µF and a ${b} µF capacitor are in ${s ? 'series' : 'parallel'}. What is the total capacitance?`, a: s ? a * b / (a + b) : a + b, u: 'µF', w: [s ? a + b : a * b / (a + b), a * b, Math.abs(a - b)], x: s ? 'In series, capacitors combine the way parallel resistors do.' : 'In parallel, capacitors add.' }; });
  k.calc(C, 'M', 16, r => { const c = r.pick([1, 2.2, 4.7, 10, 22, 47, 100, 220, 470]), v = r.pick([3, 5, 6, 9, 12, 24, 50]), b = r.pick([0, 1]); return b ? { q: `How much energy is stored in a ${c} µF capacitor charged to ${v} V?`, a: 0.5 * c * v * v, u: 'µJ', w: [c * v * v, 0.5 * c * v, c * v], x: `½CV² = ½ × ${c} × ${v}².` } : { q: `How much charge is on a ${c} µF capacitor at ${v} V?`, a: c * v, u: 'µC', w: [c / v, 0.5 * c * v * v, v / c], x: `Q = CV = ${c} × ${v}.` }; });
  k.calc(A, 'M', 16, r => { const R = r.pick([1, 2.2, 4.7, 10, 22, 47, 100]), c = r.pick([1, 2.2, 4.7, 10, 22, 47, 100]); return { q: `Find the time constant of a ${R} kΩ resistor and a ${c} µF capacitor.`, a: R * c, u: 'ms', w: [R / c, R * c / 1000, c / R], x: `RC = ${R} × 10³ × ${c} × 10⁻⁶ s.` }; });
  k.calc(A, 'H', 14, r => { const V = r.pick([5, 9, 12, 20]), n = r.pick([0.5, 1, 1.5, 2, 3, 4]), b = r.pick([0, 1]); return { q: `A capacitor ${b ? 'charges toward' : 'starts at'} ${V} V ${b ? 'from empty' : 'and discharges'}. What is its voltage after ${n} time constant${n === 1 ? '' : 's'}?`, a: b ? V * (1 - Math.exp(-n)) : V * Math.exp(-n), u: 'V', w: [b ? V * Math.exp(-n) : V * (1 - Math.exp(-n)), V / (n + 1), V * n / 5], x: `${b ? '1 − e' : 'e'} to the power −${n}, times ${V}.`.replace('1 − e to', '1 minus e to') }; });
  k.calc(A, 'M', 16, r => { const f = r.pick([50, 60, 100, 400, 1000, 5000, 10000]), b = r.pick([0, 1]), c = r.pick([1, 2.2, 4.7, 10, 47]), l = r.pick([1, 5, 10, 22, 100, 500]); return b ? { q: `Find the reactance of a ${c} µF capacitor at ${f.toLocaleString('en-US')} Hz.`, a: 1e6 / (2 * Math.PI * f * c), u: 'Ω', w: [1e6 / (f * c), 2 * Math.PI * f * c / 1e3, 1e6 / (Math.PI * f * c)], x: `1 ÷ (2πfC).` } : { q: `Find the reactance of a ${l} mH inductor at ${f.toLocaleString('en-US')} Hz.`, a: 2 * Math.PI * f * l / 1000, u: 'Ω', w: [f * l / 1000, 1000 / (2 * Math.PI * f * l), Math.PI * f * l / 1000], x: `2πfL.` }; });
  k.calc(A, 'H', 14, r => { const R = r.pick([30, 40, 60, 80, 100, 150]), a = r.step(20, 300, 10), b = r.step(20, 300, 10); return Math.abs(a - b) < 20 ? null : { q: `A series circuit has R = ${R} Ω, inductive reactance ${a} Ω and capacitive reactance ${b} Ω. Find the impedance.`, a: Math.hypot(R, a - b), u: 'Ω', w: [R + a + b, Math.hypot(R, a + b), R + Math.abs(a - b)], x: `√(${R}² + (${a} − ${b})²).` }; });
  k.calc(A, 'M', 14, r => { const p = r.pick([10, 12, 17, 24, 50, 100, 170, 325, 340]), b = r.pick([0, 1]); return { q: b ? `An AC source peaks at ${p} V. What is its RMS voltage?` : `An AC source is ${p} V RMS. What is its peak voltage?`, a: b ? p / Math.SQRT2 : p * Math.SQRT2, u: 'V', w: [b ? p * Math.SQRT2 : p / Math.SQRT2, p / 2, p * 2], x: 'Peak = RMS × √2.' }; });
  k.calc(M, 'M', 16, r => { const a = r.pick([50, 100, 200, 400, 500, 1000]), b = r.pick([10, 20, 25, 40, 80, 250, 600, 2000]), v = r.pick([12, 24, 120, 240]); return a === b ? null : { q: `A transformer has ${a.toLocaleString('en-US')} turns on the input and ${b.toLocaleString('en-US')} on the output. With ${v} V in, what is the output voltage?`, a: v * b / a, u: 'V', w: [v * a / b, v, v * b], x: `${v} × ${b}/${a}.` }; });
  k.calc(M, 'M', 14, r => { const B0 = r.step(0.05, 2, 0.05), i = r.step(0.5, 12, 0.5), l = r.step(0.05, 1.5, 0.05); return { q: `A ${l} m wire carries ${i} A at right angles to a ${B0} T field. Find the force on it.`, a: B0 * i * l, u: 'N', w: [B0 * i / l, i * l / B0, B0 * l], x: `F = BIL = ${B0} × ${i} × ${l}.` }; });
  k.calc(M, 'H', 14, r => { const n = r.pick([10, 50, 100, 200, 500]), f = r.step(0.002, 0.08, 0.002), t = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]); return { q: `Flux through each turn of a ${n}-turn coil changes by ${f} Wb in ${t} s. What average voltage is induced?`, a: n * f / t, u: 'V', w: [f / t, n * f * t, n * t / f / 100], x: `NΔΦ/Δt = ${n} × ${f} ÷ ${t}.` }; });
  k.calc(M, 'H', 12, r => { const i = r.step(1, 40, 1), d = r.pick([1, 2, 4, 5, 8, 10, 20]); return { q: `Find the magnetic field ${d} cm from a long straight wire carrying ${i} A.`, a: 2e-7 * i / (d / 100) * 1e6, u: 'µT', w: [2e-7 * i / (d / 100) ** 2 * 1e6, 2e-7 * i / d * 1e6, 4 * Math.PI * 1e-7 * i / (d / 100) * 1e6], x: `μ₀I ÷ 2πr = 2 × 10⁻⁷ × ${i} ÷ ${d / 100}.` }; });
  k.calc(E, 'H', 18, r => { const a = r.int(1, 12), b = r.int(1, 12), d = r.pick([5, 10, 20, 30, 40, 50, 100]); return { q: `Two charges of ${a} µC and ${b} µC are ${d} cm apart. Find the force between them (k = 8.99 × 10⁹).`, a: 8.99e9 * a * b * 1e-12 / (d / 100) ** 2, u: 'N', w: [8.99e9 * a * b * 1e-12 / (d / 100), 8.99e9 * (a + b) * 1e-12 / (d / 100) ** 2, 8.99e9 * a * b * 1e-12 / d ** 2], x: `kq₁q₂/r², with r = ${d / 100} m.` }; });
  k.calc(E, 'M', 12, r => { const f = r.pick([2, 3, 4, 5, 10]), b = r.pick([0, 1]); return { q: `Two charges are moved so their distance is ${b ? `${f} times larger` : `1/${f} of what it was`}. How does the force change?`, a: b ? `It becomes 1/${f * f} as strong` : `It becomes ${f * f} times stronger`, w: [b ? `It becomes 1/${f} as strong` : `It becomes ${f} times stronger`, b ? `It becomes ${f * f} times stronger` : `It becomes 1/${f * f} as strong`, 'It does not change', b ? `It becomes ${f} times stronger` : `It becomes 1/${f} as strong`], x: 'Force falls with the square of distance.' }; });
  k.calc(L, 'M', 20, r => { const n = r.int(5, 255), b = r.pick([0, 1]); const s = n.toString(2); return b ? { q: `Convert ${n} to binary.`, a: s, w: [(n + 1).toString(2), (n ^ 2).toString(2), [...s].reverse().join('') === s ? (n + 4).toString(2) : (n + 3).toString(2), (n * 2).toString(2)], x: `Add powers of two: ${[...s].map((c, i) => (c === '1' ? 2 ** (s.length - 1 - i) : 0)).filter(Boolean).join(' + ')}.` } : { q: `Convert binary ${s} to decimal.`, a: `${n}`, w: [n + 1, n * 2, n ^ 4, n - 2].map(String), x: `${[...s].map((c, i) => (c === '1' ? 2 ** (s.length - 1 - i) : 0)).filter(Boolean).join(' + ')}.` }; });
  k.calc(L, 'H', 18, r => { const g = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b }; const f = r.pick(Object.keys(g)), h = r.pick(Object.keys(g)); const [a, b, c] = [r.int(0, 1), r.int(0, 1), r.int(0, 1)]; const m = g[f](a, b), v = g[h](m, c); return { q: `A = ${a}, B = ${b} and C = ${c}. A and B go into ${/^[AO]/.test(f) ? 'an' : f[0] === 'X' ? 'an' : 'a'} ${f} gate. Its output and C go into ${/^[AO]/.test(h) ? 'an' : h[0] === 'X' ? 'an' : 'a'} ${h} gate. What are the two outputs, in order?`, a: `${m}, then ${v}`, w: ['0, then 0', '0, then 1', '1, then 0', '1, then 1'], x: `${a} ${f} ${b} = ${m}. ${m} ${h} ${c} = ${v}.` }; });
  k.calc(O, 'M', 16, r => { const f = r.pick([10, 20, 47, 50, 100, 150, 200]), i = r.pick([1, 2, 4.7, 5, 10, 20]), v = r.pick([0.05, 0.1, 0.2, 0.25, 0.3]), inv = r.pick([0, 1]); const G = inv ? -f / i : 1 + f / i; return Math.abs(G * v) > 11 ? null : { q: `An ${inv ? 'inverting' : 'op amp set up as a noninverting'} ${inv ? 'op amp' : 'amplifier'} has a feedback resistor of ${f} kΩ and an input resistor of ${i} kΩ. The input is ${v} V. What is the output?`, a: G * v, u: 'V', w: [-G * v, (inv ? 1 + f / i : f / i) * v, i / f * v], x: `Gain = ${inv ? `−${f}/${i}` : `1 + ${f}/${i}`}.` }; });
  const col = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
  k.calc(C, 'M', 18, r => { const a = r.int(1, 9), b = r.int(0, 9), e = r.int(0, 5); const f = z => (z >= 1e6 ? `${z / 1e6} MΩ` : z >= 1000 ? `${+(z / 1000).toFixed(2)} kΩ` : `${z} Ω`); const v = (a * 10 + b) * 10 ** e; return { q: `A resistor's bands are ${col[a]}, ${col[b]}, ${col[e]}, gold. What is its value?`, a: `${f(v)} ± 5%`, w: [f(v * 10), f((b * 10 + a) * 10 ** e || 1), f(v / 10), f(v * 100)].map(z => `${z} ± 5%`), x: `${a}, ${b}, then ${e} zeros. Gold means 5%.` }; });
};
