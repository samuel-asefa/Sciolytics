export default k => {
  const E = 'Stellar Evolution', F = 'Star Formation', C = 'Compact Objects', G = 'Galaxies & Cosmology', S = 'Stellar Parameters', D = 'Distances & Magnitudes', O = 'Orbital Mechanics', N = 'Deep Sky Objects', M = 'Messengers & Instruments';
  k.terms(E, 'stage or process', `
the main sequence | a star fusing hydrogen into helium in its core
hydrostatic equilibrium | gravity pulling in balances pressure pushing out
the proton-proton chain | the main hydrogen fusion route in stars like the Sun
the CNO cycle | the hydrogen fusion route in heavier stars, using carbon as a helper
the subgiant branch | core hydrogen is gone and the star swells and cools slightly
the red giant branch | hydrogen burns in a shell around a dead helium core
the helium flash | runaway start of helium fusion in the degenerate core of a low-mass star
the horizontal branch | low-mass stars burning helium steadily in the core
the asymptotic giant branch | two burning shells around a carbon-oxygen core, with heavy mass loss
thermal pulses | repeated flashes of the helium shell late in a star's life
a planetary nebula | glowing gas shed by a dying low-mass star
a Wolf-Rayet star | a very hot, massive star that has blown off its outer layers
core collapse | an iron core gives way in under a second
the s-process | slow neutron capture in aging giants that builds elements such as barium
the r-process | rapid neutron capture that builds gold and uranium
the triple-alpha process | three helium nuclei fuse into carbon`);
  k.terms(F, 'object or stage', `
a giant molecular cloud | cold, dense gas and dust where stars are born
the Jeans mass | the smallest mass of gas that will collapse under its own gravity
a protostar | a collapsing object that shines from gravitational energy, not fusion
a T Tauri star | a young, low-mass star with strong winds and changing brightness
a Herbig-Haro object | glowing knots where jets from a young star hit gas
an H II region | hydrogen ionized by hot young stars, glowing red
a Bok globule | a small, dark, dense cloud that may form one or a few stars
the Hayashi track | the nearly vertical path of a young cool star down the H-R diagram
the zero-age main sequence | where stars sit when core hydrogen fusion first begins
an OB association | a loose group of hot young stars that drifts apart
a brown dwarf | an object too light for steady hydrogen fusion, under about 0.08 solar masses
an open cluster | a loose group of hundreds of young stars in the disk
a globular cluster | a tight ball of very old stars in the halo`);
  k.terms(C, 'object or idea', `
a white dwarf | an Earth-sized stellar core held up by electron degeneracy pressure
a neutron star | a city-sized remnant of about 1.4 solar masses or more
a pulsar | a spinning magnetized remnant whose beam sweeps past us
a millisecond pulsar | an old remnant spun up by gas from a companion
a magnetar | a remnant with an extreme magnetic field and gamma-ray flares
a black hole | an object whose escape speed is greater than light
the event horizon | the surface from which nothing can return
an accretion disk | hot, spiraling gas that shines in X-rays
the Eddington limit | the brightness at which light pressure balances gravity
a high-mass X-ray binary | a remnant feeding on the wind of a young O or B star
a low-mass X-ray binary | a remnant pulling gas from an old, small companion
an ultraluminous X-ray source | an off-center source brighter than about 10³⁹ erg/s
a nova | a surface hydrogen explosion on a white dwarf that survives it
a kilonova | the glow of heavy elements after two neutron stars merge
the Chandrasekhar limit | about 1.4 solar masses, the most a white dwarf can hold
the TOV limit | the largest mass a neutron star can have, somewhere above 2 solar masses`);
  k.terms(G, 'galaxy type or idea', `
an elliptical galaxy | round to oval, with old red stars and little gas
a lenticular galaxy | a disk and bulge but no spiral arms
a barred spiral | arms that start from the ends of a straight central feature
an irregular galaxy | no clear shape, often rich in gas and young stars
a starburst galaxy | one making stars tens to hundreds of times faster than normal
an active galactic nucleus | a bright center powered by a feeding supermassive black hole
a quasar | the brightest kind of feeding galaxy core, usually far away
a superwind | hot gas driven out of a galaxy by many supernovae
a tidal tail | a long stream of stars pulled out as galaxies pass
a ring galaxy | made when a smaller galaxy drops through the middle of a disk
dark matter | unseen mass that keeps the outer parts of galaxies spinning fast
the cosmic microwave background | leftover radiation from about 380,000 years after the Big Bang
the Tully-Fisher relation | faster-spinning spirals are more luminous
the Kennicutt-Schmidt law | denser gas forms stars at a higher rate
a dry merger | two gas-poor galaxies join with little new star formation
a wet merger | two gas-rich galaxies join and set off a burst of star formation`);
  k.table(S, { 'surface temperature': { ask: n => `What is the usual temperature range of ${n} stars?`, back: v => `Which spectral class has a temperature of ${v}?`, dBack: 'M' }, 'color': { ask: n => `What color are ${n} stars?`, d: 'E' }, 'strongest spectral feature': { ask: n => `Which feature stands out in the spectrum of ${n} stars?`, d: 'H', back: v => `Which spectral class is known for ${v}?`, dBack: 'M' } }, `
class O | above about 30,000 K | blue | ionized helium lines
class B | 10,000 to 30,000 K | blue-white | neutral helium lines
class A | 7,500 to 10,000 K | white | the strongest hydrogen lines
class F | 6,000 to 7,500 K | yellow-white | ionized calcium growing and hydrogen fading
class G | 5,200 to 6,000 K | yellow | strong ionized calcium and many metal lines
class K | 3,700 to 5,200 K | orange | neutral metals and weak molecules
class M | 2,400 to 3,700 K | red | titanium oxide bands`);
  k.table(E, { 'end state': { ask: n => `How does a star that starts with ${n} end up?`, d: 'E' }, 'main sequence life': { ask: n => `About how long does a star of ${n} stay on the main sequence?`, d: 'H' } }, `
0.3 solar masses | a helium white dwarf, much later than today | hundreds of billions of years
1 solar mass | a carbon-oxygen white dwarf | about 10 billion years
15 solar masses | a neutron star after a core-collapse supernova | about 10 to 15 million years
40 solar masses | most likely a black hole | about 4 to 5 million years`);
  k.table(N, { 'what it is': { ask: n => `What is ${n}?`, back: v => `Which object is this: ${v}?` } }, `
M31 | the Andromeda Galaxy, a large spiral moving toward us
M51 | the Whirlpool, a grand-design spiral with a small companion
M82 | an edge-on starburst galaxy with red winds along its poles
M81 | a large spiral that passed close to a starburst neighbor
M104 | the Sombrero, with a huge bulge and a dark dust lane
the Antennae | two merging spirals with long tidal tails
the Cartwheel | a ring galaxy with spokes, about 500 million light-years away
NGC 1569 | a small nearby starburst with super star clusters
Terzan 5 | a crowded cluster in the bulge with the most known millisecond pulsars
SN 2014J | a type Ia supernova in a nearby starburst galaxy
GW170817 | the first neutron star merger seen in gravitational waves and light
SN 1987A | a core-collapse supernova in the Large Magellanic Cloud whose neutrinos were caught`);
  k.table(M, { 'what it observes': { ask: n => `What does ${n} mainly observe?`, back: v => `Which observatory is this: ${v}?` } }, `
Chandra | sharp X-ray images from orbit
the James Webb Space Telescope | infrared light from beyond the Moon's orbit
Hubble | visible, ultraviolet and near-infrared light from low Earth orbit
Fermi | gamma rays from orbit
ALMA | millimeter waves from cold gas and dust, in Chile
LIGO | gravitational waves with laser arms 4 km long
IceCube | neutrinos in Antarctic ice
the Very Large Array | radio waves with 27 dishes in New Mexico
NuSTAR | high-energy X-rays with focusing mirrors
Gaia | positions and parallaxes of over a billion stars`);
  k.lines(G, `
M | Where are type II supernovae found? | In places with recent star formation, such as spiral arms | Only in elliptical galaxies ; Only in globular clusters ; Only in galaxy centers | Their stars live only a few million years, so they die near where they were born.
H | Why are starburst galaxies so bright in the infrared? | Dust absorbs ultraviolet and visible light from young stars and gives it back as heat.
M | What do flat rotation curves tell us? | Galaxies have far more mass than we see | Stars slow down with age ; Black holes push stars out ; Gravity does not work | Without extra mass, outer stars should orbit more slowly.
M | In Hubble's scheme, what does SBc mean? | A barred spiral with loose arms and a small bulge | A round elliptical ; A lenticular with a bar ; A tight spiral with a big bulge | S for spiral, B for bar, c for loose arms.
H | A galaxy's spectrum shows H-alpha at 669.4 nm instead of 656.3 nm. Is it moving toward us or away, and what is its redshift? | Away, with z = 0.020.`);
  k.lines(S, `
M | Two stars have the same temperature, but one is 100 times more luminous. How do their radii compare? | The brighter one is 10 times larger | It is 100 times larger ; It is 4 times larger ; They are equal | Luminosity goes with radius squared at a fixed temperature.
E | Which axis of an H-R diagram runs backward? | Temperature, which is hottest at the left | Luminosity ; Radius ; Age | Astronomers first plotted spectral class O to M.
H | What does luminosity class III mean? | A giant star | A main sequence star ; A supergiant ; A white dwarf | Class V is main sequence and I is supergiant.
M | How do you find a cluster's age from its H-R diagram? | Find the main sequence turnoff. The fainter and redder it is, the older the cluster.`);
  const sup = n => String(n).replace(/-/, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  k.calc(S, 'M', 16, r => { const T = r.step(2500, 32000, 100); return { q: `A star's surface temperature is ${T.toLocaleString('en-US')} K. At what wavelength is it brightest?`, a: 2.898e6 / T, u: 'nm', w: [2.898e5 / T, T / 2.898, 2.898e7 / T], x: `2.898 × 10⁶ nm·K ÷ ${T}.` }; });
  k.calc(S, 'H', 18, r => { const R = r.pick([0.5, 0.8, 1.2, 1.7, 2.5, 4, 10, 25, 80, 200]), T = r.step(3000, 20000, 250); const L = R * R * (T / 5772) ** 4; return { q: `A star has ${R} times the Sun's radius and a temperature of ${T.toLocaleString('en-US')} K. Find its luminosity in Suns (Sun = 5,772 K).`, a: L, u: 'L☉', w: [R * (T / 5772) ** 4, R * R * (T / 5772), R * R * (T / 5772) ** 2], x: `${R}² × (${T}/5772)⁴.` }; });
  k.calc(S, 'H', 14, r => { const L = r.pick([0.01, 0.1, 0.5, 4, 25, 100, 1000, 20000]), T = r.step(3000, 15000, 500); const R = Math.sqrt(L) * (5772 / T) ** 2; return { q: `A star has ${L.toLocaleString('en-US')} times the Sun's luminosity and a temperature of ${T.toLocaleString('en-US')} K. Find its radius in solar radii.`, a: R, u: 'R☉', w: [L * (5772 / T) ** 4, Math.sqrt(L) * (T / 5772) ** 2, Math.sqrt(L) * (5772 / T)], x: `√${L} × (5772/${T})².` }; });
  k.calc(D, 'E', 14, r => { const p = r.pick([0.002, 0.004, 0.005, 0.008, 0.01, 0.016, 0.02, 0.025, 0.04, 0.05, 0.08, 0.1, 0.125, 0.2, 0.25, 0.4, 0.5]); return { q: `A star has a parallax of ${p} arcseconds. How far away is it?`, a: 1 / p, u: 'pc', w: [3.26 / p, p * 100, 0.5 / p], x: `d = 1 ÷ ${p}.` }; });
  k.calc(D, 'M', 18, r => { const M = r.step(-19, 6, 0.5), m = r.step(M + 2, M + 24, 0.5); const d = 10 ** ((m - M + 5) / 5); return { q: `A star has apparent magnitude ${m} and absolute magnitude ${M}. How far away is it?`.replaceAll(' -', ' −'), a: d, u: 'pc', w: [10 ** ((m - M) / 5), 10 ** ((m - M + 5) / 2.5), 3.26 * d], x: `d = 10 to the power (${(m - M).toFixed(1)} + 5) ÷ 5.` }; });
  k.calc(D, 'M', 12, r => { const n = r.step(1, 12, 0.5); return { q: `Star A is ${n} magnitudes brighter than star B. How many times more light do we get from star A?`, a: 2.512 ** n, w: [n * 2.512, 10 ** (n / 5), 2 ** n], x: `10 to the power (0.4 × ${n}).` }; });
  k.calc(D, 'M', 14, r => { const v = r.step(700, 28000, 100), h = r.pick([70, 70, 72, 68]); return { q: `A galaxy moves away at ${v.toLocaleString('en-US')} km/s. With H₀ = ${h} km/s/Mpc, how far away is it?`, a: v / h, u: 'Mpc', w: [v * h, v / h * 3.26, h / v], x: `d = v ÷ H₀ = ${v} ÷ ${h}.` }; });
  k.calc(G, 'M', 14, r => { const L = r.pick([['H-alpha', 656.3], ['H-beta', 486.1], ['the oxygen line', 500.7], ['the calcium K line', 393.4]]), z = r.step(0.002, 0.09, 0.001); const o = (L[1] * (1 + z)).toFixed(1); const zz = (o - L[1]) / L[1]; return { q: `${L[0][0].toUpperCase() + L[0].slice(1)} rests at ${L[1]} nm but is seen at ${o} nm. About how fast is the galaxy moving away?`, a: zz * 299792, u: 'km/s', w: [zz * 1000, zz * 299792 / (1 + zz) / 2, (o / L[1]) * 299792], x: `z = ${(o - L[1]).toFixed(1)} ÷ ${L[1]} = ${zz.toFixed(4)}, times the speed of light.` }; });
  k.calc(O, 'M', 18, r => { const a = r.step(0.4, 40, 0.2), M = r.pick([1, 1, 2, 4, 0.5, 10]); const P = Math.sqrt(a ** 3 / M); return { q: `A planet orbits a star of ${M} solar mass${M === 1 ? '' : 'es'} at ${a} AU. Find its period.`, a: P, u: 'years', w: [a ** 1.5 * M, (a * a / M) ** (1 / 3), a ** 3 / M], x: `P² = a³ ÷ M = ${(a ** 3 / M).toFixed(3)}.` }; });
  k.calc(O, 'H', 16, r => { const a = r.step(1, 30, 0.5), P = r.step(1, 60, 1); const M = a ** 3 / P ** 2; return M < 0.2 || M > 80 ? null : { q: `Two stars orbit each other every ${P} years, ${a} AU apart. What is their total mass?`, a: M, u: 'M☉', w: [a ** 2 / P ** 3 * 10, P ** 2 / a ** 3, a ** 3 / P], x: `a³ ÷ P² = ${a}³ ÷ ${P}².` }; });
  k.calc(C, 'E', 12, r => { const M = r.pick([3, 5, 8, 10, 14, 21, 30, 36, 62, 100, 1000]); return { q: `Find the Schwarzschild radius of a ${M.toLocaleString('en-US')} solar mass black hole.`, a: 2.95 * M, u: 'km', w: [2.95 * M / 10, 1.48 * M, 2.95 * M * M], x: `About 2.95 km for each solar mass.` }; });
  k.calc(C, 'M', 12, r => { const M = r.pick([1.4, 5, 8, 10, 20, 30, 50, 100]); return { q: `What is the Eddington luminosity of a ${M} solar mass object?`, a: `${(1.26 * M / 10 ** Math.floor(Math.log10(1.26 * M))).toFixed(2)} × 10${sup(38 + Math.floor(Math.log10(1.26 * M)))} erg/s`, w: [36, 37, 39, 40, 41].map(e => `${(1.26 * M / 10 ** Math.floor(Math.log10(1.26 * M))).toFixed(2)} × 10${sup(e + Math.floor(Math.log10(1.26 * M)))} erg/s`), x: `1.26 × 10³⁸ erg/s for each solar mass.` }; });
  k.calc(E, 'M', 12, r => { const M = r.pick([0.5, 0.8, 1.5, 2, 3, 4, 5, 8, 10, 15, 20, 25]); return { q: `Use life ≈ 10 billion years × M^−2.5 to estimate the main sequence life of a ${M} solar mass star, in millions of years.`.replace('M^−2.5', 'M⁻²·⁵'), a: 1e4 * M ** -2.5, u: 'million years', w: [1e4 / M, 1e4 * M ** -3.5, 1e4 * M ** 2.5], x: `10,000 million × ${M} to the power −2.5.` }; });
};
