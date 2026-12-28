export default k => {
  const R = '2027 Rules & Scoring', D = 'Reading Drawings', S = 'Sketching', F = 'Features', V = 'Volume & Mass', A = 'Assemblies & Mates', C = 'Center of Mass', W = 'Strategy';
  k.rules(R, `
E | Which program is used in the event? | Onshape | SolidWorks ; AutoCAD ; Blender | It runs in a browser.
E | How is each part scored? | By how close its volume is to the right volume | By how fast it is drawn ; By its color ; By the number of features
M | How many points does a 5% volume error cost? | 5 points | 1 point ; 10 points ; 25 points
E | How is the assembly scored? | By the x, y and z of its center of mass | By its total volume ; By its render ; By the number of mates
H | What does a 3% error on one axis of the center of mass cost? | 1 point | 3 points ; 5 points ; 10 points
M | What breaks a tie? | The lower modeling time | The higher part count ; The better render ; A coin toss
E | May you bring notes? | No | Yes, one page ; Yes, a binder ; Yes, on a laptop
M | What must a team send in before the event? | Both partners' Onshape account emails | A finished model ; A parts list ; A written test
M | How many parts are modeled at Regionals? | 3 to 6 | 1 to 2 ; 8 to 12 ; 15 to 20`);
  k.table(D, { 'meaning': { ask: n => `On a drawing, what does ${n} mean?`, back: v => `How does a drawing show this: ${v}?`, dBack: 'M' } }, `
a thin dashed line | an edge hidden behind the surface
a line of long and short dashes | a center line or axis
thin slanted lines on a face | solid material cut by a section
Ø10 | a circle 10 across
R5 | an arc with a 5 radius
4× Ø6 | four holes, each 6 across
THRU | the hole goes all the way through
TYP | the size is the same on similar features
(25) | a reference size, given only for information
2 × 45° | an edge cut flat, 2 along each side
M6 × 1 | a metric thread 6 across with a 1 mm pitch
SR8 | a ball-shaped surface with an 8 radius
□20 | a square 20 on a side
↧12 | a depth of 12
±0.1 | how far the size may be off either way
SCALE 1:2 | the print is half the real size
SCALE 2:1 | the print is twice the real size`);
  k.terms(D, 'term', `
third-angle projection | the top view sits above the front view
first-angle projection | the top view sits below the front view
an isometric view | a picture showing three faces with axes 120° apart
a section view | the part as if sliced open
a detail view | a small area drawn larger
an auxiliary view | a look straight at a slanted face
an exploded view | parts pulled apart along the lines they fit together
the title block | the corner box with units, material and scale
a datum | the face or line that other sizes are measured from
a tolerance | the allowed range of a size
the bill of materials | a table of every part and how many are needed
a counterbore | a wider, flat-bottomed opening at the top of a hole
a countersink | a cone-shaped opening at the top of a hole
a spotface | a shallow, flat circle cut so a bolt head sits level`);
  k.terms(S, 'sketch rule or term', `
coincident | two points, or a point and a line, touch
concentric | circles share one middle point
tangent | a line and a curve meet smoothly at one spot
parallel | lines never meet
perpendicular | lines meet at 90°
equal | two lines or circles have the same size
symmetric | two shapes mirror across a line
collinear | two segments lie on the same straight line
a fully defined sketch | every line is black and nothing can move
an over-defined sketch | rules conflict, and lines turn red
construction geometry | dashed helper lines that make no solid
a closed profile | a loop with no gaps, which can be turned solid
an origin | the point where x, y and z are all zero`);
  k.terms(F, 'feature', `
Extrude | pushes a profile straight out to add or remove material
Revolve | spins a profile around an axis
Sweep | moves a profile along a path
Loft | blends one profile into another
Shell | hollows a solid to a set wall thickness
Fillet | rounds an edge
Chamfer | cuts a flat slope on an edge
Linear pattern | repeats a feature in a row
Circular pattern | repeats a feature around an axis
Mirror | copies a feature across a plane
Draft | tilts faces slightly so a part slips out of a mold
Rib | adds a thin support wall from an open line
Hole | makes a standard drilled, stepped or cone-topped opening
Boolean | joins, subtracts or intersects solids
the feature list | the ordered history of steps that build a part`);
  k.table(A, { 'motion allowed': { ask: n => `What motion does a ${n} mate allow?`, back: v => `Which mate allows this: ${v}?` }, 'example': { ask: n => `What is an example of a ${n} mate?`, back: v => `Which mate suits ${v}?` } }, `
fastened | none | a plate bolted to a frame
revolute | turning about one axis | a door hinge
slider | sliding along one line | a drawer
cylindrical | turning about and sliding along the same axis | a loose pin in a hole
planar | sliding across a flat face and turning on it | a book on a table
ball | turning in every direction about a point | a shoulder joint`);
  k.terms(A, 'term', `
a mate connector | a small set of axes on a part that joins to another
grounding | fixing the base part so it cannot move
degrees of freedom | the six ways a loose body can move
interference | two parts taking up the same space
an instance | one placed copy of a part
a subassembly | a group of joined parts used as one
in-context editing | changing a part while seeing the parts around it`);
  k.lines(W, `
E | You are running out of time and one part is not started. What do you do? | Model a rough block of about the right volume | Leave it blank ; Start the assembly over ; Add fillets to another part | Any close volume earns most of the points.
E | Which features should you add last? | Fillets and chamfers | Base extrudes ; Main holes ; The first sketch | They break easily if earlier steps change.
E | Where do you check a part's volume? | Mass properties | The render menu ; The title block ; The sketch toolbar
M | A cylinder's volume comes out four times too large. What went wrong? | The diameter was typed as a radius | The height was doubled ; The units are inches ; The sketch was open | Doubling the radius makes the area four times larger.
M | A cylinder's volume comes out four times too small. What went wrong? | The radius was typed as a diameter | The height was cut in half ; The part was mirrored ; A hole was missed
M | Your volume is about 16,387 times too large. What went wrong? | The sizes were typed as inches, not millimeters | The part was copied ; The density is wrong ; The hole is missing | 25.4³ is about 16,387.
M | How do two partners split the work best? | Each models different parts, then one builds the assembly while the other checks volumes.
M | Why never measure a drawing with a ruler? | Prints are often scaled, so the written sizes are the only ones to trust.
H | An axis of the center of mass has a correct value of 0.50 mm. Why is it risky? | The error is a percentage, so being off by 0.05 mm is already 10%.
E | What do you do first in an assembly? | Fix the base part so it cannot move | Add every screw ; Color the parts ; Mate the smallest part`);
  const f3 = v => v.toLocaleString('en-US', { maximumFractionDigits: 0 });
  const vol = v => `${f3(v)} mm³`;
  k.calc(V, 'E', 26, r => { const a = r.step(10, 90, 5), b = r.step(10, 60, 5), c = r.step(4, 40, 2); return { q: `Find the volume of a block ${a} × ${b} × ${c} mm.`, a: vol(a * b * c), w: [2 * (a * b + b * c + a * c), a * b * c / 2, a * b * c / 3].map(vol), x: `${a} × ${b} × ${c}.` }; });
  k.calc(V, 'E', 26, r => { const d = r.step(6, 60, 2), h = r.step(5, 80, 5); return { q: `Find the volume of a cylinder Ø${d} and ${h} mm tall.`, a: vol(Math.PI * d * d / 4 * h), w: [Math.PI * d * d * h, Math.PI * d * h, d * d * h].map(vol), x: `π × ${d / 2}² × ${h}.` }; });
  k.calc(V, 'M', 28, r => { const a = r.step(30, 90, 5), b = r.step(30, 70, 5), t = r.step(4, 20, 2), n = r.int(1, 6), d = r.step(4, 10, 1); const h = n * Math.PI * d * d / 4 * t; return n * d * d > a * b / 3 ? null : { q: `A plate is ${a} × ${b} × ${t} mm with ${n === 1 ? `one Ø${d} THRU hole` : `${n}× Ø${d} THRU holes`}. Find its volume.`, a: vol(a * b * t - h), w: [a * b * t - 4 * h, a * b * t, a * b * t + h].map(vol), x: `${vol(a * b * t)} minus ${vol(h)} of holes.` }; });
  k.calc(V, 'M', 24, r => { const D0 = r.step(20, 80, 2), d = r.step(6, D0 - 6, 2), h = r.step(5, 60, 5); return { q: `A tube has an outside diameter of ${D0} mm, an inside diameter of ${d} mm and a length of ${h} mm. Find its volume.`, a: vol(Math.PI / 4 * (D0 * D0 - d * d) * h), w: [Math.PI / 4 * (D0 - d) ** 2 * h, Math.PI * (D0 * D0 - d * d) * h, Math.PI / 4 * D0 * D0 * h].map(vol), x: `π/4 × (${D0}² − ${d}²) × ${h}.` }; });
  k.calc(V, 'M', 20, r => { const a = r.step(20, 80, 5), b = r.step(20, 60, 5), t = r.step(4, 12, 1), L0 = r.step(20, 90, 5); return { q: `An L bracket has legs ${a} mm and ${b} mm long (both outside sizes), is ${t} mm thick and ${L0} mm wide. Find its volume.`, a: vol((a + b - t) * t * L0), w: [(a + b) * t * L0, a * b * t, (a + b - 2 * t) * t * L0].map(vol), x: `(${a} + ${b} − ${t}) × ${t} × ${L0}. The corner is counted once.` }; });
  k.calc(V, 'H', 22, r => { const a = r.step(30, 90, 5), b = r.step(30, 70, 5), c = r.step(20, 50, 5), t = r.int(2, 5); return { q: `A solid block ${a} × ${b} × ${c} mm is shelled to ${t} mm walls with the top face open. Find the volume of material.`, a: vol(a * b * c - (a - 2 * t) * (b - 2 * t) * (c - t)), w: [a * b * c - (a - 2 * t) * (b - 2 * t) * (c - 2 * t), a * b * c - (a - t) * (b - t) * (c - t), (a - 2 * t) * (b - 2 * t) * (c - t)].map(vol), x: `Subtract a pocket of ${a - 2 * t} × ${b - 2 * t} × ${c - t}.` }; });
  k.calc(V, 'H', 20, r => { const d = r.step(5, 9, 1), D0 = d + r.step(4, 8, 1), t = r.step(12, 30, 2), e = r.int(3, 8), s = r.step(30, 60, 5); const h = Math.PI / 4 * (d * d * t + (D0 * D0 - d * d) * e); return { q: `A ${s} × ${s} × ${t} mm block has one Ø${d} THRU hole with a Ø${D0} counterbore ${e} mm deep. Find its volume.`, a: vol(s * s * t - h), w: [s * s * t - Math.PI / 4 * (d * d * t + D0 * D0 * e), s * s * t - Math.PI / 4 * d * d * t, s * s * t - 4 * h].map(vol), x: `Remove the hole, then only the extra ring of the counterbore.` }; });
  const mat = [['aluminum', 2.7], ['steel', 7.85], ['brass', 8.5], ['ABS plastic', 1.05], ['PLA', 1.24], ['titanium', 4.5], ['copper', 8.96]];
  k.calc(V, 'M', 24, r => { const m = r.pick(mat), v = r.step(2000, 90000, 500); return { q: `A part of ${v.toLocaleString('en-US')} mm³ is made of ${m[0]} (${m[1]} g/cm³). What is its mass?`, a: v / 1000 * m[1], u: 'g', w: [v * m[1], v / 1000 / m[1], v / 100 * m[1]], x: `${v / 1000} cm³ × ${m[1]}.` }; });
  k.calc(D, 'E', 18, r => { const i = r.pick([0.125, 0.25, 0.375, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 6]), b = r.pick([0, 1]); return b ? { q: `Convert ${i} in to millimeters.`, a: `${+(i * 25.4).toFixed(3)} mm`, w: [i / 25.4, i * 2.54, i * 254, i * 12].map(v => `${+v.toFixed(3)} mm`), x: `${i} × 25.4.` } : { q: `Convert ${+(i * 25.4).toFixed(3)} mm to inches.`, a: `${i} in`, w: [i * 10, i / 2, i * 2.54 * 2.54, i * 2].map(v => `${+v.toFixed(3)} in`), x: 'Divide by 25.4.' }; });
  k.calc(R, 'M', 18, r => { const c = r.step(5000, 80000, 500), e = r.pick([-12, -9, -6, -4, -3, -2, 2, 3, 5, 7, 8, 11]); const v = c * (1 + e / 100); return { q: `The correct volume is ${vol(c)}. Your part is ${vol(v)}. What is the percent error?`, a: `${Math.abs(e)}%`, w: [`${Math.abs(e) * 2}%`, `${(Math.abs(e) / 10).toFixed(1)}%`, `${100 - Math.abs(e)}%`, `${Math.abs(e) + 4}%`], x: `|${f3(v)} − ${f3(c)}| ÷ ${f3(c)} × 100.` }; });
  k.calc(C, 'M', 26, r => { const m = r.step(10, 300, 10), n = r.step(10, 300, 10), x = r.step(0, 40, 2), y = r.step(42, 120, 2); return m === n ? null : { q: `A ${m} g part has its center at x = ${x} mm. A ${n} g part has its center at x = ${y} mm. Find x for the assembly's center of mass.`, a: (m * x + n * y) / (m + n), u: 'mm', w: [(x + y) / 2, (n * x + m * y) / (m + n), (m * x + n * y) / 100], x: `(${m} × ${x} + ${n} × ${y}) ÷ ${m + n}.` }; });
  k.calc(C, 'H', 22, r => { const a = r.pick(mat), b = r.pick(mat.filter(z => z !== a)), v = r.step(4, 40, 2), w = r.step(4, 40, 2), x = r.step(0, 20, 2), y = r.step(30, 90, 5); const m = v * a[1], n = w * b[1]; return { q: `Part 1 is ${v} cm³ of ${a[0]} (${a[1]} g/cm³) centered at z = ${x} mm. Part 2 is ${w} cm³ of ${b[0]} (${b[1]} g/cm³) centered at z = ${y} mm. Find z for the center of mass.`, a: (m * x + n * y) / (m + n), u: 'mm', w: [(v * x + w * y) / (v + w), (x + y) / 2, (n * x + m * y) / (m + n)], x: `Masses are ${m.toFixed(1)} g and ${n.toFixed(1)} g. Weight by mass, not volume.` }; });
  k.calc(C, 'H', 18, r => { const a = r.step(40, 100, 10), b = r.step(30, 60, 10), s = r.step(10, 20, 5), x = r.step(s, a - s, 5); const A0 = a * b, h = s * s; return x === a / 2 ? null : { q: `A flat plate ${a} mm long and ${b} mm wide has a ${s} mm square hole centered ${x} mm from its left edge. How far from the left edge is the plate's center of mass?`, a: (A0 * a / 2 - h * x) / (A0 - h), u: 'mm', sig: 4, w: [a / 2, (A0 * a / 2 + h * x) / (A0 + h), (a / 2 + x) / 2 * 1.12], x: `(${A0} × ${a / 2} − ${h} × ${x}) ÷ ${A0 - h}. Treat the hole as negative area.` }; });
};
