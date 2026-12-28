export default k => {
  const H = 'Habitability', F = 'Formation of the Solar System', V = 'Venus & Mars', O = 'Ocean Worlds', S = 'Small Worlds', X = 'Exoplanets', R = 'Rules & Simple Math', P = 'Planets';
  k.terms(H, 'term', `
the habitable zone | the range of distances where liquid water could last on a surface
a biosignature | something, such as a gas or pattern, that life may have made
an extremophile | an organism that thrives in conditions that would kill most others
chemosynthesis | making food from chemicals instead of sunlight, as at sea-floor vents
a subsurface ocean | liquid water kept under ice by inner heat
tidal heating | warmth made as gravity flexes a moon on a stretched orbit
a magnetic field | a shield that helps protect air and surface from the solar wind
the greenhouse effect | gases that let sunlight in and slow heat going out
albedo | the share of sunlight a surface reflects
CHNOPS | the six main elements of life
a solvent | a liquid, such as water, that lets life's chemicals move and react
plate tectonics | recycling of crust that helps keep a climate steady over long times`);
  k.terms(F, 'term', `
the solar nebula | the spinning cloud of gas and dust that became the Sun and planets
the protoplanetary disk | the flat disk of leftover material around a young star
the frost line | the distance beyond which water ice could form, between Mars and Jupiter
accretion | small bodies colliding and sticking to build larger ones
a planetesimal | a building block about a kilometer or more across
differentiation | a melted body separating into a metal core and rocky mantle
the giant impact idea | a Mars-sized body hit Earth and the debris became the Moon
the Late Heavy Bombardment | a proposed burst of impacts about 3.9 billion years ago
planetary migration | giant planets shifting their orbits after forming
a chondrite | a stony meteorite holding some of the oldest solids in the Solar System
radiometric dating | using decay of elements to find the Solar System is 4.57 billion years old`);
  k.table(P, { 'type': { ask: n => `What type of planet is ${n}?`, d: 'E' }, 'standout fact': { ask: n => `What stands out about ${n}?`, back: v => `Which planet is known for this: ${v}?` }, 'length of year': { ask: n => `How long is a year on ${n}?`, back: v => `Which planet takes ${v} to orbit the Sun?`, dBack: 'M' } }, `
Mercury | rocky | the smallest planet, with a huge iron core | 88 days
Venus | rocky | the hottest surface, spinning backward | 225 days
Earth | rocky | the only known surface oceans of liquid water today | 365 days
Mars | rocky | the largest volcano and a canyon 4,000 km long | 687 days
Jupiter | gas giant | the Great Red Spot and the most mass | 12 years
Saturn | gas giant | the brightest rings and a density below water | 29 years
Uranus | ice giant | an axis tipped on its side | 84 years
Neptune | ice giant | the fastest winds and a moon that orbits backward | 165 years`);
  k.table(V, { 'planet': { ask: n => `On which planet would you find ${n}?`, d: 'E' }, 'what it is': { ask: n => `What is ${n}?`, back: v => `Which feature is this: ${v}?` } }, `
Olympus Mons | Mars | a shield volcano about 22 km high
Valles Marineris | Mars | a canyon system about 4,000 km long
Jezero Crater | Mars | an old lake and delta explored by Perseverance
Gale Crater | Mars | the landing site of Curiosity, with Mount Sharp in the middle
Hellas Planitia | Mars | a huge impact basin in the south
Tharsis | Mars | a high bulge carrying the biggest volcanoes
Maxwell Montes | Venus | the tallest mountains, on Ishtar Terra
Maat Mons | Venus | a large volcano that may have erupted recently
coronae | Venus | rings of cracks where hot rock pushed up the crust
tesserae | Venus | old, highly broken highland terrain
Aphrodite Terra | Venus | a highland about the size of Africa near the equator`);
  k.lines(V, `
E | Why is Venus hotter than Mercury? | A thick carbon dioxide atmosphere traps heat | It is closer to the Sun ; It has no clouds ; It spins faster | Its surface is about 465 °C day and night.
E | What are the clouds of Venus made of? | Sulfuric acid | Water ice ; Methane ; Ammonia | They reflect about three quarters of sunlight.
M | About how strong is surface pressure on Venus? | 92 times Earth's | The same as Earth's ; One tenth of Earth's ; 1,000 times Earth's | It is like being 900 m under the sea.
M | Name three signs that liquid water once flowed on Mars. | Dry river valleys and deltas, minerals that form in water such as clays and hematite spheres, and rounded pebbles.
M | Why does Mars have almost no liquid water today? | Its air is too thin, so water freezes or boils away | It is too close to the Sun ; It has no water at all ; Its gravity is too strong | Surface pressure is under 1% of Earth's.
M | What are the polar caps of Mars made of? | Water ice with a coat of frozen carbon dioxide | Only carbon dioxide ; Salt ; Methane ice | The dry ice coat grows in winter.
E | Which gas makes up most of the air on both Venus and Mars? | Carbon dioxide | Nitrogen ; Oxygen ; Hydrogen | It is about 95 to 96% on both.
H | How did Mars probably lose most of its atmosphere? | Its core cooled and its global magnetic field died, so the solar wind stripped gas away. MAVEN measured the loss.`);
  k.table(O, { 'parent body': { ask: n => `Which planet does ${n} orbit?`, d: 'E' }, 'why it matters': { ask: n => `Why does ${n} interest astrobiologists or geologists?`, back: v => `Which moon is known for ${v}?` } }, `
Europa | Jupiter | a salty ocean under a cracked, young ice shell
Ganymede | Jupiter | being the largest moon, with its own magnetic field
Callisto | Jupiter | an ancient, cratered face and perhaps a deep ocean
Io | Jupiter | the most active volcanoes anywhere
Enceladus | Saturn | jets of water, salts and organics from south polar cracks
Titan | Saturn | thick nitrogen air and lakes of methane
Triton | Neptune | nitrogen geysers and a backward orbit
Mimas | Saturn | one giant crater that makes it look like the Death Star
Miranda | Uranus | jumbled ground with giant cliffs
Phobos | Mars | a slow spiral inward that will break it apart
Charon | Pluto | being half the width of the body it circles`);
  k.table(S, { 'what it is': { ask: n => `What is ${n}?`, back: v => `Which small world is this: ${v}?` } }, `
Ceres | the largest object in the asteroid belt, with bright salt spots
Vesta | a differentiated asteroid with a huge south polar crater
Pluto | a dwarf planet with a heart-shaped nitrogen ice plain
Eris | a distant dwarf planet slightly more massive than Pluto
Haumea | a fast-spinning, egg-shaped dwarf planet with a ring
Makemake | a bright, reddish dwarf planet beyond Neptune
Bennu | a rubble-pile asteroid sampled by OSIRIS-REx
Ryugu | an asteroid sampled by Japan's Hayabusa2
67P/Churyumov-Gerasimenko | the two-lobed comet orbited by Rosetta
Arrokoth | the flat, two-lobed Kuiper Belt object New Horizons passed in 2019
Halley | a comet that returns about every 76 years`);
  k.terms(S, 'term', `
the asteroid belt | rocky bodies between Mars and Jupiter
the Kuiper Belt | icy bodies in a disk beyond Neptune
the Oort Cloud | a far, round shell of icy bodies that sends long-period comets
a comet's coma | the cloud of gas and dust around the nucleus near the Sun
an ion tail | glowing charged gas pointing straight away from the Sun
a dust tail | a curved, whitish trail that reflects sunlight
a meteoroid | a small rock still in space
a meteor | the streak of light as a rock burns in the air
a meteorite | a rock from space that has landed
a Trojan asteroid | one sharing a planet's orbit 60° ahead or behind`);
  k.terms(X, 'method or kind of planet', `
the transit method | a star dims slightly as a planet crosses in front of it
the radial velocity method | a star's spectrum shifts back and forth as a planet tugs it
direct imaging | blocking the star's light to photograph the planet
gravitational microlensing | a star and its planet briefly magnify a star behind them
astrometry | measuring tiny side-to-side motion of a star on the sky
a hot Jupiter | a gas giant orbiting very close to its star
a super-Earth | a planet larger than ours but lighter than Neptune
a mini-Neptune | a small planet with a thick, gassy envelope
a rogue planet | one that drifts through space without a star
tidal locking | one side always faces the star
transmission spectroscopy | starlight passing through a planet's air shows its gases`);
  k.table(X, { 'known for': { ask: n => `What is ${n} known for?`, back: v => `Which of these is known for ${v}?` } }, `
51 Pegasi b | being the first planet found around a Sun-like star, in 1995
TRAPPIST-1 | seven rocky planets around one small red star
Proxima Centauri b | circling the closest star to the Sun
Kepler | finding thousands of planets by transits from 2009 to 2018
TESS | searching nearly the whole sky for planets of nearby bright stars
the James Webb Space Telescope | reading gases in planet atmospheres in infrared light
Kepler-186f | being the first Earth-sized planet found in a habitable zone`);
  k.lines(R, `
E | Kepler's first law says planet orbits are what shape? | Ellipses with the Sun at one focus | Perfect circles ; Spirals ; Parabolas | Most are nearly circular.
E | When does a planet move fastest? | When it is closest to the Sun | When it is farthest from the Sun ; It never changes speed ; At its poles | This is Kepler's second law.
M | How far is one astronomical unit? | The average distance from Earth to the Sun, about 150 million km | The distance to the Moon ; One light-year ; The distance to Jupiter | It is a handy ruler for the Solar System.
M | A star is twice as hot but the same size. How much more light does it give off? | 16 times | 2 times ; 4 times ; 8 times | Light output goes with the fourth power of temperature.`);
  const pl = [['Mercury', 0.39], ['Venus', 0.72], ['Mars', 1.52], ['Ceres', 2.77], ['Jupiter', 5.2], ['Saturn', 9.58], ['Uranus', 19.2], ['Neptune', 30.1], ['Pluto', 39.5]];
  k.calc(R, 'M', 20, r => { const n = r.pick([0, 1]); const p = r.pick(pl); const a = n ? p[1] : r.step(0.5, 60, 0.5); return { q: n ? `${p[0]} is ${a} AU from the Sun. Use Kepler's third law to find its year.` : `An asteroid orbits the Sun at an average distance of ${a} AU. How long is its year?`, a: a ** 1.5, u: 'Earth years', w: [a ** 2, a ** 3, a ** (2 / 3)], x: `P² = a³, so P = √(${a}³).` }; });
  k.calc(R, 'M', 14, r => { const P = r.pick([0.5, 2, 3, 5, 8, 10, 12, 20, 27, 50, 64, 76, 100, 125, 200, 248]); return { q: `A body takes ${P} years to orbit the Sun. What is its average distance?`, a: P ** (2 / 3), u: 'AU', w: [P ** 1.5, Math.sqrt(P), P / 3], x: `a³ = P², so a is the cube root of ${P * P}.` }; });
  k.calc(R, 'E', 16, r => { const d = r.pick([...pl.map(p => p[1]), 1, 2, 3, 4, 10, 20, 50]); return { q: `How long does sunlight take to reach something ${d} AU away? Light needs about 8.3 minutes for 1 AU.`, a: 8.3 * d, u: 'minutes', w: [8.3 / d, 8.3 * d * d, d * 60], x: `8.3 × ${d}.` }; });
  k.calc(R, 'M', 14, r => { const d = r.pick([0.2, 0.4, 0.5, 0.72, 1.5, 2, 3, 4, 5.2, 9.5, 10, 19.2, 30]); return { q: `Compared with Earth, how strong is sunlight at ${d} AU?`, a: 1 / d ** 2, u: 'times Earth\'s', w: [1 / d, d ** 2, 1 / d ** 3], x: `1 ÷ ${d}².` }; });
  k.calc(X, 'H', 16, r => { const d = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 1.5, 2, 2.5]); return { q: `A planet blocks ${d}% of its star's light in a transit. What is the planet's radius compared with the star's?`, a: Math.sqrt(d / 100), u: 'of the star\'s radius', w: [d / 100, Math.sqrt(d), Math.sqrt(d / 100) / 2], x: `√${+(d / 100).toFixed(6)}. The dip equals the ratio of areas.` }; });
  k.calc(X, 'H', 14, r => { const L = r.pick([0.0005, 0.002, 0.01, 0.05, 0.2, 0.5, 2, 4, 9, 16, 25]); return { q: `A star has ${L} times the Sun's light output. About how far out would a planet get the same light as Earth?`, a: Math.sqrt(L), u: 'AU', w: [L, L ** 2, 1 / Math.sqrt(L)], x: `√${L}.` }; });
  k.calc(R, 'M', 14, r => { const m = r.step(0.1, 12, 0.1), q = r.step(0.4, 3, 0.1); return { q: `A planet has ${m} times Earth's mass and ${q} times Earth's radius. How strong is its surface gravity compared with Earth's?`, a: m / q ** 2, u: 'g', w: [m / q, m * q ** 2, m / q ** 3], x: `${m} ÷ ${q}².` }; });
  k.calc(R, 'E', 14, r => { const w = [['Mars', 0.38], ['the Moon', 0.17], ['Venus', 0.91], ['Titan', 0.14], ['Europa', 0.13], ['Mercury', 0.38]], p = r.pick(w), n = r.step(200, 900, 20); return { q: `An astronaut in a suit weighs ${n} N on Earth. Gravity on ${p[0]} is ${p[1]} of Earth's. What is the weight there?`, a: n * p[1], u: 'N', w: [n / p[1], n * (1 - p[1]), n], x: `${n} × ${p[1]}.` }; });
  const M = 'Missions', L = 'Surface Features';
  k.terms(M, 'mission', `
Perseverance | a rover drilling rock cores in a dried-up river delta on Mars
Curiosity | a rover climbing layered rock on Mars, where it found organic molecules
MAVEN | an orbiter measuring how the air of Mars escapes to space
Viking | two landers that ran the first tests for life on Mars in 1976
Magellan | an orbiter that mapped Venus by radar through its clouds
Venera 13 | a lander that sent color photos from Venus for about two hours
Galileo | an orbiter whose magnetic readings pointed to an ocean inside Europa
Juno | an orbiter passing over Jupiter's poles to map its gravity and magnetic field
Europa Clipper | a craft launched in 2024 to see whether an icy moon of Jupiter could support life
Cassini | an orbiter of Saturn that flew through the jets of Enceladus
Huygens | a probe that landed on Titan in 2005
Dragonfly | a planned rotorcraft that will hop between sites on Titan
New Horizons | the first craft to fly past Pluto, in 2015
Dawn | the first craft to orbit two bodies in the asteroid belt, Vesta and then Ceres
OSIRIS-REx | a craft that brought pieces of an asteroid back to Earth in 2023
Voyager 2 | the only craft to have visited Uranus and Neptune`);
  k.terms(L, 'term', `
impact cratering | a rock from space blasts out a bowl and scatters debris
volcanism | melted rock reaches the surface and builds plains and mountains
cryovolcanism | water, ammonia or methane erupts in place of melted rock
sublimation | ice turns straight into gas without melting
crater counting | judging how old a surface is by how many hits it shows
superposition | whatever lies on top is younger than what it covers
a rift valley | a long, sunken block where crust pulled apart
a shield volcano | a broad mountain with gentle slopes built by runny lava
an ejecta blanket | the debris that lands around a new crater
a river delta | a fan of sediment dropped where moving water meets still water
a central peak | a mountain in the middle of a large crater where the floor sprang back`);
  k.terms(H, 'term', `
the Miller-Urey experiment | sparks passed through simple gases and made amino acids
a stromatolite | layered rock built by mats of microbes, among the oldest signs of life
panspermia | the idea that life or its ingredients can travel between worlds on rocks
abiogenesis | life arising from nonliving chemistry
a hydrothermal vent | a sea-floor spring of hot, mineral-rich water that feeds whole communities
a perchlorate | a salt in Martian soil that lowers the freezing point of water
a false positive | a nonliving process that looks like a sign of life
a halophile | a microbe that thrives in very salty water
a thermophile | a microbe that thrives in great heat
a psychrophile | a microbe that thrives in the cold`);
  k.lines(H, `
M | Why would finding oxygen and methane together in a planet's air be exciting? | They react and destroy each other, so something must keep making both | They never form in nature ; They can only come from volcanoes ; They glow in visible light | On Earth, living things keep supplying both.
E | Which of these does a world need for life as we know it? | A liquid solvent, energy and the right elements | A moon, rings and oxygen ; A blue sky and plants ; A solid gold core | Water is the best solvent known.
M | Why can Europa be a good place to look for life although it is far outside the habitable zone? | Tidal heating can keep an ocean liquid under its ice | Its thick air traps sunlight ; It is close to the Sun once a year ; Its surface is warm | The habitable zone only describes liquid water on a surface.
M | Why are small red stars risky for planets in their habitable zones? | The planets sit very close, so flares can strip or blast their air | They burn out in a few million years ; They give off no light ; They have no planets | Such planets are also likely to be tidally locked.
H | Explain why Mars and Venus ended up so different from Earth although all three are rocky. | Venus is close enough to the Sun that its water stayed vapor and carbon dioxide built up, so heat was trapped. Mars is small, so it cooled, lost its magnetic field and then most of its air. Earth kept oceans, plate tectonics and a magnetic field.
H | A rover finds methane that rises every summer on Mars. Give one living and one nonliving explanation. | Living: microbes underground could be making it. Nonliving: water reacting with rock, or old gas trapped in ice being let go as the ground warms.`);
  k.lines(F, `
M | Why are the inner planets rocky and the outer ones giant? | Near the Sun only rock and metal could stay solid, while farther out ice added material for big cores that held gas | The Sun pulled all the gas inward ; The inner planets are much older ; The outer planets were captured from other stars | The border is called the frost line.
E | What made the young Solar System flatten into a disk? | Spin, as the cloud shrank and turned faster | Magnetism from Earth ; Light from other stars ; The pull of the Moon | Angular momentum is conserved.
M | What is the main evidence that a giant impact made the Moon? | Moon rocks closely match Earth's mantle, and the Moon has only a small iron core | The Moon has a thick atmosphere ; The Moon is older than the Sun ; The Moon orbits backward | The debris came mostly from rocky outer layers.
M | Which event started fusion in the Sun? | Its core became hot and dense enough to join hydrogen into helium | A nearby planet hit it ; It ran out of hydrogen ; Its gas cooled | This marks the start of a star's main life.
E | About how old is the Solar System? | 4.57 billion years | 4.57 million years ; 13.8 billion years ; 65 million years | The age comes from the oldest solids in meteorites.`);
  k.lines(O, `
M | What shapes the cracks and ridges on Europa? | Tides from Jupiter flex the ice shell as the moon orbits | Wind blows across the ice ; Rivers cut into it ; Roots break it | The same flexing warms the inside.
M | What did Cassini find in the jets of Enceladus? | Water, salts, organic molecules and hydrogen | Pure methane ; Melted rock ; Liquid nitrogen | Hydrogen is food for some microbes on Earth.
M | How is Titan's weather like Earth's? | Liquid falls as rain and fills rivers and lakes, but it is methane | It has rain of liquid water ; It has daily snow of iron ; It has no clouds | Titan's surface is about −179 °C.
H | How can a magnetometer on a passing craft reveal a hidden ocean? | Jupiter's changing magnetic field makes currents in salty water, and those currents make a small field the craft can measure.`);
  k.lines(L, `
E | A region of a moon has very few craters. What does this suggest? | Its surface is young | Its surface is very old ; It is made of metal ; It has no gravity | Something, such as lava or ice, has covered the old craters.
M | A crater's rim is cut by a dry river channel. Which came first? | The crater | The channel ; They formed together ; It cannot be told | A feature that cuts another is the younger one.
M | Why does the Moon keep its craters so much longer than Earth? | It has no air, liquid water or plate tectonics to erase them | It gets hit more often every year ; Its rock is harder than any on Earth ; It spins slowly | Some lunar craters are over 4 billion years old.
M | Why can volcanoes on Mars grow so much larger than Earth's? | The crust does not slide over the hot spot, and gravity is weaker | Mars is hotter inside ; Mars has more water ; Mars is closer to the Sun | Lava piles up in one place for a very long time.`);
  const km = v => `${v.toLocaleString('en-US')} km`;
  k.rank(P, 'E', 14, [['Mercury', 4879], ['Venus', 12104], ['Earth', 12756], ['Mars', 6792], ['Jupiter', 142984], ['Saturn', 120536], ['Uranus', 51118], ['Neptune', 49528]], 'Which planet is the widest?', 'Which planet is the narrowest?', km);
  k.rank(O, 'M', 16, [['Ganymede', 5268], ['Titan', 5150], ['Callisto', 4821], ['Io', 3643], ['the Moon', 3475], ['Europa', 3122], ['Triton', 2707], ['Enceladus', 504]], 'Which moon is the largest?', 'Which moon is the smallest?', km);
  k.rank(P, 'M', 14, [['Mercury', 5.43], ['Venus', 5.24], ['Earth', 5.51], ['Mars', 3.93], ['Jupiter', 1.33], ['Saturn', 0.69], ['Uranus', 1.27], ['Neptune', 1.64]], 'Which planet is the densest?', 'Which planet is the least dense?', v => `${v} g/cm³`);
  k.rank(P, 'H', 14, [['Mercury', 1408], ['Venus', 5833], ['Earth', 23.9], ['Mars', 24.6], ['Jupiter', 9.9], ['Saturn', 10.7], ['Uranus', 17.2], ['Neptune', 16.1]], 'Which planet takes the longest to spin once?', 'Which planet spins once in the shortest time?', v => `${v.toLocaleString('en-US')} hours`);
};
