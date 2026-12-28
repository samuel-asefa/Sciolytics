export default k => {
  const P = 'Specimen Identification & Properties (Minerals)', K = 'Specimen Identification & Properties (Rocks)', G = 'General Geology & Crystallography', B = "Phase Diagrams & Bowen's Reaction Series", E = 'Earth History & Environments', U = 'Uses & Economic Geology';
  k.table(P, { 'chemical formula': { ask: n => `What is the chemical formula of ${n}?`, back: v => `Which mineral has the formula ${v}?`, dBack: 'M', d: 'H' }, 'Mohs hardness': { ask: n => `What is the Mohs hardness of ${n}?` }, 'best clue': { ask: n => `What is the best clue for identifying ${n}?`, back: v => `Which mineral is this: ${v}?` } }, `
quartz | SiO₂ | 7 | glassy, no cleavage, curved fracture and six-sided crystals
orthoclase | KAlSi₃O₈ | 6 | pink to white with two cleavages at right angles and no fine lines
albite | NaAlSi₃O₈ | 6 to 6.5 | white with fine parallel grooves on its cleavage faces
muscovite | KAl₂(AlSi₃O₁₀)(OH)₂ | 2 to 2.5 | silvery, clear sheets that bend and spring back
biotite | K(Mg,Fe)₃AlSi₃O₁₀(OH)₂ | 2.5 to 3 | black, shiny sheets that peel
olivine | (Mg,Fe)₂SiO₄ | 6.5 to 7 | glassy, sugary green grains with no good cleavage
augite | (Ca,Na)(Mg,Fe,Al)(Si,Al)₂O₆ | 5.5 to 6 | dark green to black, stubby, cleavages near 90°
hornblende | a complex calcium magnesium iron silicate with OH | 5 to 6 | black and splintery, cleavages at 56° and 124°
talc | Mg₃Si₄O₁₀(OH)₂ | 1 | greasy feel and scratched by a fingernail
kaolinite | Al₂Si₂O₅(OH)₄ | 2 to 2.5 | white, earthy, sticks to the tongue and smells like clay when damp
calcite | CaCO₃ | 3 | rhombic cleavage, double images and strong fizz in cold acid
dolomite | CaMg(CO₃)₂ | 3.5 to 4 | curved pink crystals that fizz only when powdered
gypsum | CaSO₄·2H₂O | 2 | scratched by a fingernail, clear or fibrous and not springy
halite | NaCl | 2.5 | cubic cleavage and salty taste
fluorite | CaF₂ | 4 | purple or green cubes that cleave into eight-sided shapes
apatite | Ca₅(PO₄)₃(F,Cl,OH) | 5 | six-sided green or brown crystals just scratched by a knife
barite | BaSO₄ | 3 to 3.5 | surprisingly heavy for a pale mineral, often in blades or roses
galena | PbS | 2.5 to 2.75 | very heavy, silver cubes with a gray streak
sphalerite | ZnS | 3.5 to 4 | resinous luster and a pale yellow streak that smells of rotten eggs
pyrite | FeS₂ | 6 to 6.5 | brassy cubes with grooved faces and a greenish black streak
chalcopyrite | CuFeS₂ | 3.5 to 4 | brass yellow with a rainbow tarnish, softer than fool's gold
bornite | Cu₅FeS₄ | 3 to 3.25 | bronze that tarnishes purple and blue, called peacock ore
hematite | Fe₂O₃ | 5 to 6.5 | red-brown streak whatever its color
magnetite | Fe₃O₄ | 5.5 to 6.5 | black and strongly magnetic
goethite | FeO(OH) | 5 to 5.5 | yellow-brown streak
malachite | Cu₂CO₃(OH)₂ | 3.5 to 4 | bright green bands, and it fizzes in acid
azurite | Cu₃(CO₃)₂(OH)₂ | 3.5 to 4 | deep blue with a light blue streak
corundum | Al₂O₃ | 9 | barrel-shaped six-sided crystals that scratch topaz
topaz | Al₂SiO₄(F,OH)₂ | 8 | glassy prisms with one perfect cleavage across the length
beryl | Be₃Al₂Si₆O₁₈ | 7.5 to 8 | flat-topped six-sided prisms, often green or blue
tourmaline | a complex boron silicate | 7 to 7.5 | grooved prisms with a rounded triangle cross section
sulfur | S | 1.5 to 2.5 | bright yellow, light and smelly when warmed
graphite | C, in sheets | 1 to 2 | gray, greasy and marks paper
diamond | C, in a 3-D network | 10 | the hardest natural mineral, with brilliant luster
native copper | Cu | 2.5 to 3 | copper-red metal that bends and turns green
gold | Au | 2.5 to 3 | golden streak, very dense and easily hammered
cinnabar | HgS | 2 to 2.5 | bright red with a scarlet streak
kyanite | Al₂SiO₅ | 4.5 to 7, depending on direction | blue blades that are harder across than along
staurolite | an iron aluminum silicate with OH | 7 to 7.5 | brown crystals that cross each other
rhodochrosite | MnCO₃ | 3.5 to 4 | pink bands and slow fizzing in warm acid`);
  k.table(U, { 'main use': { ask: n => `What is a main use of ${n}?`, back: v => `Which mineral is used for this: ${v}?` } }, `
galena | the main ore of lead
sphalerite | the main ore of zinc
hematite | the main ore of iron
bauxite | the main ore of aluminum, though really a rock
chalcopyrite | the most common ore of copper
cinnabar | the main ore of mercury
gypsum | wallboard and plaster
halite | table salt and road salt
fluorite | a flux in steel making and a source of fluorine
apatite | phosphate fertilizer
barite | heavy drilling mud and stomach X-rays
talc | cosmetics, paint and soft carving stone
kaolinite | porcelain and glossy paper
graphite | pencil lead and dry lubricant
corundum | abrasives and the gems ruby and sapphire
quartz | glass and watch crystals
calcite | cement
beryl | a light metal and the gems emerald and aquamarine
muscovite | electrical insulation and glittery paint
sulfur | sulfuric acid and vulcanized rubber`);
  k.table(K, { 'type': { ask: n => `What type of rock is ${n}?`, d: 'E' }, 'how to know it': { ask: n => `How do you recognize ${n}?`, back: v => `Which rock is this: ${v}?` } }, `
granite | intrusive igneous | coarse interlocking pink or white feldspar, gray quartz and dark specks
diorite | intrusive igneous | coarse salt-and-pepper look with little or no quartz
gabbro | intrusive igneous | coarse, dark and rich in pyroxene
peridotite | intrusive igneous | green and heavy, mostly olivine
pegmatite | intrusive igneous | giant crystals, often larger than 2 cm
rhyolite | extrusive igneous | fine-grained and light, pink or gray, sometimes banded
andesite | extrusive igneous | fine-grained gray, often with visible feldspar crystals
basalt | extrusive igneous | fine-grained, dark and heavy
obsidian | extrusive igneous | black glass with curved fracture
pumice | extrusive igneous | light and frothy enough to float
scoria | extrusive igneous | dark red or black with many bubbles, and it sinks
tuff | extrusive igneous | hardened volcanic ash with bits of pumice
conglomerate | clastic sedimentary | rounded pebbles cemented together
breccia | clastic sedimentary | sharp, angular pieces cemented together
sandstone | clastic sedimentary | gritty, with grains you can see and feel
arkose | clastic sedimentary | gritty and pink, with a lot of feldspar
shale | clastic sedimentary | clay-sized grains that split into thin sheets
siltstone | clastic sedimentary | gritty on the teeth with grains too small to see
fossil limestone | biochemical sedimentary | shells that fizz in acid
chalk | biochemical sedimentary | soft, white and powdery, and it fizzes in acid
coquina | biochemical sedimentary | loosely cemented broken shells
chert | biochemical or chemical sedimentary | very hard and smooth, breaking with curved, sharp edges
travertine | chemical sedimentary | banded and porous, from springs and caves
bituminous coal | organic sedimentary | black and light with dull and bright bands
slate | foliated metamorphic | dull, flat sheets that ring when tapped
phyllite | foliated metamorphic | a silky sheen on wavy surfaces
schist | foliated metamorphic | sparkling visible mica flakes, often with garnets
gneiss | foliated metamorphic | light and dark bands of coarse minerals
marble | nonfoliated metamorphic | sugary crystals that fizz in acid
quartzite | nonfoliated metamorphic | very hard, breaking through the grains
soapstone | nonfoliated metamorphic | slippery and easily carved
serpentinite | nonfoliated metamorphic | green, smooth and mottled like snakeskin
amphibolite | metamorphic, weakly foliated or not | dark, rich in hornblende and plagioclase`);
  k.table(K, { 'parent rock': { ask: n => `What is the parent rock of ${n}?`, back: v => `Which metamorphic rock comes from ${v}?`, dBack: 'M' } }, `
slate | shale
marble | limestone
quartzite | quartz sandstone
serpentinite | peridotite
greenschist | basalt at low grade
amphibolite | basalt at medium grade
eclogite | basalt at very high pressure
anthracite | bituminous coal`);
  k.terms(G, 'term', `
cleavage | breaking along flat planes of weak bonds
fracture | breaking with no regular flat planes
luster | the way a surface reflects light
streak | the color of a mineral's powder on unglazed tile
specific gravity | how heavy a mineral is compared with the same volume of water
tenacity | how a mineral resists breaking, bending or tearing
twinning | two crystals grown together in a symmetrical way
polymorphs | minerals with the same formula but different structures
isomorphs | minerals with the same structure but swapped elements
a pseudomorph | one mineral that has taken the outer shape of another
chatoyancy | a cat's-eye band of light from parallel fibers
asterism | a star of light on a polished stone
fluorescence | glowing in ultraviolet light
double refraction | one image seen as two through a clear crystal
solid solution | a range of compositions between two end members
botryoidal habit | rounded masses like a bunch of grapes
a geode | a hollow rock lined with crystals
porphyritic texture | large crystals set in a fine background
vesicular texture | full of gas bubble holes
foliation | parallel layering made by squeezing`);
  k.table(G, { 'silica arrangement': { ask: n => `How are the silica tetrahedra joined in ${n}?`, back: v => `Which mineral has this silicate structure: ${v}?`, dBack: 'H' } }, `
olivine | isolated tetrahedra
beryl | six-membered rings
augite | single chains
hornblende | double chains
muscovite | sheets
quartz | a 3-D framework
epidote | a mix of single and paired tetrahedra`);
  k.table(G, { 'axes': { ask: n => `What are the axes and angles of the ${n} system?`, back: v => `Which crystal system has ${v}?`, dBack: 'M', d: 'H' }, 'example': { ask: n => `Which mineral crystallizes in the ${n} system?`, back: v => `Which crystal system does ${v} belong to?` } }, `
isometric | three equal axes at right angles | halite
tetragonal | two equal axes and one different, all at right angles | zircon
orthorhombic | three unequal axes at right angles | barite
hexagonal | three equal axes at 120° and one at right angles to them | beryl
monoclinic | three unequal axes with one angle not 90° | gypsum
triclinic | three unequal axes with no right angles | kyanite`);
  k.terms(B, 'term', `
the discontinuous series | olivine, pyroxene, amphibole, then biotite as magma cools
the continuous series | plagioclase changing smoothly from calcium-rich to sodium-rich
fractional crystallization | early crystals settle out and change what melt is left
partial melting | the minerals with the lowest melting points melt first
assimilation | magma melting and mixing in the rock around it
the solidus | the line below which everything is solid
the liquidus | the line above which everything is melted
the eutectic point | the lowest temperature at which a mix can stay liquid
flux melting | water lowers the melting point of hot mantle, as at subduction zones
decompression melting | hot rock rises and melts as pressure drops, as at mid-ocean ridges
a felsic magma | rich in silica, thick and often explosive
a mafic magma | rich in iron and magnesium, runny and hot`);
  k.terms(E, 'term', `
the law of superposition | in undisturbed layers the oldest is at the bottom
cross-cutting relationships | a feature is younger than whatever it cuts
an angular unconformity | flat layers sitting on tilted, eroded ones
a nonconformity | sedimentary layers sitting on igneous or metamorphic rock
a disconformity | a buried erosion surface between parallel layers
an index fossil | a widespread species that lived for a short time
cross-bedding | slanted layers left by moving dunes or ripples
graded bedding | coarse grains at the bottom and fine ones at the top, as from a turbidity current
mud cracks | polygons that show wet mud dried in the air
contact metamorphism | baking of rock next to magma
regional metamorphism | heat and pressure over a wide area as mountains form
hydrothermal metamorphism | hot, mineral-rich water changing rock, as near ocean ridges
lithification | sediment turning to rock by compaction and cement
an index mineral | one that shows the temperature and pressure a rock reached`);
  k.lines(B, `
E | Which mineral crystallizes first from cooling basalt magma? | Olivine | Quartz ; Muscovite ; Orthoclase | It has the highest melting point of the common ones.
E | Which common mineral is last to crystallize and most resistant to weathering? | Quartz | Olivine ; Pyroxene ; Calcium plagioclase | Goldich's weathering order runs the same way as Bowen's series.
M | Kyanite, andalusite and sillimanite have the same formula. What do they tell a geologist? | The temperature and pressure of metamorphism | The age of the rock ; The parent rock's fossils ; The amount of iron | Kyanite means high pressure, sillimanite high temperature and andalusite low pressure.
H | Put these in order of rising metamorphic grade: garnet, chlorite, sillimanite, biotite. | Chlorite, biotite, garnet, sillimanite | Biotite, chlorite, sillimanite, garnet ; Garnet, biotite, chlorite, sillimanite ; Sillimanite, garnet, biotite, chlorite | These are Barrow's zones for shale.`);
  k.lines(G, `
E | What are the five parts of the definition of a mineral? | Naturally occurring, inorganic, solid, orderly crystal structure and definite composition
E | Which two elements are most common in Earth's crust? | Oxygen and silicon | Iron and nickel ; Silicon and aluminum ; Oxygen and iron | That is why silicates are the largest mineral group.
M | A mineral scratches fluorite but not orthoclase, and a knife barely scratches it. About how hard is it? | 5 | 3 ; 7 ; 9 | Fluorite is 4, orthoclase is 6 and a knife is about 5.5.
E | Put these in order from softest to hardest: quartz, talc, calcite, corundum. | Talc, calcite, quartz, corundum | Calcite, talc, corundum, quartz ; Talc, quartz, calcite, corundum ; Corundum, quartz, calcite, talc | They are 1, 3, 7 and 9.
M | How do you tell calcite from quartz without a crystal shape? | Calcite is scratched by a knife, cleaves into rhombs and fizzes in acid. Quartz does none of these.`);
  k.rank(P, 'M', 34, [['talc', 1], ['gypsum', 2], ['calcite', 3], ['fluorite', 4], ['apatite', 5], ['orthoclase', 6], ['quartz', 7], ['topaz', 8], ['corundum', 9], ['diamond', 10]], 'Which of these is the hardest?', 'Which of these is the softest?');
  k.rank(P, 'H', 26, [['gold', 19.3], ['native silver', 10.5], ['native copper', 8.9], ['cinnabar', 8.1], ['galena', 7.5], ['magnetite', 5.2], ['barite', 4.5], ['malachite', 4.0], ['fluorite', 3.2], ['calcite', 2.71], ['quartz', 2.65], ['gypsum', 2.3], ['sulfur', 2.05]], 'Which of these is the densest?', 'Which of these is the least dense?', v => `(${v})`);
  k.calc(G, 'M', 18, r => { const w = r.step(20, 300, 1), g = r.pick([2.32, 2.65, 2.71, 3.18, 3.3, 3.5, 4.5, 5.0, 5.2, 7.5]); const m = +(w * (1 - 1 / g)).toFixed(1); return { q: `A sample weighs ${w}.0 g in air and ${m} g hung in water. Find its specific gravity.`, a: w / (w - m), w: [w / m, m / (w - m), (w + m) / w], x: `${w} ÷ (${w} − ${m}).` }; });
  k.calc(E, 'M', 16, r => { const n = r.int(1, 5), i = r.pick([['carbon-14', 5730, 'years'], ['uranium-235', 704, 'million years'], ['potassium-40', 1250, 'million years'], ['uranium-238', 4470, 'million years']]); return i[0] === 'uranium-238' && n > 1 ? null : i[0] === 'potassium-40' && n > 3 ? null : { q: `${i[0][0].toUpperCase() + i[0].slice(1)} has a half-life of ${i[1].toLocaleString('en-US')} ${i[2]}. A sample keeps ${100 / 2 ** n}% of the original amount. How old is it?`, a: `${(n * i[1]).toLocaleString('en-US')} ${i[2]}`, w: [(n + 1) * i[1], i[1] / 2 ** n, i[1] * 2 ** n + i[1], i[1] * (n + 0.5)].map(v => `${Math.round(v).toLocaleString('en-US')} ${i[2]}`), x: `${n} half-li${n > 1 ? 'ves' : 'fe'} have passed.` }; });
};
