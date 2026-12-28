import { num } from '../kit.mjs';
export default k => {
  const K = 'Kinetics', G = 'Gas Laws', T = 'Kinetic Theory & Real Gases', S = 'Chemical Reactions/Stoichiometry', L = 'Lab Skills', N = 'Ions & Naming', A = 'Aqueous Solutions';
  k.terms(K, 'term', `
the reaction rate | how fast a concentration changes with time
the rate law | an equation linking rate to concentrations, found by experiment
the rate constant | the k that links rate and concentration, changing only with temperature or a catalyst
reaction order | the power on a concentration, which shows how strongly it affects rate
a zero-order reaction | rate stays the same whatever the concentration
a first-order reaction | rate doubles when concentration doubles, and half-life is constant
a second-order reaction | rate goes up four times when concentration doubles
activation energy | the smallest energy colliding particles need to react
the transition state | the highest-energy arrangement along the path, which cannot be isolated
an intermediate | made in one step and used up in a later one
a catalyst | gives a path with lower activation energy and is given back at the end
a homogeneous catalyst | in the same phase as the reactants
a heterogeneous catalyst | in a different phase, such as a metal surface with gases
an enzyme | a protein that speeds one reaction by holding the substrate in an active site
an inhibitor | something that slows a reaction down
the rate-determining step | the slowest step, which sets the overall rate
molecularity | the number of particles that collide in one elementary step
half-life | the time for half of a reactant to be used up
the method of initial rates | comparing starting rates while changing one concentration at a time
collision theory | particles must hit with enough energy and the right orientation`);
  k.table(K, { 'straight-line plot': { ask: n => `Which plot gives a straight line for a ${n} reaction?`, back: v => `A plot of ${v} is a straight line. What is the order?`, dBack: 'M' }, 'half-life formula': { ask: n => `What is the half-life formula for a ${n} reaction?`, d: 'H' }, 'units of k': { ask: n => `What are the units of k for a ${n} reaction?`, back: v => `A rate constant has units of ${v}. What is the overall order?`, dBack: 'H', d: 'H' } }, `
zero-order | [A] against time | [A]₀ ÷ 2k | M/s
first-order | ln[A] against time | 0.693 ÷ k | 1/s
second-order | 1/[A] against time | 1 ÷ (k[A]₀) | 1/(M·s)
third-order | 1/[A]² against time | 3 ÷ (2k[A]₀²) | 1/(M²·s)`);
  k.terms(G, 'law', `
Boyle's law | at constant temperature, pressure and volume are inversely related
Charles's law | at constant pressure, volume grows with kelvin temperature
Gay-Lussac's law | at constant volume, pressure grows with kelvin temperature
Avogadro's law | at the same temperature and pressure, volume grows with moles
Dalton's law | total pressure is the sum of the partial pressures
Graham's law | lighter gases spread faster, by the square root of the mass ratio
Henry's law | more gas dissolves when its pressure above the liquid rises
the ideal gas law | PV = nRT ties four measurements together
the van der Waals equation | corrects for attraction between particles and for their own size`);
  k.terms(T, 'idea', `
an elastic collision | no kinetic energy is lost overall when particles hit
the Maxwell-Boltzmann distribution | the spread of particle speeds at one temperature
root mean square speed | a kind of average speed equal to the square root of 3RT over M
diffusion | gas spreading through another gas or a space
effusion | gas escaping through a tiny hole
the constant a | corrects for attraction between gas particles
the constant b | corrects for the volume of the particles themselves
the compressibility factor | PV over nRT, which equals 1 for an ideal gas
the critical temperature | above it no pressure can turn a gas to liquid
absolute zero | 0 K, where particle motion is at its least`);
  k.table(L, { 'use': { ask: n => `What is ${n} used for?`, back: v => `Which piece of lab equipment is used for this: ${v}?` } }, `
a buret | delivering a measured, changing volume in a titration
a volumetric pipet | transferring one exact volume
a volumetric flask | making a solution of exact volume
a graduated cylinder | measuring a volume roughly
an Erlenmeyer flask | swirling a mixture without spilling
a eudiometer | collecting and measuring gas over water
a Büchner funnel | fast filtering with suction
a crucible | heating a solid very strongly
a desiccator | keeping a dried sample dry
a separatory funnel | splitting two liquids that do not mix
a manometer | measuring gas pressure
a spectrophotometer | measuring how much light a solution absorbs
a fume hood | working safely with harmful vapors`);
  k.table(N, { 'formula': { ask: n => `What is the formula of the ${n} ion?`, back: v => `What is the name of ${v}?`, dBack: 'E', d: 'E' } }, `
ammonium | NH₄⁺
nitrate | NO₃⁻
nitrite | NO₂⁻
sulfate | SO₄²⁻
sulfite | SO₃²⁻
carbonate | CO₃²⁻
hydrogen carbonate | HCO₃⁻
phosphate | PO₄³⁻
hydroxide | OH⁻
acetate | CH₃COO⁻
permanganate | MnO₄⁻
chromate | CrO₄²⁻
dichromate | Cr₂O₇²⁻
perchlorate | ClO₄⁻
chlorate | ClO₃⁻
hypochlorite | ClO⁻
cyanide | CN⁻
thiosulfate | S₂O₃²⁻
peroxide | O₂²⁻
oxalate | C₂O₄²⁻`);
  k.table(N, { 'name': { ask: n => `What is the name of ${n}?`, back: v => `What is the formula of ${v}?`, dBack: 'M' } }, `
FeCl₃ | iron(III) chloride
FeO | iron(II) oxide
CuSO₄ | copper(II) sulfate
Cu₂O | copper(I) oxide
N₂O₅ | dinitrogen pentoxide
N₂O₄ | dinitrogen tetroxide
PCl₅ | phosphorus pentachloride
SF₆ | sulfur hexafluoride
HClO₄ | perchloric acid
H₂SO₃ | sulfurous acid
HNO₂ | nitrous acid
Al₂(SO₄)₃ | aluminum sulfate
Ca₃(PO₄)₂ | calcium phosphate
NH₄NO₃ | ammonium nitrate
KMnO₄ | potassium permanganate`);
  k.lines(K, `
E | Name four things that change how fast a reaction goes. | Concentration, temperature, surface area and a catalyst
M | Why does a small rise in temperature speed a reaction so much? | Far more particles have at least the activation energy | All particles collide twice as often ; The activation energy falls to zero ; The products weigh less | The high-energy tail of the speed curve grows quickly.
H | What is the slope of a plot of ln k against 1/T? | −Ea/R | Ea/R ; −R/Ea ; ln A | The intercept is ln A.
M | Does a catalyst change the equilibrium constant? | No, it speeds both directions equally | Yes, it raises it ; Yes, it lowers it ; Only for gases | Equilibrium just arrives sooner.
H | Doubling [A] with [B] fixed raises the rate four times. Doubling [B] does nothing. Write the rate law. | Rate = k[A]² | Rate = k[A][B] ; Rate = k[A]²[B] ; Rate = k[A]⁴ | The order in A is 2 and the order in B is 0.
H | Step 1 (slow): NO₂ + NO₂ → NO₃ + NO. Step 2 (fast): NO₃ + CO → NO₂ + CO₂. Give the rate law and the intermediate. | Rate = k[NO₂]², and NO₃ is the intermediate.
M | Why does powdered chalk react with acid faster than a lump of the same mass? | More of its surface touches the acid, so there are more collisions each second.
M | A first-order reactant is 25% left after 40 minutes. What is its half-life? | 20 minutes | 10 minutes ; 40 minutes ; 80 minutes | Two half-lives have passed.`);
  k.lines(G, `
E | What are the values of STP used by IUPAC? | 273.15 K and 1 bar | 298 K and 1 atm ; 273.15 K and 10 atm ; 0 K and 1 bar | The older 1 atm version gives 22.4 L/mol. At 1 bar it is 22.7 L/mol.
E | Which temperature scale must gas laws use? | Kelvin | Celsius ; Fahrenheit ; Any scale | Volume and pressure are proportional only to absolute temperature.
M | You collect hydrogen over water. How do you find its own pressure? | Subtract the water vapor pressure at that temperature from the total pressure.
M | When do real gases act most like ideal ones? | High temperature and low pressure | Low temperature and high pressure ; High temperature and high pressure ; Low temperature and low pressure | Particles are then far apart and moving too fast to attract much.
H | Which has the higher average kinetic energy at 300 K, He or Xe? Which is faster? | Their kinetic energies are equal. Helium is faster because it is lighter.`);
  k.lines(L, `
E | You are diluting strong acid. What do you add to what? | Acid to water, slowly | Water to acid, quickly ; Both at once ; Water to acid, slowly | Water poured on acid can boil and spit.
M | What is the difference between accuracy and precision? | Accuracy is closeness to the true value. Precision is closeness of repeated results to each other.
M | Where do you read a water meniscus? | At the bottom of the curve, at eye level | At the top edge ; Halfway up ; From above | Mercury curves the other way and is read at the top.
M | How many significant figures are in 0.04050? | 4 | 3 ; 5 ; 6 | Zeros in front do not count. The last zero does.
H | Reaching the endpoint, you find an air bubble left the buret tip during the titration. How does this affect the result? | The volume read is too large, so the unknown's concentration comes out too high.`);
  k.calc(K, 'M', 18, r => { const t = r.step(5, 90, 1), n = r.int(1, 5); const v = 100 / 2 ** n; return { q: `A first-order reaction has a half-life of ${t} s. What percent of the reactant is left after ${t * n} s?`, a: v, u: '%', w: [100 / (n + 1), 100 - v, 100 / (2 * n + 1)], x: `${n} half-li${n > 1 ? 'ves' : 'fe'} pass.` }; });
  k.calc(K, 'M', 16, r => { const kk = r.step(0.002, 0.09, 0.001); const b = r.pick([0, 1]); return { q: b ? `A first-order reaction has k = ${kk} s⁻¹. Find its half-life.` : `A first-order reaction has a half-life of ${num(0.693 / kk)} s. Find its rate constant.`, a: b ? 0.693 / kk : kk, u: b ? 's' : 's⁻¹', w: b ? [1 / kk, 0.693 * kk, 2 / kk] : [0.693 * 0.693 / kk / 100, kk / 0.693, 1 / (0.693 / kk) * 2], x: 't½ = 0.693 ÷ k.' }; });
  k.calc(K, 'H', 18, r => { const kk = r.step(0.005, 0.08, 0.001), c = r.step(0.2, 2, 0.1), t = r.step(10, 90, 5); const v = c * Math.exp(-kk * t); return { q: `A first-order reaction starts at ${c} M with k = ${kk} s⁻¹. What is the concentration after ${t} s?`, a: v, u: 'M', w: [c - kk * t > 0 ? c - kk * t : c / 3, 1 / (1 / c + kk * t), c * Math.exp(-kk * t / 2.303)], x: `[A] = ${c} × e^(−${kk} × ${t}).`.replace('e^(', 'e to the (') }; });
  k.calc(K, 'H', 14, r => { const kk = r.step(0.01, 0.5, 0.01), c = r.step(0.1, 1.5, 0.1), t = r.step(5, 80, 5); const v = 1 / (1 / c + kk * t); return { q: `A second-order reaction starts at ${c} M with k = ${kk} M⁻¹s⁻¹. What is the concentration after ${t} s?`, a: v, u: 'M', w: [c * Math.exp(-kk * t), 1 / c + kk * t, 1 / (kk * t)], x: `1/[A] = 1/${c} + ${kk} × ${t}.` }; });
  k.calc(K, 'H', 16, r => { const Ea = r.step(30, 110, 5), T1 = r.pick([293, 298, 300, 310]), T2 = T1 + r.pick([5, 10, 15, 20, 30]); const f = Math.exp(Ea * 1000 / 8.314 * (1 / T1 - 1 / T2)); return { q: `Activation energy is ${Ea} kJ/mol. How many times faster does the reaction go at ${T2} K than at ${T1} K?`, a: f, w: [T2 / T1, 2 ** (T2 - T1), Math.log(f)], x: `ln(k₂/k₁) = (${Ea * 1000}/8.314)(1/${T1} − 1/${T2}) = ${Math.log(f).toFixed(3)}.` }; });
  k.calc(K, 'M', 16, r => { const m = r.int(0, 2), n = r.int(0, 2); if (!m && !n) return null; const kk = r.step(0.1, 5, 0.1), a = r.step(0.1, 0.9, 0.1), b = r.step(0.1, 0.9, 0.1); const e = z => ['', '', '²'][z]; return { q: `Rate = k${m ? `[A]${e(m)}` : ''}${n ? `[B]${e(n)}` : ''} with k = ${kk}. Find the rate when [A] = ${a} M and [B] = ${b} M.`, a: kk * a ** m * b ** n, u: 'M/s', w: [kk * a * b * (m === 1 && n === 1 ? 2 : 1), kk * (a + b), kk * a ** n * b ** m], x: `Put the numbers in: ${kk}${m ? ` × ${a}${e(m)}` : ''}${n ? ` × ${b}${e(n)}` : ''}.` }; });
  k.calc(K, 'M', 14, r => { const c = r.pick([['N₂ + 3H₂ → 2NH₃', 'H₂', 3, 'NH₃', 2], ['2N₂O₅ → 4NO₂ + O₂', 'N₂O₅', 2, 'NO₂', 4], ['2H₂O₂ → 2H₂O + O₂', 'H₂O₂', 2, 'O₂', 1], ['4NH₃ + 5O₂ → 4NO + 6H₂O', 'O₂', 5, 'H₂O', 6]]), v = r.step(0.01, 0.9, 0.01); return { q: `For ${c[0]}, ${c[1]} is used at ${v} M/s. How fast does ${c[3]} form?`, a: v * c[4] / c[2], u: 'M/s', w: [v, v * c[2] / c[4], v * c[4]], x: `${v} × ${c[4]}/${c[2]}.` }; });
  k.calc(G, 'E', 18, r => { const p = r.step(0.5, 4, 0.1), v = r.step(1, 20, 0.5), p2 = r.step(0.5, 6, 0.1); return Math.abs(p - p2) < 0.2 ? null : { q: `A gas at ${p} atm fills ${v} L. At constant temperature the pressure changes to ${p2} atm. What is the new volume?`, a: p * v / p2, u: 'L', w: [p2 * v / p, p * v, p * p2 / v], x: `P₁V₁ = P₂V₂, so ${p} × ${v} ÷ ${p2}.` }; });
  k.calc(G, 'M', 18, r => { const v = r.step(1, 12, 0.5), a = r.int(-20, 60), b = a + r.pick([-15, 20, 40, 80, 120, 200]); return b < -60 ? null : { q: `A balloon holds ${v} L at ${a < 0 ? '−' + -a : a} °C. At constant pressure, what is its volume at ${b < 0 ? '−' + -b : b} °C?`, a: v * (b + 273) / (a + 273), u: 'L', w: [v * (a + 273) / (b + 273), a ? Math.abs(v * b / a) : v * 2, v + (b - a) / 100], x: `V₂ = ${v} × ${b + 273}/${a + 273}. Use kelvin.` }; });
  k.calc(G, 'M', 18, r => { const n = r.step(0.1, 3, 0.05), T = r.step(273, 400, 1), V = r.step(2, 40, 1); return { q: `Find the pressure of ${n} mol of gas in ${V} L at ${T} K (R = 0.08206 L·atm/mol·K).`, a: n * 0.08206 * T / V, u: 'atm', w: [n * 8.314 * T / V, n * 0.08206 * (T - 273 || 1) / V, V / (n * 0.08206 * T)], x: `nRT/V = ${n} × 0.08206 × ${T} ÷ ${V}.` }; });
  k.calc(G, 'H', 16, r => { const g = r.pick([['O₂', 32.0], ['CO₂', 44.0], ['CH₄', 16.0], ['N₂', 28.0], ['SO₂', 64.1], ['C₃H₈', 44.1], ['Ar', 39.9], ['Cl₂', 70.9]]), P = r.step(0.8, 3, 0.1), T = r.step(273, 400, 1); return { q: `Find the density of ${g[0]} at ${P} atm and ${T} K.`, a: P * g[1] / (0.08206 * T), u: 'g/L', w: [g[1] / 22.4 * P * T / 273, 0.08206 * T / (P * g[1]), P * g[1] / (8.314 * T)], x: `PM/RT = ${P} × ${g[1]} ÷ (0.08206 × ${T}).` }; });
  k.calc(G, 'H', 14, r => { const w = r.pick([[20, 17.5], [22, 19.8], [23, 21.1], [25, 23.8], [27, 26.7], [30, 31.8]]), P = r.step(738, 768, 1), v = r.step(40, 480, 10); return { q: `${v} mL of hydrogen is collected over water at ${w[0]} °C and ${P} mmHg. Water vapor pressure is ${w[1]} mmHg. How many moles of hydrogen are there?`, a: (P - w[1]) / 760 * v / 1000 / (0.08206 * (w[0] + 273)), u: 'mol', w: [P / 760 * v / 1000 / (0.08206 * (w[0] + 273)) * 1.12, (P + w[1]) / 760 * v / 1000 / (0.08206 * (w[0] + 273)) * 1.2, (P - w[1]) / 760 * v / (0.08206 * (w[0] + 273))], x: `Dry pressure = ${P} − ${w[1]} = ${(P - w[1]).toFixed(1)} mmHg. Then n = PV/RT.` }; });
  k.calc(G, 'M', 14, r => { const a = r.step(0.5, 4, 0.5), b = r.step(0.5, 4, 0.5), P = r.step(1, 8, 0.5); return { q: `A tank at ${P} atm holds ${a} mol of N₂ and ${b} mol of O₂. Find the partial pressure of N₂.`, a: P * a / (a + b), u: 'atm', w: [P * b / (a + b) === P * a / (a + b) ? P : P * b / (a + b), P * a / b, P / a], x: `Mole fraction ${a}/${a + b} times ${P}.` }; });
  const gas = [['H₂', 2.016], ['He', 4.003], ['CH₄', 16.04], ['NH₃', 17.03], ['N₂', 28.02], ['O₂', 32.0], ['CO₂', 44.01], ['SO₂', 64.07], ['Cl₂', 70.9], ['SF₆', 146.1]];
  k.calc(T, 'M', 16, r => { const [a, b] = r.some(gas, 2).sort((x, y) => x[1] - y[1]); return { q: `How many times faster does ${a[0]} effuse than ${b[0]} at the same temperature?`, a: Math.sqrt(b[1] / a[1]), w: [b[1] / a[1], Math.sqrt(a[1] / b[1]), (b[1] / a[1]) ** 2], x: `√(${b[1]} ÷ ${a[1]}).` }; });
  k.calc(T, 'H', 14, r => { const g = r.pick(gas), T0 = r.step(250, 600, 10); return { q: `Find the root mean square speed of ${g[0]} (${g[1]} g/mol) at ${T0} K.`, a: Math.sqrt(3 * 8.314 * T0 / (g[1] / 1000)), u: 'm/s', w: [Math.sqrt(3 * 8.314 * T0 / g[1]), Math.sqrt(8.314 * T0 / (g[1] / 1000)), 3 * 8.314 * T0 / g[1]], x: `√(3 × 8.314 × ${T0} ÷ ${(g[1] / 1000).toFixed(5)}). Molar mass goes in kg.` }; });
  const cmp = [['H₂O', 18.02], ['CO₂', 44.01], ['NaCl', 58.44], ['CaCO₃', 100.09], ['NaOH', 40.0], ['H₂SO₄', 98.08], ['KMnO₄', 158.03], ['C₆H₁₂O₆', 180.16], ['NH₃', 17.03], ['Fe₂O₃', 159.69], ['CuSO₄', 159.61], ['KCl', 74.55]];
  k.calc(S, 'E', 18, r => { const c = r.pick(cmp), b = r.pick([0, 1]), g = r.step(2, 250, 1), n = r.step(0.05, 4, 0.05); return b ? { q: `How many moles are in ${g} g of ${c[0]} (${c[1]} g/mol)?`, a: g / c[1], u: 'mol', w: [g * c[1], c[1] / g, g / 22.4], x: `${g} ÷ ${c[1]}.` } : { q: `What is the mass of ${n} mol of ${c[0]} (${c[1]} g/mol)?`, a: n * c[1], u: 'g', w: [c[1] / n, n / c[1], n * 22.4], x: `${n} × ${c[1]}.` }; });
  const rx = [['2H₂ + O₂ → 2H₂O', 'H₂', 2.016, 2, 'H₂O', 18.02, 2], ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄', 16.04, 1, 'CO₂', 44.01, 1], ['N₂ + 3H₂ → 2NH₃', 'N₂', 28.02, 1, 'NH₃', 17.03, 2], ['CaCO₃ → CaO + CO₂', 'CaCO₃', 100.09, 1, 'CO₂', 44.01, 1], ['2KClO₃ → 2KCl + 3O₂', 'KClO₃', 122.55, 2, 'O₂', 32.0, 3], ['Zn + 2HCl → ZnCl₂ + H₂', 'Zn', 65.38, 1, 'H₂', 2.016, 1], ['4Fe + 3O₂ → 2Fe₂O₃', 'Fe', 55.85, 4, 'Fe₂O₃', 159.69, 2], ['2Mg + O₂ → 2MgO', 'Mg', 24.31, 2, 'MgO', 40.3, 2]];
  k.calc(S, 'M', 18, r => { const c = r.pick(rx), g = r.step(2, 90, 1); const v = g / c[2] * c[6] / c[3] * c[5]; return { q: `${c[0]}. How many grams of ${c[4]} come from ${g} g of ${c[1]} with plenty of everything else?`, a: v, u: 'g', w: [g / c[2] * c[5] * (c[6] === c[3] ? 2 : 1), g * c[6] / c[3], g / c[2] * c[3] / c[6] * c[5] * (c[6] === c[3] ? 3 : 1)], x: `${g} ÷ ${c[2]} × ${c[6]}/${c[3]} × ${c[5]}.` }; });
  k.calc(S, 'M', 14, r => { const t = r.step(10, 90, 1), a = +(t * r.step(0.4, 0.97, 0.01)).toFixed(1); return { q: `A reaction should give ${t} g but gives ${a} g. Find the percent yield.`, a: 100 * a / t, u: '%', w: [100 * t / a, 100 * (t - a) / t, t - a], x: `${a} ÷ ${t} × 100.` }; });
  k.calc(S, 'H', 14, r => { const c = r.pick([['CH₂O', 30.03, 'C₂H₄O₂', 2, 'C₆H₁₂O₆', 6, 'C₃H₆O₃', 3, 'C₄H₈O₄', 4], ['CH', 13.02, 'C₂H₂', 2, 'C₆H₆', 6, 'C₄H₄', 4, 'C₈H₈', 8], ['CH₂', 14.03, 'C₂H₄', 2, 'C₃H₆', 3, 'C₄H₈', 4, 'C₆H₁₂', 6], ['NO₂', 46.01, 'N₂O₄', 2, 'N₃O₆', 3, 'NO₂', 1, 'N₄O₈', 4]]); const i = r.pick([2, 4, 6, 8]); const M = c[1] * c[i + 1] + r.pick([0, 0.1, -0.1, 0.2]); return { q: `A compound has the empirical formula ${c[0]} and a molar mass of ${M.toFixed(1)} g/mol. What is its molecular formula?`, a: c[i], w: [2, 4, 6, 8].map(j => c[j]), x: `${M.toFixed(1)} ÷ ${c[1]} ≈ ${c[i + 1]}.`, mcq: true }; });
  k.calc(A, 'E', 18, r => { const c = r.pick(cmp.filter(z => !['H₂O', 'CO₂', 'CaCO₃', 'Fe₂O₃'].includes(z[0]))), g = r.step(2, 120, 1), v = r.pick([100, 250, 500, 750, 1000, 2000]); return { q: `${g} g of ${c[0]} (${c[1]} g/mol) is dissolved to make ${v} mL of solution. Find the molarity.`, a: g / c[1] / (v / 1000), u: 'M', w: [g / (v / 1000) / 10, g / c[1] * (v / 1000) * (v === 1000 ? 2 : 1), g / c[1] / v], x: `${g} ÷ ${c[1]} = ${(g / c[1]).toFixed(3)} mol, divided by ${v / 1000} L.` }; });
  k.calc(A, 'M', 16, r => { const m = r.pick([2, 3, 6, 12, 16, 18]), t = r.step(0.1, 1.5, 0.05), v = r.pick([100, 250, 500, 1000]); return { q: `How many mL of ${m} M stock do you need to make ${v} mL of ${t} M solution?`, a: t * v / m, u: 'mL', w: [m * v / t, m * t * 10, v - t * v / m], x: `V₁ = ${t} × ${v} ÷ ${m}.` }; });
  k.calc(A, 'M', 16, r => { const v = r.step(12, 45, 0.5), b = r.step(0.05, 0.5, 0.01), a = r.pick([10, 20, 25, 50]), d = r.pick([['HCl', 1], ['H₂SO₄', 2]]); return { q: `${a} mL of ${d[0]} needs ${v} mL of ${b} M NaOH to neutralize it. Find the acid's molarity.`, a: v * b / a / d[1], u: 'M', w: [v * b / a / (d[1] === 1 ? 2 : 1), a * b / v, v * b * a / 1000], x: `Moles of base = ${v} × ${b} mmol${d[1] === 2 ? ', and each acid gives two H⁺' : ''}.` }; });
};
