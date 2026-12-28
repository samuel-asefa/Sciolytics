export default k => {
  const A = 'Plant Anatomy', P = 'Plant Physiology', T = 'Taxonomy', E = 'Ecology', B = 'Biochemistry', Q = 'Plant Pathology', H = 'Economic Botany';
  k.terms(A, 'cell or tissue', `
parenchyma | thin-walled living cells that do most photosynthesis and storage
collenchyma | living cells with unevenly thick walls that support growing stems, as in celery strings
sclerenchyma | dead cells with lignin-filled walls, such as fibers and stone cells
xylem | tissue that carries water and minerals up, made of cells that are dead when working
phloem | living tissue that carries sugar from sources to sinks
tracheids | long, thin, tapered water-carrying cells with pits, found in all vascular plants
vessel elements | wide water-carrying cells stacked end to end like a pipe, mostly in flowering plants
sieve tube elements | sugar-carrying cells with no nucleus
companion cells | cells that keep sieve tubes alive and load sugar into them
guard cells | paired cells that swell to open a pore in the leaf
the cuticle | the waxy layer that slows water loss
trichomes | hairs on the plant surface that defend it or cut water loss
palisade mesophyll | tightly packed upper leaf cells where most photosynthesis happens
spongy mesophyll | loose leaf cells with air gaps for gas movement
bundle sheath cells | cells wrapped around leaf veins, where C4 plants fix carbon a second time
the vascular cambium | the layer that adds secondary xylem inward and secondary phloem outward
the cork cambium | the layer that makes the outer bark
the apical meristem | dividing cells at the tip of a root or shoot that add length`);
  k.terms(A, 'part', `
the root cap | the cover that protects the growing tip and senses gravity
root hairs | thin extensions of epidermal cells that take in most of the water
the endodermis | the innermost ring of root cortex, which decides what enters the vascular tissue
the Casparian strip | a waxy band that forces water to pass through a living cell
the pericycle | the layer from which lateral roots grow
lenticels | small openings in bark that let gases through
the stamen | the pollen-making part of a flower, an anther on a filament
the carpel | the ovule-bearing part of a flower, with stigma, style and ovary
sepals | the outer flower parts that protect the bud
the receptacle | the swollen end of the stalk that holds the flower parts
the cotyledon | a seed leaf that feeds or shades the embryo
the endosperm | the triploid food store in many seeds
the hypocotyl | the part of a seedling's stem below the seed leaves
the radicle | the first root to come out of a seed
a rhizome | a stem that runs sideways underground, as in ginger
a tuber | a swollen underground stem that stores starch, as in a potato
a bulb | a short stem wrapped in fleshy storage leaves, as in an onion
a stolon | a stem that creeps above the ground and roots at its nodes, as in strawberry`);
  k.table(A, { 'monocots': { ask: n => `What are ${n} like in monocots?`, d: 'E' }, 'eudicots': { ask: n => `What are ${n} like in eudicots?` } }, `
leaf veins | parallel | branching like a net
flower parts | in threes | in fours or fives
root systems | fibrous, with many thin roots | a taproot with side branches
stem vascular bundles | scattered | arranged in a ring
pollen openings | one | three
seed leaves | one per seed | two per seed`);
  k.table(P, { 'main effect': { ask: n => `What is the main effect of ${n}?`, back: v => `Which plant hormone does this: ${v}?` }, 'common use or example': { ask: n => `Which use or example goes with ${n}?`, d: 'H' } }, `
auxin | makes cells grow longer and keeps side buds from growing | rooting powder for cuttings
cytokinins | drive cell division and delay aging of leaves | shoots in tissue culture
gibberellins | lengthen stems and start seed germination | larger seedless grapes
ethylene | ripens fruit and makes leaves drop | bananas ripening in a closed bag
abscisic acid | closes stomata in drought and keeps seeds dormant | wilting plants saving water
brassinosteroids | steroid signals for cell expansion and vascular growth | dwarf mutants that lack them
jasmonic acid | turns on defenses against chewing insects | the signal after a caterpillar bite
salicylic acid | sets up whole-plant resistance after infection | the compound related to aspirin`);
  k.terms(P, 'process or idea', `
transpiration | loss of water vapor from leaves, which pulls more water up
cohesion | water molecules clinging to one another, so the column in the xylem does not break
adhesion | water molecules clinging to the walls of xylem
root pressure | ions pumped into the root draw in water and push it up at night
guttation | droplets of xylem sap forced out at leaf edges in the early morning
the pressure flow model | sugar loaded at a source draws in water, and the pressure pushes sap to a sink
cavitation | an air bubble breaks the water column in a xylem vessel
turgor pressure | water pushing the membrane against the cell wall, which keeps leaves firm
phototropism | growth toward or away from light
gravitropism | roots growing down and shoots growing up
thigmotropism | growth in response to touch, as when a tendril coils
thigmonasty | a fast movement after touch in no set direction, as in the sensitive plant
photoperiodism | using night length to decide when to flower
vernalization | needing a long cold period before flowering
etiolation | pale, stretched growth in the dark
apical dominance | the main shoot tip holding back the side buds
abscission | the controlled dropping of leaves, flowers or fruit`);
  k.terms(B, 'molecule, stage or pathway', `
the light reactions | thylakoid steps that split water and make ATP, NADPH and oxygen
the Calvin cycle | stroma steps that fix carbon dioxide and build sugar
rubisco | the enzyme that joins carbon dioxide to RuBP
photosystem II | the complex called P680 that takes electrons from water
photosystem I | the complex called P700 that helps make NADPH
photorespiration | rubisco grabbing oxygen instead, which wastes energy
C4 photosynthesis | carbon is fixed in mesophyll by PEP carboxylase, then released in bundle sheath cells
CAM photosynthesis | stomata open at night and carbon waits as malate in the vacuole
chlorophyll a | the main pigment, found in every reaction center
carotenoids | yellow and orange pigments that widen the light range and protect against damage
anthocyanins | red to blue water-soluble pigments in vacuoles that change with pH
phytochrome | a pigment that switches between red and far-red forms
cellulose | long chains of beta glucose that give cell walls strength
lignin | a tough polymer that stiffens wood
starch | alpha glucose stored in plastids
alkaloids | bitter compounds with nitrogen, such as caffeine and nicotine
tannins | bitter compounds that bind proteins and put off grazers`);
  k.table(T, { 'main generation': { ask: n => `Which generation is the main one in ${n}?`, d: 'E' }, 'vascular tissue and seeds': { ask: n => `Do ${n} have vascular tissue and seeds?`, d: 'E' }, 'key feature': { ask: n => `Which feature helps identify ${n}?`, back: v => `Which plant group fits: ${v}?` } }, `
mosses | gametophyte | neither | capsules on stalks and rhizoids instead of roots
liverworts | gametophyte | neither | gemma cups and no stomata
ferns | sporophyte | vascular tissue but no seeds | sori under the fronds and coiled fiddleheads
horsetails | sporophyte | vascular tissue but no seeds | jointed hollow stems with silica
cycads | sporophyte | vascular tissue and naked seeds | palm-like leaves and large cones
ginkgo | sporophyte | vascular tissue and naked seeds | fan-shaped leaves with forked veins
conifers | sporophyte | vascular tissue and naked seeds | needles or scales and woody seed cones
flowering plants | sporophyte | vascular tissue and seeds inside fruit | flowers and double fertilization`);
  k.table(T, { 'recognition features': { ask: n => `How do you recognize ${n}?`, back: v => `Which plant family has these features: ${v}?`, dBack: 'M' }, 'members': { ask: n => `Which plants belong to ${n}?`, back: v => `Which family includes ${v}?` } }, `
Asteraceae | heads of many tiny florets that look like one flower | sunflower, daisy and lettuce
Fabaceae | pea-shaped flowers and pods, often with nitrogen-fixing nodules | beans, peas and clover
Poaceae | round hollow stems with nodes and wind-pollinated florets | wheat, corn and rice
Rosaceae | five petals and many stamens, often with thorny stems | apple, strawberry and cherry
Brassicaceae | four petals in a cross and six stamens, two of them short | cabbage, broccoli and mustard
Solanaceae | five joined petals and often poisonous alkaloids | tomato, potato and tobacco
Lamiaceae | square stems, opposite leaves and two-lipped flowers | basil, rosemary and sage
Apiaceae | umbrella-shaped flower clusters and hollow stems | carrot, celery and parsley
Orchidaceae | three petals with one forming a lip, and dust-like seeds | vanilla and slipper flowers
Liliaceae | six similar tepals, six stamens and often bulbs | tulip and Easter lily
Cucurbitaceae | trailing vines with tendrils and separate male and female flowers | squash, melon and cucumber
Cactaceae | spines growing from areoles on water-storing stems | prickly pear and saguaro`);
  k.terms(E, 'term', `
mycorrhizae | fungi living with roots that trade phosphorus and water for sugar
rhizobia | bacteria in legume root nodules that turn nitrogen gas into ammonia
allelopathy | a plant releasing chemicals that harm its neighbors, as black walnut does
an epiphyte | a plant that grows on another for support without feeding on it
a hemiparasite | a plant such as mistletoe that taps a host for water but still photosynthesizes
a holoparasite | a plant such as dodder that has almost no chlorophyll and takes everything from its host
a xerophyte | a plant suited to dry places, with thick cuticles or sunken stomata
a halophyte | a plant that tolerates salty soil
a hydrophyte | a plant that lives in water, often with air-filled tissue
primary succession | life starting on bare rock or lava with no soil
secondary succession | regrowth after a fire or clearing where soil remains
a pioneer species | the first kind to settle bare ground, such as lichen
a keystone species | one with a far larger effect on its community than its numbers suggest
an invasive species | one brought in from elsewhere that spreads and does harm`);
  k.table(E, { 'pollinator': { ask: n => `Which pollinator suits ${n}?`, back: v => `Which flowers suit ${v}?`, dBack: 'M' } }, `
red, tubular, scentless flowers | hummingbirds
white, sweet flowers that open at night | moths
blue or yellow flowers with ultraviolet guides and a landing spot | bees
flowers that look and smell like rotting meat | flies
large, pale, strong night flowers high on trees or cacti | bats
small green flowers with feathery stigmas and lots of dry pollen | wind`);
  k.table(Q, { 'too little causes': { ask: n => `What does too little ${n} do to a plant?`, back: v => `Which nutrient is a plant missing if it shows this: ${v}?`, dBack: 'M' }, 'job in the plant': { ask: n => `What does a plant use ${n} for?`, back: v => `Which nutrient has this job: ${v}?`, dBack: 'H' } }, `
nitrogen | older leaves turn evenly yellow and growth is slow | proteins, DNA and chlorophyll
phosphorus | dark or purple older leaves and weak roots | ATP, DNA and membranes
potassium | brown, scorched edges on older leaves | opening stomata and turning on enzymes
calcium | dying growing tips and blossom end rot | cell walls and signals
magnesium | yellow between the veins of older leaves | the center of chlorophyll
iron | yellow between the veins of the youngest leaves | electron carriers and making chlorophyll
sulfur | young leaves turn evenly pale | two amino acids and some vitamins
boron | hollow stems and dead buds | linking pectin in cell walls`);
  k.table(Q, { 'type of pathogen': { ask: n => `What kind of pathogen causes ${n}?` }, 'signs': { ask: n => `What are the signs of ${n}?`, back: v => `Which plant disease shows this: ${v}?` } }, `
crown gall | a bacterium, Agrobacterium | tumor-like lumps at the base of the stem
late blight of potato | a water mold, Phytophthora infestans | dark wet patches on leaves and rotting tubers
wheat stem rust | a fungus, Puccinia graminis | brick-red spore blisters on stems
tobacco mosaic | a virus | mottled light and dark green leaves
powdery mildew | several fungi, all living parasites | white dust on leaf surfaces
fire blight | a bacterium, Erwinia amylovora | blackened shoot tips bent like a shepherd's crook
Dutch elm disease | a fungus spread by bark beetles | whole branches wilting and yellowing in summer
root-knot | a nematode worm | swollen galls on roots`);
  k.terms(H, 'plant product', `
cotton | seed hairs that are nearly pure cellulose
linen | fibers from the stems of flax
hemp | strong bast fiber from Cannabis stems used in rope
rubber | latex tapped from Hevea trees
cork | the outer bark of an oak, cut without killing the tree
quinine | an antimalarial drug from cinchona bark
taxol | a cancer drug first found in yew bark
digoxin | a heart drug from foxglove
morphine | a painkiller from the milky sap of a poppy
aspirin's ancestor | salicin from willow bark
saffron | the dried stigmas of a crocus
cinnamon | the inner bark of a tropical tree
vanilla | the cured pods of an orchid
chocolate | fermented and roasted seeds of cacao
tequila | a drink from roasted agave hearts`);
  k.table(H, { 'fruit type': { ask: n => `Botanically, what kind of fruit is ${n}?`, back: v => `Which of these is this kind of fruit: ${v}?`, dBack: 'H' } }, `
a tomato | berry
a cherry | drupe, with one seed in a stony pit
an apple | pome
a strawberry | aggregate accessory fruit
a pineapple | multiple fruit
a raspberry | aggregate of drupelets
a peanut | legume
a sunflower "seed" | achene
a maple "helicopter" | samara
a cucumber | pepo
an orange | hesperidium
a grain of wheat | caryopsis`);
  k.lines(P, `
M | Write the overall equation for photosynthesis. | 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂
M | Where does the oxygen released by photosynthesis come from? | Water | Carbon dioxide ; Glucose ; RuBP | Photosystem II splits water. Labeled oxygen experiments proved it.
H | What do guard cells take in to open a stoma? | Potassium ions, followed by water | Sodium ions, followed by sugar ; Starch, followed by oxygen ; Calcium ions, followed by carbon dioxide | Water follows by osmosis and the swollen cells bow apart.
H | A short-day plant needs nights of at least 11 hours. A flash of red light interrupts a 14-hour night. Does it flower? | No, because the red light resets phytochrome and splits the night into two short ones.
E | Which plant part usually takes in the most water? | Root hairs | Leaves ; Bark ; Flowers | They multiply the surface area of the root.
M | Sugar moves in phloem from what to what? | From a source to a sink | From root to leaf only ; From leaf to root only ; From xylem to stomata | A tuber can be a sink in summer and a source in spring.
H | Which vessel type moves water faster, and what is the risk? | Wide vessels move far more water, because flow goes with the fourth power of the radius, but they lose their water column to air bubbles more easily.`);
  k.lines(A, `
H | How can you tell which way is out from the center on a tree stump? | New rings form at the outside, just under the bark | New rings form at the center ; Rings form only in the bark ; Rings form from both sides equally | The cambium sits between the wood and the bark.
M | Each annual ring has a light and a dark band. When does each form? | Light earlywood in spring and dark latewood in late summer | Dark in spring and light in fall ; Light in winter and dark in summer ; Both form in winter | Spring cells are wide, late cells are small with thick walls.
M | Double fertilization makes which two things? | A diploid zygote and a triploid endosperm | Two zygotes ; Two endosperms ; A haploid embryo and a diploid endosperm | One sperm joins the egg, the other joins two polar nuclei.
E | Which flower has both stamens and carpels? | A perfect flower | An imperfect flower ; A sterile flower ; A staminate flower | A complete flower also has petals and sepals.
H | Plants with male and female flowers on separate individuals are called what? | Dioecious | Monoecious ; Perfect ; Complete | Holly and willow are examples. Corn is monoecious.`);
  k.calc(P, 'M', 14, r => { const s = r.pick([[-0.3, -0.1], [-0.5, -0.2], [-0.7, 0], [-0.9, 0.4], [-1.2, 0.5], [-0.8, 0.3], [-1.0, 0.2], [-0.6, 0.6], [-1.4, 0.7], [-0.4, 0.1], [-1.1, 0.9], [-1.5, 0.8], [-0.2, 0.1], [-1.3, 0.3]]); const v = +(s[0] + s[1]).toFixed(1), f = z => `${z.toFixed(1).replace('-', '−')} MPa`; return { q: `A plant cell has a solute potential of ${f(s[0])} and a pressure potential of ${f(s[1])}. What is its water potential?`, a: f(v), w: [f(s[0] - s[1]), f(-v || 0.1), f(s[1]), f(s[0] * 2)], x: `Water potential = solute + pressure = ${f(v)}.` }; });
  k.calc(P, 'H', 14, r => { const c = r.step(0.1, 0.8, 0.05), t = r.pick([15, 20, 22, 25, 27, 30]), i = r.pick([1, 1, 2]); const v = -i * c * 0.0831 * (t + 273); return { q: `Find the solute potential of a ${c} M ${i === 2 ? 'NaCl' : 'sucrose'} solution at ${t} °C. Use R = 0.0831 L·bar/(mol·K).`, a: v, u: 'bar', w: [-v, -i * c * 0.0831 * t, v * (i === 2 ? 0.5 : 2)], x: `Ψs = −iCRT = −${i} × ${c} × 0.0831 × ${t + 273}.` }; });
  k.calc(E, 'M', 12, r => { const p = r.step(8000, 24000, 1000), n = r.int(1, 3); const v = p * 0.1 ** n; return { q: `Plants in a meadow store ${p.toLocaleString('en-US')} kcal/m² a year. With 10% passed on at each step, how much reaches the ${['', 'plant eaters', 'first meat eaters', 'second meat eaters'][n]}?`, a: v, u: 'kcal/m² per year', w: [p * 0.1 ** (n + 1), p * 0.1 ** (n - 1) * 0.9, p * 0.2 ** n], x: `Multiply by 0.10 ${n} time${n > 1 ? 's' : ''}.` }; });
  k.calc(E, 'E', 12, r => { const g = r.step(900, 4000, 100), q = r.step(200, 800, 50); return { q: `A forest has a gross primary productivity of ${g} g C/m² per year and its plants respire ${q} g C/m² per year. Find the net primary productivity.`, a: `${g - q} g C/m² per year`, w: [`${g + q} g C/m² per year`, `${q} g C/m² per year`, `${(g / q).toFixed(1)} g C/m² per year`], x: `NPP = GPP − respiration = ${g} − ${q}.` }; });
  k.calc(E, 'H', 10, r => { const n = [r.int(5, 40), r.int(5, 40), r.int(2, 30)], N = n[0] + n[1] + n[2]; const d = n.reduce((s, v) => s + (v / N) ** 2, 0); return { q: `A plot has ${n[0]} oaks, ${n[1]} maples and ${n[2]} birches. Find Simpson's diversity index, 1 − Σp².`, a: 1 - d, w: [d, 1 / d, 1 - Math.sqrt(d)], x: `Σp² = ${d.toFixed(3)}, so 1 − ${d.toFixed(3)} = ${(1 - d).toFixed(3)}.` }; });
};
