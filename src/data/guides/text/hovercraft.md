---
focus: Carry nickels down a 185 cm track on a cushion of air and finish on the Target Time. No written test
team: Up to 2 students
time: About 10 minutes, including 8 minutes of competition time
bring: One hovercraft; spare parts; batteries; tools (no lasers); notes and run log; up to 2 Class III calculators
eye: Category B (impact rated, Z87+)
impound: Vehicle, spare parts and notes. Batteries are kept apart from the vehicle
score: Best run counts. Distance (40) + Time (40) + Mass (20). High score wins
official: https://www.soinc.org/hovercraft-c
wiki: https://scioly.org/wiki/Hovercraft
scioly: https://www.scio.ly/guides/hovercraft
---
## How the event works {#description}
You build a battery-powered craft that floats on air and pushes itself along a straight track 185 cm long. The supervisor gives every team the same **Target Time**, and you try to cross the finish line exactly then. New for 2027, the craft can also carry U.S. nickels for extra points.

There is **no written test** in 2027. The judge does ask how your craft was designed, built and run, so both partners should know the physics on this page.

| | Division B | Division C |
|---|---|---|
| Target Time | 6.0 to 18.0 s | 6.0 to 26.0 s |
| Steps at Regionals | 1.0 s | 1.0 s |
| Steps at State and Nationals | 0.5 s | 0.5 s |

Everything else is the same in both divisions. Your competition time ends after two complete runs, two incomplete runs or 8 minutes, whichever comes first.

> warn: Older guides and last year's notes describe a written test and a bonus run. Neither is in the 2027 rules. Read the current manual and the rules corrections page before you build.

## Scoring, with numbers {#scoring}
Each run gets three scores that are added together. Your best run is your final score, and 100 is the most you can get.

| Score | Complete run | Incomplete run |
|---|---|---|
| Distance (40) | 40 | 40 × (185 − d) ÷ 185 |
| Time (40) | 40 × (1 − error ÷ Target Time) | 0 |
| Mass (20) | 4 per roll + 0.1 per loose nickel | The same, × (185 − d) ÷ 185 |

Here d is how many centimeters short of the finish line you stopped. The supervisor brings 4 full rolls, 1 half roll (worth 2 points) and 20 loose nickels, about 1 kg in all.

? The Target Time is 8.0 s. Your craft carries 3 rolls and 12 loose nickels and finishes in 8.3 s.
Distance = 40.
Time = 40 × (1 − 0.3 ÷ 8.0) = 38.5.
Mass = 4 × 3 + 0.1 × 12 = 13.2.
Run score = 40 + 38.5 + 13.2 = 91.7.

? The same craft stops 37 cm short with 3 rolls on board. What does it score?
Part of the track covered = (185 − 37) ÷ 185 = 0.80.
Distance = 40 × 0.80 = 32. Time = 0. Mass = 12 × 0.80 = 9.6.
Run score = 32 + 0 + 9.6 = 41.6. Finishing late beats not finishing.

**How much is a roll worth?** One full roll adds 4 points, and 4 points of time is Target Time ÷ 10 seconds. At 8.0 s a roll is worth 0.8 s of error. At 20.0 s it is worth 2.0 s. So carry the full load if it changes your timing error by less than that.

- Using the optional ramp cuts the Distance score in half and makes the Mass score 0.
- Nickels that fall off before the judge says to switch off do not count, and anything falling off is a construction penalty for that run (× 0.8).
- You may not tape or glue nickels down, or open the rolls. Use slots, lips and cradles.

## Construction rules to check {#rules}
| Part | 2027 limit |
|---|---|
| Size | Fits in a 40.0 cm cube while hovering and ready to run |
| Thrust and lift | From air only. No wheels pushing, no springs |
| Motors | Up to 2, brushless allowed |
| Electrical parts | Batteries, wires, mechanical switches, relays, resistors, capacitors. No integrated circuits unless built into a store-bought motor |
| Batteries | Store-bought with labels showing. No lithium and no lead. At most 12.0 V by label between any two points |
| Switch | Every motor has a hand switch you can reach. Two motors may share one |
| Fans | Shielded so a 3/8 inch dowel cannot touch a blade |
| Timing dowel | Wood, at least 1/4 inch, upright, within 3.0 cm of the front, top at least 20.0 cm above the track |
| Contact | May brush the track and the inside of the rails, never the rail tops or outsides |

The track is 45.0 cm between rails, so a 40 cm craft has only about 2.5 cm to spare on each side. The rails are at least 3 cm tall. A cushioned barrier sits at least 5 cm past the finish.

> warn: A craft that fails a safety rule (fan guards, batteries or switches) cannot run at all. Check those three first.

## How a hovercraft works {#device}
A fan pushes air under the craft and into a **skirt**. Air pressure builds until it lifts the craft a few millimeters, then leaks out all around the bottom edge. The thin escaping layer is what the craft rides on, and it cuts friction to almost nothing.

!dia cushion | Air flows down into the plenum, builds pressure, and escapes as a thin curtain under the skirt.

$ P = F ÷ A | The cushion pressure only has to hold up the craft's weight

? A 0.90 kg craft has a skirt 0.34 m by 0.34 m. What cushion pressure does it need empty, and with 1.0 kg of nickels?
Area = 0.34 × 0.34 = 0.1156 m^2^.
Empty: weight = 0.90 × 9.81 = 8.8 N, so P = 8.8 ÷ 0.1156 = 76 Pa.
Loaded: weight = 1.90 × 9.81 = 18.6 N, so P = 18.6 ÷ 0.1156 = 161 Pa.
The full load more than doubles the pressure, so test lift with all the nickels on from the first day.

The lift fan must supply enough **flow**, not just pressure. The gap height sets how fast air escapes: double the gap and you roughly double the flow needed. A craft that will not lift usually has a leak, a gap that is too large, a skirt that drags, or too much mass.

| Lift problem | Likely cause |
|---|---|
| Will not rise at all | Leak at a seam, fan too weak, far too heavy |
| Lifts empty but not loaded | Fan cannot hold the higher pressure, or the load is off center |
| Rises then settles | Battery sagging, skirt catching on the floor |
| Tips to one side | Center of mass off center, uneven skirt |
| Bounces or wobbles | Gap too large; the cushion is unstable |
| Scrapes in corners | Skirt too stiff or too low at one end |

**Two fans or one?** One fan can lift and push if its air is split, which is simple but gives you less control. Two fans let you tune lift and thrust on their own, at the cost of mass and battery drain. Pick one early, because the frame depends on it.

**Skirt shapes.** A bag skirt is a loop of light plastic that inflates. A segmented skirt is many small flaps, which follow bumps better and leak less in corners. Thin plastic sheet, taped carefully, is enough at this scale. Seal every seam, because a small hole near the fan leaks a lot of air.

## The physics behind it {#mechanics}
The judge can ask why your craft does what it does. These are the ideas to be able to explain, and the numbers that make tuning faster.

$ v = Δx ÷ Δt and a = Δv ÷ Δt | Average velocity and acceleration

| Kinematic equation | Missing |
|---|---|
| v = v~0~ + at | Δx |
| Δx = v~0~t + ½at^2^ | v |
| v^2^ = v~0~^2^ + 2aΔx | t |
| Δx = ½(v~0~ + v)t | a |

? A craft starts from rest and reaches 0.50 m/s after 2.0 s. How far has it gone?
a = 0.50 ÷ 2.0 = 0.25 m/s^2^.
Δx = 0 + ½ × 0.25 × 2.0^2^ = 0.50 m.

**Newton's laws**

1. An object keeps doing what it is doing unless a net force acts. On a cushion of air there is almost no friction, so a craft with leftover thrust keeps speeding up. This is why holding a slow, steady speed is the hard part.
2. F~net~ = ma. Same push on a lighter craft gives more acceleration.
3. Every force has an equal and opposite partner. The fan pushes air backward, so the air pushes the craft forward.

!dia forces | Four forces on a hovercraft. Lift balances weight, and thrust fights drag.

$ F~net~ = ma and F~friction~ = μF~N~

? A 1.2 kg craft feels 0.40 N of thrust and 0.10 N of drag. What is its acceleration?
F~net~ = 0.40 − 0.10 = 0.30 N.
a = 0.30 ÷ 1.2 = 0.25 m/s^2^.

Typical coefficients of friction run from about 0.6 for rubber on dry concrete down to about 0.04 for steel on ice. A hovering craft is lower still, which is both the point and the problem.

$ p = mv and Δp = FΔt | Momentum and impulse
$ KE = ½mv^2^ and W = Fd, P = W ÷ t | Energy and power

? How much work is needed to get a 1.2 kg craft to 0.50 m/s?
KE = ½ × 1.2 × 0.50^2^ = 0.15 J.
If the thrust is 0.30 N, the distance needed is 0.15 ÷ 0.30 = 0.50 m.

**Air thrust.** A fan takes in air and throws it backward.

$ F = ṁ Δv = ρAv^2^ | Thrust from air moving at speed v through an area A, with ρ = 1.2 kg/m^3^

? A duct 0.060 m across sends air out at 8.0 m/s. Roughly how much thrust is that?
A = π × 0.030^2^ = 2.83 × 10^−3^ m^2^.
F = 1.2 × 2.83 × 10^−3^ × 8.0^2^ = 0.22 N.
Thrust rises with the *square* of exhaust speed, so a faster jet of air helps more than a wider one.

**Speed you need.** Average speed is distance ÷ time, so 185 cm in 12.0 s is 0.154 m/s, and 185 cm in 26.0 s is only 0.071 m/s. That is slower than most fans want to push. Slow targets need very little thrust, a little drag from the skirt, or both.

**The running start.** You may start anywhere behind the start line, against a wood block, as long as the dowel crosses the line within 3 seconds. Starting 20 to 30 cm back lets the craft reach a steady speed before the clock starts, which makes run times repeat better.

**Stability.** Keep the center of mass low and in the middle, and load the nickels evenly around it. A craft that leans rubs on one side and turns into the rail.

## Electrical side {#electrical}
$ V = IR, P = IV | Ohm's law and electrical power

Batteries: alkaline cells are cheap but sag under load. NiMH cells hold their voltage better and can be recharged, so most teams use them. **Lithium and lead batteries are not allowed.** Fresh cells matter, because a sagging battery turns a tuned run into a slow one.

| Control | What it does |
|---|---|
| Switch | Starts the run. Make it easy to reach and hard to knock |
| Rheostat or potentiometer | Turns the thrust fan down smoothly. Mark the dial so you can go back to a setting |
| Second mechanical switch | A part of the craft may flip it during the run, for example to drop to a slower speed |
| Battery choice and count | Changes thrust and run length |
| Fan speed (voltage, blade size and pitch) | Coarse speed control |

You do not have to stop on a mark. The craft runs through the finish line and into the barrier, so tune for speed and make the front soft so the nickels stay put.

? A rheostat set to 6.0 Ω is in series with a motor that acts like 4.0 Ω, on a 6.0 V pack. What voltage does the motor get?
Total resistance = 10.0 Ω, so I = 6.0 ÷ 10.0 = 0.60 A.
Motor voltage = 0.60 × 4.0 = 2.4 V. A real motor changes as it spins, so use this as a guide and measure.

## Building steps {#build}
1. Read the rules twice. Write every limit on a card: size, batteries, fan guards, switches, dowel, impound.
2. Sketch the layout: base, fans, battery, switch, skirt. Put the heavy parts low and centered.
3. Cut the base from light, stiff material (foam board, thin plywood, corrugated plastic). Keep it flat.
4. Mount the lift fan over a hole, and seal all the way around it.
5. Make the skirt from thin plastic. Tape it to the base, leave slack so it can inflate, and cut the air holes small to start with.
6. Test lift on its own before adding thrust. It should slide with a light push.
7. Add the thrust fan, pointed straight back through the center of mass height, or the craft will pitch.
8. Build the nickel holder: slots or cradles near the center, with a lip in front.
9. Fit fan guards, the hand switch and the wooden timing dowel, and tidy the wiring.
10. Measure it while it hovers and check every line on your card.

> mistake: Building the skirt last. Lift is the hardest part to tune, so build and test it first, and design the rest around what the skirt needs.

## Testing and a tuning table {#testing}
Build a practice track: two straight 2x4 rails 45 cm apart, start and finish lines 185 cm apart, and a padded stop. Test with the full nickel load. Smooth tile behaves nothing like carpet.

| Change | Effect | Cost |
|---|---|---|
| Larger skirt area | Lifts with less pressure | Heavier, and the craft must stay inside 40 cm |
| Smaller air holes in the skirt | Higher cushion pressure, less flow | Can stall the fan if too small |
| More mass | Slower, more stable, harder to lift | Needs more lift power |
| Mass farther back | Less tipping forward | Can lift the nose and change thrust direction |
| Faster thrust fan | Shorter time over the track | Harder hit at the barrier, so nickels can fall |
| Thrust fan angled up | Adds a little lift | Wastes thrust |
| Fresher battery | More of everything | Changes your tuning from last week |

**Run log.** Record date, battery voltage before the run, floor, nickels carried, dial setting, start distance behind the line and time. Three runs per setting, then take the middle value. Without a log, tuning is guessing.

**Finding your setting.** Run the track at five or six dial settings with the same load and plot time against setting. The points make a smooth curve, so you can read off the setting for any Target Time. Make one curve for a full load and one for no load, and re-check a point with fresh batteries on the morning of the tournament.

? Setting 4 gives 14.2 s and setting 5 gives 11.8 s with the same load. Which setting should give 13.0 s?
The change is 14.2 − 11.8 = 2.4 s for one step of the dial.
You need 14.2 − 13.0 = 1.2 s of that, and 1.2 ÷ 2.4 = 0.5.
Try setting 4.5, then run it to check.

## Common failures {#failures}
| Problem | Cause | Fix |
|---|---|---|
| Craft does not lift | Leak, weak fan, too heavy | Find leaks with a tissue; cut mass; check battery |
| Lifts but will not move | Thrust too small, skirt dragging | More thrust, raise the skirt edge, reduce mass |
| Veers to one side | Thrust fan not aligned, uneven skirt, uneven mass | Align thrust through the center of mass, even out the skirt |
| Nose dives | Thrust mounted too high | Lower the thrust fan |
| Times drift from run to run | Battery voltage changing | Log the voltage and swap packs at a set number |
| Stops part way when set slow | Skirt drags on a rough spot | More lift, smoother skirt edge, or a little more thrust |
| Nickels slide off at the barrier | Hard stop, no lip | Soft front bumper, deeper slots |
| Fails the check | Over 40 cm, open fan blades, lithium pack | Measure while hovering, test guards with a 3/8 inch dowel |

## Competition day {#test-day}
- Impound the craft, spare parts and run log. Hand the batteries in separately. Tools and calculators stay with you.
- Leave your own nickels, track and ramp at home. The supervisor supplies them.
- When you hear the Target Time, find it on your curve and set the dial before you load the nickels.
- Use the first run as your safe one: a load you trust and a setting you have tested. Change one thing for the second run.
- Do the time arithmetic after run one. If you were 0.5 s slow, your curve tells you how far to turn the dial.
- Both partners should be able to explain the fans, the skirt, the circuit and how you set the time.

## Facts for your notesheet {#notesheet}
- Score formulas and the value of a roll: Target Time ÷ 10 seconds
- Speed for each Target Time: 1.85 m ÷ time
- g = 9.81 m/s^2^; air density ρ = 1.2 kg/m^3^
- Cushion pressure needed = weight ÷ skirt area
- F = ma; F~friction~ = μF~N~; p = mv; KE = ½mv^2^; W = Fd
- Thrust from a fan goes with the square of exhaust speed
- Your time against setting curves, one for each load
- Battery voltage at which you swap packs
- A checklist of the construction rules

## Videos and links {#resources}
!vid Q9TRndGMcdU | Hovercraft event guide | Science Olympiad TV | The official walk-through of the event. Check anything about scoring against the 2027 rules.
!vid xFrV-6y9uLU | Hovercraft advice and tips | Science Olympiad TV | Building and running advice from people who have judged the event.

!link https://www.grc.nasa.gov/www/k-12/airplane/newton.html | NASA Glenn: Newton's laws | Short explanations with examples of thrust and drag.
!link https://openstax.org/details/books/college-physics-2e | OpenStax College Physics 2e | Chapters 2 to 8 cover motion, forces, energy and momentum.
!link https://phet.colorado.edu/en/simulations/forces-and-motion-basics | PhET Forces and Motion | Push an object with and without friction and watch the graphs.
