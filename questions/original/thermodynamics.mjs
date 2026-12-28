import { num } from '../kit.mjs';
export default k => {
  const L = 'Laws of Thermodynamics', C = 'Calorimetry', P = 'Phase Changes', H = 'Heat Transfer', E = 'Engines & Refrigerators', T = 'Thermodynamic Processes', S = 'Entropy and Free Energy', U = 'Units and Conversions', Y = 'History', X = 'Thermal Expansion';
  k.terms(L, 'law or idea', `
the zeroth law | two objects each in balance with a third are at the same temperature as each other
the first law | energy is conserved, so internal energy changes only by heat and work
the second law | heat does not flow from cold to hot on its own, and total disorder never falls
the third law | the entropy of a perfect crystal is zero at absolute zero
internal energy | the total kinetic and potential energy of all the particles
temperature | a measure of the average kinetic energy of particles
heat | energy moving because of a temperature difference
an open system | trades both matter and energy with its surroundings
a closed system | trades energy but not matter
an isolated system | trades neither matter nor energy
a state function | depends only on the present condition, not how it was reached
a path function | depends on the route taken, as heat and work do
thermal equilibrium | no net heat flows because temperatures match`);
  k.terms(T, 'process or term', `
an isothermal process | temperature stays constant
an adiabatic process | no heat enters or leaves
an isobaric process | pressure stays constant
an isochoric process | volume stays constant, so no work is done
an isentropic process | entropy stays constant, as in an ideal reversible expansion with no heat flow
a reversible process | one that runs so slowly it can be turned back at any point
free expansion | a gas rushes into a vacuum and does no work
enthalpy | internal energy plus pressure times volume
a PV diagram | a graph whose enclosed area gives the work of a cycle`);
  k.terms(H, 'term', `
conduction | heat passing through touching particles, best in metals
convection | heat carried by a moving fluid
radiation | heat carried by electromagnetic waves, even through a vacuum
thermal conductivity | how easily heat passes through a material
R-value | a rating of how well a layer resists heat flow
emissivity | how well a surface gives off radiation compared with a perfect blackbody
an insulator | a material such as foam that slows heat flow
Newton's law of cooling | an object cools faster when it is much warmer than its surroundings
a vacuum flask | a double wall with no air between, plus silvering
forced convection | a fan or pump moves the fluid`);
  k.terms(P, 'term', `
latent heat | energy absorbed or released while temperature stays the same
the heat of fusion | energy to melt a gram without changing its temperature
the heat of vaporization | energy to boil a gram without changing its temperature
sublimation | a solid turning straight into a gas, as dry ice does
deposition | a gas turning straight into a solid, as frost does
condensation | a gas turning into a liquid, giving off heat
the triple point | the one pressure and temperature where three phases exist together
the critical point | above it liquid and gas cannot be told apart
vapor pressure | the pressure of gas in balance with its liquid
the boiling point | the temperature where vapor pressure equals outside pressure
supercooling | a liquid staying liquid below its freezing point`);
  k.terms(E, 'part or idea', `
a heat engine | takes heat from a hot place, does work and dumps the rest
the Carnot cycle | two isothermal and two adiabatic steps, with the best possible efficiency
the Otto cycle | the model for a gasoline engine
the Diesel cycle | burns fuel at constant pressure after high compression
the Rankine cycle | the steam cycle used in power plants
the Stirling engine | an engine with a sealed gas heated from outside
a refrigerator | uses work to move heat from cold to warm
coefficient of performance | heat moved divided by work put in
a heat pump | warms a house by moving heat in from outdoors
the compressor | squeezes refrigerant gas so it gets hot
the evaporator | where refrigerant boils and takes in heat
a perpetual motion machine | an impossible device that would break the first or second law`);
  k.table(Y, { 'known for': { ask: n => `What is ${n} known for in thermodynamics?`, back: v => `Who is known for this: ${v}?` } }, `
James Joule | showing how much work equals a given amount of heat
Sadi Carnot | finding the limit on the efficiency of any heat engine
Rudolf Clausius | naming entropy and stating the second law
Lord Kelvin | the absolute temperature scale
Ludwig Boltzmann | linking entropy to the number of arrangements
Josiah Willard Gibbs | free energy and the phase rule
Joseph Black | latent heat and specific heat
Count Rumford | noticing endless heat while boring cannons
Anders Celsius | a scale with 100 degrees between freezing and boiling
Daniel Fahrenheit | the mercury thermometer and a scale with water freezing at 32
Walther Nernst | the third law
James Watt | a separate condenser that made steam engines far better`);
  k.lines(S, `
E | What does entropy measure? | How spread out energy and matter are | How hot something is ; How heavy something is ; How fast heat flows | More possible arrangements means more entropy.
M | A reaction has ΔH < 0 and ΔS > 0. When is it spontaneous? | At all temperatures | Only when hot ; Only when cold ; Never | Both terms make ΔG negative.
M | A reaction has ΔH > 0 and ΔS > 0. When is it spontaneous? | Only at high temperatures | Only at low temperatures ; At all temperatures ; Never | TΔS must outgrow ΔH.
M | A reaction has ΔH < 0 and ΔS < 0. When is it spontaneous? | Only at low temperatures | Only at high temperatures ; At all temperatures ; Never | At high temperature the entropy term wins and ΔG turns positive.
M | A reaction has ΔH > 0 and ΔS < 0. When is it spontaneous? | Never | At all temperatures ; Only when hot ; Only when cold | Both terms make ΔG positive.
H | Water freezing lowers its entropy. Why does this not break the second law? | It gives off heat, which raises the entropy of the surroundings by more.`);
  k.lines(H, `
E | Why does a metal bench feel colder than a wooden one at the same temperature? | Metal carries heat away from your hand faster | Metal is really colder ; Wood makes heat ; Metal has no heat | It has a much higher conductivity.
M | Name three ways to keep the water in a box hot longer. | Use thick, low-conductivity insulation, seal air leaks, and add a shiny layer or lid to cut radiation and evaporation.
M | Which color of can radiates heat fastest if all else is equal? | Matte black | Polished silver ; Shiny white ; Mirrored | High emissivity gives off more infrared.
H | Why does trapped air insulate well but open air does not? | Still air conducts poorly, but moving air carries heat away by convection.`);
  k.lines(P, `
E | While ice melts in a glass of water, what happens to the temperature? | It stays at 0 °C | It rises steadily ; It falls ; It jumps to 10 °C | The heat goes into breaking bonds between molecules.
M | Why does water boil at a lower temperature on a mountain? | Air pressure is lower | The air is colder ; The Sun is closer ; There is more oxygen | Vapor pressure matches the outside sooner.
H | Water's solid-liquid line leans left on a phase diagram. What does that say about ice? | Ice is less dense than liquid water, so pressure favors melting.
M | Why does steam at 100 °C burn worse than water at 100 °C? | Steam gives off its large heat of vaporization as it condenses on skin.`);
  const met = [['water', 4.18], ['aluminum', 0.9], ['copper', 0.385], ['iron', 0.45], ['lead', 0.128], ['silver', 0.235], ['gold', 0.129], ['ethanol', 2.44], ['glass', 0.84]];
  k.rank(C, 'M', 24, met, 'Equal masses take in the same heat. Which warms up least?', 'Equal masses take in the same heat. Which warms up most?', v => `${v} J/g·°C`);
  k.calc(C, 'E', 22, r => { const s = r.pick(met), m = r.step(20, 800, 10), d = r.int(4, 80); return { q: `How much heat raises ${m} g of ${s[0]} by ${d} °C? (c = ${s[1]} J/g·°C)`, a: m * s[1] * d, u: 'J', w: [m * d, m * d / s[1], s[1] * d], x: `Q = mcΔT = ${m} × ${s[1]} × ${d}.` }; });
  k.calc(C, 'M', 20, r => { const a = r.step(50, 500, 10), b = r.step(50, 500, 10), h = r.int(50, 98), c = r.int(4, 35); return { q: `${a} g of water at ${h} °C is mixed with ${b} g of water at ${c} °C. What is the final temperature?`, a: (a * h + b * c) / (a + b), u: '°C', w: [(h + c) / 2 + (a === b ? 5 : 0), (b * h + a * c) / (a + b) + (a === b ? 9 : 0), h - c], x: `(${a} × ${h} + ${b} × ${c}) ÷ ${a + b}.` }; });
  k.calc(C, 'H', 20, r => { const s = r.pick(met.slice(1, 7)), m = r.step(40, 400, 10), h = r.int(80, 200), w = r.step(100, 500, 10), c = r.int(12, 28); const f = (m * s[1] * h + w * 4.18 * c) / (m * s[1] + w * 4.18); return { q: `A ${m} g piece of ${s[0]} (c = ${s[1]}) at ${h} °C drops into ${w} g of water at ${c} °C. Find the final temperature.`, a: f, u: '°C', w: [(h + c) / 2, (m * h + w * c) / (m + w), c + (h - c) * s[1] / 4.18], x: `Heat lost equals heat gained: T = (mcT of metal + mcT of water) ÷ (sum of mc).` }; });
  k.calc(P, 'M', 18, r => { const m = r.step(5, 300, 5), b = r.pick([['melt', 'ice at 0 °C', 334], ['boil away', 'water at 100 °C', 2260]]); return { q: `How much heat does it take to ${b[0]} ${m} g of ${b[1]}?`, a: m * b[2] / 1000, u: 'kJ', w: [m * 4.18 * 100 / 1000, m * (b[2] === 334 ? 2260 : 334) / 1000, m * b[2]], x: `${m} × ${b[2]} J/g.` }; });
  k.calc(P, 'H', 18, r => { const m = r.step(5, 100, 5), a = r.pick([5, 10, 15, 20, 25]), b = r.pick([20, 25, 40, 60, 80, 100]); const v = m * (2.09 * a + 334 + 4.18 * b); return { q: `How much heat turns ${m} g of ice at −${a} °C into water at ${b} °C? (ice 2.09, water 4.18 J/g·°C, fusion 334 J/g)`, a: v / 1000, u: 'kJ', w: [m * 4.18 * (a + b) / 1000, m * (334 + 4.18 * b) / 1000 * 0.9, m * (2.09 * a + 4.18 * b) / 1000], x: `Warm the ice, melt it, then warm the water: ${m} × (${(2.09 * a).toFixed(1)} + 334 + ${(4.18 * b).toFixed(1)}).` }; });
  k.calc(P, 'H', 14, r => { const w = r.step(200, 800, 50), c = r.int(20, 40), i = r.step(10, 60, 5); const f = (w * 4.18 * c - i * 334) / (4.18 * (w + i)); return f < 1 ? null : { q: `${i} g of ice at 0 °C is added to ${w} g of water at ${c} °C. What is the final temperature?`, a: f, u: '°C', w: [w * c / (w + i), c - i * 334 / (4.18 * w) * 0.5, c / 2], x: `Melting takes ${i} × 334 J, then the melted ice warms too.` }; });
  k.calc(H, 'M', 18, r => { const m = r.pick([['copper', 400], ['aluminum', 235], ['steel', 50], ['glass', 0.8], ['wood', 0.15], ['foam', 0.03], ['brick', 0.7]]), A = r.step(0.1, 3, 0.1), d = r.int(5, 60), t = r.step(0.5, 15, 0.5); return { q: `Heat flows through ${A} m² of ${m[0]} (k = ${m[1]} W/m·K) that is ${t} cm thick, with a ${d} K difference. Find the rate.`, a: m[1] * A * d / (t / 100), u: 'W', w: [m[1] * A * d / t, m[1] * A * d * (t / 100), A * d / (t / 100)], x: `kAΔT ÷ d = ${m[1]} × ${A} × ${d} ÷ ${t / 100}.` }; });
  k.calc(H, 'H', 14, r => { const T0 = r.step(300, 900, 20), A = r.step(0.1, 3, 0.1), e = r.step(0.3, 1, 0.1), s = r.pick([290, 293, 295, 300]); return T0 - s < 30 ? null : { q: `An object at ${T0} K has ${A} m² of surface and emissivity ${e}. The room is ${s} K. Find its net radiated power.`, a: e * 5.67e-8 * A * (T0 ** 4 - s ** 4), u: 'W', w: [e * 5.67e-8 * A * T0 ** 4 * 1.3, e * 5.67e-8 * A * (T0 - s) ** 4 * 1e2 + 1, 5.67e-8 * A * (T0 ** 4 - s ** 4) * (e === 1 ? 2 : 1)], x: `εσA(T⁴ − T₀⁴).` }; });
  k.calc(H, 'H', 14, r => { const a = r.int(70, 95), s = r.int(18, 25), kk = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04]), t = r.step(5, 60, 5); return { q: `Coffee at ${a} °C cools in a ${s} °C room with k = ${kk} per minute. What is its temperature after ${t} minutes?`, a: s + (a - s) * Math.exp(-kk * t), u: '°C', w: [a * Math.exp(-kk * t), a - kk * t * (a - s) > s ? a - kk * t * (a - s) : s, (a - s) * Math.exp(-kk * t)], x: `T = ${s} + ${a - s} × e^(−${(kk * t).toFixed(2)}).`.replace('e^(', 'e to the (') }; });
  k.calc(E, 'M', 18, r => { const c = r.step(270, 320, 5), h = c + r.step(50, 700, 10); return { q: `What is the greatest possible efficiency of an engine running between ${h} K and ${c} K?`, a: 100 * (1 - c / h), u: '%', w: [100 * c / h, 100 * (h - c) / c, 100 * (1 - (c - 273) / (h - 273))], x: `1 − ${c}/${h}.` }; });
  k.calc(E, 'E', 16, r => { const q = r.step(200, 4000, 100), w = r.step(50, q * 0.6, 50); return { q: `An engine takes in ${q} J of heat and does ${w} J of work. Find its efficiency and the waste heat.`, a: `${(100 * w / q).toFixed(1)}% and ${q - w} J`, w: [`${(100 * (q - w) / q).toFixed(1)}% and ${w} J`, `${(100 * w / q).toFixed(1)}% and ${q + w} J`, `${(100 * w / (q - w)).toFixed(1)}% and ${q - w} J`], x: `${w} ÷ ${q}, and ${q} − ${w}.` }; });
  k.calc(E, 'H', 14, r => { const c = r.step(255, 285, 1), h = r.step(293, 320, 1), b = r.pick([0, 1]); return { q: `Find the best possible coefficient of performance for a ${b ? 'heat pump' : 'refrigerator'} working between ${c} K and ${h} K.`, a: (b ? h : c) / (h - c), w: [(b ? c : h) / (h - c) * 1.2, (h - c) / h, h / c], x: `${b ? h : c} ÷ (${h} − ${c}).` }; });
  k.calc(T, 'M', 18, r => { const q = r.step(-600, 900, 50), w = r.step(-500, 500, 50); if (!q || !w) return null; const f = v => String(v).replace('-', '−'); return { q: `A gas ${q > 0 ? 'takes in' : 'gives off'} ${Math.abs(q)} J of heat and ${w > 0 ? 'does' : 'has'} ${Math.abs(w)} J of work ${w > 0 ? 'on its surroundings' : 'done on it'}. Find the change in internal energy.`, a: `${f(q - w)} J`, w: [q + w, -(q - w) || 50, Math.abs(q) + Math.abs(w) + 50, w - q - 50, q].map(v => `${f(v)} J`), x: `ΔU = Q − W, with W the work done by the gas.` }; });
  k.calc(T, 'M', 14, r => { const p = r.step(1, 6, 0.5), a = r.step(1, 10, 1), b = a + r.step(1, 12, 1); return { q: `A gas expands from ${a} L to ${b} L at a constant ${p} atm. How much work does it do? (1 L·atm = 101.3 J)`, a: p * (b - a) * 101.3, u: 'J', w: [p * (b - a), p * b * 101.3, (b - a) / p * 101.3 * (p === 1 ? 3 : 1)], x: `PΔV = ${p} × ${b - a} L·atm.` }; });
  k.calc(T, 'H', 12, r => { const n = r.step(0.5, 4, 0.5), T0 = r.step(280, 500, 10), f = r.pick([1.5, 2, 3, 4, 5]); return { q: `${n} mol of ideal gas at a constant ${T0} K expands to ${f} times its volume, slowly. How much work does it do?`, a: n * 8.314 * T0 * Math.log(f), u: 'J', w: [n * 8.314 * T0 * Math.log10(f), n * 8.314 * T0 * f, n * 8.314 * T0], x: `nRT ln(${f}).` }; });
  k.calc(S, 'H', 16, r => { const h = r.step(-300, 300, 10), s = r.step(-300, 300, 10), T0 = r.pick([298, 350, 400, 500]); if (!h || !s) return null; const g = h - T0 * s / 1000; const f = v => String(v).replace('-', '−'); return Math.abs(g) < 3 ? null : { q: `ΔH = ${f(h)} kJ/mol and ΔS = ${f(s)} J/mol·K. Find ΔG at ${T0} K and say whether the change is spontaneous.`, a: `${f(g.toFixed(1))} kJ/mol, ${g < 0 ? 'spontaneous' : 'not spontaneous'}`, w: [`${f((h + T0 * s / 1000).toFixed(1))} kJ/mol, ${h + T0 * s / 1000 < 0 ? 'spontaneous' : 'not spontaneous'}`, `${f((h - T0 * s).toFixed(0))} kJ/mol, ${h - T0 * s < 0 ? 'spontaneous' : 'not spontaneous'}`, `${f(g.toFixed(1))} kJ/mol, ${g < 0 ? 'not spontaneous' : 'spontaneous'}`], x: `ΔG = ΔH − TΔS. Change ΔS to kJ first.` }; });
  k.calc(S, 'M', 14, r => { const m = r.step(10, 400, 10), b = r.pick([['ice melts at 273 K', 334, 273], ['water boils at 373 K', 2260, 373]]); return { q: `${m} g of ${b[0]}. By how much does its entropy rise?`, a: m * b[1] / b[2], u: 'J/K', w: [m * b[1], m * b[1] / (b[2] - 273 || 100), m * b[2] / b[1]], x: `ΔS = Q/T = ${m} × ${b[1]} ÷ ${b[2]}.` }; });
  k.calc(X, 'M', 18, r => { const m = r.pick([['steel', 12], ['aluminum', 23], ['copper', 17], ['brass', 19], ['glass', 9], ['concrete', 12]]), l = r.step(1, 60, 1), d = r.int(10, 80); return { q: `A ${l} m ${m[0]} bar warms by ${d} °C. How much longer does it get? (α = ${m[1]} × 10⁻⁶ per °C)`, a: m[1] * 1e-6 * l * d * 1000, u: 'mm', w: [m[1] * 1e-6 * l * d * 3000, m[1] * 1e-6 * d * 1000 * (l === 1 ? 2 : 1), m[1] * 1e-6 * l * d], x: `αLΔT = ${m[1]} × 10⁻⁶ × ${l} × ${d} m.` }; });
  k.calc(U, 'E', 18, r => { const c = r.int(-40, 250); const t = r.pick([['Celsius to kelvin', `${c} °C`, `${c + 273} K`, [c - 273, c * 1.8 + 32, 273 - c].map(v => `${Math.round(v)} K`)], ['Celsius to Fahrenheit', `${c} °C`, `${(c * 1.8 + 32).toFixed(0)} °F`, [c * 1.8, (c + 32) * 1.8, c / 1.8 + 32].map(v => `${v.toFixed(0)} °F`)], ['Fahrenheit to Celsius', `${c} °F`, `${((c - 32) / 1.8).toFixed(0)} °C`, [(c - 32) * 1.8, c / 1.8, c / 1.8 - 32].map(v => `${v.toFixed(0)} °C`)]]); const f = s => s.replace(/-/g, '−'); return { q: `Convert ${f(t[1])} from ${t[0]}.`, a: f(t[2]), w: t[3].map(f), x: t[0].endsWith('kelvin') ? 'Add 273.' : t[0].startsWith('Celsius') ? 'Multiply by 9/5 and add 32.' : 'Subtract 32, then multiply by 5/9.' }; });
  k.calc(U, 'E', 14, r => { const c = r.step(10, 900, 5), b = r.pick([0, 1]); return { q: b ? `Convert ${c} calories to joules.` : `Convert ${c} joules to calories.`, a: b ? c * 4.184 : c / 4.184, u: b ? 'J' : 'cal', w: [b ? c / 4.184 : c * 4.184, b ? c * 1000 : c / 1000, b ? c * 1.8 : c / 1.8], x: `1 calorie = 4.184 J.` }; });
};
