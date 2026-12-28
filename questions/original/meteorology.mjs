export default k => {
  const A = 'The Atmosphere', C = 'Moisture, Clouds & Stability', F = 'Air Masses & Fronts', T = 'Thunderstorms & Tornadoes', H = 'Tropical Storms', W = 'Winter Storms & Floods', O = 'Weather Instruments & Forecasting';
  k.table(A, { 'height': { ask: n => `About how high is the ${n}?`, d: 'E' }, 'temperature with height': { ask: n => `How does temperature change going up through the ${n}?` }, 'known for': { ask: n => `What is the ${n} known for?`, back: v => `Which layer of the atmosphere is known for ${v}?` } }, `
troposphere | ground to about 12 km | falls about 6.5 °C per km | nearly all weather and most water vapor
stratosphere | about 12 to 50 km | rises, because ozone absorbs ultraviolet light | the ozone layer and smooth jet flights
mesosphere | about 50 to 85 km | falls to the coldest point in the atmosphere | meteors burning up
thermosphere | about 85 to 600 km | rises to very high values in extremely thin air | auroras and the space station
exosphere | above about 600 km | hardly means anything, with so few particles | gas slowly escaping to space`);
  k.terms(A, 'term', `
the Coriolis effect | the turning of moving air by Earth's spin, to the right in the Northern Hemisphere
the pressure gradient force | the push from high to low that starts all wind
geostrophic wind | flow aloft along straight isobars, where two forces balance
friction near the ground | slows wind and turns it across the isobars toward low pressure
a low-pressure system | air spirals in counterclockwise in the north and rises
a high-pressure system | air sinks and spirals out clockwise in the north, with fair skies
the jet stream | a fast, narrow river of air near the top of the troposphere
the Hadley cell | air rises at the equator and sinks near 30°
the trade winds | steady winds from the east between 30° and the equator
the westerlies | prevailing winds of the middle latitudes, which carry U.S. storms east
the ITCZ | the belt of rising air and storms near the equator
a sea breeze | cool air blowing from water to land in the afternoon
a mountain breeze | cool air flowing downhill at night
a chinook | warm, dry wind down the leeward side of the Rockies
the greenhouse effect | gases absorb outgoing infrared energy and send some back down`);
  k.terms(C, 'cloud', `
cirrus | high, thin wisps of ice crystals, often ahead of a warm front
cirrostratus | a thin high sheet that makes a halo around the Sun or Moon
cirrocumulus | tiny high ripples called a mackerel sky
altocumulus | mid-level white or gray patches in rows
altostratus | a mid-level gray sheet that dims the Sun
stratus | a low, flat gray layer that can bring drizzle
stratocumulus | low, lumpy rolls with breaks of blue
nimbostratus | a thick, dark layer with steady rain or snow
cumulus | puffy fair-weather heaps with flat bases
cumulonimbus | a towering storm cloud with an anvil top
lenticular clouds | smooth lens shapes that form over mountains
mammatus | pouches hanging from the underside of an anvil`);
  k.terms(C, 'term', `
the dew point | the temperature at which air becomes saturated when cooled
relative humidity | how full of water vapor the air is, compared with the most it could hold
the lifting condensation level | the height where rising air reaches saturation and cloud base forms
latent heat | energy released when vapor condenses, which feeds storms
an inversion | a layer where it gets warmer with height, which traps smoke and fog
unstable air | a lifted parcel stays warmer than its surroundings and keeps rising
stable air | a lifted parcel becomes cooler than its surroundings and sinks back
the Bergeron process | ice crystals grow while cloud droplets evaporate
collision and coalescence | droplets bump and merge into rain in warm clouds
radiation fog | forms on clear, calm nights as the ground cools
advection fog | forms when warm moist air drifts over a cold surface
orographic lift | air forced up a mountain, with a dry rain shadow beyond it
convergence | air flowing together near the ground and being pushed up`);
  k.table(F, { 'nature': { ask: n => `What is ${n} air like?`, back: v => `Which air mass is ${v}?` }, 'source for the United States': { ask: n => `Where does ${n} air that affects the U.S. come from?`, back: v => `Which air mass comes from ${v}?` } }, `
continental polar (cP) | cold and dry | central Canada
maritime polar (mP) | cool and damp | the North Pacific and North Atlantic
continental tropical (cT) | hot and dry | northern Mexico and the desert Southwest
maritime tropical (mT) | warm and humid | the Gulf and the subtropical Atlantic
arctic (A) | bitterly cold and very dry | the ice around the North Pole`);
  k.table(F, { 'map symbol': { ask: n => `How is ${n} drawn on a weather map?`, back: v => `Which front has this symbol: ${v}?` }, 'weather': { ask: n => `What weather comes with ${n}?`, back: v => `Which front usually brings this: ${v}?` } }, `
a cold front | blue triangles pointing the way it moves | a narrow line of showers or storms, then cooler, drier air
a warm front | red half circles pointing the way it moves | a wide area of steady rain ahead of it, then warmer air
a stationary front | alternating blue triangles and red half circles on opposite sides | days of clouds and light rain in one place
an occluded front | purple triangles and half circles on the same side | rain wrapped around a mature low
a dry line | brown open half circles | severe storms in spring where desert air meets Gulf air`);
  k.terms(T, 'term', `
the cumulus stage | the first part of a storm's life, with only an updraft
the mature stage | updraft and downdraft side by side, with the heaviest rain and lightning
the dissipating stage | the downdraft cuts off the storm's supply of warm air
a supercell | a long-lived storm with one deep, rotating updraft
a mesocyclone | the rotating updraft inside a severe storm
a wall cloud | a lowered, often rotating cloud base under the updraft
a hook echo | a curled radar shape that hints at a tornado
a squall line | a long row of storms ahead of a cold front
a bow echo | a curved radar line that signals strong straight winds
a derecho | a windstorm from fast-moving storms with damage at least 400 miles long
a microburst | a small, sudden downdraft that is dangerous to aircraft
a gust front | the leading edge of cool outflow from a storm
wind shear | a change in wind speed or direction with height
CAPE | the energy available to a rising parcel, in J/kg
the cap | a warm layer aloft that holds storms back until it breaks
a waterspout | a tornado or weaker whirl over water
a dust devil | a small whirlwind on hot, clear days with no storm above`);
  k.table(T, { 'wind speed': { ask: n => `What wind speeds go with ${n}?`, d: 'H' }, 'damage': { ask: n => `What damage is typical of ${n}?`, back: v => `Which tornado rating fits this damage: ${v}?` } }, `
EF0 | 65 to 85 mph | broken branches and some shingles lost
EF1 | 86 to 110 mph | mobile homes overturned and windows broken
EF2 | 111 to 135 mph | roofs torn off well-built houses
EF3 | 136 to 165 mph | whole stories of houses destroyed and trains overturned
EF4 | 166 to 200 mph | well-built houses leveled
EF5 | over 200 mph | strong frame houses swept off their foundations`);
  k.table(H, { 'wind speed': { ask: n => `What sustained winds define ${n}?`, back: v => `A storm with sustained winds of ${v} is what?` } }, `
a tropical depression | up to 38 mph
a tropical storm | 39 to 73 mph
a Category 1 hurricane | 74 to 95 mph
a Category 2 hurricane | 96 to 110 mph
a Category 3 hurricane | 111 to 129 mph
a Category 4 hurricane | 130 to 156 mph
a Category 5 hurricane | 157 mph or more`);
  k.terms(H, 'part or idea', `
the eye | the calm, clear center with the lowest pressure
the eyewall | the ring of the strongest wind and heaviest rain
rain bands | long spirals of showers and gusts reaching far from the center
storm surge | seawater pushed ashore by wind, the deadliest hazard at the coast
the right-front quadrant | in the north, the side where the storm's motion adds to its wind
eyewall replacement | an outer ring takes over, which weakens and then widens a storm
the Fujiwhara effect | two nearby cyclones circling each other
a tropical wave | a trough moving west off Africa that can grow into a cyclone
the warm core | the heat from condensation that powers a tropical cyclone
landfall | the moment the center crosses the coast
the cone of uncertainty | the forecast area where the center may go, not the size of the storm`);
  k.terms(W, 'term', `
sleet | rain that freezes into pellets before it lands
freezing rain | rain that lands as liquid and turns to ice on cold surfaces
graupel | snowflakes coated with frozen droplets, soft like foam pellets
a blizzard | winds of 35 mph or more and visibility under a quarter mile for three hours
lake-effect snow | cold air crossing warm open water and dumping snow downwind
a nor'easter | a strong coastal low with northeast winds along the Atlantic coast
an Alberta clipper | a fast, dry low that drops out of western Canada
a flash flood | a sudden rise of water within six hours of heavy rain
an ice jam | broken river ice piling up and backing up water
wind chill | how cold it feels on skin as moving air carries heat away
hail | balls of ice built up in strong updrafts, usually in warm-season storms`);
  k.table(O, { 'what it measures': { ask: n => `What does ${n} measure?`, back: v => `Which instrument measures ${v}?` } }, `
a barometer | air pressure
an anemometer | wind speed
a wind vane | wind direction
a hygrometer | humidity
a rain gauge | the depth of precipitation
a radiosonde | temperature, humidity and pressure up through the air on a balloon
Doppler radar | precipitation and its motion toward or away from the station
a ceilometer | the height of the cloud base
a sling psychrometer | dry-bulb and wet-bulb temperature together
a pyranometer | sunlight reaching the ground`);
  k.lines(O, `
E | What is the difference between a watch and a warning? | A watch means conditions are right for it. A warning means it is happening or about to happen.
M | On a station model, what does the number at the upper left show? | Temperature | Dew point ; Pressure ; Wind speed | Dew point is at the lower left and pressure at the upper right.
M | A station model shows pressure as 147. What is the real value? | 1014.7 mb | 914.7 mb ; 147.0 mb ; 1147 mb | Put 10 in front of numbers under 500 and add a decimal point.
M | A station model shows pressure as 968. What is the real value? | 996.8 mb | 1096.8 mb ; 968.0 mb ; 1009.68 mb | Put 9 in front of numbers of 500 or more and add a decimal point.
M | On a wind barb, what do a full line, half line and triangle mean? | 10, 5 and 50 knots | 5, 10 and 100 knots ; 10, 20 and 50 knots ; 1, 5 and 10 knots | Add them to get the speed.
E | Lines joining places with equal pressure are called what? | Isobars | Isotherms ; Isohyets ; Isodrosotherms | Close lines mean strong wind.
H | In METAR code, what does BKN030 mean? | A broken cloud layer at 3,000 feet | Broken radar for 30 minutes ; Visibility of 3 miles ; Wind of 30 knots | Heights are in hundreds of feet.
E | Which U.S. office issues severe weather outlooks? | The Storm Prediction Center | The National Hurricane Center ; The Weather Prediction Center ; FEMA | It is in Norman, Oklahoma.`);
  k.lines(C, `
E | Which gas makes up most of the atmosphere? | Nitrogen | Oxygen ; Argon ; Carbon dioxide | It is about 78%. Oxygen is about 21%.
M | Which day feels more humid: 90 °F with a dew point of 72 °F, or 60 °F with a dew point of 58 °F? | The first, because dew point shows how much water vapor is really in the air.
H | Moist air rises over a 3 km mountain and returns to its starting height on the other side. Why is it warmer than before? | It cooled slowly while cloud formed, because condensing gives off heat, but warmed at the faster dry rate on the way down.`);
  k.calc(C, 'M', 18, r => { const t = r.int(18, 36), d = r.int(4, t - 4); return { q: `At the ground the temperature is ${t} °C and the dew point is ${d} °C. About how high is the cloud base?`, a: `${(125 * (t - d)).toLocaleString('en-US')} m`, w: [125 * d, 100 * (t - d) + 50, 1000 * (t - d) / 6.5, 250 * (t - d)].map(v => `${Math.round(v).toLocaleString('en-US')} m`), x: `125 × (${t} − ${d}).` }; });
  k.calc(C, 'H', 18, r => { const t = r.int(16, 32), a = r.step(0.5, 1.5, 0.5), b = r.step(0.5, 2.5, 0.5); return { q: `A parcel at ${t} °C rises ${a} km before cloud forms, then ${b} km more. Use 10 °C per km dry and 6 °C per km moist. What is its final temperature?`, a: `${t - 10 * a - 6 * b} °C`.replace('-', '−'), w: [t - 10 * (a + b), t - 6 * (a + b), t + 10 * a + 6 * b, t - 6 * a - 10 * b - 1].map(v => `${v} °C`.replace('-', '−')), x: `${t} − 10 × ${a} − 6 × ${b}.` }; });
  k.calc(C, 'M', 16, r => { const s = r.pick([[0, 3.8], [5, 5.4], [10, 7.6], [15, 10.6], [20, 14.7], [25, 20.1], [30, 27.2], [35, 36.6]]), w = r.step(1, s[1] - 0.4, 0.2); return { q: `Air at ${s[0]} °C can hold ${s[1]} g of vapor per kg. It holds ${w} g/kg now. Find the relative humidity.`, a: 100 * w / s[1], u: '%', w: [100 * (s[1] - w) / s[1], w * 10 / 2, 100 * w / (w + s[1])], x: `${w} ÷ ${s[1]} × 100.` }; });
  k.calc(O, 'E', 14, r => { const c = r.int(-25, 40); return { q: `Convert ${c < 0 ? '−' + -c : c} °C to Fahrenheit.`, a: `${(c * 1.8 + 32).toFixed(1).replace('-', '−')} °F`, w: [c * 1.8, (c + 32) * 1.8, c / 1.8 + 32].map(v => `${v.toFixed(1).replace('-', '−')} °F`), x: `${c} × 9/5 + 32.` }; });
  k.calc(O, 'M', 14, r => { const v = r.int(4, 32); return { q: `You see lightning and hear thunder ${v} seconds later. About how far away was it, in miles?`, a: v / 5, u: 'miles', w: [v, v / 3, v * 5], x: `Sound takes about 5 seconds per mile: ${v} ÷ 5.` }; });
  k.calc(O, 'M', 12, r => { const p = r.int(500, 999), l = r.int(0, 480), z = r.pick([p, l]); const s = String(z).padStart(3, '0'); const v = (z >= 500 ? 900 : 1000) + z / 10; return { q: `Decode this station model pressure: ${s}.`, a: `${v.toFixed(1)} mb`, w: [`${(v + (z >= 500 ? 100 : -100)).toFixed(1)} mb`, `${z}.0 mb`, `${(1000 + z).toFixed(1)} mb`], x: `Put ${z >= 500 ? 9 : 10} in front and a decimal point before the last digit.` }; });
  k.calc(O, 'E', 14, r => { const f = r.int(0, 2), g = r.int(0, 4), h = r.int(0, 1), v = f * 50 + g * 10 + h * 5; return v < 10 ? null : { q: `A wind barb has ${f} triangle${f === 1 ? '' : 's'}, ${g} full line${g === 1 ? '' : 's'} and ${h} half line${h === 1 ? '' : 's'}. What is the wind speed?`, a: `${v} knots`, w: [f * 10 + g * 5 + h, f * 100 + g * 10 + h * 5 + 5, f * 50 + g * 5 + h * 10 + 5, v + 10].map(z => `${z} knots`), x: `${f} × 50 + ${g} × 10 + ${h} × 5.` }; });
  k.calc(W, 'M', 12, r => { const d = r.step(3, 30, 1), q = r.pick([8, 10, 12, 15]); return { q: `${d} inches of snow falls with a snow-to-liquid ratio of ${q} to 1. How much liquid water is that?`, a: d / q, u: 'inches', w: [d * q, d / (q + 5), q / d], x: `${d} ÷ ${q}.` }; });
};
