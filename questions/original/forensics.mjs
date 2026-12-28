export default k => {
  const Q = 'Qualitative Analysis', P = 'Polymers', H = 'Hairs & Fibers', C = 'Chromatography & Spectra', F = 'Fingerprints', D = 'DNA', B = 'Blood', G = 'Glass, Soil & Trace Evidence', A = 'Crime Scene Analysis';
  k.table(Q, { 'telling result': { ask: n => `What result points to ${n}?`, back: v => `Which unknown powder gives this result: ${v}?` } }, `
sodium acetate | smells of vinegar when acid is added, and gives a yellow flame
sodium chloride | small cubes, neutral solution and a steady yellow flame
sodium hydrogen carbonate | fizzes with HCl, dissolves and gives a pH near 8
sodium carbonate | fizzes with HCl, dissolves and gives a pH near 11
lithium chloride | crimson flame and a solution that warms as it dissolves
potassium chloride | lilac flame, seen through cobalt glass
calcium nitrate | orange-red flame, very soluble and draws water from the air
calcium sulfate | barely dissolves and does not fizz with HCl
calcium carbonate | fizzes with HCl but does not dissolve in water
cornstarch | turns blue-black with iodine
glucose | turns Benedict's reagent orange when heated
sucrose | dissolves with no conductivity and no change in Benedict's reagent
magnesium sulfate | dissolves, and forms a white solid with NaOH that stays in excess
boric acid | soft flakes with a green flame
ammonium chloride | cools water as it dissolves and smells of ammonia with NaOH`);
  k.table(Q, { 'flame color': { ask: n => `What flame color does ${n} give?`, back: v => `Which ion gives a ${v} flame?`, d: 'E' } }, `
sodium | strong yellow
potassium | lilac
lithium | crimson
calcium | orange-red
copper(II) | blue-green
barium | pale apple-green
strontium | bright scarlet`);
  k.table(P, { 'density in g/cm³': { ask: n => `What is the density of ${n} in g/cm³?`, d: 'H' }, 'best clue': { ask: n => `What helps identify ${n}?`, back: v => `Which plastic is this: ${v}?` } }, `
PETE | 1.38 to 1.39 | clear drink bottles, recycling code 1
HDPE | 0.95 to 0.97 | cloudy milk jugs that float on water, code 2
PVC | 1.20 to 1.35 | green flame with a hot copper wire, code 3
LDPE | 0.92 to 0.94 | soft bags that float on water, code 4
PP | 0.90 to 0.91 | floats on water and even on 46% isopropyl alcohol mixes that sink LDPE, code 5
PS | 1.05 to 1.07 | sinks in water, floats in 10% salt water and dissolves in acetone, code 6
PC | 1.20 to 1.22 | very tough and clear, used in safety goggles, code 7
PMMA | 1.16 to 1.20 | clear acrylic that burns with a sweet, fruity smell`);
  k.table(H, { 'how to know it': { ask: n => `How do you recognize ${n}?`, back: v => `Which fiber or hair is this: ${v}?` }, 'burn test': { ask: n => `What happens to ${n} in a flame?`, d: 'H' } }, `
cotton | flat, twisted ribbon under a microscope | burns fast, smells like paper and leaves soft gray ash
wool | overlapping scales on a curly fiber | curls away, smells like burnt hair and puts itself out
silk | smooth, shiny and triangular in cross section | curls, smells like burnt hair and leaves a crushable black bead
linen | straight with nodes like bamboo | burns with a paper smell and glows after
nylon | smooth, even synthetic rod | melts, smells like celery and leaves a hard tan bead
polyester | even rod, often with a round cross section | melts with sweet, black smoke and leaves a hard dark bead
spandex | thick fiber that stretches several times its length | melts and burns without shrinking away first
human hair | thin or broken medulla under a third of the shaft width | singes with a sulfur smell
dog hair | medulla about half the shaft or more | singes with a sulfur smell
cat hair | medulla like a string of beads and spiny scales | singes with a sulfur smell`);
  k.terms(H, 'part or pattern', `
the cuticle | the outer layer of overlapping scales on a hair
the cortex | the thick middle layer that holds pigment
the medulla | the central core of a hair, which can be continuous, broken or absent
the medullary index | core width divided by whole hair width
imbricate scales | flat, overlapping plates typical of people
coronal scales | crown-like rings found on small rodents
spinous scales | petal-like points found on cats
the anagen stage | the active growing part of the hair cycle
the telogen stage | the resting part, when hair falls out by itself`);
  k.terms(C, 'method or term', `
paper chromatography | separates dyes as a solvent climbs by capillary action
thin-layer chromatography | uses a plate coated with silica gel
gas chromatography | separates vapors by how long they take to pass through a heated column
mass spectrometry | breaks molecules into charged pieces and sorts them by mass
infrared spectroscopy | shows functional groups by which vibrations absorb light
the stationary phase | the paper or coating that stays put
the mobile phase | the solvent or gas that moves
the Rf value | distance moved by a spot divided by distance moved by the solvent
the molecular ion peak | the peak at the mass of the unbroken molecule
the base peak | the tallest peak, set to 100%
retention time | how long a compound takes to leave a column`);
  k.table(C, { 'infrared range': { ask: n => `Where does ${n} absorb in an infrared spectrum?`, d: 'H', back: v => `Which bond absorbs at ${v}?`, dBack: 'H' } }, `
an alcohol O-H | a broad band at 3200 to 3550 cm⁻¹
a carbonyl C=O | a strong, sharp band near 1700 cm⁻¹
a nitrile C≡N | a sharp band near 2250 cm⁻¹
an alkane C-H | bands just below 3000 cm⁻¹
a carbon-carbon double bond | a medium band near 1650 cm⁻¹`);
  k.terms(F, 'term', `
a loop | ridges enter and leave on the same side, in about 60 to 65% of prints
a whorl | circles or spirals with at least two deltas, in about 30 to 35%
an arch | ridges rise and leave on the other side, with no delta, in about 5%
a tented arch | a sharp spike in the middle of a plain rise
a delta | the triangle where ridge lines part
minutiae | small details such as ridge endings and splits
a latent print | hidden until it is developed with powder or chemicals
a patent print | visible because it was left in blood, paint or dirt
a plastic print | pressed into something soft such as wax
ninhydrin | reacts with amino acids and turns prints on paper purple
cyanoacrylate fuming | superglue vapor builds white ridges on smooth surfaces
iodine fuming | makes brown prints that soon fade
silver nitrate | reacts with salt in sweat and darkens in light
AFIS | the computer system that searches stored prints`);
  k.terms(D, 'term', `
PCR | copies a small DNA sample millions of times
gel electrophoresis | sorts DNA fragments by size with an electric field
short tandem repeats | short sequences repeated a different number of times in each person
mitochondrial DNA | passed on by the mother and useful for old bones or shed hair
Y-chromosome testing | follows male relatives and picks male DNA out of a mixture
CODIS | the FBI database of DNA profiles
a restriction enzyme | cuts DNA at a certain sequence
the electropherogram | a chart of colored peaks showing the alleles found`);
  k.table(B, { 'what it shows': { ask: n => `What does ${n} show at a scene?`, back: v => `Which blood pattern or test shows this: ${v}?` } }, `
a round drop | blood fell straight down
an elongated drop with a tail | the direction the blood was traveling
a void | something blocked the spray and was later moved
cast-off | an arc of drops thrown from a swinging object
a transfer pattern | a bloody object touched a clean surface
high-velocity spatter | drops under 1 mm, as from a gunshot
medium-velocity spatter | drops of 1 to 4 mm, as from a beating
an arterial spurt | waves of blood pushed out by a beating heart
luminol | a blue glow where blood was cleaned up
the Kastle-Meyer test | a pink color that suggests blood is present`);
  k.lines(G, `
E | In layered glass cracks, how do you tell which hole came second? | Its cracks stop where they meet the cracks of the first hole.
M | A bullet hole in glass is wider on one side. What does the wide side mean? | It is where the bullet left | It is where the bullet entered ; The glass was hot ; Two bullets passed | The glass breaks out in a cone.
M | Which liquid test matches glass by the way it bends light? | Immersion in oil and watching the Becke line vanish | The flame test ; Benedict's test ; The ninhydrin test | When the refractive indexes match, the edge disappears.
M | What is the difference between class and individual evidence? | Class evidence fits a group of sources. Individual evidence points to one source.
E | Which of these is individual evidence? | A fingerprint | A shoe brand ; A cotton fiber ; Blood type A | Only one person can leave it.
E | Who said that every contact leaves a trace? | Edmond Locard | Alphonse Bertillon ; Francis Galton ; Alec Jeffreys | This is called the exchange principle.
M | Who developed DNA fingerprinting in 1984? | Alec Jeffreys | Kary Mullis ; Rosalind Franklin ; Edmond Locard | It was first used in a case in England in 1986.
H | Which settles first in a jar of shaken soil and water, and why? | Sand, because its grains are largest. Silt settles next and clay last.`);
  k.lines(A, `
M | What makes a written analysis score well? | It names the suspect, links each piece of evidence to a person, explains what does not fit, and says why the others are ruled out.
E | What should you do before touching any evidence? | Photograph and record it | Wash it ; Move it to one pile ; Test it with acid | Its position is evidence too.
M | What is the chain of custody? | A written record of everyone who handled the evidence and when.
H | A white powder fizzes with HCl, dissolves in water and gives pH 8. A second fizzes, dissolves and gives pH 11. Name both. | Sodium hydrogen carbonate, then sodium carbonate | Sodium carbonate, then calcium carbonate ; Calcium carbonate, then sodium acetate ; Sodium chloride, then sodium carbonate | Carbonate is a much stronger base than hydrogen carbonate.
H | A white powder does not dissolve, does not fizz and turns iodine blue-black. What is it? | Cornstarch | Calcium carbonate ; Calcium sulfate ; Sucrose | Iodine slips into the coils of starch.`);
  k.calc(C, 'E', 20, r => { const s = r.step(5, 14, 0.1), d = +(s * r.step(0.1, 0.95, 0.01)).toFixed(1); return { q: `A dye moved ${d} cm while the solvent moved ${s} cm. Find its Rf value.`, a: d / s, w: [s / d, s - d, d / (s + d)], x: `${d} ÷ ${s}.`, sig: 2 }; });
  k.calc(B, 'M', 20, r => { const l = r.step(6, 24, 0.5), w = +(l * r.step(0.2, 0.96, 0.02)).toFixed(1); const a = Math.asin(w / l) * 180 / Math.PI; return { q: `A blood drop is ${w} mm wide and ${l} mm long. At what angle did it hit the surface?`, a: `${a.toFixed(0)}°`, w: [Math.acos(w / l) * 180 / Math.PI, Math.atan(w / l) * 180 / Math.PI, w / l * 100].map(v => `${v.toFixed(0)}°`), x: `sin θ = width ÷ length = ${(w / l).toFixed(2)}.` }; });
  k.calc(B, 'H', 12, r => { const d = r.step(20, 200, 5), a = r.int(12, 75); return { q: `A stain is ${d} cm from the point where the paths meet, with an impact angle of ${a}°. How high was the source?`, a: d * Math.tan(a * Math.PI / 180), u: 'cm', w: [d * Math.sin(a * Math.PI / 180), d / Math.tan(a * Math.PI / 180), d * Math.cos(a * Math.PI / 180)], x: `height = distance × tan(${a}°).` }; });
  k.calc(P, 'M', 16, r => { const m = r.step(2, 30, 0.5), t = r.pick([['PP', 0.905], ['LDPE', 0.93], ['HDPE', 0.96], ['PS', 1.06], ['PMMA', 1.18], ['PETE', 1.385]]); const v = +(m / t[1]).toFixed(2); return { q: `A plastic piece has a mass of ${m} g and pushes aside ${v} mL of liquid. Its density best matches which plastic?`, a: t[0], w: ['PP', 'HDPE', 'PS', 'PMMA', 'PETE'].filter(z => z !== t[0]).slice(r.int(0, 1)), x: `${m} ÷ ${v} = ${(m / v).toFixed(3)} g/cm³.`, mcq: true }; });
  k.calc(H, 'M', 14, r => { const t = r.step(50, 110, 5), m = r.step(5, t * 0.8, 1); const i = m / t; return Math.abs(i - 0.33) < 0.04 ? null : { q: `A hair is ${t} µm wide and its medulla is ${m} µm wide. Find the medullary index. Is it more likely human or animal?`, a: `${i.toFixed(2)}, ${i < 0.33 ? 'human' : 'animal'}`, w: [`${i.toFixed(2)}, ${i < 0.33 ? 'animal' : 'human'}`, `${(1 / i).toFixed(2)}, animal`, `${(1 - i).toFixed(2)}, ${1 - i < 0.33 ? 'human' : 'animal'}`], x: `${m} ÷ ${t}. People are usually below about 0.33.` }; });
  k.calc(G, 'M', 14, r => { const m = r.step(5, 60, 0.5), d = r.pick([2.2, 2.4, 2.5, 2.53, 2.6, 3.0, 3.2, 4.0]), a = r.step(20, 50, 1); const b = +(a + m / d).toFixed(1); return { q: `Glass with a mass of ${m} g raises water in a cylinder from ${a} mL to ${b} mL. Find its density.`, a: m / (b - a), u: 'g/mL', w: [(b - a) / m, m / b, m / a], x: `${m} ÷ (${b} − ${a}).` }; });
  k.calc(D, 'H', 10, r => { const p = Array.from({ length: 3 }, () => r.step(0.04, 0.2, 0.01)); const v = p.reduce((a, b) => a * b, 1); return { q: `A DNA profile's three genotypes are found in ${p.map(z => `${(z * 100).toFixed(0)}%`).join(', ')} of people. About one person in how many matches all three?`, a: 1 / v, w: [1 / (p[0] + p[1] + p[2]), 1 / (p[0] * p[1]), 3 / v], x: `Multiply the chances: ${p.join(' × ')}, then invert.` }; });
};
