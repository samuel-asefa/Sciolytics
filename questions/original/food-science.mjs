export default k => {
  const M = 'Milk Composition', P = 'Processing', T = 'Testing Milk', I = 'Ice Cream', C = 'Butter, Cheese & Yogurt', R = 'Reactions & Enzymes', N = 'Nutrition & Labels', S = 'Food Safety', X = 'Experiments';
  k.terms(M, 'part of milk', `
lactose | the sugar made of glucose and galactose
casein | the main protein group, about 80%, carried in clusters
whey protein | the 20% of protein that stays dissolved when curds form
a casein micelle | a cluster held together by calcium phosphate
kappa-casein | the outer protein that keeps clusters from sticking together
beta-lactoglobulin | the most common protein in cow's whey
alpha-lactalbumin | a whey protein that helps cells make milk sugar
the milk fat globule | a droplet of triglycerides wrapped in a thin membrane
ash | the minerals left after burning, such as calcium
water | about 87% of the total
triglycerides | three fatty acids on glycerol, about 98% of milk fat
riboflavin | a B vitamin that breaks down in light, so jugs are cloudy or dark`);
  k.table(P, { 'temperature and time': { ask: n => `What temperature and time does ${n} use?`, d: 'H', back: v => `Which process uses ${v}?`, dBack: 'H' }, 'result': { ask: n => `What is the result of ${n}?`, back: v => `Which milk treatment gives this: ${v}?` } }, `
vat pasteurization | 63 °C for 30 minutes | safe milk made in slow batches, often for cheese
HTST pasteurization | 72 °C for 15 seconds | ordinary refrigerated milk that keeps two to three weeks
ultra-pasteurization | 138 °C for 2 seconds in normal packs | longer life, but still kept cold
UHT with sterile packing | about 138 °C for 2 seconds in sealed sterile boxes | milk that needs no refrigerator until opened
retort sterilization | about 115 to 120 °C for many minutes in the can | canned evaporated milk with a cooked taste`);
  k.terms(P, 'process or product', `
homogenization | forcing milk through tiny gaps so fat droplets stay spread out
standardization | blending cream and skim to an exact fat level
fortification | adding nutrients such as vitamin D
separation | spinning milk so cream moves to the center
clarification | spinning out dirt and cells
evaporated milk | about 60% of the water removed, no added sugar
sweetened condensed milk | water removed and a lot of sugar added, which preserves it
spray drying | tiny drops in hot air become powder
half-and-half | a mix with 10.5 to 18% fat
heavy cream | at least 36% fat, so it whips well
skim milk | under 0.5% fat`);
  k.table(T, { 'what it finds': { ask: n => `What does ${n} find in milk?`, back: v => `Which milk test finds ${v}?` } }, `
the Babcock test | the percentage of fat, using sulfuric acid and a spinner
a cryoscope | added water, from a freezing point closer to 0 °C
the phosphatase test | whether pasteurization was done properly
a lactometer | density, which falls if water is added
the somatic cell count | signs of udder infection
the Kjeldahl method | total protein, by measuring nitrogen
a methylene blue test | how active bacteria are, by how fast color fades
titratable acidity | how much lactic acid has formed
a standard plate count | the number of living bacteria
an antibiotic screen | drug residues before a tanker is unloaded`);
  k.terms(I, 'term', `
overrun | the extra volume from air, as a percentage of the mix
a stabilizer | a gum that holds water so ice crystals stay small
an emulsifier | helps fat stay spread out and helps the mix whip
milk solids-not-fat | protein and lactose that add body
aging the mix | resting it cold for hours so fat hardens and gums soak up water
hardening | fast deep freezing after churning
sandiness | a gritty feel from large lactose crystals
heat shock | partial melting and refreezing that grows ice crystals
freezing point depression | dissolved sugar keeps some water liquid below 0 °C
an ice and salt bath | gets well below 0 °C because salt lowers the melting point
gelato | a dense style with less fat and less air
sherbet | a fruity frozen dessert with 1 to 2% milk fat
freezer burn | ice leaving the surface as vapor and forming again elsewhere`);
  k.terms(C, 'term', `
churning | beating cream until fat globules break and clump
buttermilk | the liquid left when butter forms
clarified butter | butterfat with water and milk solids removed
rennet | enzymes from a calf stomach or microbes that set milk
chymosin | the enzyme that cuts the outer coat of casein clusters
a starter culture | chosen bacteria that turn lactose to lactic acid
curds | solid clumps of casein with trapped fat
whey | the liquid that drains off
cheddaring | stacking and turning slabs of curd to drain and tighten them
paneer | a fresh cheese set with acid and heat
Swiss cheese holes | bubbles of carbon dioxide from Propionibacterium
blue cheese veins | Penicillium mold growing along air channels
yogurt | milk soured at about 43 °C by two bacteria working together
Greek yogurt | a thicker product made by straining
kefir | a drink fermented by bacteria and yeast together
the isoelectric point | pH 4.6, where casein has no net charge and clumps`);
  k.terms(R, 'reaction or idea', `
the Maillard reaction | amino acids and sugars browning together with heat
caramelization | sugar alone breaking down and browning at high heat
denaturation | a protein unfolding from heat, acid or beating
coagulation | unfolded proteins linking into a solid
fermentation | microbes turning sugar into acid, gas or alcohol
oxidation | fat reacting with air and tasting like cardboard
hydrolytic rancidity | lipase splitting off smelly fatty acids
lactase | splits milk sugar into two sweeter sugars
lipase | splits fat into fatty acids and glycerol
protease | splits proteins into smaller pieces
an emulsion | tiny droplets of one liquid spread in another
a colloid | particles too small to settle but large enough to scatter light
the Tyndall effect | a light beam showing up as it passes through a cloudy mixture
gelation | molecules forming a net that traps water`);
  k.terms(S, 'term', `
the danger zone | 4 to 60 °C, where bacteria grow fast
cross-contamination | germs moving from raw food to ready-to-eat food
Listeria | a germ that grows even in the refrigerator, dangerous in pregnancy
Salmonella | a germ linked to eggs, poultry and raw milk
Campylobacter | a common cause of illness from raw milk and undercooked chicken
E. coli O157:H7 | a germ from cattle that can damage kidneys
Staphylococcus aureus | a germ from skin whose toxin survives reheating
a spore | a tough resting form of some bacteria that survives boiling
water activity | how much water is free for microbes to use
HACCP | a system that finds and controls the riskiest steps in making food
the two-hour rule | throw out perishable food left at room temperature longer than this
pH below 4.6 | acidic enough to stop botulism bacteria from growing`);
  k.table(N, { 'Calories per gram': { ask: n => `How many Calories are in a gram of ${n}?`, d: 'E' }, 'main job': { ask: n => `What is the main job of ${n} in the body?`, back: v => `Which nutrient does this: ${v}?` } }, `
fat | 9 | long-term energy, cell membranes and carrying some vitamins
carbohydrate | 4 | the body's quickest main fuel
protein | 4 | building and repairing tissue
alcohol | 7 | none, since it is not a nutrient the body needs
water | 0 | carrying things around and controlling temperature
calcium | 0 | bones, teeth and muscle contraction
vitamin D | 0 | helping the gut absorb calcium
vitamin A | 0 | night vision and healthy skin
sodium | 0 | fluid balance and nerve signals
fiber | - | keeping digestion regular`);
  k.lines(N, `
E | In what order are ingredients listed on a label? | By weight, largest first | Alphabetically ; By price ; Healthiest first | The first few make up most of the food.
E | On a label, what does 20% Daily Value or more mean? | High in that nutrient | Low in that nutrient ; Exactly one serving ; Bad for you | 5% or less is low.
M | What makes milk protein "complete"? | It has all nine essential amino acids | It has no fat ; It is easy to dissolve ; It is made by plants | Eggs and meat are complete too.
M | Why is lactose-free milk sweeter? | Lactase has split lactose into glucose and galactose, which taste sweeter.
M | How do lactose intolerance and milk allergy differ? | Intolerance is too little of an enzyme and causes gas and cramps. An allergy is an immune reaction to milk protein.
H | A serving lists 0 g of trans fat, but the ingredients include partially hydrogenated oil. How can that be? | Amounts under 0.5 g per serving may be rounded to 0.`);
  k.lines(X, `
E | In an experiment on fat level and melting time, what is the independent variable? | Fat level | Melting time ; Room temperature ; Bowl size | It is the one you change on purpose.
E | Why test each recipe at least three times? | To see how much results vary and reduce chance error.
M | Why give taste samples random three-digit codes? | So tasters are not swayed by names or order | So samples stay fresh ; To make grading faster ; To hide spills | This is a blind test.
M | Name three things to keep the same when comparing how three milks foam. | Volume, temperature, and how long and how hard they are shaken.
M | What is a control in a cheese test? | A sample made the usual way, for comparison | The best-tasting sample ; The person in charge ; The largest sample | It shows what happens without the change.`);
  k.lines(M, `
E | Why does milk look white? | Fat globules and casein clusters scatter all colors | It contains white dye ; Lactose is white ; Water reflects light | Skim milk looks bluish because it has less fat.
M | Milk is a solution, a colloid and an emulsion at once. Which part is which? | Lactose and salts are dissolved, casein forms a colloid, and fat droplets form an emulsion.
E | About how much fat must whole milk have in the U.S.? | At least 3.25% | At least 10% ; Under 0.5% ; Exactly 2% | Reduced-fat milk has 2%.`);
  k.calc(I, 'M', 22, r => { const m = r.step(400, 2000, 50), p = r.step(20, 110, 5), v = +(m * (1 + p / 100)).toFixed(0); return { q: `${m.toLocaleString('en-US')} mL of mix becomes ${v.toLocaleString('en-US')} mL of ice cream. Find the overrun.`, a: 100 * (v - m) / m, u: '%', w: [100 * (v - m) / v, 100 * v / m, 100 * m / v], x: `(${v} − ${m}) ÷ ${m} × 100.` }; });
  k.calc(I, 'H', 18, r => { const s = r.pick([['sucrose', 342, 1], ['NaCl', 58.4, 2], ['glucose', 180, 1]]), g = r.step(20, 300, 10), kg = r.pick([0.5, 1, 1.5, 2]); const v = s[2] * 1.86 * g / s[1] / kg; return { q: `${g} g of ${s[0]} (${s[1]} g/mol) is dissolved in ${kg} kg of water. By how much does the freezing point fall? (Kf = 1.86 °C/m)`, a: v, u: '°C', w: [v * (s[2] === 2 ? 0.5 : 2), 1.86 * g / s[1] * kg * (kg === 1 ? 3 : 1), 1.86 * s[1] / g], x: `i × Kf × m = ${s[2]} × 1.86 × ${(g / s[1] / kg).toFixed(3)}.` }; });
  k.calc(T, 'M', 18, r => { const f = r.step(0.4, 0.52, 0.005); return { q: `Normal milk freezes at −0.525 °C. A sample freezes at −${f.toFixed(3)} °C. About what percent added water does it hold?`, a: 100 * (0.525 - f) / 0.525, u: '%', w: [100 * f / 0.525, 100 * (0.525 - f), 100 * (0.525 - f) / f * 2], x: `(0.525 − ${f.toFixed(3)}) ÷ 0.525 × 100.`, sig: 2 }; });
  k.calc(N, 'E', 24, r => { const f = r.int(0, 20), c = r.int(2, 45), p = r.int(1, 25); return { q: `A serving has ${f} g fat, ${c} g carbohydrate and ${p} g protein. How many Calories does it have?`, a: `${9 * f + 4 * c + 4 * p} Cal`, w: [4 * (f + c + p), 9 * (f + c + p), 9 * p + 4 * f + 4 * c + 3].map(v => `${v} Cal`), x: `9 × ${f} + 4 × ${c} + 4 × ${p}.` }; });
  k.calc(N, 'M', 18, r => { const s = r.pick([[2300, 'sodium', 'mg'], [28, 'fiber', 'g'], [1300, 'calcium', 'mg'], [50, 'added sugar', 'g'], [20, 'saturated fat', 'g'], [78, 'total fat', 'g']]), p = r.int(3, 60), g = +(s[0] * p / 100).toFixed(s[0] > 1000 ? 0 : 1); return { q: `The Daily Value for ${s[1]} is ${s[0].toLocaleString('en-US')} ${s[2]}. A serving has ${g} ${s[2]}. What percent Daily Value is that?`, a: `${(100 * g / s[0]).toFixed(0)}%`, w: [p * 2, p + 12, Math.max(1, p - 7), 100 - p].map(v => `${v}%`), x: `${g} ÷ ${s[0]} × 100.` }; });
  k.calc(P, 'M', 18, r => { const c = r.pick([36, 38, 40]), s = r.pick([0, 0.1, 0.5]), t = r.pick([1, 2, 3.25, 3.5, 10.5]), kg = r.pick([50, 100, 200, 500]); const x = kg * (t - s) / (c - s); return { q: `You blend cream with ${c}% fat and skim with ${s}% fat to make ${kg} kg of milk with ${t}% fat. How much cream do you need?`, a: x, u: 'kg', w: [kg - x, kg * t / 100, kg * t / c * 2], x: `${kg} × (${t} − ${s}) ÷ (${c} − ${s}).` }; });
  k.calc(P, 'H', 12, r => { const a = r.step(3, 5, 0.5), b = r.pick([0.4, 0.5, 0.8, 1]); return { q: `Rising speed goes with the square of size. Homogenizing cuts fat globules from ${a} µm to ${b} µm across. How many times slower do they rise?`, a: (a / b) ** 2, u: 'times', w: [a / b, (a / b) ** 3, a - b], x: `(${a} ÷ ${b})².` }; });
  k.calc(T, 'M', 14, r => { const m = r.step(5.05, 5.18, 0.005).toFixed(2), v = 5; const d = m / v; return { q: `${v}.00 mL of milk has a mass of ${m} g. Find its density. Is it in the normal range of 1.028 to 1.034 g/mL?`, a: `${d.toFixed(3)} g/mL, ${d >= 1.028 && d <= 1.034 ? 'yes' : 'no'}`, w: [`${d.toFixed(3)} g/mL, ${d >= 1.028 && d <= 1.034 ? 'no' : 'yes'}`, `${(1 / d).toFixed(3)} g/mL, no`, `${(d * 5).toFixed(3)} g/mL, no`], x: `${m} ÷ 5.00.` }; });
};
