---
focus: DC circuits, electricity and magnetism, with hands-on measurement
team: Up to 2 students
time: About 50 minutes for both parts
bring: Paper notes of any size; up to 2 Class III calculators
score: Written test 50 to 75%, hands-on part 25 to 50%. High score wins
official: https://www.soinc.org/circuit-lab-c
wiki: https://scioly.org/wiki/Circuit_Lab
scioly: https://www.scio.ly/guides/circuit-lab
---
## How the event works {#description}
Circuit Lab has two parts. The written test covers electricity and magnetism, from static charge to motors. The hands-on part has you build or measure real circuits with batteries, resistors, wires and a multimeter, and explain the numbers.

> tip: Take a cheap multimeter, a breadboard, a pack of resistors and a few batteries, and build every circuit in this guide. The lab part rewards people who have done it before.

## What is a circuit? {#what-is-a-circuit}
A circuit is a closed path that lets charge flow from one side of a source, through some parts, and back. If the path has a gap it is an **open circuit** and no current flows. If a wire joins the two ends of the source directly it is a **short circuit**, and a large current flows that can burn wires and batteries.

**Current** is the flow of charge. By convention it is drawn from + to −, although electrons in a wire drift the other way.

!dia symbols | Symbols you should be able to draw and read.

## Voltage, current, resistance, power {#basic-dc-theory}
| Quantity | Symbol | Unit | Think of it as |
|---|---|---|---|
| Charge | Q | coulomb (C) | How much electricity. One electron is −1.60 × 10^−19^ C |
| Current | I | ampere (A) = C/s | How fast charge flows |
| Voltage | V | volt (V) = J/C | Energy per charge |
| Resistance | R | ohm (Ω) | How hard it is to get through |
| Power | P | watt (W) = J/s | Energy used each second |

$ V = IR | Ohm's law
$ P = IV = I^2^R = V^2^/R | Use the one with the two values you know
$ I = Q/t and E = Pt | Energy in joules, or kilowatt-hours if P is in kW and t in hours
$ R = ρL/A | Resistance of a wire: resistivity × length ÷ cross-section area

? Find the resistance of 10 m of copper wire 1.0 mm across (ρ = 1.68 × 10^−8^ Ω·m).
A = π(0.50 × 10^−3^)^2^ = 7.85 × 10^−7^ m^2^.
R = 1.68 × 10^−8^ × 10 ÷ (7.85 × 10^−7^) = 0.21 Ω.

? A 1,500 W heater runs for 4 hours at $0.15 per kWh. What does it cost?
Energy = 1.5 kW × 4 h = 6 kWh.
Cost = 6 × 0.15 = $0.90.

Metals gain resistance as they warm. Semiconductors lose it. **Superconductors** drop to zero below a critical temperature. A part that follows Ohm's law with a straight I-V graph is *ohmic*. A light bulb is not, because its filament heats up.

**Resistor color code:** black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, gray 8, white 9. First two bands are digits and the third is the number of zeros. Gold is ±5%, silver ±10%. Brown, black, red, gold is 1,000 Ω ±5%.

## Series and parallel circuits {#circuit-elements}
| | Series | Parallel |
|---|---|---|
| Path | One | More than one |
| Same for each part | Current | Voltage |
| Adds up | Voltage | Current |
| Resistance | R = R~1~ + R~2~ + ... | 1/R = 1/R~1~ + 1/R~2~ + ... |
| If one bulb burns out | All go out | Others stay lit |

For two resistors in parallel, R = R~1~R~2~ ÷ (R~1~ + R~2~). The answer is always smaller than the smallest one.

!dia combo | The worked circuit below. Shrink it from the far end back to the battery.

? A 12 V battery feeds a 4 Ω resistor in series with a 6 Ω and a 12 Ω in parallel. Find every current.
Parallel part: 6 × 12 ÷ (6 + 12) = 4 Ω. Total = 4 + 4 = 8 Ω.
Total current = 12 ÷ 8 = 1.5 A, all of it through the 4 Ω, which drops 1.5 × 4 = 6 V.
The other 6 V is across both parallel resistors: 6 ÷ 6 = 1.0 A and 6 ÷ 12 = 0.5 A.
Check: 1.0 + 0.5 = 1.5 A. Power = 12 × 1.5 = 18 W.

> mistake: Adding 1/R values and forgetting to flip the answer. If your parallel total is larger than one of the resistors, you missed the last step.

**Voltage divider:** two resistors in series split the voltage by size: V~2~ = V × R~2~ ÷ (R~1~ + R~2~).

**Real batteries** have internal resistance r, so the terminal voltage drops when current flows.

$ V~terminal~ = ε − Ir

? A 9.0 V battery with 0.50 Ω inside powers a 4.0 Ω load. What is the terminal voltage?
I = 9.0 ÷ (4.0 + 0.50) = 2.0 A.
V = 9.0 − 2.0 × 0.50 = 8.0 V.

Batteries in series add voltage. Identical batteries in parallel keep the voltage and last longer. A load takes the most power when its resistance equals the internal resistance.

**Wheatstone bridge.** Four resistors in a diamond with a meter across the middle. The meter reads zero when R~1~/R~2~ = R~3~/R~x~. If R~1~ = 100, R~2~ = 200 and R~3~ = 150 Ω, then R~x~ = 300 Ω.

## Kirchhoff's laws {#kirchhoffs-laws}
**Junction rule (KCL):** current in equals current out, because charge is conserved.

**Loop rule (KVL):** voltages around any closed loop add to zero, because energy is conserved. Going through a battery from − to + is +V. Going through a resistor with the current is −IR.

? A 10 V battery with 2 Ω and a 6 V battery with 3 Ω both feed the same 6 Ω resistor. Find the currents.
Call the voltage at the shared node V. Currents in = current out: (10 − V)/2 + (6 − V)/3 = V/6.
Multiply by 6: 30 − 3V + 12 − 2V = V, so 42 = 6V and V = 7.0 V.
I~1~ = (10 − 7)/2 = 1.5 A. I~2~ = (6 − 7)/3 = −0.33 A. I~3~ = 7/6 = 1.17 A.
The negative sign means current flows *into* the 6 V battery, so it is being charged.

**Thevenin's theorem:** any network of sources and resistors acts like one battery and one resistor in series. Find the open-circuit voltage, then the resistance looking back in with batteries replaced by wires.

## Capacitors, inductors and diodes {#components}
$ Q = CV and E = ½CV^2^ | Capacitance in farads
$ C = κε~0~A/d | Parallel plates: larger area or smaller gap means more capacitance

Capacitors add in **parallel**. In **series** their reciprocals add, the opposite of resistors.

!dia rc | A capacitor charging through a resistor. It never quite reaches the battery voltage.

$ τ = RC | V = V~0~(1 − e^−t/RC^) charging, V = V~0~e^−t/RC^ discharging

? A 100 µF capacitor charges through 10 kΩ from 9.0 V. What is its voltage after 2.0 s?
τ = 10,000 × 100 × 10^−6^ = 1.0 s, so 2.0 s is 2τ.
V = 9.0 × (1 − e^−2^) = 9.0 × 0.865 = 7.8 V.

At the first instant an empty capacitor acts like a wire. After a long time it acts like a gap. An **inductor** does the reverse, because it fights a change in current (V = L ΔI/Δt).

A **diode** lets current go one way. A silicon diode drops about 0.7 V. An **LED** needs a resistor to limit current:

? What resistor does a 2.0 V, 20 mA LED need on 9.0 V?
R = (9.0 − 2.0) ÷ 0.020 = 350 Ω. Use the next standard size up.

A **transistor** uses a small signal to control a larger current, as a switch or an amplifier. **Fuses** and **breakers** open the circuit if current is too high. **GFCI** outlets trip when current leaks to ground.

## Static electricity {#electrostatics}
Like charges repel and unlike charges attract. Objects are charged by **friction**, **conduction** (touch, same sign) or **induction** (no touch, opposite sign, using a ground).

$ F = kq~1~q~2~ ÷ r^2^ | Coulomb's law, k = 8.99 × 10^9^ N·m^2^/C^2^
$ E = F/q = kQ/r^2^ | Electric field in N/C or V/m. Points away from + and toward −

? Charges of 2.0 µC and 3.0 µC are 0.30 m apart. What is the force?
F = 8.99 × 10^9^ × 2.0 × 10^−6^ × 3.0 × 10^−6^ ÷ 0.30^2^ = 0.60 N, pushing apart.

Double the distance and the force is one quarter. Inside a conductor the field is zero, extra charge sits on the outside, and it crowds at sharp points, which is why lightning rods are pointed.

## Magnetism {#magnetism}
Every magnet has two poles. Field lines run from north to south outside the magnet. **Moving charge makes a magnetic field.**

!dia righthand | Right-hand rule for a wire. Point your thumb along the current and your fingers curl the way the field goes.

$ B = μ~0~I ÷ 2πr | Around a straight wire, μ~0~ = 4π × 10^−7^ T·m/A
$ B = μ~0~nI | Inside a long solenoid, n = turns per meter
$ F = qvB sin θ and F = BIL sin θ | Force on a moving charge or a wire

? What is the field 2.0 cm from a wire carrying 5.0 A?
B = (4π × 10^−7^ × 5.0) ÷ (2π × 0.020) = 5.0 × 10^−5^ T, about the same as Earth's field.

Two parallel wires attract if their currents go the same way.

**Induction.** A changing magnetic field through a loop makes a voltage.

$ ε = −N ΔΦ/Δt, with Φ = BA cos θ | Faraday's law. The minus sign is Lenz's law: the induced current fights the change

| Device | Turns | Into |
|---|---|---|
| Motor | Electric energy | Motion |
| Generator | Motion | Electric energy |
| Transformer | AC at one voltage | AC at another |

$ V~s~/V~p~ = N~s~/N~p~ | Transformer. More turns on the output side means higher voltage and lower current

? A transformer takes 120 V on 500 turns and has 50 turns on the output. What comes out?
V~s~ = 120 × 50 ÷ 500 = 12 V. If it is ideal, the current is 10 times larger.

## AC and power lines {#alternating-current}
In **DC** the current goes one way (batteries). In **AC** it swings back and forth, 60 times a second in U.S. outlets.

$ V~rms~ = V~peak~ ÷ √2 | A 120 V outlet peaks at 170 V

Power companies send electricity at high voltage because the same power then needs less current, and heat lost in the wires is I^2^R. Transformers only work with AC.

A capacitor passes high frequencies more easily (X~C~ = 1/2πfC). An inductor passes low ones more easily (X~L~ = 2πfL).

**In a home:** hot (black), neutral (white), ground (green or bare). Outlets are wired in parallel. The ground wire carries current only when something is wrong.

## Digital logic {#digital-logic}
A **truth table** lists the output for every possible input.

| A | B | AND | OR | XOR | NAND | NOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

NOT flips a value. Two switches in series act like AND. Two in parallel act like OR. NAND gates alone can build every other gate. De Morgan: NOT(A AND B) = (NOT A) OR (NOT B).

## Lab skills {#lab}
!dia meters | An ammeter goes in the path. A voltmeter goes across a part.

| Measure | How | Ideal meter |
|---|---|---|
| Voltage | In parallel, circuit on | Infinite resistance |
| Current | In series, break the circuit and put the meter in | Zero resistance |
| Resistance | Part removed or power off | Uses its own battery |

> warn: Never put a meter set to current straight across a battery. It is a short circuit and blows the meter's fuse.

1. Draw the circuit before you build it, and label expected values.
2. Start on the highest meter range and move down.
3. Disconnect power before you change anything or measure resistance.
4. Record every reading with its unit and the meter range.
5. Compare with your prediction. Give a reason for any difference: resistor tolerance, battery sag, meter resistance or bad contact.

**Finding a black box circuit.** Measure resistance between every pair of terminals. Pairs that read zero are joined. Different readings in the two directions mean a diode. A reading that climbs slowly means a capacitor.

**Bulb brightness** follows power. In series, the bulb with *more* resistance is brighter. In parallel, the bulb with *less* resistance is brighter.

## Binary, flip-flops, transistors and op amps {#electronics}
Binary and combinational logic are for both divisions at every level. Flip-flops, transistors and op amps are Division C, State and Nationals only.

**Binary.** Each place is worth twice the one to its right: 8, 4, 2, 1. So 1011 = 8 + 2 + 1 = 11. Add as usual, and carry whenever a column reaches 2.

? Add 0110 and 0111 in binary.
Ones: 0 + 1 = 1. Twos: 1 + 1 = 10, write 0 and carry 1.
Fours: 1 + 1 + 1 = 11, write 1 and carry 1. Eights: 0 + 0 + 1 = 1.
Answer: 1101, which is 6 + 7 = 13.

| Block | What it does |
|---|---|
| Half adder | Adds two bits. Sum = A XOR B, carry = A AND B |
| Full adder | Adds two bits and a carry in. Chain them to add longer numbers |
| Multiplexer | Picks one of many inputs. With n select lines it chooses among 2^n^ |
| Decoder | Turns an n-bit number into one active line out of 2^n^ |

**Combinational** circuits depend only on the inputs now. **Sequential** circuits also remember. A **D flip-flop** copies its input at the clock edge and holds it until the next one. A **JK flip-flop** with both inputs at 1 flips each time, so it halves the clock frequency.

- **Propagation delay** is the time from an input change to the output change. Add the delays along the longest path to find how slow a circuit is.
- A **race condition** happens when the result depends on which signal arrives first.

**PN junction.** P-type silicon has extra holes and N-type has extra electrons. Where they meet, a **depletion region** forms. Forward bias (P side positive) shrinks it, and current flows above about 0.7 V in silicon. Reverse bias widens it, and almost nothing flows. An LED is a junction that gives off light, and it needs about 1.8 to 3.3 V depending on color.

**Transistors.** In an NPN transistor a small base current controls a larger collector current.

$ I~C~ = βI~B~ | Only while the transistor is in its active region. V~BE~ is about 0.7 V

? A 5.0 V supply feeds the base through 43 kΩ. β = 100 and the collector resistor is 220 Ω, also from 5.0 V. Find the currents and V~CE~.
I~B~ = (5.0 − 0.7) ÷ 43,000 = 0.10 mA.
I~C~ = 100 × 0.10 = 10 mA.
V~CE~ = 5.0 − 0.010 × 220 = 2.8 V. That is well above 0.2 V, so it is active and not saturated.

**Ideal op amp.** Two rules solve most problems when there is negative feedback: no current flows into the inputs, and the two inputs sit at the same voltage.

$ Inverting gain = −R~f~ ÷ R~in~ and non-inverting gain = 1 + R~f~ ÷ R~1~

? An op amp has R~f~ = 10 kΩ and an input resistor of 2.0 kΩ. What comes out for 0.50 V in, inverting and non-inverting?
Inverting: −10 ÷ 2.0 = −5, so −2.5 V.
Non-inverting: 1 + 10 ÷ 2.0 = 6, so 3.0 V.

| Person | Known for |
|---|---|
| Coulomb | The force between charges |
| Volta | The first battery, 1800 |
| Ampère | Forces between currents |
| Ohm | V = IR, 1827 |
| Kirchhoff | The junction and loop rules, 1845 |
| Boole | The algebra of true and false behind logic gates |
| Hertz | Proved radio waves exist, late 1880s |

## Facts for your notesheet {#notesheet}
- Prefixes: M 10^6^, k 10^3^, m 10^−3^, µ 10^−6^, n 10^−9^, p 10^−12^
- 1 C = 6.24 × 10^18^ electrons; 1 kWh = 3.6 × 10^6^ J; 1 T = 10,000 gauss
- ε~0~ = 8.85 × 10^−12^ F/m
- Resistivity (Ω·m): silver 1.59 × 10^−8^, copper 1.68 × 10^−8^, aluminum 2.65 × 10^−8^, nichrome about 1.1 × 10^−6^
- N equal resistors in parallel: R/N
- Alkaline cell 1.5 V, lithium-ion about 3.7 V, car battery about 12.6 V
- People: Volta (battery), Ohm, Ampère, Oersted (current makes a field), Faraday (induction), Henry, Tesla (AC motor), Kirchhoff, Maxwell

## Test-day tips {#test-day}
- Redraw messy circuits. Label each node with a letter; parts between the same two letters are in parallel.
- Check with power: what the battery gives must equal what the resistors use.
- Put fresh batteries in your meter and bring spare fuses.
- Do the lab first if there is a line, and let your partner keep writing.

## Videos and links {#resources}
!vid ZhS-WAcnFtw | Circuit Lab: shocking insights | Science Olympiad TV | Advice on the test and the hands-on part.

!link https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc | PhET Circuit Construction Kit | Build circuits on screen with meters. The best free practice.
!link https://www.allaboutcircuits.com/textbook/ | All About Circuits textbook | Free chapters on DC, AC and semiconductors.
!link https://openstax.org/details/books/college-physics-2e | OpenStax College Physics 2e | Chapters 18 to 23 cover electricity and magnetism.
!link https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter | SparkFun: How to use a multimeter | Clear photos of each measurement.
