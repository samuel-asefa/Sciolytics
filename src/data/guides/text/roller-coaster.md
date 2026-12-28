---
focus: Gravity-powered coaster with a Target Time of 30 to 60 seconds, two elevator types and one loop
team: Up to 2 students
time: About 12 minutes, with 8 minutes to set up, practice and run
bring: The coaster; ball; spare parts; non-electronic tools; your notes
eye: Category B (impact rated, Z87+)
impound: Yes
score: Size + Time + Elevators + Loop. High score wins. The better of 2 runs counts
official: https://www.soinc.org/roller-coaster-b
wiki: https://scioly.org/wiki/Roller_Coaster
scioly: https://www.scio.ly/guides/roller-coaster
---
## How the event works {#overview}
You build a coaster that carries a ball from a start line to a finish line using only gravity. At the event you are told a **Target Time**, and you adjust the track so the ball takes that long. You have eight minutes for setting up, practicing and making up to two scored runs.

| Tournament | Target Time comes in steps of |
|---|---|
| Regional | 5 s |
| State | 2 s |
| National | 1 s |

The target is always between 30 and 60 seconds. That is a very long time for a marble in a box the size of a small suitcase, so almost everything in this event is about **slowing a ball down in a way that repeats**.

## The rules that shape the coaster {#rules}
| Rule | 2027 limit |
|---|---|
| Size | At most 30.0 cm wide, 80.0 cm long and 60.0 cm high, at all times, even while parts are moving |
| Ball | At least 1 cm across and visible for the whole run |
| Energy | Only the ball's gravitational potential energy. Counterweights are allowed inside elevators |
| Banned | Springs, rubber bands, magnets and electronics |
| Start | You lift the supervisor's pencil out of the ball's way. No pushing |

Timing ends when the ball crosses the finish, leaves the track, stops for 3 seconds, or reaches twice the Target Time. A ball that never finishes gets **zero for time**.

## Know what each point costs {#scoring}
$ Size = (60 − H) + (30 − W) + (80 − L) | in centimeters, one point per centimeter saved
$ Time = 5 for each full second up to the target, minus 5 for each full second past it
$ Loop = 3 for each whole centimeter of loop height
$ Elevators = 50 each, up to two, and each must be a different type

? Target Time 45 s. The coaster is 55 cm high, 28 cm wide and 76 cm long. It has both elevators and a 12 cm loop, and the ball finishes in 45.6 s. What is the score?
Size = 5 + 2 + 4 = 11.
Time = 5 × 45 = 225. It is 0.6 s late, but no *full* second late, so nothing is lost.
Elevators = 100. Loop = 3 × 12 = 36.
Total = 11 + 225 + 100 + 36 = 372.

!dia window | Finishing just after the target costs nothing. Finishing just before it loses 5 points.

So aim about **0.4 s late**. That is the middle of the free window, and it protects you from the timers' reaction times.

| Choice | Worth | Risk |
|---|---|---|
| A second elevator | 50 | A jam can cost 150 to 300 points of time |
| 1 second of time error | 5 | None |
| 1 cm more loop | 3 | The ball needs more speed to get around |
| 1 cm less height | 1 | Less energy for everything else |

> tip: Ties are broken by loop first, then size, then time. If you are deciding between two safe options, choose the taller loop.

## Energy {#energy}
$ PE = mgh, KE = ½mv^2^ | in joules, with m in kg, h in m and v in m/s
$ v = √(10gh ÷ 7) | speed of a solid ball that rolls without slipping down a height h

? How fast is a solid ball after rolling down 30 cm with no losses?
v = √(10 × 9.81 × 0.30 ÷ 7) = 2.05 m/s.
A sliding block would reach 2.43 m/s. The ball is slower because two sevenths of its energy goes into spinning.

A run of 45 s cannot be a fast run. If the track is 7 m long in total, the ball averages 7 ÷ 45 = 0.16 m/s. The coaster's height is mostly spent beating friction, not gaining speed.

## Spending time {#timing}
!dia zigzag | A gentle zigzag uses height slowly. Every turn also costs the ball some speed.

| Way to slow the ball | How well it repeats |
|---|---|
| Long, nearly level zigzag tracks | Very well, if the slope is even and the track is clean |
| Rougher surface or a softer track | Well, but it changes with dust and humidity |
| Rolling back and forth in a dip until it leaves | Poorly. Small changes give very different times |
| Spiral funnel | Fair. The launch angle must be the same each time |
| Elevator with a slow counterweight | Well, and it scores points as well |

Build an **adjustable part** near the end of the track: a ramp on a screw or a sliding support. Measure the run time at five or six settings and draw a graph. When the supervisor gives the target, read the setting from the graph.

> mistake: Tuning with a different ball. Mass, size and finish all change the time. Use one ball for everything and keep a matching spare.

## The loop {#loop}
The ball must be on the inside of the track with nothing holding it up from below at the top, and it must stay in contact all the way round. The loop's height counts from the point where the track crosses itself to the highest inner point, and that point has to be labeled.

At the top of the smallest possible loop, gravity alone supplies the turning force.

$ v~top~ = √(gR) | slowest speed that keeps the ball on the track, R is the loop radius
$ h ≈ 2.7R | lowest release height above the bottom of the loop for a rolling ball, with no friction

? You want a loop with a radius of 6.0 cm. What height must the ball drop from?
h = 2.7 × 6.0 = 16.2 cm above the bottom of the loop, with no losses.
Real tracks lose energy. Start with about 1.4 times that, 23 cm, and lower it only when the loop never fails.

!dia loop | Height is measured from the crossing point to the highest inner point.

Put the loop **early**, while the ball still has height to spend. Slow sections come after it.

## The two elevators {#elevators}
An elevator lifts the ball at least **10 cm** using a falling counterweight. It must combine two simple machines, with an ideal mechanical advantage (IMA) below 1.

| Type | Machines |
|---|---|
| 1 | First-class lever and wheel and axle |
| 2 | Second-class lever and pulley |

$ IMA = distance the effort moves ÷ distance the load moves | below 1 means the load moves farther than the effort

? A counterweight falls 3.0 cm and the ball's platform rises 12 cm. The platform and ball weigh the same as 12 g. How heavy must the counterweight be?
IMA = 3.0 ÷ 12 = 0.25.
With no friction it must balance 12 ÷ 0.25 = 48 g.
Use more, perhaps 65 to 70 g, because the bearings rub.

!dia elevator | A small drum on the same axle as a big wheel trades force for distance.

- Lever class: a first-class lever has the fulcrum in the middle. A second-class lever has the load in the middle.
- Trigger: the ball's own weight should release the counterweight, for example by rolling onto a light latch.
- Reset: check that you can reset both elevators in under a minute, because you may run twice.
- Label each elevator clearly. An elevator nobody can identify may not score.

## Building steps {#build}
1. Build a stiff frame a little smaller than the limits. A frame that twists changes every slope.
2. Mark the start and finish lines, and leave room for a pencil at the start.
3. Add the loop and make it reliable: 20 passes in a row.
4. Add one elevator. Run it 20 times before you start the second.
5. Add the slow zigzag tracks. Set slopes with a small level or a phone at home.
6. Add the adjustable part and make the time graph.
7. Measure the size with every moving part at its farthest point.

## Testing and your notes {#testing}
Record the setting, the time, and what happened on every run. Look at the **spread**, not just the average. A coaster that gives 44, 45 and 46 s beats one that gives 40, 45 and 50 s.

| Problem | Usual cause |
|---|---|
| Ball leaves at a turn | Turn not banked, or ball too fast. Move the turn lower down or raise its edge |
| Ball stops on a flat part | Slope under about 1°, or a rough joint |
| Times drift during the day | Dust, a warm track that sags, or a loose support |
| Loop fails one time in ten | Not enough starting height, or the loop is not round |

## Competition day {#test-day}
- Pack the frame so that nothing presses on the track. Bring a level and shims for an uneven table.
- Clean the track and the ball with a dry cloth before impound.
- Do one full practice run to compare with your graph, then set the target.
- Bank a safe run first. If it is within the free second, think hard before you change anything.
- Save at least two minutes for the second run, since it can last a full minute.

## Facts to know cold {#notesheet}
- Limits: 30 × 80 × 60 cm, ball at least 1 cm
- Aim for the target plus 0.4 s
- Points: 5 per second, 50 per elevator, 3 per cm of loop, 1 per cm of size
- Rolling ball: v = √(10gh ÷ 7). Loop needs about 2.7R, plus losses
- IMA below 1: more force, less distance for the counterweight

## Videos and links {#resources}
!vid BxP_JN9NyH4 | 2027 Roller Coaster Event Guide | Science Olympiad TV | The official walk-through of this season's rules
!vid 3inhVDfefZg | Science Olympiad Roller Coaster Event | Science Olympiad TV | See the event in action
!link https://phet.colorado.edu/en/simulations/energy-skate-park | PhET Energy Skate Park | Watch potential and kinetic energy trade places, with and without friction
!link https://www.soinc.org/events/rules-corrections | Official rules corrections | Check it the week before every tournament
