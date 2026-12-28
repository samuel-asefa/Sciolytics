---
focus: Kinetics and gases
team: Up to 2 students
time: About 50 minutes
bring: Goggles; lab coat or apron; one 8.5 × 11 in sheet of notes per person, both sides; one Class III calculator each
eye: Category C (indirect vent splash goggles)
score: Points for answers, lab work and data. High score wins
official: https://www.soinc.org/chemistry-lab-c-0
wiki: https://scioly.org/wiki/Chemistry_Lab
scioly: https://www.scio.ly/guides/chemistry-lab
---
## How the event works {#overview}
Chemistry Lab has a written part and a hands-on part. You answer questions, do calculations, carry out a short experiment and explain your results. The topics rotate. For 2027 they are **kinetics** (how fast reactions go) and **gases**, on top of the general chemistry that every season needs.

> tip: Take turns in practice. One partner runs the lab while the other calculates, then swap. On test day you will need both at once.

## General chemistry you still need {#basics}
$ moles = mass ÷ molar mass = M × V(L) = PV ÷ RT | The three ways into moles

- Balance the equation first, then use the coefficients as mole ratios.
- The **limiting reactant** runs out first. Divide moles of each reactant by its coefficient, and the smallest number wins.
- Percent yield = actual ÷ theoretical × 100%.
- Dilution: M~1~V~1~ = M~2~V~2~.
- Significant figures: multiplying and dividing keep the fewest figures; adding and subtracting keep the fewest decimal places.

? 2.43 g of magnesium reacts with 0.150 L of 1.00 M HCl: Mg + 2 HCl → MgCl~2~ + H~2~. Which reactant limits, and how many moles of H~2~ form?
Moles Mg = 2.43 ÷ 24.31 = 0.100. Moles HCl = 1.00 × 0.150 = 0.150.
Divide by coefficients: Mg 0.100, HCl 0.150 ÷ 2 = 0.0750. HCl limits.
H~2~ = 0.150 ÷ 2 = 0.0750 mol.

## Reaction rates {#rates}
$ Rate = −(1/a) Δ[A]/Δt = (1/c) Δ[C]/Δt | For aA → cC. Units are usually M/s

? In 2 N~2~O~5~ → 4 NO~2~ + O~2~, NO~2~ forms at 0.080 M/s. How fast is N~2~O~5~ used up?
Rate = 0.080 ÷ 4 = 0.020 M/s.
N~2~O~5~ is used at 2 × 0.020 = 0.040 M/s.

**Collision theory.** Particles react when they collide with enough energy (the **activation energy**, E~a~) and in the right position.

| Change | Why the rate rises |
|---|---|
| Higher concentration or gas pressure | More collisions each second |
| Higher temperature | Many more collisions have at least E~a~, and collisions are a little more frequent |
| More surface area | More particles are exposed |
| Catalyst | Gives a new path with a lower E~a~ |

!dia profile | Energy profile. The catalyst lowers the hill but does not change where you start or finish.

A catalyst is not used up. It speeds the forward and reverse reactions equally, so it does not change the amount of product at equilibrium or ΔH.

## Rate laws {#rate-laws}
$ Rate = k[A]^m^[B]^n^ | The orders m and n come from experiments, not from the balanced equation

? Find the rate law and k from these trials. Trial 1: [A] 0.10, [B] 0.10, rate 0.015. Trial 2: [A] 0.20, [B] 0.10, rate 0.060. Trial 3: [A] 0.10, [B] 0.20, rate 0.030 M/s.
Trials 1 and 2: [A] doubles and the rate goes up 4 times, so m = 2.
Trials 1 and 3: [B] doubles and the rate doubles, so n = 1.
Rate = k[A]^2^[B].
k = 0.015 ÷ (0.10^2^ × 0.10) = 15 M^−2^ s^−1^.

| | Zero order | First order | Second order |
|---|---|---|---|
| Rate law | Rate = k | Rate = k[A] | Rate = k[A]^2^ |
| Integrated law | [A] = [A]~0~ − kt | ln[A] = ln[A]~0~ − kt | 1/[A] = 1/[A]~0~ + kt |
| Straight-line plot | [A] against t | ln[A] against t | 1/[A] against t |
| Slope | −k | −k | k |
| Half-life | [A]~0~ ÷ 2k | 0.693 ÷ k | 1 ÷ (k[A]~0~) |
| Units of k | M/s | 1/s | 1/(M·s) |

!dia orders | The plot that comes out straight tells you the order.

? A first-order reaction has k = 0.0462 min^−1^ and starts at 0.80 M. Find the half-life and the amount after 45 minutes.
Half-life = 0.693 ÷ 0.0462 = 15.0 min.
45 min is 3 half-lives, so 0.80 → 0.40 → 0.20 → 0.10 M.

? A second-order reaction has k = 0.10 M^−1^s^−1^ and starts at 0.50 M. What is left after 60 s?
1/[A] = 1/0.50 + 0.10 × 60 = 2.0 + 6.0 = 8.0.
[A] = 1 ÷ 8.0 = 0.125 M.

Radioactive decay is always first order. If one reactant is in huge excess, its concentration barely changes, so the reaction looks one order lower. This is called **pseudo-first-order**, and lab stations use it often.

## Temperature and activation energy {#arrhenius}
$ k = A e^−Ea/RT^ | R = 8.314 J/(mol·K), T in kelvin
$ ln(k~2~/k~1~) = (E~a~/R)(1/T~1~ − 1/T~2~) | Two-temperature form

A plot of ln k against 1/T is a straight line with slope −E~a~/R.

? A reaction goes 4.0 times as fast at 45 °C as at 25 °C. What is its activation energy?
T~1~ = 298 K and T~2~ = 318 K. 1/298 − 1/318 = 2.111 × 10^−4^ K^−1^.
E~a~ = 8.314 × ln(4.0) ÷ (2.111 × 10^−4^) = 5.46 × 10^4^ J/mol.
E~a~ = 54.6 kJ/mol.

> mistake: Using kJ with R = 8.314, or Celsius for temperature. Convert both before you start.

## Reaction mechanisms {#mechanisms}
A mechanism is a list of **elementary steps** that add up to the overall reaction. For an elementary step only, the orders match its coefficients. The slowest step is the **rate-determining step**.

- Intermediate: made in one step, used up in a later one.
- Catalyst: used in an early step, given back later.
- Molecularity: how many particles collide in a step (uni-, bi- or termolecular).

? Step 1 (slow): NO~2~ + NO~2~ → NO~3~ + NO. Step 2 (fast): NO~3~ + CO → NO~2~ + CO~2~. Find the overall reaction, rate law and intermediate.
Add and cancel: NO~2~ + CO → NO + CO~2~.
The slow step sets the rate: rate = k[NO~2~]^2^. CO does not appear.
NO~3~ is made and then used, so it is the intermediate.

If a fast equilibrium comes *before* the slow step, set its forward and reverse rates equal and swap out the intermediate.

**Catalyst types:** *homogeneous* (same phase as the reactants), *heterogeneous* (different phase, such as platinum in a car's converter) and *enzymes*. For enzymes, rate rises with substrate and then levels off at V~max~ when every active site is busy. K~m~ is the substrate level at half of V~max~.

## Gas laws {#gas-laws}
| Law | Relation | Held constant |
|---|---|---|
| Boyle | P~1~V~1~ = P~2~V~2~ | n, T |
| Charles | V~1~/T~1~ = V~2~/T~2~ | n, P |
| Gay-Lussac | P~1~/T~1~ = P~2~/T~2~ | n, V |
| Avogadro | V~1~/n~1~ = V~2~/n~2~ | P, T |
| Combined | P~1~V~1~/T~1~ = P~2~V~2~/T~2~ | n |

$ PV = nRT | R = 0.08206 L·atm/(mol·K) = 8.314 J/(mol·K) = 62.36 L·torr/(mol·K)
$ d = PM ÷ RT and M = dRT ÷ P | Density and molar mass of a gas

1 atm = 760 torr = 760 mmHg = 101.325 kPa = 14.7 psi. At 0 °C and 1 atm a mole of ideal gas fills 22.4 L. The current IUPAC standard is 1 bar, which gives 22.7 L.

? A 2.0 L balloon at 1.0 atm and 27 °C is squeezed to 0.50 L and heated to 127 °C. What is the pressure?
T~1~ = 300 K and T~2~ = 400 K.
P~2~ = 1.0 × (2.0 ÷ 0.50) × (400 ÷ 300) = 5.3 atm.

? 0.625 g of a vapor fills a 0.250 L flask at 100 °C and 0.950 atm. What is its molar mass?
n = PV/RT = (0.950 × 0.250) ÷ (0.08206 × 373) = 0.00776 mol.
M = 0.625 ÷ 0.00776 = 80.5 g/mol.

## Mixtures and collecting gases {#mixtures}
$ P~total~ = P~1~ + P~2~ + ... and P~1~ = X~1~P~total~ | Dalton's law. X is the mole fraction

!dia collect | Collecting a gas over water. Subtract the water vapor from the total pressure.

| Water temperature | Vapor pressure (torr) |
|---|---|
| 15 °C | 12.8 |
| 20 °C | 17.5 |
| 22 °C | 19.8 |
| 25 °C | 23.8 |
| 30 °C | 31.8 |

? Magnesium with excess acid gives 48.5 mL of H~2~ over water at 25 °C and 755 torr. What mass of magnesium reacted?
P(H~2~) = 755 − 23.8 = 731 torr = 0.962 atm.
n = (0.962 × 0.0485) ÷ (0.08206 × 298) = 0.00191 mol.
Mg and H~2~ are 1 to 1, so mass = 0.00191 × 24.31 = 0.0464 g.

> tip: Before you read the volume, raise or lower the tube until the water inside and outside is level. Then the pressure inside equals the room's.

## Kinetic theory and real gases {#kinetic-theory}
**Ideal gas ideas:** particles have no volume, do not attract each other, move randomly in straight lines, bounce without losing energy, and have average kinetic energy that depends only on temperature.

$ KE~avg~ = 3/2 RT per mole | Same for every gas at the same temperature
$ v~rms~ = √(3RT ÷ M) | R = 8.314 and M in kg/mol
$ rate~1~ ÷ rate~2~ = √(M~2~ ÷ M~1~) | Graham's law of effusion

? Find the rms speed of N~2~ at 25 °C.
√(3 × 8.314 × 298 ÷ 0.02802) = √(2.65 × 10^5^) = 515 m/s.

? How much faster does H~2~ escape through a tiny hole than O~2~?
√(32.00 ÷ 2.016) = 3.98, about 4 times faster.

!dia boltzmann | Speeds of gas particles. Heating flattens the curve and moves it right.

**Real gases** stray from ideal at **high pressure and low temperature**, where particle size and attractions matter.

$ (P + an^2^/V^2^)(V − nb) = nRT | van der Waals. a corrects for attractions, b for particle volume

? Find the pressure of 1.00 mol of CO~2~ in 0.500 L at 300 K (a = 3.59, b = 0.0427), and compare with ideal.
Ideal: 0.08206 × 300 ÷ 0.500 = 49.2 atm.
van der Waals: 24.62 ÷ (0.500 − 0.0427) − 3.59 ÷ 0.250 = 53.8 − 14.4 = 39.5 atm.
Attractions lower the pressure by about 20%.

The **compressibility factor** Z = PV/nRT is 1 for an ideal gas. Below 1 means attractions win. Above 1 means particle volume wins.

## Lab skills {#lab}
| Experiment | What you do | Watch for |
|---|---|---|
| Iodine clock | Time the sudden blue as concentration or temperature changes | Same mixing each time; rate ∝ 1/time |
| Crystal violet and NaOH | Follow the fading color with a colorimeter | Pseudo-first-order; plot ln(absorbance) |
| Antacid or carbonate and acid | Gas volume or mass loss over time | Leaks; surface area |
| Hydrogen peroxide and a catalyst | Collect O~2~ | Yeast, KI or MnO~2~ as catalyst |
| Mg and HCl | Collect H~2~, find R or purity | Water vapor pressure |
| Dumas method | Weigh a flask of vapor, find molar mass | Dry the outside before weighing |

$ A = εbc | Beer-Lambert: absorbance is proportional to concentration

- Read a meniscus at the bottom, at eye level. Estimate one digit past the marks.
- Rinse a buret or pipet with the solution it will hold.
- Add acid to water, never water to acid.
- Change one variable at a time and repeat trials.
- Report results with units, significant figures and the percent error: |measured − accepted| ÷ accepted × 100%.

**Error questions** want a direction. "The tube leaked, so the volume was too low, so the calculated moles of gas were too low."

## Ions and naming {#ions}
Know these by heart. Any task can ask for a formula.

| Every level | State and Nationals add |
|---|---|
| Acetate C~2~H~3~O~2~^−^ | Permanganate MnO~4~^−^ |
| Ammonium NH~4~^+^ | Chromate CrO~4~^2−^ |
| Bicarbonate HCO~3~^−^ | Dichromate Cr~2~O~7~^2−^ |
| Carbonate CO~3~^2−^ | Peroxide O~2~^2−^ |
| Cyanide CN^−^ | Thiocyanate SCN^−^ |
| Hydroxide OH^−^ | Sulfite SO~3~^2−^, nitrite NO~2~^−^ |
| Nitrate NO~3~^−^ | Copper Cu^+^ and Cu^2+^, iron Fe^2+^ and Fe^3+^ |
| Phosphate PO~4~^3−^ | Silver Ag^+^, zinc Zn^2+^ |
| Sulfate SO~4~^2−^ | |

**The oxygen pattern.** The charge stays the same while the number of oxygens changes.

| Name | Formula | Acid |
|---|---|---|
| Hypochlorite | ClO^−^ | Hypochlorous |
| Chlorite | ClO~2~^−^ | Chlorous |
| Chlorate | ClO~3~^−^ | Chloric |
| Perchlorate | ClO~4~^−^ | Perchloric |

An *-ate* ion makes an *-ic* acid and an *-ite* ion makes an *-ous* acid.

? Write the formula for iron(III) sulfate.
Fe^3+^ and SO~4~^2−^ balance at 6: two irons give +6 and three sulfates give −6.
Fe~2~(SO~4~)~3~. The bracket is needed because there is more than one sulfate.

## Facts for your notesheet {#notesheet}
- K = °C + 273.15; 1 L·atm = 101.3 J
- First-order: fraction left = (1/2)^t/half-life^
- Rule of thumb: many reactions near room temperature double for each 10 °C
- Slope of ln k against 1/T is −E~a~/R; intercept is ln A
- E~a~(reverse) = E~a~(forward) − ΔH
- Common gas tests: H~2~ pops with a flame, O~2~ relights a glowing splint, CO~2~ turns limewater cloudy, NH~3~ turns damp red litmus blue
- Molar masses: H~2~ 2.016, N~2~ 28.02, O~2~ 32.00, CO~2~ 44.01, air about 29.0 g/mol
- Write the full table of integrated rate laws with slopes and units of k

## Test-day tips {#test-day}
- Wear the eye protection, closed shoes and clothing that the rules ask for. You may not be allowed to do the lab without it.
- Read the whole procedure before you touch anything, and draw the data table first.
- Write units at every step. If they do not cancel, the setup is wrong.
- If the experiment goes badly, write what went wrong and use your data anyway. Graders score the method.

## Videos and links {#resources}
!link https://openstax.org/details/books/chemistry-2e | OpenStax Chemistry 2e | Free textbook. Chapter 9 is gases and chapter 12 is kinetics.
!link https://phet.colorado.edu/en/simulations/gas-properties | PhET Gas Properties | Change pressure, volume and temperature and watch the particles.
!link https://chem.libretexts.org/ | Chemistry LibreTexts | Search any topic here for a second explanation and practice problems.
!link https://webbook.nist.gov/chemistry/ | NIST Chemistry WebBook | Trusted values for constants and gas data.
