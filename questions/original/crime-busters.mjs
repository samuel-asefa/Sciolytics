export default k => {
  const P = 'Powders', L = 'Liquids', M = 'Metals', C = 'Chromatography', F = 'Fibers, Hair & Plastics', I = 'Fingerprints, DNA & Marks', S = 'Solving the Crime', D = 'Density & Simple Math';
  k.table(P, { 'what gives it away': { ask: n => `What gives ${n} away in testing?`, back: v => `Which powder gives this result: ${v}?` }, 'in water': { ask: n => `What does ${n} do in water?`, d: 'H' }, 'everyday use': { ask: n => `Where would you find ${n} at home or school?`, back: v => `Which powder is common in ${v}?` } }, `
baking soda | strong fizz in vinegar, and it dissolves with a pH near 8 | dissolves | baking and soaking up smells
baking powder | iodine turns blue-black and it fizzes in plain water | fizzes | cakes that rise in the oven
cornstarch | iodine turns blue-black and the dry powder squeaks | makes a cloudy liquid | thickening sauces
flour | iodine turns blue-black, and with water it makes sticky paste | turns to paste | bread
table salt | tiny cubes that dissolve and conduct electricity | dissolves clear and conducts | seasoning food
sugar | clear grains that dissolve but do not conduct | dissolves clear without conducting | sweetening drinks
chalk | fizzes in vinegar but does not dissolve | stays cloudy, then sinks | writing on blackboards
plaster of Paris | warms and sets hard when wet | hardens within minutes | casts and molds
gypsum | does not fizz, barely dissolves and never sets hard | mostly sinks | wallboard
citric acid | pH about 2, and it fizzes with baking soda | dissolves and turns sour | sour candy
vitamin C | makes brown iodine turn clear | dissolves and is acidic | tablets for colds
yeast | makes hydrogen peroxide foam | clumps, then foams with sugar | raising dough
gelatin | swells in cold water and sets when cooled | swells, then melts when heated | wobbly desserts
boric acid | soft, pearly flakes that are only slightly acidic | dissolves a little | some ant baits
sand | does nothing in any test | sinks at once | beaches and playgrounds
sodium acetate | smells of vinegar when acid is added | dissolves easily | reusable hand warmers
alum | dissolves, is acidic, and forms a white cloud with ammonia | dissolves slowly | crisp pickles`);
  k.table(L, { 'pH or smell': { ask: n => `What is the pH or smell of ${n} like?`, back: v => `Which liquid fits: ${v}?` }, 'other clue': { ask: n => `What other clue helps identify ${n}?`, back: v => `Which liquid shows this: ${v}?` } }, `
white vinegar | about 3, with a sharp salad smell | fizzes with baking soda
lemon juice | about 2, with a citrus smell | cloudy yellow with bits of pulp
household ammonia | about 11, with a stinging smell | turns red cabbage juice green
hydrogen peroxide | about 4 to 5, with almost no smell | foams with yeast
rubbing alcohol | near 7, with a hospital smell | dries fast and feels cool
bleach | about 12, with a swimming pool smell | takes the color out of dyes
salt water | near 7, with no smell | conducts well and leaves cubes when dry
distilled water | about 7, with no smell | hardly conducts and leaves nothing behind
cola | about 2.5, with a sweet smell | brown with bubbles`);
  k.table(M, { 'density': { ask: n => `What is the density of ${n}?`, back: v => `Which metal has a density of ${v}?`, dBack: 'M' }, 'clue': { ask: n => `What else helps identify ${n}?`, back: v => `Which metal is this: ${v}?` } }, `
aluminum | 2.70 g/cm³ | light, silvery and not magnetic
magnesium | 1.74 g/cm³ | the lightest common metal, bubbling very fast in acid
zinc | 7.14 g/cm³ | bluish gray, bubbling steadily in acid
iron | 7.87 g/cm³ | sticks to a magnet and rusts
tin | 7.31 g/cm³ | soft, silvery and crackles when bent
copper | 8.96 g/cm³ | reddish, with no reaction in vinegar or HCl
lead | 11.3 g/cm³ | dull gray, very heavy and soft enough to scratch
brass | about 8.5 g/cm³ | yellow alloy that does not stick to a magnet`);
  k.table(F, { 'how to know it': { ask: n => `How do you recognize ${n}?`, back: v => `What is this: ${v}?` } }, `
cotton | a twisted ribbon that burns like paper
wool | scaly fiber that smells like burnt hair
silk | smooth, shiny animal fiber that burns with a hair smell
nylon | smooth rod that melts into a tan bead
polyester fabric | straight, even strands that melt into a dark bead
human hair | thin or broken center line and flat scales
animal fur | thick center line, often half the width
HDPE | cloudy plastic milk jugs, code 2, which float on water
PETE | clear bottles, code 1, which sink in water
PP | yogurt cups and caps, code 5, which float on water
PS | foam cups and brittle clear plastic, code 6, which sink in water
PVC | pipes, code 3, which sink in water`);
  k.terms(C, 'term', `
the solvent | the liquid that carries dyes up the paper
the solvent front | the highest line the liquid reaches
the start line | drawn in pencil, because pen would run
capillary action | liquid climbing through tiny spaces in paper
the Rf value | dye distance divided by water distance
a mixture of dyes | an ink that splits into several colors
a pure dye | an ink that stays one spot
permanent marker ink | needs alcohol, because water cannot move it
a chromatogram | the finished strip with its separated spots`);
  k.terms(I, 'term', `
a loop | the most common fingerprint, with ridges that go in and out on one side
a whorl | a fingerprint with circles or spirals and two or more deltas
an arch | the rarest fingerprint, like a small hill with no delta
a delta | a triangle where ridges split apart
a latent fingerprint | invisible until dusted
dusting powder | sticks to oils left by skin on smooth surfaces
ninhydrin | turns prints on paper purple
a DNA band | a stripe on a gel that must line up with the suspect's
a shoe print | can show size, brand, wear and direction
a tire track | shows tread pattern and width
a round blood drop | fell straight down
a blood drop with a tail | was moving the way the tail points
individual evidence | fits only one person, such as DNA
class evidence | fits a whole group, such as a shoe brand
trace evidence | tiny things such as fibers, hair or soil`);
  k.lines(P, `
E | Which gas do baking soda and vinegar make? | Carbon dioxide | Oxygen ; Hydrogen ; Nitrogen | It puts out a flame.
E | What does iodine test for? | Starch | Sugar ; Salt ; Protein | It turns blue-black.
M | Three white powders all turn iodine blue-black. One fizzes in water. Which is it? | Baking powder | Flour ; Cornstarch ; Chalk | It holds an acid, a base and starch.
M | How do you tell salt from sugar without tasting? | Dissolve both and test for conductivity, or look for cubes under a lens. Salt conducts and forms cubes.
M | A powder fizzes in vinegar. How do you tell if it is chalk or baking soda? | Add water. Baking soda dissolves and chalk does not.
H | A mixture fizzes in vinegar, turns iodine blue-black and leaves cubes when the water dries. Name three things it may contain. | A carbonate such as baking soda or chalk, a starch such as cornstarch or flour, and salt.
H | A mixture does not fizz in water or vinegar but turns iodine blue-black. Which powder can you rule out? | Baking powder | Flour ; Cornstarch ; Sand | Baking powder would fizz in water.
E | Why should you never taste an unknown powder? | It could be harmful, and tasting is not a lab test.`);
  k.lines(L, `
E | On the pH scale, which number is neutral? | 7 | 0 ; 1 ; 14 | Below is acid and above is base.
E | What happens to blue litmus paper in acid? | It turns red | It stays blue ; It turns green ; It turns yellow | Red litmus turns blue in a base.
M | What color is red cabbage juice in acid? | Red or pink | Green ; Yellow ; Black | It is green to yellow in strong base.
E | How should you smell an unknown liquid? | Fan the air toward your nose | Breathe in deeply over it ; Taste it first ; Hold it under your nose | A strong vapor could hurt you.
M | Why must bleach never touch ammonia or acid? | Poisonous gas forms.`);
  k.lines(M, `
E | Which gas forms when zinc meets hydrochloric acid? | Hydrogen | Oxygen ; Carbon dioxide ; Chlorine | It pops when lit.
M | Put these in order from fastest to slowest in acid: zinc, magnesium, copper, iron. | Magnesium, zinc, iron, copper | Copper, iron, zinc, magnesium ; Zinc, copper, magnesium, iron ; Iron, magnesium, copper, zinc | Copper does not react at all.
M | How do you find the volume of an oddly shaped piece of metal? | Put it in water and measure how much the level rises.`);
  k.lines(S, `
E | On the 2027 event, which part is worth the most? | Identifying the unknowns, 50% | The written analysis, 50% ; Fingerprints, 60% ; Neatness, 30% | The analysis is worth 25%.
M | What should every sentence about evidence include? | The test, the result, the identity and the link to a suspect.
M | What four things belong in the written solution? | Who did it, the evidence, why the others are less likely, and what does not fit.
H | One suspect bakes, another is a builder and a third is a teacher. Chalk and plaster of Paris are found. Who fits best, and what do you still need to explain? | The builder fits plaster and the teacher fits chalk, so other evidence such as prints or fibers must decide between them.
H | A suspect's fingerprint is on a glass at the scene, but the suspect lives there. How strong is that evidence? | Weak. It proves they touched the glass, not when, and they had an ordinary reason to.`);
  k.rank(M, 'M', 26, [['magnesium', 1.74], ['aluminum', 2.7], ['zinc', 7.14], ['tin', 7.31], ['iron', 7.87], ['copper', 8.96], ['lead', 11.3]], 'Which of these metals is the densest?', 'Which of these metals is the least dense?', v => `${v} g/cm³`);
  k.calc(D, 'E', 24, r => { const t = r.pick([['aluminum', 2.7], ['zinc', 7.14], ['iron', 7.87], ['copper', 8.96], ['magnesium', 1.74], ['lead', 11.3]]), v = r.step(2, 30, 1), m = +(t[1] * v).toFixed(1); return { q: `A metal cube has a mass of ${m} g and a volume of ${v} cm³. What is its density, and which metal is it likely to be?`, a: `${(m / v).toFixed(2)} g/cm³, ${t[0]}`, w: [['aluminum', 2.7], ['zinc', 7.14], ['iron', 7.87], ['copper', 8.96], ['magnesium', 1.74]].filter(z => z[0] !== t[0]).map(z => `${z[1].toFixed(2)} g/cm³, ${z[0]}`), x: `${m} ÷ ${v}.` }; });
  k.calc(D, 'M', 22, r => { const t = r.pick([2.7, 7.14, 7.87, 8.96, 11.3]), v = r.step(2, 18, 0.5), a = r.step(20, 60, 1), m = +(t * v).toFixed(1); return { q: `A metal piece with a mass of ${m} g raises water from ${a} mL to ${a + v} mL. Find its density.`, a: m / v, u: 'g/mL', w: [v / m, m / (a + v), m / a], x: `Volume = ${a + v} − ${a} = ${v} mL. Then ${m} ÷ ${v}.` }; });
  k.calc(C, 'E', 24, r => { const s = r.step(4, 12, 0.5), d = r.step(0.5, s - 0.5, 0.5); return { q: `A dye spot moved ${d} cm. The water moved ${s} cm. Find the Rf value.`, a: d / s, sig: 2, w: [s / d, s - d, d * s / 10], x: `${d} ÷ ${s}.` }; });
  k.calc(C, 'H', 14, r => { const s = r.step(6, 12, 0.5), a = r.step(0.2, 0.9, 0.05), n = r.pick(['blue', 'yellow', 'red']); return { q: `A ${n} dye has an Rf of ${a}. How far will it move when the water climbs ${s} cm?`, a: a * s, u: 'cm', w: [s / a, s - a, s * (1 - a)], x: `${a} × ${s}.` }; });
  const ap = [['Pat', 'Sam', 'Lee', 'Max']];
  k.calc(I, 'M', 18, r => { const base = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5).sort((a, b) => a - b); const s = r.shuffle(ap[0]); const alt = i => { const o = [...base]; const free = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(z => !base.includes(z)); o[r.int(0, 4)] = free[i]; return o.sort((a, b) => a - b); }; const L2 = s.map((n, i) => [n, i ? alt(i) : base]).sort((a, b) => a[0].localeCompare(b[0])); return { q: `DNA from the scene has bands at positions ${base.join(', ')}. ${L2.map(([n, b]) => `${n}: ${b.join(', ')}.`).join(' ')} Whose DNA matches?`, a: s[0], w: [s[1], s[2], s[3]], x: 'Every band has to line up, not just most of them.', mcq: true }; });
  const test = [['baking soda', 'fizzes', 'no change', 'dissolves'], ['chalk', 'fizzes', 'no change', 'does not dissolve'], ['cornstarch', 'nothing', 'blue-black', 'does not dissolve'], ['salt', 'nothing', 'no change', 'dissolves and conducts'], ['sugar', 'nothing', 'no change', 'dissolves and does not conduct'], ['baking powder', 'fizzes', 'blue-black', 'fizzes'], ['sand', 'nothing', 'no change', 'does not dissolve'], ['vitamin C', 'nothing', 'brown color disappears', 'dissolves']];
  k.calc(P, 'M', 8, r => { const t = r.pick(test); return { q: `Results for a powder. Vinegar: ${t[1]}. Iodine: ${t[2]}. Water: ${t[3]}. Which powder is it?`, a: t[0][0].toUpperCase() + t[0].slice(1), w: r.shuffle(test.filter(z => z !== t)).map(z => z[0][0].toUpperCase() + z[0].slice(1)), x: `Only ${t[0]} gives all three results.`, mcq: true }; });
  k.calc(P, 'H', 18, r => { const [a, b] = r.some(test.filter(z => !['sand', 'baking powder', 'vitamin C'].includes(z[0])), 2); const fz = [a, b].some(z => z[1] === 'fizzes'), st = [a, b].some(z => z[2] === 'blue-black'), so = [a, b].filter(z => z[3].startsWith('dissolves')).length; const nm = [a, b].map(z => z[0]).sort().join(' and '); return { q: `Which mixture gives these results: ${fz ? 'fizzes' : 'nothing happens'} in vinegar, iodine ${st ? 'turns blue-black' : 'does not change'}, and ${['nothing dissolves', 'part of it dissolves', 'all of it dissolves'][so]} in water${[a, b].some(z => z[0] === 'salt') ? ', and the water conducts strongly' : ''}? The mixture has two of: baking soda, chalk, cornstarch, salt, sugar.`, a: nm[0].toUpperCase() + nm.slice(1), x: 'Match each clue: fizz means a carbonate, blue-black means starch.', free: true }; });
};
