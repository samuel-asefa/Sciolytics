export default k => {
  const L = 'Electromagnetic Spectrum & Physics', S = 'Imaging Systems & Sensors', M = 'Satellites & Missions', I = 'Image Interpretation', G = 'Maps & Scale', C = 'Climate & Energy Budget', E = 'Earth Systems & Processes';
  k.table(L, { 'wavelength': { ask: n => `What wavelengths count as ${n}?`, back: v => `Which part of the spectrum covers ${v}?`, dBack: 'M' }, 'use from space': { ask: n => `What is ${n} used for in remote sensing?`, back: v => `Which part of the spectrum is best for ${v}?`, dBack: 'M' } }, `
ultraviolet | 10 to 400 nm | measuring ozone
blue light | 450 to 500 nm | seeing into clear shallow water
green light | 500 to 570 nm | the small reflectance peak of healthy leaves
red light | 620 to 700 nm | seeing where chlorophyll absorbs
near infrared | 0.7 to 1.3 µm | showing leaf structure and plant health
shortwave infrared | 1.3 to 3 µm | plant and soil moisture, and telling snow from cloud
thermal infrared | 8 to 14 µm | surface temperature by day or night
microwaves | 1 mm to 1 m | seeing through clouds and darkness`);
  k.terms(L, 'term', `
a blackbody | an ideal object that absorbs and gives off all wavelengths perfectly
emissivity | how well a surface gives off heat compared with a perfect emitter
albedo | the share of incoming light a surface reflects
Wien's law | hotter objects peak at shorter wavelengths
the Stefan-Boltzmann law | energy given off rises with the fourth power of temperature
Rayleigh scattering | small gas molecules scatter short wavelengths most, making the sky blue
Mie scattering | particles about the size of the wavelength, such as smoke, scatter light
nonselective scattering | large droplets scatter all colors equally, so clouds look white
an atmospheric window | a band of wavelengths that passes through air with little absorption
irradiance | light power arriving on each square meter
radiance | light leaving an area in a given direction, which is what a sensor records
reflectance | the ratio of light reflected to light received
specular reflection | mirror-like bouncing from a smooth surface
diffuse reflection | light scattered in all directions from a rough surface
a spectral signature | the pattern of reflectance across wavelengths that identifies a material
the red edge | the steep rise in plant reflectance between 680 and 750 nm`);
  k.terms(S, 'term', `
spatial resolution | the ground size covered by one pixel
spectral resolution | how many bands a sensor has and how narrow they are
temporal resolution | how often a sensor sees the same place
radiometric resolution | how many brightness levels a sensor can record
a passive sensor | records reflected sunlight or natural heat
an active sensor | sends out its own energy and measures what returns
a push-broom scanner | a long line of detectors that needs no moving mirror
a whisk-broom scanner | a rotating mirror that sweeps across the track
swath width | the strip of ground seen in one pass
the instantaneous field of view | the small cone of ground a detector sees at one moment
a hyperspectral sensor | one with hundreds of narrow, touching bands
synthetic aperture radar | uses the motion of the satellite to act like a huge antenna
lidar | times laser pulses to measure height
InSAR | compares two radar passes to find tiny ground movement
a geostationary orbit | stays above one point on the equator at 35,786 km
a sun-synchronous orbit | crosses each place at the same local time every pass
a radar altimeter | times microwave pulses to measure sea height
layover | tall things in a radar image leaning toward the sensor
radar shadow | dark areas behind mountains that the beam cannot reach
speckle | grainy noise in radar images from echoes adding and canceling`);
  k.table(M, { 'what it measures': { ask: n => `What does ${n} mainly measure?`, back: v => `Which mission measures ${v}?` }, 'instrument or trait': { ask: n => `Which instrument or trait goes with ${n}?`, d: 'H', back: v => `Which mission has this instrument or trait: ${v}?`, dBack: 'H' } }, `
Landsat 8 and 9 | land cover at 30 m with a record going back to 1972 | OLI and thermal sensors, 16 days for each satellite
Sentinel-2 | plants and land at 10 to 60 m in 13 bands | a multispectral imager, 5 days with both satellites
Terra and Aqua | land, ocean, fire and cloud every day or two in 36 bands | MODIS
GOES-18 and 19 | U.S. weather and lightning without a break | a geostationary orbit
GRACE-FO | changes in gravity that show ice and groundwater loss | two satellites measuring the gap between them
ICESat-2 | the height of ice, land and trees | a green photon-counting laser called ATLAS
Sentinel-6 Michael Freilich | global sea level | a radar altimeter that follows the Jason series
SMAP | soil moisture and whether ground is frozen | an L-band microwave radiometer
OCO-2 | carbon dioxide in the air | three spectrometers watching reflected sunlight
PACE | ocean color, plankton and aerosols | a hyperspectral ocean color instrument
SWOT | the height of rivers, lakes and small ocean features | wide-swath Ka-band radar interferometry
CloudSat | the vertical structure of clouds | a 94 GHz cloud-profiling radar
GPM | rain and snow around the world | a dual-frequency rain radar
Sentinel-1 | floods, ground motion and sea ice in any weather | C-band synthetic aperture radar
Aura | ozone and air pollution | the Ozone Monitoring Instrument`);
  k.terms(I, 'element or feature', `
tone | how light or dark something is, or its color
texture | how smooth or rough an area looks
pattern | the arrangement of repeated objects
association | things usually found together, such as a stadium and parking lots
site | where something is, such as a dam in a valley
shadow | shows height and shape on low-Sun images
a true color image | red, green and blue bands shown as themselves
a color infrared image | near infrared shown as red, so healthy plants glow red
NDVI | an index of plant health from red and near infrared
NBR | an index that maps burned land from near and shortwave infrared
NDWI | an index that highlights open water
supervised classification | sorting pixels using sample areas you label first
unsupervised classification | letting the computer group similar pixels before you name them
a center-pivot field | a perfect circle of crops in dry country
clear-cut logging | sharp-edged patches of bare ground in forest`);
  k.table(I, { 'look in a color infrared image': { ask: n => `How does ${n} look in a standard color infrared image?`, back: v => `In a color infrared image, what looks ${v}?` } }, `
healthy forest | bright red
clear deep water | nearly black
a city | cyan to gray
muddy water | light blue
fresh snow | white
dry bare soil | tan or greenish`);
  k.table(G, { 'what it keeps or distorts': { ask: n => `What is true of ${n}?`, back: v => `Which map projection or grid is this: ${v}?` } }, `
the Mercator projection | keeps angles but makes land near the poles far too large
the Robinson projection | keeps nothing exactly but looks balanced for world maps
an equal-area projection | keeps sizes right but bends shapes
the UTM grid | splits the world into 60 zones, each 6° of longitude wide
a polar stereographic map | centers on a pole and suits sea ice maps
a conic projection | works best for middle-latitude countries such as the United States`);
  k.terms(C, 'term', `
the ice-albedo feedback | less ice means a darker surface, more heat absorbed and more melting
the water vapor feedback | warmer air holds more of a greenhouse gas, which warms it further
the Planck response | warmer objects give off more energy, which holds back warming
radiative forcing | a change in the energy balance, in watts per square meter
the solar constant | about 1,361 W/m² arriving at the top of the atmosphere
an aerosol | a tiny airborne particle that often cools climate by reflecting light
thermal expansion | water taking up more room as it warms, which raises sea level
El Niño | trade winds weaken and the eastern tropical Pacific warms
La Niña | trade winds strengthen and the eastern tropical Pacific cools
Milankovitch cycles | slow changes in Earth's orbit, tilt and wobble
a carbon sink | something that takes in more carbon dioxide than it releases
the Keeling Curve | the record of rising carbon dioxide from Mauna Loa since 1958
climate sensitivity | how much warming follows a doubling of carbon dioxide
ocean acidification | seawater pH falling as it takes in carbon dioxide`);
  k.lines(C, `
M | Which pattern of warming points to greenhouse gases, not a brighter Sun? | The lower atmosphere warms while the stratosphere cools | Both layers warm equally ; The stratosphere warms most ; Only summers warm | A brighter Sun would warm both layers.
E | Does melting sea ice raise sea level much? | No, because it is already floating | Yes, by several meters ; Yes, more than land ice ; It lowers sea level | Land ice and warming water do most of the raising.
M | What is Earth's average albedo? | About 0.30 | About 0.06 ; About 0.60 ; About 0.90 | Clouds and ice supply much of it.
H | Without a greenhouse effect Earth would average about 255 K. How much warmer is it now? | About 33 K, at 288 K.`);
  k.lines(E, `
M | How do satellites find sea surface temperature at night? | By measuring thermal infrared or microwaves given off by the water | By reflected sunlight ; By lidar only ; By counting ships | Emitted energy does not need daylight.
M | How can you tell snow from cloud in satellite images? | Snow is dark in shortwave infrared while water clouds stay bright.
M | What makes a city warmer than the countryside at night? | Pavement and buildings store heat, plants are few and machines give off waste heat.
E | Why does calm water look dark in a radar image? | It reflects the beam away from the sensor | It absorbs all microwaves ; It is too cold ; It moves too fast | Rough water sends some energy back and looks brighter.
H | Why do buildings look very bright in radar images? | Walls and streets meet at right angles and bounce the beam straight back to the sensor. This is double bounce.
M | Which gas hole over Antarctica is tracked each spring by satellites such as Aura? | Ozone | Carbon dioxide ; Methane ; Argon | Chlorine from CFCs destroys it on icy clouds.`);
  k.calc(L, 'M', 16, r => { const T = r.pick([210, 230, 255, 273, 288, 300, 310, 330, 500, 800, 1000, 1200, 1500, 3000, 4500, 5800, 6500, 10000]); return { q: `At what wavelength does an object at ${T.toLocaleString('en-US')} K give off the most energy?`, a: 2898 / T, u: 'µm', w: [2898 / T * 1000, T / 2898, 2898 / (T - 200 || 1)], x: `Wien's law: 2,898 ÷ ${T}.` }; });
  k.calc(L, 'M', 16, r => { const T = r.step(220, 340, 5), e = r.pick([1, 1, 0.95, 0.9, 0.98]); return { q: `How much energy does a surface at ${T} K with emissivity ${e} give off?`, a: e * 5.67e-8 * T ** 4, u: 'W/m²', w: [e * 5.67e-8 * T ** 3 * 100, e * 5.67e-8 * (T - 273) ** 4 * 1e3 + 1, e * 5.67e-8 * T ** 4 * 4], x: `E = εσT⁴ = ${e} × 5.67 × 10⁻⁸ × ${T}⁴.` }; });
  k.calc(L, 'M', 14, r => { const f = r.pick([1.26, 1.4, 5.4, 9.6, 13.6, 35, 94, 183]); return { q: `A radar works at ${f} GHz. What is its wavelength?`, a: 30 / f, u: 'cm', w: [f / 3, 3 / f, 300 / f], x: `c ÷ f = 3 × 10¹⁰ cm/s ÷ ${f} × 10⁹ Hz.` }; });
  k.calc(L, 'H', 12, r => { const l = r.pick([0.4, 0.45, 0.5, 0.55, 0.65, 0.7, 0.85, 1.6, 2.2, 10, 11, 12]); return { q: `Find the energy of a photon with a wavelength of ${l} µm, in electron volts.`, a: 1.24 / l, u: 'eV', w: [1.24 * l, l / 1.24, 0.124 / l], x: `E = 1.24 eV·µm ÷ ${l} µm.` }; });
  k.calc(I, 'E', 18, r => { const n = r.step(0.2, 0.7, 0.01), d = r.step(0.03, 0.35, 0.01); const v = (n - d) / (n + d); return Math.abs(v) < 0.02 ? null : { q: `A pixel has near infrared reflectance ${n.toFixed(2)} and red reflectance ${d.toFixed(2)}. Find its NDVI.`, a: v, w: [n / d, -v, (n - d)], x: `(${n} − ${d}) ÷ (${n} + ${d}).` }; });
  k.calc(G, 'M', 16, r => { const f = r.pick([150, 152, 210, 300]), h = r.step(1500, 9000, 150), g = r.pick([0, 200, 300, 600]); const H = h - g; return { q: `A camera with a ${f} mm lens flies ${h.toLocaleString('en-US')} m above sea level over land at ${g} m. What is the photo scale?`, a: `1:${(Math.round(H / (f / 1000) / 100) * 100).toLocaleString('en-US')}`, w: [h * 1.0 / (f / 1000) * (g ? 1 : 2), H * f / 100, (h + g + 400) / (f / 1000), H / (f / 1000) / 10].map(v => `1:${(Math.round(v / 100) * 100).toLocaleString('en-US')}`), x: `Focal length ÷ height above ground = ${f / 1000} ÷ ${H}.` }; });
  k.calc(G, 'E', 16, r => { const s = r.pick([10000, 24000, 25000, 50000, 62500, 100000, 250000]), c = r.step(1, 15, 0.5); return { q: `On a 1:${s.toLocaleString('en-US')} map, two towns are ${c} cm apart. How far apart are they on the ground?`, a: c * s / 100000, u: 'km', w: [c * s / 1000, s / c / 100000, c * s / 1e6], x: `${c} cm × ${s} = ${(c * s).toLocaleString('en-US')} cm.` }; });
  k.calc(S, 'E', 12, r => { const b = r.pick([6, 8, 10, 11, 12, 13, 14, 16]); const a = r.pick([0, 1]); return { q: a ? `How many brightness levels can a ${b}-bit sensor record?` : `A sensor records ${(2 ** b).toLocaleString('en-US')} brightness levels. How many bits is that?`, a: a ? (2 ** b).toLocaleString('en-US') : `${b}`, w: a ? [2 * b, b * b, 2 ** (b - 1), 2 ** (b + 1)].map(v => v.toLocaleString('en-US')) : [b - 2, b + 1, b * 2, b + 4].map(String), x: `2 to the power ${b} = ${(2 ** b).toLocaleString('en-US')}.` }; });
  k.calc(S, 'H', 14, r => { const w = r.step(20, 300, 5), l = r.step(20, 300, 5), p = r.pick([10, 15, 20, 30, 60]); return { q: `A scene covers ${w} km by ${l} km with ${p} m pixels. How many pixels are in one band?`, a: w * l * 1e6 / p ** 2, w: [w * l * 1000 / p, w * l / p ** 2 * 1000, w * l * 1e6 / p], x: `${(w * 1000 / p).toFixed(0)} × ${(l * 1000 / p).toFixed(0)}.` }; });
  k.calc(C, 'H', 14, r => { const a = r.step(0.1, 0.8, 0.05), S = r.pick([1361, 1361, 1361, 590, 2600]); const T = (S * (1 - a) / 4 / 5.67e-8) ** 0.25; return { q: `A planet gets ${S.toLocaleString('en-US')} W/m² of sunlight and has an albedo of ${a.toFixed(2)}. Without a greenhouse effect, what would its average temperature be?`, a: `${T.toFixed(0)} K`, w: [(S * (1 - a) / 5.67e-8) ** 0.25, (S * a / 4 / 5.67e-8) ** 0.25, (S / 4 / 5.67e-8) ** 0.25, T + 33].map(v => `${v.toFixed(0)} K`), x: `T⁴ = S(1 − a) ÷ 4σ.` }; });
  k.calc(C, 'H', 12, r => { const c = r.step(300, 1100, 20); return { q: `Use ΔF = 5.35 × ln(C/280) to find the forcing when carbon dioxide reaches ${c} ppm.`, a: 5.35 * Math.log(c / 280), u: 'W/m²', w: [5.35 * Math.log10(c / 280), 5.35 * c / 280, 3.7 * c / 280], x: `5.35 × ln(${(c / 280).toFixed(3)}).` }; });
};
