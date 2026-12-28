export default k => {
  const A = 'Aquatic Ecology', M = 'Marine and Estuary Ecology', R = 'Coral Reef Macroflora and Fauna', W = 'Water Monitoring and Analysis', P = 'Pollution & Human Effects', S = 'Salinity & Hydrometers';
  k.table(R, { 'how to know it': { ask: n => `How do you recognize ${n} on a reef survey?`, back: v => `Which reef organism is this: ${v}?` }, 'what it tells you': { ask: n => `What does ${n} tell you about a reef, or why is it counted?`, d: 'M', back: v => `Which indicator organism goes with this: ${v}?`, dBack: 'H' } }, `
banded coral shrimp | red and white bands, long banded claws and white antennae | small and colorful, so it is taken for aquariums
butterflyfish | thin disc body, small pointed mouth and a dark bar through the eye | many eat coral, so few of them means poor coral
crown-of-thorns starfish | large, with many arms covered in spines | outbreaks eat living coral
fleshy algae | soft seaweed taller than a thin film | too many nutrients or too few grazers
hard coral | a rigid skeleton of tiny cups | builds the reef and bleaches in heat
long-spined black urchin | very long, thin black spines | a key grazer, and losing it lets algae take over
parrotfish | teeth joined into a beak | grazes algae and turns coral into sand
pencil urchin | few thick, blunt spines | taken for souvenirs and jewelry
demosponge | tubes, barrels or crusts with small pores and larger openings | filters water, and grows more where there is extra organic matter
triton | a very large spiral shell in brown and cream | eats crown-of-thorns and is taken for its shell
giant clam | a wavy shell opening upward with a bright mantle | taken for food and shells in the Indo-Pacific
humphead wrasse | very large, with thick lips and a hump on the forehead | sold live to restaurants, and eats crown-of-thorns
sea cucumber | soft and sausage-shaped, lying on sand | harvested for food in the Indo-Pacific
sea fan | flat and lacy, purple or yellow, standing across the current | collected, and harmed by a fungal disease in the Atlantic
flamingo tongue snail | cream with orange spots ringed in black | eats sea fans in the Atlantic
Nassau grouper | dark bars and a tuning-fork mark on the forehead | overfished where it gathers to breed in the Atlantic
bumphead parrotfish | the largest of its family, with a bulging forehead | an Indo-Pacific reef grazer that is badly overfished
barramundi cod | pale with round black spots and a small humped head | wanted by the Indo-Pacific live fish trade`);
  k.table(R, { 'group': { ask: n => `Which animal group does the ${n} belong to?`, d: 'E' } }, `
crown-of-thorns starfish | echinoderms
pencil urchin | echinoderms
sea cucumber | echinoderms
triton | mollusks
giant clam | mollusks
flamingo tongue | mollusks
lobster | crustaceans
banded coral shrimp | crustaceans
sea fan | cnidarians
stony coral | cnidarians
moray eel | bony fish
sweetlips | bony fish
barrel sponge | sponges`);
  k.lines(R, `
M | Which organisms on the 2027 reef list live only in the Atlantic? | Sea fan, flamingo tongue snail and Nassau grouper | Giant clam, sea cucumber and humphead wrasse ; Triton, lobster and moray eel ; Barramundi cod, snapper and pencil urchin | The Indo-Pacific group has five of its own.
E | What are zooxanthellae? | Algae that live inside coral and feed it | Tiny shrimp that clean coral ; Coral larvae ; Bacteria that rot coral | Corals lose them when they bleach.
M | Is a bleached coral dead? | Not yet. It has lost its algae and can recover if the water cools soon enough.
H | Overfishing of parrotfish and loss of urchins leads to which change on a reef? | Algae grow over the coral, because the grazers that kept it short are gone.
M | How does ocean acidification harm corals? | It leaves fewer carbonate ions for building skeletons | It adds too much salt ; It removes all oxygen ; It makes the water too clear | Carbon dioxide forms carbonic acid, which uses up carbonate.
E | Which reef type is separated from land by a deep, wide lagoon? | Barrier reef | Fringing reef ; Atoll ; Patch reef | A fringing reef hugs the shore.
M | How does an atoll form, by Darwin's idea? | A volcanic island sinks while the coral ring around it keeps growing upward.
M | What water does reef-building coral need? | Warm, clear, shallow and salty water | Cold, deep and dark water ; Warm, muddy and fresh water ; Cool, cloudy and brackish water | Its algae need light, and mud smothers it.`);
  k.terms(M, 'term', `
an estuary | a sheltered place where a river meets the sea
a salt wedge | a sharp layer of seawater under strong river flow, as at the Mississippi
a fjord | a deep glacier-carved inlet with a sill at its mouth
a bar-built inlet | a bay enclosed by sandbars or barrier islands
a drowned river valley | a coastal plain channel flooded as sea level rose, as at Chesapeake Bay
a tectonic bay | land that dropped along faults and filled, as at San Francisco Bay
the thermocline | the layer where temperature drops quickly with depth
the halocline | the layer where salinity changes quickly with depth
the pycnocline | the layer where density changes quickly and blocks mixing
upwelling | deep, cold, nutrient-rich water rising to the surface
a neap tide | the smallest tidal range, when Sun and Moon pull at right angles
a spring tide | the largest tidal range, at new and full moon
the photic zone | the top 200 m, where light is strong enough for photosynthesis
the hadal zone | the deep trenches below 6,000 m
the intertidal zone | shore that is covered at high tide and bare at low tide`);
  k.terms(M, 'organism or habitat', `
a salt marsh | a temperate coast of grasses such as Spartina that traps mud
a mangrove forest | tropical trees with prop or breathing roots that shelter young fish
a seagrass meadow | true flowering plants growing underwater, food for manatees and turtles
a kelp forest | tall brown algae in cool, rocky, nutrient-rich water
an oyster reef | shellfish that filter water and make hard bottom for others
a mudflat | bare fine sediment at low tide, full of worms and clams
phytoplankton | drifting producers that begin most ocean food webs
zooplankton | drifting animals such as copepods that eat smaller plankton
nekton | animals that swim strongly enough to beat currents
benthos | living things on or in the bottom
diatoms | algae with glassy silica shells
dinoflagellates | algae with two whips, some of which cause red tides
a blue crab | a swimming crustacean of estuaries with paddle-shaped back legs
an osmoconformer | an animal whose body salt matches the water around it
an anadromous fish | one such as salmon that lives at sea and breeds in rivers
a catadromous fish | one such as the American eel that lives in rivers and breeds at sea`);
  k.terms(A, 'term', `
a producer | makes its own food, usually by photosynthesis
a primary consumer | eats producers
a detritivore | eats dead matter and waste
a limiting nutrient | the one in shortest supply, which controls growth
nitrogen fixation | turning nitrogen gas into ammonia
nitrification | bacteria turning ammonia into nitrite, then nitrate
denitrification | bacteria turning nitrate back into nitrogen gas where oxygen is low
a keystone species | one that shapes a whole community, as the sea otter does by eating urchins
eutrophication | too many nutrients cause algae to bloom, and their decay uses up oxygen
an oligotrophic lake | clear and deep, with few nutrients and lots of oxygen
a eutrophic lake | green and shallow, with many nutrients and low oxygen near the bottom
the littoral zone | the shallow edge of a lake where rooted plants grow
the limnetic zone | the open, sunlit surface water of a lake
the profundal zone | the deep, dark water of a lake
fall turnover | cooling surface water sinks and mixes the whole lake
biomagnification | a pollutant getting more concentrated at each step up the food chain`);
  k.table(W, { 'what it shows': { ask: n => `What does a test for ${n} tell you?`, back: v => `Which water test shows this: ${v}?` }, 'healthy value': { ask: n => `What is a typical healthy value for ${n}?`, d: 'H' }, 'usual tool': { ask: n => `What is commonly used to measure ${n}?`, back: v => `Which water property is measured with ${v}?` } }, `
dissolved oxygen | how well fish and insects can breathe | above about 5 to 6 mg/L | a Winkler titration or optical probe
pH | how acidic or basic the water is | about 6.5 to 8.5 in fresh water | a glass electrode or indicator paper
turbidity | how cloudy the water is | a few NTU or less | a Secchi disk or nephelometer
biochemical oxygen demand | how much oxygen microbes use to break down waste | 1 to 2 mg/L over five days | two bottles compared after five dark days at 20 °C
nitrate | fertilizer or sewage reaching the water | under 10 mg/L as nitrogen for drinking | a color test after cadmium reduction
phosphate | the nutrient that most often drives algae in lakes | below about 0.1 mg/L in streams | the molybdenum blue color test
fecal coliform | whether waste from warm-blooded animals got in | zero in drinking water | a filter grown on a plate at 44.5 °C
alkalinity | how well water resists a drop in acidity | 20 to 200 mg/L as calcium carbonate | titration with a weak acid
hardness | the amount of calcium and magnesium | under 60 mg/L counts as soft | titration with EDTA
conductivity | the total amount of dissolved ions | 150 to 500 µS/cm in good fishing streams | a meter with two electrodes`);
  k.lines(W, `
E | Which holds more dissolved oxygen? | Cold fresh water | Warm fresh water ; Warm salt water ; Cold salt water | Heat and salt both push oxygen out.
E | In which units is ocean salinity usually given? | Parts per thousand | Parts per billion ; Milligrams per liter of oxygen ; NTU | Average seawater is about 35.
M | A stream's dissolved oxygen is 14 mg/L at 25 °C, well over 100% saturation, at 3 p.m. What is likely going on? | A heavy growth of algae is photosynthesizing. The level will crash at night when it respires.
M | Which insects point to clean, oxygen-rich streams? | Mayfly, stonefly and caddisfly larvae | Midge larvae and tubifex worms ; Mosquito larvae and leeches ; Rat-tailed maggots | They are the EPT group, which does poorly in polluted water.
H | Why is a BOD bottle kept dark for five days? | So algae cannot photosynthesize and add oxygen, which would hide what the microbes use.
M | A Secchi disk vanishes at a shallow depth. What does that mean? | The water is cloudy | The water is salty ; The water is cold ; The water is acidic | Silt or algae blocks the light.`);
  k.terms(P, 'pollutant or problem', `
a point source | waste from one pipe or place that can be named
a nonpoint source | runoff from many places, such as farms and roads
a harmful algal bloom | a sudden growth of algae that can make toxins or use up oxygen
a dead zone | bottom water with too little oxygen for most animals, as off Louisiana
microplastics | pieces under 5 mm that animals swallow
PFAS | long-lasting chemicals from firefighting foam and nonstick coatings
methylmercury | the form of a metal that builds up in fish such as tuna
thermal pollution | hot water from power plants, which holds less oxygen
acid mine drainage | sulfide minerals meeting air and water, leaving orange streams
ballast water | water carried by ships that brings species to new ports
a riparian buffer | a strip of plants along a stream that traps runoff
the Great Pacific Garbage Patch | floating plastic gathered by a rotating current
endocrine disruptors | chemicals that act like hormones in fish and other animals
sedimentation | loose soil washing in and burying eggs and stream beds`);
  k.table(P, { 'what happens': { ask: n => `What happens in ${n} at a wastewater plant?`, back: v => `Which treatment step does this: ${v}?` } }, `
screening | rags and sticks are caught on bars
primary treatment | solids settle out and grease is skimmed off
secondary treatment | bacteria eat dissolved organic matter in aerated tanks
tertiary treatment | nitrogen, phosphorus or fine particles are removed
disinfection | chlorine, ozone or ultraviolet light kills germs
sludge digestion | microbes without oxygen break down solids and give off methane`);
  k.lines(S, `
E | Average seawater has a salinity of about what? | 35 ppt | 3.5 ppt ; 100 ppt ; 350 ppt | That is 35 g of salt in each kilogram.
E | In which water does a hydrometer float higher? | Saltier water | Fresher water ; Warmer fresh water ; It floats the same in all | Denser water needs less volume pushed aside to hold it up.
M | Which two ions make up most sea salt? | Chloride and sodium | Calcium and carbonate ; Magnesium and sulfate ; Potassium and bromide | They are about 55% and 31% of it by mass.
M | What is brackish water? | Water between fresh and sea, about 0.5 to 30 ppt | Water saltier than the sea ; Water with no salt ; Water with too much acid | It is typical of estuaries.
H | Why should a homemade hydrometer have a thin stem? | Rising by a small volume then means rising a larger distance, so the marks sit farther apart.
H | A hydrometer reads correctly at 20 °C. In 30 °C water of the same salinity, does it read too high or too low? | Too low, because warm water is less dense, so the float sinks deeper.
M | Which tool uses the bending of light to find salinity? | Refractometer | Hydrometer ; Secchi disk ; Thermocline probe | Salt raises the refractive index.`);
  const F = r => r.pick([[0, 0.998], [1, 1.005], [2, 1.012], [4, 1.027], [6, 1.041], [8, 1.056], [10, 1.071]]);
  k.calc(S, 'H', 20, r => { const w = r.step(0.6, 1.4, 0.05), m = r.step(3, 12, 0.5), f = F(r); const A = Math.PI * (w / 2) ** 2; return m / (f[1] * A) > 26 ? null : { q: `A straw hydrometer is ${w} cm wide and has a mass of ${m} g. How deep does it sink in ${f[0]}% salt water (density ${f[1]} g/mL)?`, a: m / (f[1] * A), u: 'cm', w: [m / (f[1] * Math.PI * w * w), m * f[1] / A, m / (f[1] * Math.PI * w)], x: `Area = π × ${+(w / 2).toFixed(3)}² = ${A.toFixed(3)} cm². Depth = ${m} ÷ (${f[1]} × ${A.toFixed(3)}).` }; });
  k.calc(S, 'M', 16, r => { const kg = r.pick([0.5, 1, 1.5, 2, 2.5, 4, 5]), p = r.int(5, 42); return { q: `How many grams of salt are in ${kg} kg of water with a salinity of ${p} ppt?`, a: kg * p, u: 'g', w: [kg * p / 10, p / kg, kg * p * 10], x: `${p} g per kg × ${kg} kg.` }; });
  k.calc(S, 'E', 14, r => { const s = r.int(8, 60) , ml = r.pick([500, 1000, 2000]); const T = ml + s; return { q: `${s} g of salt is dissolved in ${ml} g of water. What is the salt percentage by mass?`, a: 100 * s / T, u: '%', w: [100 * s / ml, 1000 * s / T, 100 * ml / T], x: `${s} ÷ (${ml} + ${s}) × 100.` }; });
  k.calc(S, 'M', 14, r => { const a = r.int(1, 10), b = r.int(20, 36), x = r.pick([1, 2, 3, 4]), y = r.pick([1, 2, 3, 4]); return { q: `${x} L of river water at ${a} ppt mixes with ${y} L of seawater at ${b} ppt. About what is the final salinity?`, a: (x * a + y * b) / (x + y), u: 'ppt', w: [(a + b) / (x + y), a + b, (y * a + x * b) / (x + y) === (x * a + y * b) / (x + y) ? a : (y * a + x * b) / (x + y)], x: `(${x} × ${a} + ${y} × ${b}) ÷ ${x + y}.` }; });
  k.calc(W, 'M', 18, r => { const d1 = r.step(7, 9.5, 0.1), d5 = r.step(2, 6.5, 0.1), v = r.pick([3, 5, 10, 15, 20, 30, 300]); const b = (d1 - d5) / (v / 300); return { q: v === 300 ? `A 300 mL bottle of undiluted stream water starts at ${d1} mg/L of oxygen and drops to ${d5} mg/L in five days. Find the BOD.` : `${v} mL of wastewater is diluted to 300 mL. Oxygen falls from ${d1} to ${d5} mg/L in five days. Find the BOD.`, a: b, u: 'mg/L', w: [d1 - d5 === b ? d1 + d5 : d1 - d5, (d1 - d5) * v / 300 * 2, (d1 + d5) / (v / 300)], x: `(${d1} − ${d5}) ÷ (${v}/300).` }; });
  k.calc(W, 'M', 16, r => { const s = r.pick([[0, 14.6], [5, 12.8], [10, 11.3], [15, 10.1], [20, 9.1], [25, 8.3], [30, 7.6]]), d = r.step(3, 13, 0.1); return { q: `Fresh water at ${s[0]} °C holds ${s[1]} mg/L of oxygen when full. A sample has ${d} mg/L. What is its percent saturation?`, a: 100 * d / s[1], u: '%', w: [100 * s[1] / d, 100 * (s[1] - d) / s[1], d * 10], x: `${d} ÷ ${s[1]} × 100.` }; });
  k.calc(A, 'M', 12, r => { const e = r.step(10000, 90000, 5000), n = r.int(1, 4); return { q: `Phytoplankton store ${e.toLocaleString('en-US')} kJ. With 10% passed on at each step, how much reaches the animals ${n} step${n > 1 ? 's' : ''} above them?`, a: e * 0.1 ** n, u: 'kJ', w: [e * 0.1 ** (n + 1), e * 0.1 ** (n - 1), e * 0.9 ** n], x: `Multiply by 0.10 ${n} time${n > 1 ? 's' : ''}.` }; });
  k.calc(A, 'H', 12, r => { const c = r.step(0.00002, 0.0001, 0.00001), f = r.pick([5, 8, 10]), n = r.int(2, 5); return { q: `A pollutant is at ${(c * 1000).toFixed(2)} ppb in plankton and gets ${f} times more concentrated at each step up the food chain. What is the level ${n} steps up?`, a: c * 1000 * f ** n, u: 'ppb', w: [c * 1000 * f * n, c * 1000 * f ** (n - 1), c * 1000 * f ** (n + 1)], x: `${(c * 1000).toFixed(2)} × ${f} multiplied by itself ${n} times.` }; });
};
