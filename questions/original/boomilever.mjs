export default k => {
  const R = '2027 Rules & Scoring', F = 'Forces & Statics', B = 'Buckling', W = 'Wood & Glue', D = 'Design & Building', T = 'Testing & Analysis';
  k.rules(R, `
E | How is a boomilever scored? | Load held divided by the mass of the structure | Mass divided by load ; Load minus mass ; Only the load held | It is called structural efficiency.
E | What is the most load that counts? | 15,000 g | 10,000 g ; 20,000 g ; 5,000 g
M | How far from the wall must the load hang? | 40 to 45 cm | 20 to 25 cm ; 30 to 35 cm ; 50 to 60 cm
M | How large is the Division B bonus? | 5,000 g | 2,500 g ; 7,500 g ; 10,000 g | It needs the full load and contact with the wall only above the 15 cm line.
M | How large is the Division C bonus? | 7,500 g | 5,000 g ; 2,500 g ; 15,000 g | It needs the full load and contact with the wall only above the 10 cm line.
H | Where may a Division B boomilever touch the wall? | Within 4.0 cm either side of the bolt | Anywhere below the bolt ; Only more than 4.0 cm from the bolt ; Within 10 cm of the bolt
H | Where may a Division C boomilever touch the wall? | Only more than 4.0 cm to either side of the bolt | Within 4.0 cm of the bolt ; Anywhere above the bolt ; Only at the bolt itself
M | What must a team hand in before testing? | An estimate of the load it will hold | A photo of the build ; A bill of materials ; Nothing`);
  k.terms(F, 'term', `
tension | a pull that stretches a member
compression | a push that shortens a member and may bend it
shear | forces sliding one part past another, as in a glue joint
torsion | twisting along the length
a cantilever | a beam held at one end only
a truss | straight members joined in triangles
the load path | the chain of parts that carries weight to the wall
a moment | force times distance from a pivot
static equilibrium | all forces and all moments add to zero
a zero-force member | one that carries nothing under a given load but may stop buckling
the method of joints | balancing forces at one connection at a time
the method of sections | cutting through a frame to solve a few members at once
stress | force divided by cross-section area
strain | change in length divided by original length
Young's modulus | stress divided by strain, a measure of stiffness
the yield point | where a material stops springing back`);
  k.terms(B, 'term', `
buckling | a slender strut bowing sideways and folding
Euler's formula | critical load equals π²EI over effective length squared
the second moment of area | how far material sits from the center, which sets bending stiffness
the slenderness ratio | effective length divided by radius of gyration
the effective length factor | the K that accounts for how the ends are held
lacing | thin cross pieces that cut the free length of a long strut
a crushing failure | short, thick wood squashing before it bends
local buckling | a thin wall wrinkling while the whole piece stays straight`);
  k.table(B, { 'K value': { ask: n => `What is the ideal effective length factor for a column ${n}?`, back: v => `Which end condition has K = ${v}?`, dBack: 'H', d: 'M' } }, `
pinned at both ends | 1.0
fixed at both ends | 0.5
fixed at one end and free at the other | 2.0
fixed at one end and pinned at the other | 0.7`);
  k.terms(W, 'material or term', `
balsa | the lightest common building wood, often 100 to 200 kg/m³
basswood | a denser, stronger wood for short, heavily loaded parts
A-grain balsa | flexible sheets with long, even grain lines
C-grain balsa | stiff, speckled quarter-sawn sheets that resist bending
CA glue | sets in seconds and is strong but brittle
wood glue | slow to dry and tougher than the instant kind
a lap joint | two pieces overlapped and glued face to face
a butt joint | an end glued flat against another piece, usually the weakest
a gusset | a thin plate glued over a joint to spread force
anisotropy | having different strength along the grain than across it
moisture content | water in wood, which adds mass and lowers stiffness`);
  k.lines(D, `
E | With the load below the far end, which members are in tension? | The upper ones | The lower ones ; All of them ; None of them | The lower ones push back toward the wall in compression.
E | Which way should the grain run? | Along the length of the member | Across the member ; At 45° ; It does not matter | Wood is many times stronger along the grain.
M | Why build on a full-size drawing? | Every joint lands where it was designed and both sides match.
M | Does extra glue make a joint stronger? | No, it only adds mass | Yes, always ; Yes, up to twice the wood ; Only with balsa | Strength comes from close-fitting surfaces fully wetted with glue.
M | Which helps a strut more, doubling its width or doubling its depth in the bending direction? | Doubling the depth, because stiffness goes with depth cubed | Doubling the width ; They help equally ; Neither helps | I = bh³/12.
M | Why does a taller connection at the wall lower the force in the members? | The angle is steeper, so less force is needed for the same upward part.
H | Two designs hold 15,000 g. One weighs 9 g and the other 12 g. How much better is the first? | One third better: 1,667 against 1,250.
M | Why make tension members thinner than compression members? | Pulled wood does not buckle, so it needs only enough area for stress | Tension is always smaller ; Thin wood looks better ; Compression members are shorter | Compression members need stiffness as well.`);
  k.lines(T, `
E | Why test some builds until they break? | Only the break shows which part to change.
M | A lower strut bowed, then folded. What do you change first? | Add lacing or depth to that strut | Thicken the top members ; Use more glue everywhere ; Lower the wall height | Its free length was too long for the load.
M | A glue joint pulled apart with clean wood on both faces. What went wrong? | The glue never wetted the wood or the fit had gaps.
M | It holds the full load every time. What next? | Remove mass where members are far from failing.
M | What five things belong in a test log? | Build number, mass, load at failure, where it failed and how it failed.
H | Two copies of one design fail at 11 kg and 15 kg. What does that tell you? | Building or wood varies too much, so sort wood by density and use a jig before changing the design.`);
  k.calc(R, 'E', 24, r => { const L = r.step(4000, 15000, 100), m = r.step(6, 24, 0.1); return { q: `A boomilever with a mass of ${m} g holds ${L.toLocaleString('en-US')} g. What is its score without a bonus?`, a: L / m, w: [L * m / 1000, m / L * 1e4, L / m / 9.81], x: `${L} ÷ ${m}.`, sig: 4 }; });
  k.calc(R, 'M', 18, r => { const m = r.step(7, 24, 0.1), b = r.pick([['B', 5000], ['C', 7500]]); return { q: `A Division ${b[0]} boomilever of ${m} g holds the full 15,000 g and earns the bonus. What is its score?`, a: (15000 + b[1]) / m, w: [15000 / m, (15000 + (b[1] === 5000 ? 7500 : 5000)) / m, 15000 / m + b[1]], x: `(15,000 + ${b[1]}) ÷ ${m}.`, sig: 4 }; });
  k.calc(F, 'M', 24, r => { const W0 = r.step(20, 150, 5), L = r.step(40, 45, 1), h = r.step(10, 25, 1), b = r.pick([0, 1]); return b ? { q: `A load of ${W0} N hangs ${L} cm from the wall. The connection is ${h} cm tall. Find the tension in a level top member.`, a: W0 * L / h, u: 'N', w: [W0 * h / L, W0 * Math.hypot(L, h) / h, W0 * L / 100], x: `T = WL ÷ h = ${W0} × ${L} ÷ ${h}.` } : { q: `A load of ${W0} N hangs ${L} cm from the wall on a frame ${h} cm tall. Find the compression in the sloping lower member.`, a: W0 * Math.hypot(L, h) / h, u: 'N', w: [W0 * L / h * 0.8, W0 * h / Math.hypot(L, h), W0 * Math.hypot(L, h) / L], x: `C = W ÷ sin θ, with tan θ = ${h}/${L}.` }; });
  k.calc(F, 'M', 18, r => { const f = r.step(50, 600, 10), a = r.pick([2, 3, 4, 5, 6]), b = r.pick([2, 3, 4, 5, 6]); return { q: `A ${a} mm by ${b} mm member carries ${f} N of tension. Find the stress.`, a: f / (a * b), u: 'MPa', w: [f * a * b / 1000, f / (a + b), f / (2 * (a + b))], x: `${f} N ÷ ${a * b} mm². One N/mm² is 1 MPa.` }; });
  k.calc(F, 'E', 14, r => { const f = r.step(20, 150, 5), d = r.step(0.1, 0.45, 0.05); return { q: `What moment does a ${f} N load make about the wall when it hangs ${d} m out?`, a: f * d, u: 'N·m', w: [f / d, f * d * d, d / f], x: `${f} × ${d}.` }; });
  k.calc(B, 'M', 18, r => { const b = r.step(2, 8, 0.5), h = r.step(2, 10, 0.5); return b === h ? null : { q: `A strut is ${b} mm wide and ${h} mm deep. Find its second moment of area for bending in the deep direction.`, a: b * h ** 3 / 12, u: 'mm⁴', w: [h * b ** 3 / 12, b * h ** 2 / 6, b * h ** 3], x: `bh³ ÷ 12 = ${b} × ${h}³ ÷ 12.` }; });
  k.calc(B, 'H', 22, r => { const E = r.pick([2, 3, 4, 5]), s = r.step(3, 7, 0.5), L = r.step(40, 300, 10); const I = s ** 4 / 12; return { q: `A square strut ${s} mm on a side is ${L} mm long with pinned ends and E = ${E} GPa. Find its buckling load.`, a: Math.PI ** 2 * E * 1000 * I / L ** 2, u: 'N', w: [Math.PI * E * 1000 * I / L ** 2, Math.PI ** 2 * E * 1000 * I / L / 100, 4 * Math.PI ** 2 * E * 1000 * I / L ** 2], x: `I = ${s}⁴ ÷ 12 = ${I.toFixed(1)} mm⁴. P = π²EI ÷ L².` }; });
  k.calc(B, 'M', 14, r => { const n = r.pick([2, 3, 4, 5]), P = r.step(10, 90, 5); return { q: `A long strut buckles at ${P} N. Lacing divides it into ${n} equal parts. What load should each part now take before buckling?`, a: P * n * n, u: 'N', w: [P * n, P * n ** 3, P / n], x: `Load goes with 1 ÷ length², so ${n}² = ${n * n} times more.` }; });
  k.calc(W, 'E', 20, r => { const m = r.step(0.8, 6, 0.1), a = r.pick([3, 4, 5, 6]), b = r.pick([3, 4, 5, 6, 8, 10]), L = r.pick([300, 450, 600, 900]); return { q: `A stick ${a} mm by ${b} mm by ${L} mm has a mass of ${m} g. Find its density.`, a: m / (a * b * L) * 1e6, u: 'kg/m³', w: [m / (a * b * L) * 1e3, a * b * L / m / 10, m * a * b * L / 1e3], x: `${m} g ÷ ${(a * b * L / 1000).toFixed(2)} cm³, times 1,000.` }; });
  k.calc(T, 'M', 14, r => { const p = r.step(8000, 15000, 100), a = r.step(6000, 15000, 100); return Math.abs(p - a) < 200 ? null : { q: `A team estimates its boomilever will hold ${p.toLocaleString('en-US')} g. It holds ${a.toLocaleString('en-US')} g. What is the percent error of the estimate?`, a: 100 * Math.abs(p - a) / a, u: '%', w: [100 * a / p, 100 * Math.abs(p - a) / (p + a), 100 * p / a], x: `|${p} − ${a}| ÷ ${a} × 100.` }; });
};
