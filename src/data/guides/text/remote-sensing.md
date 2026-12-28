---
focus: B: reading images and maps of Earth. C: watching climate change from space
team: Up to 2 students
time: About 50 minutes
bring: One three-ring binder; 2 protractors; 2 rulers; up to 2 Class II (scientific) calculators
score: Points for correct, well-explained answers. High score wins
official: https://www.soinc.org/remote-sensing-c
wiki: https://scioly.org/wiki/Remote_Sensing
scioly: https://www.scio.ly/guides/remote-sensing
---
## How the event works {#overview}
Remote sensing means measuring something without touching it. In this event you explain how sensors on satellites and aircraft work, and you read the pictures and data they send back.

The two divisions have different themes in 2027. **Division B** centers on interpreting images and maps of Earth. **Division C** centers on how satellites track climate change across the Earth system. The physics below is shared.

> tip: Build a one-page satellite table with instrument, what it measures, orbit and resolution. Questions of the form "which satellite would you use for this?" are quick points if your table is good.

## Light and the spectrum {#em-spectrum}
$ c = λf and E = hf | c = 3.00 × 10^8^ m/s, h = 6.63 × 10^−34^ J·s

!dia windows | The atmosphere blocks some wavelengths and lets others through. Sensors are built for the open windows.

| Band | Wavelength | Good for |
|---|---|---|
| Ultraviolet | 0.01 to 0.4 µm | Ozone |
| Blue | 0.45 to 0.52 µm | Shallow water depth, haze |
| Green | 0.52 to 0.60 µm | Plant color |
| Red | 0.63 to 0.69 µm | Chlorophyll absorption |
| Near infrared (NIR) | 0.75 to 1.4 µm | Plant health, shorelines |
| Shortwave infrared (SWIR) | 1.4 to 3 µm | Soil and leaf moisture, burn scars, snow versus cloud |
| Thermal infrared | 8 to 14 µm | Temperature |
| Microwave | 1 mm to 1 m | Through clouds, day and night: ice, rain, soil moisture |

When light meets something it is reflected, absorbed, transmitted or scattered.

- Rayleigh scattering: particles much smaller than the wavelength, such as gas molecules. Strongest for short waves, so the sky is blue.
- Mie scattering: particles about the same size, such as smoke and dust.
- Nonselective scattering: much larger particles, such as cloud drops. All colors scatter equally, so clouds are white.

## Heat laws {#radiation-laws}
$ λ~max~ = 2898 ÷ T | Wien's law. Peak wavelength in µm, temperature in kelvin
$ E = εσT^4^ | Stefan-Boltzmann law. σ = 5.67 × 10^−8^ W/(m^2^·K^4^), ε = emissivity from 0 to 1

? Find the peak wavelength for the Sun (5,770 K), Earth (288 K) and a wildfire (1,000 K).
Sun: 2898 ÷ 5770 = 0.50 µm, visible light.
Earth: 2898 ÷ 288 = 10 µm, thermal infrared.
Fire: 2898 ÷ 1000 = 2.9 µm, so fires show best around 3 to 4 µm.

? Surface A is 300 K and surface B is 290 K. How much more energy does A give off?
Energy goes as T^4^, so take the ratio: (300 ÷ 290)^4^ = 1.145.
A gives off about 15% more.

> mistake: Using Celsius in these formulas. Always add 273.15 first.

**Blackbody** means a perfect absorber and emitter (ε = 1). Water is close, about 0.98. Shiny metal is low, so it looks cold in thermal images even when it is hot. **Brightness temperature** is what a blackbody would need to be to give the same signal.

## Sensors and orbits {#sensors}
**Passive** sensors use natural energy, such as sunlight or Earth's heat. **Active** sensors send their own: radar (microwave), lidar (laser) and sonar (sound).

| Resolution | Question it answers |
|---|---|
| Spatial | How small a thing can I see? (pixel size) |
| Spectral | How many bands, and how narrow? |
| Temporal | How often does it look at the same place? |
| Radiometric | How many shades can it tell apart? 8 bits = 256, 12 bits = 4,096 |

You cannot have it all. Small pixels usually mean a narrow swath and fewer visits.

!dia orbits | Polar orbits see the whole planet up close. Geostationary satellites stay over one place.

| | Sun-synchronous polar | Geostationary |
|---|---|---|
| Height | About 600 to 850 km | 35,786 km |
| Time for one orbit | About 100 minutes | 23 h 56 min |
| Sees | All of Earth, same local time each pass | One side, all the time |
| Best for | Mapping, climate records | Storms, weather movies |
| Examples | Landsat, Aqua, Sentinel-2 | GOES |

**Scanner types.** Whisk-broom sensors sweep a mirror side to side (MODIS). Push-broom sensors use a long line of detectors and have no moving mirror (Landsat 8 and 9).

**Radar tips.** Smooth water reflects radar away and looks black. Rough surfaces look gray. Buildings bounce it straight back and look very bright. Longer wavelengths (L-band, about 24 cm) go through leaves better than shorter ones (X-band, about 3 cm). **InSAR** compares two radar passes to find ground motion of a centimeter or less.

## Satellites to know {#satellites}
| Mission | Measures | Useful numbers |
|---|---|---|
| Landsat 8 and 9 (OLI, TIRS) | Land cover, heat | 30 m, 15 m panchromatic, 100 m thermal; 16 days each, 8 together. Record since 1972 |
| Sentinel-2 | Land and crops | 10 m; about 5 days with two satellites |
| Terra and Aqua (MODIS) | Land, ocean, clouds, fire | 36 bands; 250 m to 1 km; 1 to 2 days |
| Suomi NPP, NOAA-20, NOAA-21 (VIIRS) | Clouds, fire, night lights | Daily |
| GOES-R series (ABI) | Weather | 16 bands; full disk every 10 minutes |
| GPM | Rain and snow | Radar plus microwave imager |
| GRACE and GRACE-FO | Changes in gravity, so ice and groundwater mass | Two satellites following each other |
| Jason-3, Sentinel-6 Michael Freilich | Sea height by radar | 1,336 km up; repeats about every 10 days |
| SWOT | Height of oceans, rivers and lakes | Wide-swath radar; launched 2022 |
| ICESat-2 | Ice height, forest height | Green laser, photon counting |
| OCO-2, OCO-3 | CO~2~ | Sunlight absorbed near 1.6 and 2.1 µm |
| CloudSat, CALIPSO | Cloud and aerosol layers | Radar and lidar; both now ended |
| CERES | Energy in and out | Flies on several satellites |
| SMAP | Soil moisture | L-band microwave |
| Aura | Ozone, air pollution | |
| PACE | Ocean color, plankton, aerosols | Hyperspectral; launched 2024 |
| NISAR | Ground motion, ice, biomass | L- and S-band radar; launched 2025 |

> note: Satellites start, move and retire. Check a mission's page if a question depends on whether it is still working.

## Reading images {#image-interpretation}
Work through **size, shape, shadow, tone, texture, pattern, site** and **association**. A smooth, dark, winding shape is a river. Regular green circles in a dry area are center-pivot farms. A fan of delta channels, a bright runway cross, a grid of streets and the checkerboard of logging are all patterns worth knowing.

| Color composite | Red, green and blue screen colors show | What you see |
|---|---|---|
| True color | Red, green, blue | As your eye sees it |
| Color infrared | NIR, red, green | Healthy plants bright red, clear water black, cities blue-gray |
| SWIR composite | SWIR, NIR, red (or similar) | Burn scars reddish, plants green, snow blue |

!dia signatures | Spectral signatures. Plants jump up just past red light, which is called the red edge.

$ NDVI = (NIR − red) ÷ (NIR + red) | Runs from −1 to 1. Dense plants 0.6 to 0.9, bare soil near 0.1, water below 0

? A pixel reflects 50% of near infrared and 8% of red. What is its NDVI, and what is there?
(0.50 − 0.08) ÷ (0.50 + 0.08) = 0.42 ÷ 0.58 = 0.72.
That is dense, healthy vegetation.

Other indexes follow the same pattern: NDWI for water (green and NIR), NDSI for snow (green and SWIR) and NBR for burns (NIR and SWIR).

**Classification** turns pixels into a map. *Supervised*: you give the computer sample areas. *Unsupervised*: it groups similar pixels and you name the groups. A *confusion matrix* compares the result with the ground truth.

**Correcting images:** radiometric (sensor errors), atmospheric (haze) and geometric (stretching so it matches a map).

## Maps, scale and photos {#maps}
$ Scale = map distance ÷ ground distance | 1:24,000 means 1 cm on the map is 240 m on the ground

? Two towns are 4.0 cm apart on a 1:50,000 map. How far apart are they?
4.0 cm × 50,000 = 200,000 cm = 2.0 km.

$ Photo scale = f ÷ H | f = camera focal length, H = height above the ground, in the same units

? A camera with a 15 cm lens takes a photo from 3,000 m above the ground. What is the scale?
0.15 m ÷ 3,000 m = 1/20,000, so 1:20,000.

A *large-scale* map (1:24,000) shows a small area in detail. A *small-scale* map (1:1,000,000) shows a large area.

$ Height of object = (d × H) ÷ r | Relief displacement: d = length of the leaning image, r = distance from the photo center to the object's top

? A tower's image is 3 mm long. Its top is 75 mm from the photo center, taken from 1,500 m. How tall is it?
3 × 1,500 ÷ 75 = 60 m.

| Projection | Keeps | Problem |
|---|---|---|
| Mercator | Shape and direction | Areas near the poles look huge |
| Equal-area (Albers, Mollweide) | Area | Shapes bend |
| Conic | Good for mid-latitude countries | Less accurate far from its standard lines |
| Azimuthal | Direction from the center | Edges stretch |

Latitude runs 0° to 90° north or south. One degree of latitude is about 111 km everywhere. One degree of longitude is 111 km × cos(latitude). UTM splits the world into 60 zones, each 6° wide.

On topographic maps, close contours are steep, contours V upstream, and hachures (ticks) mark a hollow. GIS stores data as **raster** (grid cells) or **vector** (points, lines, areas).

## Earth's energy budget {#energy-budget}
!dia budget | Energy balance, in rounded percent of incoming sunlight.

About 30% of sunlight is reflected (Earth's **albedo**), 23% is absorbed by the air and 47% by the surface. Greenhouse gases absorb outgoing infrared and send part of it back down.

$ S(1 − α) ÷ 4 = σT^4^ | S = 1,361 W/m^2^, α = 0.30

? How cold would Earth be with no greenhouse effect?
S(1 − α) ÷ 4 = 1361 × 0.70 ÷ 4 = 238 W/m^2^.
T = (238 ÷ 5.67 × 10^−8^)^1/4^ = 255 K, or −18 °C.
The real average is about 288 K, so the greenhouse effect adds about 33 °C.

$ ΔF = 5.35 ln(C ÷ C~0~) | Extra warming push from CO~2~, in W/m^2^

? CO~2~ rises from 280 to 420 ppm. What is the forcing?
5.35 × ln(420 ÷ 280) = 5.35 × 0.405 = 2.2 W/m^2^.

| Surface | Albedo |
|---|---|
| Fresh snow | 0.8 to 0.9 |
| Sea ice | 0.5 to 0.7 |
| Desert sand | 0.3 to 0.4 |
| Grassland | 0.2 to 0.25 |
| Forest | 0.1 to 0.2 |
| Open ocean | About 0.06 |

## Climate change from space (C focus) {#climate}
| Change | How it is watched | What it shows |
|---|---|---|
| Sea level | Altimeters since 1993 | More than 3 mm a year on average, and speeding up |
| Ice sheets | GRACE (mass), ICESat-2 (height), radar (speed) | Greenland and Antarctica are both losing ice |
| Arctic sea ice | Passive microwave since 1979 | September minimum shrinking by roughly 12% per decade |
| Sea surface temperature | Thermal infrared and microwave | Ocean warming, El Niño |
| CO~2~ and methane | OCO-2, GOSAT, TROPOMI | Sources and sinks |
| Vegetation | NDVI from AVHRR, MODIS, Landsat | Longer seasons, drought, deforestation |
| Fires | MODIS and VIIRS hot spots, NBR | Burned area and smoke |
| Drought | GRACE groundwater, SMAP soil moisture | Water loss underground |

Sea level rises for two main reasons: water expands as it warms, and land ice melts. Melting *sea* ice hardly changes it because the ice is already floating.

**Feedbacks**

- Ice-albedo (positive): less ice, darker surface, more warming.
- Water vapor (positive): warm air holds about 7% more vapor per °C, and vapor is a greenhouse gas.
- Permafrost (positive): thaw releases CO~2~ and methane.
- Planck (negative): warmer objects give off more energy.
- Clouds: low thick clouds cool, high thin clouds warm.

**Forcing** is a push from outside, such as CO~2~, aerosols, volcanoes or the Sun. Aerosols such as sulfate mostly cool. Black carbon warms. Satellites show the lower atmosphere warming while the stratosphere cools, which is the pattern expected from greenhouse gases and not from a brighter Sun.

**Natural cycles:** ENSO shifts Pacific heat every 2 to 7 years. In El Niño the trade winds weaken and the eastern Pacific warms. Milankovitch cycles change orbit shape (about 100,000 years), tilt (41,000) and wobble (about 23,000).

## Measuring light, and forcing {#light-terms}
| Term | Meaning | Unit |
|---|---|---|
| Irradiance | Power landing on each square meter of a surface | W/m^2^ |
| Radiance | Power leaving a surface toward the sensor, for each unit of angle | W/(m^2^·sr) |
| Reflectance | Share of the incoming light that is reflected | None |

Sensors measure **radiance**. Scientists turn it into **reflectance** so that images from different days and sun angles can be compared.

**Signal-to-noise ratio** is the strength of the real signal compared with random noise. Smaller pixels and narrower bands collect less light, so they lower it. That trade-off is why no sensor has the best of everything.

**Polarization.** Light waves can vibrate in one main direction. Light reflecting off smooth water is strongly polarized, which helps separate glare from the water itself. Radar sends and receives horizontal (H) or vertical (V) waves.

| Radar return | Typical surface |
|---|---|
| Very low (dark) | Calm water, which bounces the beam away |
| Medium, strong in HV | Forest, because branches scramble the polarization |
| Medium, strong in VV | Rough water or bare soil |
| Very high (bright) | Buildings, where walls and ground make a corner |

**Radiative forcing** is the change in Earth's energy balance caused by something, in W/m^2^. Positive warms and negative cools.

$ ΔF = 5.35 ln(C ÷ C~0~) | Forcing from carbon dioxide

? How much forcing comes from CO~2~ rising from 280 to 425 ppm?
ΔF = 5.35 × ln(425 ÷ 280) = 5.35 × 0.417 = 2.2 W/m^2^.
Doubling CO~2~ always gives 5.35 × ln 2 = 3.7 W/m^2^.

**Carbon cycle.** People release about 10 billion tonnes of carbon a year by burning fuel. Roughly half stays in the air, and the ocean and the land take up about a quarter each. OCO-2 measures the total CO~2~ in a column of air from orbit.

## Facts for your notesheet {#notesheet}
- Ground pixel for a photo = detector pixel × H ÷ f
- 1 µm = 1,000 nm; K = °C + 273.15
- Thermal images taken before dawn show the least effect from sunlight
- Water warms and cools slowly, so it looks cool by day and warm at night next to land
- Healthy leaves reflect NIR from their inner cell structure and absorb red with chlorophyll
- Cloud height matters: high, cold clouds are bright white in standard infrared weather images
- First Landsat: 1972. First weather satellite: TIROS-1, 1960
- NASA's A-Train is a line of satellites that cross the equator in the early afternoon, minutes apart

## Test-day tips {#test-day}
- When you get an image, write down band combination, scale and date before you interpret it.
- For "which sensor?" questions, decide what must be measured, then through what (clouds? night?), then how small and how often.
- Bring a metric ruler, a protractor and a calculator if the rules allow them.
- Give evidence for each feature you name: "delta, because the river splits where it meets the sea."

## Videos and links {#resources}
!link https://science.nasa.gov/ems/ | NASA Tour of the Electromagnetic Spectrum | Every band with real satellite examples.
!link https://earthobservatory.nasa.gov/ | NASA Earth Observatory | Images with explanations. The best practice for interpretation.
!link https://worldview.earthdata.nasa.gov/ | NASA Worldview | See today's satellite layers and go back in time.
!link https://climate.nasa.gov/ | NASA Climate | Vital signs with data and satellite sources.
