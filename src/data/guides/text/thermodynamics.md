---
focus: A written test on heat and energy, plus a device that collects heat from a lamp to warm water
team: Up to 2 students
time: About 50 minutes
bring: One device; spare parts; paper notes and graphs of any size; up to 2 Class III calculators
impound: The device and spare parts
score: Test (50) + water temperature (30) + prediction (20). High score wins
official: https://www.soinc.org/thermodynamics-c
wiki: https://scioly.org/wiki/Thermodynamics
scioly: https://www.scio.ly/guides/thermodynamics
---
## How the event works {#overview}
There are two parts. **Part I** is a written test on heat and energy, worth 50 points. **Part II** tests a device you build at home. For 2027 it is a **heat collector**: it sits under the supervisor's heat lamp and warms 100 mL of water in a clear 9 oz plastic cup. Warmer water is worth up to 30 points, and predicting the final temperature is worth up to 20.

Division B and Division C build the same kind of device. At State and Nationals the test adds blackbody radiation, the Stefan-Boltzmann law and the third law, and Division C also adds entropy and enthalpy.

> warn: In other seasons the device had to keep water hot or cold. For 2027 it has to heat the water, so an insulated box from an old guide is the wrong design. Read the current manual and the rules corrections page before you build.

> tip: Build early and log every run: bulb height, heating time, bulb wattage, room temperature, start temperature and end temperature. The log is what earns the prediction points.

## Temperature, heat and energy {#basics}
**Temperature** measures the average kinetic energy of particles. **Heat** is energy moving because of a temperature difference. **Internal energy** is all the energy inside the material. A bathtub of warm water has more internal energy than a spark, but the spark is at a higher temperature.

| Scale | Water freezes | Water boils | Absolute zero |
|---|---|---|---|
| Celsius | 0 | 100 | −273.15 |
| Fahrenheit | 32 | 212 | −459.67 |
| Kelvin | 273.15 | 373.15 | 0 |

$ °F = (9/5)°C + 32 and K = °C + 273.15

Heat always flows from hot to cold on its own. Two objects are in **thermal equilibrium** when they reach the same temperature and no net heat flows. That is the **zeroth law**: if A matches B and B matches C, then A matches C.

## The four laws {#laws}
| Law | Says | In practice |
|---|---|---|
| Zeroth | Objects in equilibrium with a third are in equilibrium with each other | Thermometers work |
| First | ΔU = Q − W. Energy is conserved | You cannot get more energy out than you put in |
| Second | Entropy of an isolated system never decreases | Heat does not flow cold to hot on its own; no engine is perfect |
| Third | Entropy approaches a constant as temperature approaches 0 K | You cannot reach absolute zero |

$ ΔU = Q − W | Q is heat added to the system, W is work done by the system

**Entropy** is a measure of how spread out energy is, and of how many ways the particles can be arranged. It rises when a solid melts, a liquid boils, a gas expands, or two substances mix.

$ ΔS = Q ÷ T | For a change at constant temperature, in J/K

? What is the entropy change when 100 g of ice melts at 0 °C?
Q = mL~f~ = 100 × 334 = 33,400 J.
T = 273.15 K.
ΔS = 33,400 ÷ 273.15 = 122 J/K, an increase.

| Process | Held constant |
|---|---|
| Isothermal | Temperature |
| Isobaric | Pressure |
| Isochoric (isovolumetric) | Volume |
| Adiabatic | No heat enters or leaves |

In an isochoric process no work is done, so all the heat changes internal energy. In an adiabatic compression no heat leaves, so the work goes straight into internal energy and the gas gets hotter. That is why a bicycle pump warms up.

## Specific heat and calorimetry {#calorimetry}
$ Q = mcΔT | c is specific heat in J/(g·°C)

| Material | c, J/(g·°C) |
|---|---|
| Water (liquid) | 4.184 |
| Ice | 2.09 |
| Steam | 2.01 |
| Aluminum | 0.897 |
| Glass | 0.84 |
| Iron and steel | 0.449 |
| Copper | 0.385 |
| Lead | 0.128 |
| Air | About 1.0 |

Water's high specific heat is why it is used to store heat, why coastal places have milder weather, and why 100 mL of water under a hot lamp warms by only a few degrees.

**Calorimetry** uses the fact that in an insulated container, heat lost by the hot thing equals heat gained by the cold thing.

$ m~1~c~1~(T~1~ − T~f~) = m~2~c~2~(T~f~ − T~2~)

? 200 g of water at 80.0 °C is poured into 300 g of water at 20.0 °C. What is the final temperature?
200(80 − T) = 300(T − 20), since c cancels.
16,000 − 200T = 300T − 6,000, so 22,000 = 500T.
T = 44.0 °C. Note it is nearer the larger mass.

? A 50.0 g metal block at 100.0 °C is dropped into 100.0 g of water at 20.0 °C. The final temperature is 27.7 °C. What is the metal?
Water gains 100.0 × 4.184 × 7.7 = 3,222 J.
Metal cools by 100.0 − 27.7 = 72.3 °C, so c = 3,222 ÷ (50.0 × 72.3) = 0.891 J/(g·°C).
That matches aluminum.

## Phase changes {#phase-changes}
!dia heating | Heating curve for water. The flat parts are phase changes, where the temperature does not move.

$ Q = mL | L~f~ for water = 334 J/g; L~v~ = 2,260 J/g

During a phase change, added energy breaks bonds instead of speeding particles up, so the thermometer holds still. That is why ice water stays at 0 °C until all the ice is gone, and why steam burns are worse than hot water burns.

? How much energy turns 50.0 g of ice at −10.0 °C into steam at 110.0 °C?
Warm ice: 50 × 2.09 × 10 = 1,045 J.
Melt: 50 × 334 = 16,700 J.
Warm water: 50 × 4.184 × 100 = 20,920 J.
Boil: 50 × 2,260 = 113,000 J.
Warm steam: 50 × 2.01 × 10 = 1,005 J.
Total = 152,670 J, about 153 kJ. Boiling takes nearly three quarters of it.

Names: melting and freezing, vaporizing and condensing, **sublimation** (solid straight to gas, as with dry ice) and **deposition** (gas straight to solid, as with frost). Evaporation cools what is left behind, because the fastest molecules leave.

## Moving heat {#heat-transfer}
!dia transfer | Conduction, convection and radiation, and how each is slowed down.

**Conduction** passes energy by contact, particle to particle. Metals are fast because free electrons carry energy.

$ Q/t = kAΔT ÷ L | k is thermal conductivity in W/(m·K)

| Material | k, W/(m·K) |
|---|---|
| Copper | About 400 |
| Aluminum | About 237 |
| Steel | About 50 |
| Glass | About 1 |
| Water | 0.6 |
| Wood | 0.1 to 0.2 |
| Foam, fiberglass | 0.03 to 0.04 |
| Still air | 0.026 |
| Vacuum | 0 |

? A foam wall 2.0 cm thick with an area of 0.50 m^2^ has 30 °C across it. How fast does heat pass through, with k = 0.040?
Q/t = 0.040 × 0.50 × 30 ÷ 0.020 = 30 W.
Doubling the thickness halves it.

Still air is one of the best cheap insulators, but only if it cannot move. That is why foam, fiberglass and down all work by trapping air in small pockets.

**Convection** moves heat by moving the fluid itself. Warm fluid expands, becomes less dense and rises, and cooler fluid sinks to take its place. Stopping convection means stopping flow: small pockets, tight lids, no gaps.

**Radiation** carries energy as infrared light and needs no material at all.

$ P = εσA(T^4^ − T~surr~^4^) | σ = 5.67 × 10^−8^ W/(m^2^·K^4^), ε is emissivity from 0 to 1

? A container at 80 °C has 0.050 m^2^ of surface, ε = 0.95, in a 22 °C room. How much does it radiate?
T = 353 K and T~surr~ = 295 K.
P = 0.95 × 5.67 × 10^−8^ × 0.050 × (353^4^ − 295^4^) = 21 W.
Wrapping it in shiny foil (ε about 0.05) cuts that to about 1 W.

Shiny, light surfaces reflect radiation and emit little. Dull, dark surfaces absorb and emit well. A thermos uses all three ideas at once: a vacuum stops conduction and convection, and a silvered surface stops radiation.

$ T = T~s~ + (T~0~ − T~s~)e^−kt^ | Newton's law of cooling

? Water at 80 °C in a 22 °C room cools to 60 °C in 20 minutes. What is it at 40 minutes?
At 20 min: (60 − 22) ÷ (80 − 22) = 0.655, so e^−20k^ = 0.655 and k = 0.0211 per minute.
At 40 min: 22 + 58 × e^−0.845^ = 22 + 24.9 = 47 °C.
Cooling slows down as the gap shrinks.

## Building and testing your device {#device}
| Rule | 2027 limit |
|---|---|
| Size | The device with the cup in it fits in a 30.0 cm cube |
| Cup | The supervisor's cup must go in and come out. Nothing may touch the water |
| Power | No electrical parts, chemical heat or other energy source |
| Not allowed | Asbestos, mineral wool, fiberglass, thermometers, probes, store-bought thermoses or coolers |
| Start | Every part at room temperature |
| Lamp | 100 to 125 W heat bulb in a metal reflector, pointing down |

| Level | Bottom of the bulb above the table | Heating Time |
|---|---|---|
| Regional | 40 to 50 cm, in 5 cm steps | 10 min |
| State | 40 to 55 cm, in 5 cm steps | 10 to 15 min |
| National | 40 to 65 cm, in 1 cm steps | 10 to 15 min |

**Four jobs for a good collector**

| Job | How |
|---|---|
| Catch more light | A wide foil-lined cone or funnel that sends rays toward the cup |
| Turn it into heat at the cup | A thin, dark, matte sleeve against the outside of the cup |
| Stop the heat leaving | A clear cover to hold warm air in, and still air or foam around the lower part |
| Waste little on the device | Light, thin parts. A heavy part has to warm up too, and that heat never reaches the water |

> warn: A 125 W heat bulb can melt plastic and scorch paper. Have an adult nearby, keep loose parts away from the bulb, and do not focus the light onto one spot of the cup.

**What happens on the day**

1. The supervisor announces the bulb height, Heating Time, room temperature and water temperature.
2. You get 3 minutes to set up the device.
3. The supervisor pours 100 mL of water and tells you its starting temperature. You have 1 minute to put the cup in.
4. The lamp goes on. **Do not touch the device or the lamp**, or both Part II scores become 0.
5. Write your prediction before the Heating Time ends.
6. When the lamp goes off, lift the cup out so the supervisor can read the temperature.

**Testing**

- Use the same type of bulb, the same cup and 100 mL of water every time.
- Test every height and time your level can use, three times each.
- Change one thing at a time, and keep the old version until the new one beats it.
- Let the device cool back to room temperature between runs.
- Plot temperature gain against bulb height, one line for each Heating Time. You may bring these graphs.

? Three 10-minute runs at 45 cm gain 7.4, 7.9 and 7.6 °C. Runs at 50 cm average a gain of 6.1 °C. Today's water starts at 21.3 °C. Predict the final temperature at 45 cm, and at 47 cm.
Mean gain at 45 cm = (7.4 + 7.9 + 7.6) ÷ 3 = 7.6 °C, so predict 21.3 + 7.6 = 28.9 °C.
47 cm is 2 ÷ 5 = 0.40 of the way to 50 cm. Gain = 7.6 − 0.40 × (7.6 − 6.1) = 7.0 °C.
Predict 21.3 + 7.0 = 28.3 °C.

? How much of a 125 W bulb's energy reached the water in that 45 cm run?
Q = mcΔT = 100 × 4.184 × 7.6 = 3,180 J.
Power into the water = 3,180 ÷ 600 s = 5.3 W.
5.3 ÷ 125 = 0.042, about 4%. Most of the light misses the cup, which is why a wide reflector helps so much.

> mistake: Assuming 15 minutes gives exactly 1.5 times the gain of 10 minutes. As the water passes room temperature it loses heat faster, so the gain per minute shrinks. Measure each time separately.

## Engines, refrigerators and expansion {#engines}
$ Efficiency = W ÷ Q~H~ = 1 − Q~C~/Q~H~ and e~Carnot~ = 1 − T~C~/T~H~ | Temperatures in kelvin

? An engine takes heat at 500 K and dumps it at 300 K. What is the best efficiency it could have?
1 − 300 ÷ 500 = 0.40, or 40%. A real engine does worse.

A refrigerator is an engine run backward: work is used to move heat from cold to hot. Its **coefficient of performance** is COP = Q~C~/W, and the ideal value is T~C~/(T~H~ − T~C~). For a fridge at 270 K in a 300 K kitchen, COP = 270 ÷ 30 = 9.

$ ΔL = αL~0~ΔT and ΔV = βV~0~ΔT, with β ≈ 3α | Thermal expansion

? An aluminum bar 2.00 m long (α = 23 × 10^−6^ /°C) is heated 50 °C. How much longer is it?
ΔL = 23 × 10^−6^ × 2.00 × 50 = 2.3 × 10^−3^ m = 2.3 mm.

Bridges have expansion joints for this reason, and a bimetallic strip bends because two metals expand by different amounts. Water is the odd one out: between 0 and 4 °C it shrinks as it warms, so ice floats and ponds freeze from the top down.

## Systems, phase diagrams and history {#systems}
| System | Matter crosses? | Energy crosses? | Example |
|---|---|---|---|
| Open | Yes | Yes | A pot of boiling water with no lid |
| Closed | No | Yes | A sealed bottle in the sun |
| Isolated | No | No | A perfect thermos |

**Intensive** properties do not depend on how much you have: temperature, density, pressure, specific heat. **Extensive** ones do: mass, volume, internal energy, entropy. Cut a sample in half. Whatever stays the same is intensive.

**Phase diagram.** Pressure is on the y-axis and temperature on the x-axis. Each line is where two phases can exist together.

- At the **triple point** all three phases exist together. For water that is 0.01 °C and 0.61 kPa.
- Past the **critical point** there is no difference between liquid and gas. For water that is 374 °C and 22.1 MPa.
- Water's solid-liquid line leans to the left, because ice takes up more room than water. Pressing on ice can melt it. For most substances the line leans right.

| Process | What stays the same | Quick result for an ideal gas |
|---|---|---|
| Isothermal | Temperature | PV is constant, and Q = W |
| Isobaric | Pressure | W = PΔV |
| Isochoric | Volume | W = 0, so Q = ΔU |
| Adiabatic | No heat flow | Compressing it warms it |

| Person | Known for |
|---|---|
| Joseph Black | Latent heat and specific heat, 1760s |
| Sadi Carnot | The upper limit on engine efficiency, 1824 |
| James Joule | Showed that work and heat are both energy, 1840s |
| Lord Kelvin | The absolute temperature scale, 1848 |
| Rudolf Clausius | A clear second law, and the word entropy, 1865 |
| James Clerk Maxwell | The spread of molecule speeds in a gas |
| Ludwig Boltzmann | Entropy as a count of arrangements, S = k ln W |
| Max Planck | Blackbody light comes in packets of energy, 1900 |

## Facts for your notesheet {#notesheet}
- c of water 4.184 J/(g·°C); L~f~ 334 J/g; L~v~ 2,260 J/g; ice 2.09; steam 2.01
- 1 cal = 4.184 J; 1 Cal (food) = 1,000 cal; 1 BTU = 1,055 J
- σ = 5.67 × 10^−8^ W/(m^2^·K^4^)
- k values from copper down to vacuum, in order
- Graphs of temperature gain against bulb height, one line for each Heating Time
- Your test log, with bulb wattage and start temperature for every run
- Who discovered what, and the phase diagram of water

## Test-day tips {#test-day}
- Bring the device in a box so nothing crushes it, plus spare foil and tape. Impound the device and spare parts; keep notes and calculators with you.
- Leave your own thermometer at home. The supervisor measures and tells you the start temperature.
- Use the announced bulb height, wattage and start temperature to pick the right line on your graph.
- Write units in every answer and keep temperature in kelvin for any law with T^4^ or a ratio.
- Hand in the prediction before the lamp goes off, and never touch the device while it is on.
- Practice taking the cup out in one smooth move. A cup that sticks cools while you pull.

## Videos and links {#resources}
!link https://openstax.org/details/books/college-physics-2e | OpenStax College Physics 2e | Chapters 13 to 15 cover temperature, heat and thermodynamics.
!link https://phet.colorado.edu/en/simulations/energy-forms-and-changes | PhET Energy Forms and Changes | Watch energy move by conduction and convection.
!link https://www.energystar.gov/saveathome/seal_insulate/identify-problems-you-want-fix/diy-checks-inspections/insulation-r-values | ENERGY STAR insulation guide | How R-values and insulation materials work in real buildings.
