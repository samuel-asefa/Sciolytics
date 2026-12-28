export default k => {
  const C = 'Water Cycle & Budget', D = 'Drainage Basins', F = 'Channels, Flow & Sediment', L = 'River Landforms & Floods', G = 'Groundwater & Karst', K = 'Lakes, Wetlands & Ice', P = 'Climate & Human Change';
  k.terms(C, 'process', `
evaporation | liquid water becoming vapor at a surface
transpiration | plants releasing vapor from their leaves
sublimation | snow or ice turning straight into vapor
infiltration | water soaking into the ground surface
percolation | water moving down through soil and rock
interception | leaves and litter catching rain before it reaches the ground
overland flow | water moving across the land because it cannot soak in
throughflow | water moving sideways through soil toward a stream
baseflow | groundwater feeding a stream between storms
recharge | water adding to an aquifer
residence time | the average time water stays in one store
Hortonian runoff | rain falling faster than the ground can take it in
saturation excess runoff | rain running off because the ground is already full`);
  k.terms(D, 'term', `
a drainage divide | the high ground that separates one basin from the next
a watershed | all the land that drains to one point
a dendritic pattern | branches like a tree, on rock that is the same everywhere
a trellis pattern | long parallel valleys with short side streams, on tilted and folded rock
a rectangular pattern | right-angle bends that follow joints and faults
a radial pattern | streams running out from a high point such as a volcano
a centripetal pattern | streams running into a low basin
a deranged pattern | random streams, lakes and swamps on land left by glaciers
a parallel pattern | many streams running the same way down a steep, even slope
stream capture | one stream cutting back into a divide and taking another's water
drainage density | total stream length divided by basin area
bifurcation ratio | the number of streams of one order divided by the number of the next
stream order | a number that grows only when two equal streams meet`);
  k.terms(F, 'term', `
discharge | the volume of water passing a point each second
the thalweg | the line of deepest, usually fastest water along a channel
gradient | the drop in height divided by distance along the stream
the hydraulic radius | cross-section area divided by wetted perimeter
the wetted perimeter | the length of bed and banks touched by water
laminar flow | smooth layers of water sliding past each other
turbulent flow | swirling, mixed water, as in nearly all rivers
bed load | sand and gravel that roll, slide or hop along the bottom
suspended load | silt and clay carried within the water
dissolved load | ions carried in solution
competence | the largest particle a stream can move
capacity | the total amount of sediment a stream can carry
saltation | grains moving in short hops
abrasion | sediment grinding the bed and banks like sandpaper
hydraulic action | the force of moving water prying rock loose
base level | the lowest height to which a stream can cut
a graded stream | one in balance, neither cutting nor filling overall
a knickpoint | a sudden steepening, such as a waterfall, that moves upstream`);
  k.terms(L, 'landform', `
a meander | a wide bend that grows as the outer bank erodes
a cut bank | the steep outer side of a bend, where water is fastest
a point bar | sand and gravel laid down on the inside of a bend
an oxbow lake | a bend cut off from the river
a braided channel | many shifting threads between bars, from too much sediment
a natural levee | a ridge along the bank built by floods dropping coarse sediment first
a floodplain | flat land beside a river, built by floods and shifting bends
a river terrace | an old valley floor left high as the river cut down
an alluvial fan | a cone of sediment where a steep stream reaches flat land
a delta | sediment dropped where a river enters standing water
a pothole | a round hole drilled in bedrock by swirling stones
a yazoo stream | a tributary that runs beside the main river, held out by its levee
a canyon | a deep, steep valley cut faster than its walls wear back
an incised meander | a winding bend cut deep into rock after uplift`);
  k.terms(G, 'term', `
porosity | the share of a rock or soil that is open space
permeability | how easily water passes through a material
an aquifer | rock or sediment that stores water and lets it flow to wells
an aquitard | a layer that slows water down, such as clay
the water table | the top of the saturated zone
the vadose zone | the ground above the saturated part, with air and water in its pores
a confined aquifer | one trapped under a layer of low permeability and under pressure
an unconfined aquifer | one open to recharge from the surface right above it
a perched water table | a small saturated area sitting on a clay lens above the main one
a cone of depression | the dip in water level around a pumping well
an artesian well | one where pressure lifts water above the top of the aquifer
a spring | a place where groundwater flows out at the surface
a sinkhole | a pit formed when the roof of a cavity falls or limestone dissolves
a disappearing stream | surface water that drops into a cave system
a stalactite | a deposit hanging from a cave ceiling
a stalagmite | a deposit growing up from a cave floor
saltwater intrusion | seawater moving inland as fresh groundwater is pumped`);
  k.table(G, { 'porosity': { ask: n => `Is the porosity of ${n} usually high or low, and why?`, d: 'H' }, 'permeability': { ask: n => `How permeable is ${n}?` } }, `
clay | high, with many tiny pores between flat grains | very low, because the pores are tiny and hold water tightly
well-sorted gravel | moderate to high, with large even gaps | very high, because the gaps are wide and connected
poorly sorted till | low, because small grains fill the gaps | low, because fine grains block the paths
unfractured granite | very low, with interlocking crystals | almost none, unless it cracks
cavernous limestone | variable, from dissolved openings | very high along its channels
pumice | very high, full of gas bubbles | low, because the bubbles are not connected`);
  k.terms(K, 'term', `
a kettle lake | fills a hole left by a buried block of ice
a tarn | fills a cirque carved by a mountain glacier
a rift lake | fills a valley where the crust is pulling apart, such as Baikal
a caldera lake | fills a collapsed volcano, such as Crater Lake
a playa lake | fills a flat desert basin after rain and then dries up
the epilimnion | the warm, mixed upper layer of a summer lake
the hypolimnion | the cold, still bottom layer of a summer lake
the metalimnion | the middle layer where temperature changes fast
a dimictic lake | mixes fully twice a year, in spring and fall
a seiche | water sloshing back and forth in a basin after wind or pressure change
a bog | an acidic, peat-filled wetland fed by rain, with sphagnum moss
a fen | a peat-filled wetland fed by groundwater, less acidic
a marsh | a wetland of grasses and reeds with little or no peat
a swamp | a wetland with trees or shrubs
an outburst flood | a sudden release from a lake dammed by ice or moraine
an esker | a winding ridge laid down by a stream under a glacier`);
  k.terms(P, 'term', `
the Clean Water Act | the 1972 U.S. law that limits pollution into surface water
channelization | straightening a river, which speeds flow and moves floods downstream
a dam | traps sediment and leaves clear, erosive water below it
an artificial levee | keeps small floods in but raises water levels elsewhere
impervious cover | pavement and roofs that make floods higher and faster
a retention pond | holds storm water and lets sediment settle
land subsidence | ground sinking after too much groundwater is pumped
paleohydrology | working out past floods and rivers from their deposits
the rain shadow | dry land on the downwind side of mountains
a monsoon | a seasonal wind shift that brings a wet summer
the ENSO cycle | shifts in Pacific warmth that move rain and drought around the world
desalination | removing salt from seawater to make it drinkable`);
  k.lines(C, `
E | Where is most of Earth's water? | The oceans, about 97% | Glaciers, about 50% ; Groundwater, about 30% ; Lakes and rivers, about 20% | Only about 2.5 to 3% is fresh.
E | Where is most of Earth's fresh water? | Glaciers and ice sheets | Rivers ; Lakes ; The atmosphere | Ice holds a bit over two thirds of it. Groundwater holds most of the rest.
M | Write the water budget for a basin. | Precipitation = runoff + evapotranspiration + change in storage
M | Which store has the shortest residence time? | The atmosphere, about nine days | The ocean ; Deep groundwater ; Ice sheets | The ocean's is about 3,000 years.`);
  k.lines(F, `
M | Two streams of order 2 meet. What order is the stream below? | 3 | 2 ; 4 ; 1 | In Strahler's system the order goes up only when equal orders join.
M | A stream of order 3 meets one of order 2. What order is the stream below? | 3 | 5 ; 4 ; 2 | The larger number carries on.
H | On the Hjulström curve, why is clay harder to pick up than sand? | Clay particles stick together and lie smooth, so faster water is needed to lift them, though they stay suspended easily afterward.
M | Going downstream, what usually happens to discharge, width and gradient? | Discharge and width grow, and gradient falls | All three grow ; All three fall ; Discharge falls and gradient grows | Tributaries add water while the land flattens.
E | On which side of a bend is water fastest? | The outside | The inside ; The middle only ; Both are equal | That is why the outer bank erodes.`);
  k.lines(L, `
M | What does a "100-year flood" mean? | A flood with a 1% chance in any year | A flood that comes exactly every 100 years ; The largest flood ever ; A flood lasting 100 days | It can happen two years in a row.
M | How does a city change a storm hydrograph? | The peak comes sooner and higher | The peak comes later and lower ; Nothing changes ; Baseflow rises sharply | Pavement and pipes carry rain to the stream quickly.
M | Which delta is shaped mainly by the river, like a bird's foot? | The Mississippi | The Nile ; The Ganges-Brahmaputra ; The São Francisco | The Nile is wave-shaped and the Ganges is tide-shaped.
H | Lag time on a hydrograph is measured between which two things? | Peak rainfall and peak discharge | First rain and last rain ; Two floods ; Baseflow and overland flow | Short lag means a flashy basin.`);
  k.calc(F, 'E', 16, r => { const w = r.step(3, 60, 1), d = r.step(0.4, 5, 0.1), v = r.step(0.2, 2.6, 0.1); return { q: `A stream is ${w} m wide and averages ${d} m deep, with water moving at ${v} m/s. Find its discharge.`, a: w * d * v, u: 'm³/s', w: [w * d, w * v, w * d / v], x: `${w} × ${d} × ${v}.` }; });
  k.calc(F, 'M', 14, r => { const a = r.step(300, 2400, 20), b = a - r.step(20, 280, 10), km = r.step(4, 60, 1); return { q: `A stream drops from ${a} m to ${b} m over ${km} km. Find its gradient.`, a: (a - b) / km, u: 'm/km', w: [a / km, km / (a - b), (a + b) / km], x: `(${a} − ${b}) ÷ ${km}.` }; });
  k.calc(F, 'H', 16, r => { const w = r.step(4, 30, 1), d = r.step(0.5, 3, 0.1), s = r.pick([0.0005, 0.001, 0.002, 0.004, 0.005]), n = r.pick([0.03, 0.035, 0.04, 0.05]); const R = w * d / (w + 2 * d); const v = R ** (2 / 3) * Math.sqrt(s) / n; return { q: `A rectangular channel is ${w} m wide and ${d} m deep with slope ${s} and Manning's n = ${n}. Find the flow speed.`, a: v, u: 'm/s', w: [d ** (2 / 3) * Math.sqrt(s) / n * 1.6, R * Math.sqrt(s) / n + 0.05, v * w * d], x: `R = ${(w * d).toFixed(1)} ÷ ${(w + 2 * d).toFixed(1)} = ${R.toFixed(2)} m. v = R^(2/3) × √S ÷ n.`.replace('^(2/3)', ' to the 2/3') }; });
  k.calc(D, 'M', 14, r => { const L = r.step(20, 400, 5), A = r.step(8, 160, 2); return { q: `A basin of ${A} km² has ${L} km of streams. Find its drainage density.`, a: L / A, u: 'km/km²', w: [A / L, L * A, L / Math.sqrt(A)], x: `${L} ÷ ${A}.` }; });
  k.calc(D, 'M', 12, r => { const n2 = r.int(3, 30), n1 = r.int(n2 * 2, n2 * 6); return { q: `A basin has ${n1} first-order and ${n2} second-order streams. Find the bifurcation ratio.`, a: n1 / n2, w: [n2 / n1, n1 - n2, n1 / (n1 + n2)], x: `${n1} ÷ ${n2}.` }; });
  k.calc(L, 'M', 14, r => { const n = r.int(19, 99), m = r.int(1, 8); return { q: `In ${n} years of records, a flood ranks number ${m} in size. Find its recurrence interval.`, a: (n + 1) / m, u: 'years', w: [n / (m + 1), m / (n + 1) * 100, n * m], x: `(${n} + 1) ÷ ${m}.` }; });
  k.calc(L, 'H', 14, r => { const T = r.pick([10, 20, 25, 50, 100, 200, 500]), n = r.pick([5, 10, 20, 30, 50]); const v = 100 * (1 - (1 - 1 / T) ** n); return { q: `What is the chance of at least one ${T}-year flood in the next ${n} years?`, a: v, u: '%', w: [100 * n / T, 100 / T, 100 - v], x: `1 − (1 − 1/${T}) multiplied by itself ${n} times.` }; });
  k.calc(G, 'H', 16, r => { const K = r.step(0.5, 40, 0.5), i = r.step(2, 30, 1), l = r.step(200, 2000, 100), A = r.step(50, 900, 50); return { q: `An aquifer has K = ${K} m/day. Head drops ${i} m over ${l} m through an area of ${A} m². Find the flow by Darcy's law.`, a: K * i / l * A, u: 'm³/day', w: [K * l / i * A / 1000, K * i / l, i / l * A], x: `${K} × ${i}/${l} × ${A}.` }; });
  k.calc(G, 'H', 12, r => { const K = r.step(1, 40, 1), g = r.pick([0.002, 0.004, 0.005, 0.01, 0.02]), n = r.pick([0.2, 0.25, 0.3, 0.35]); return { q: `K is ${K} m/day, the hydraulic gradient is ${g} and porosity is ${n}. How fast does the groundwater itself move?`, a: K * g / n, u: 'm/day', w: [K * g, K * g * n, K / g / 1000], x: `Seepage speed = K × i ÷ porosity.` }; });
  k.calc(G, 'E', 12, r => { const V = r.pick([200, 250, 400, 500, 800, 1000]), p = r.int(20, V * 0.05 | 0) * 10; return p / V > 0.55 ? null : { q: `A ${V} cm³ sample holds ${p} cm³ of water when full. Find its porosity.`, a: 100 * p / V, u: '%', w: [100 * V / p, 100 * (V - p) / V, 100 * p / (V + p)], x: `${p} ÷ ${V} × 100.` }; });
  k.calc(C, 'M', 14, r => { const p = r.step(500, 2200, 50), q = r.step(100, 700, 50), s = r.step(-60, 60, 20); return p - q - s < 100 ? null : { q: `A basin gets ${p} mm of precipitation and has ${q} mm of runoff in a year. Storage changes by ${s < 0 ? '−' + -s : s} mm. Find the evapotranspiration.`, a: `${(p - q - s).toLocaleString('en-US')} mm`, w: [p - q + s, p + q, p - q - 2 * s, p - s].map(v => `${v.toLocaleString('en-US')} mm`), x: `P − runoff − storage change = ${p} − ${q} − (${s}).` }; });
  k.calc(C, 'M', 12, r => { const v = r.step(50, 900, 10), f = r.step(2, 45, 1); return { q: `A lake holds ${v} million m³ and ${f} million m³ flows through each year. What is the residence time?`, a: v / f, u: 'years', w: [f / v, v * f, v - f], x: `${v} ÷ ${f}.` }; });
};
