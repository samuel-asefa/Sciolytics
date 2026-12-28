---
focus: Drive forward, push a water bottle past a line, let go, then reverse to the Target Point
team: Up to 2 students
time: About 12 minutes, with an 8-minute Event Time
bring: The vehicle; eight AA cells at most; spare parts; alignment device; tools; your notes
impound: Yes. Batteries are impounded separately
score: Lowest score wins. The better of 2 runs counts
official: https://www.soinc.org/electric-vehicle-c
wiki: https://scioly.org/wiki/Electric_Vehicle
scioly: https://www.scio.ly/guides/electric-vehicle
---
## How the event works {#overview}
You build a battery-powered car that runs by itself once you trigger it with a pencil. On each run it has to do two jobs:

1. Drive forward, pick up an empty water bottle standing on the center line, and push it past the Target Point and completely past the **Bottle Line**.
2. Leave the bottle there, back up, and stop with its rear **Measurement Point** as close to the Target Point as it can.

It should also finish near a **Target Time**. You get two runs in eight minutes, and the lower score counts.

!dia course | The course from above. Forward past the target with the bottle, then back to the target without it.

| Set on the day | Range | Regional step | State step | National step |
|---|---|---|---|---|
| Target Distance | 5.00 to 9.00 m | 0.25 m | 0.10 m | 0.01 m |
| Bottle Line, beyond the target | 1.00 to 3.00 m | 0.25 m | 0.10 m | 0.01 m |
| Target Time | 10.0 to 20.0 s | 0.5 s | 0.5 s | 0.5 s |
| Bottle's starting place | on the center line | 2.0 m | 3.0 m | 4.0 m |

## Know what each point costs {#scoring}
$ Run Score = 100 + distance + time + bonuses + penalties | the lowest score wins

| Part | Points |
|---|---|
| Vehicle distance | 2.0 for each cm between the Measurement Point and the Target Point |
| Bottle distance | 1.0 for each cm between the bottle and the Bottle Line |
| Time | 0.5 for each second away from the Target Time |
| Bottle fully past the line | −20 |
| Narrow pusher | (W − 35.0) × 1.5, where W is the pusher's opening in cm |
| Competition violation | +150 |
| Construction violation | +300 |
| Failed run | Distance Score of 2,500 |

? The car stops 3.2 cm from the target. The bottle is fully past its line, 12.0 cm beyond it. Target Time was 14.0 s and the run took 16.4 s. The pusher opening is 12.0 cm. What is the score?
Distance = 2.0 × 3.2 + 1.0 × 12.0 = 6.4 + 12.0 = 18.4.
Time = 0.5 × 2.4 = 1.2.
Bonuses = −20 + (12.0 − 35.0) × 1.5 = −20 − 34.5 = −54.5.
Run Score = 100 + 18.4 + 1.2 − 54.5 = 65.1.

Look at the sizes. Being 2.4 seconds off cost 1.2 points, the same as **6 millimeters** of distance. Drive slowly and accurately, and never trade distance for time.

> mistake: Pushing the bottle far past its line "to be safe". Every extra centimeter costs a point. Aim to clear the line by a few centimeters.

If the bottle does not get past the target, falls over, is pulled, lifted, or touched by anything except the pusher, its distance is set to 400 cm. That is worse than everything else on the list put together.

## The rules that shape the car {#rules}
| Rule | 2027 limit |
|---|---|
| Batteries | At most eight single AA cells, 1.2 to 1.5 V each when full, removable, with labels. No lithium or lead |
| Stored energy | No big capacitors or springs that add power |
| Size | At most 80.0 cm long and 35.0 cm wide |
| Measurement Point | At the rear, no more than 1.0 cm above the track |
| Pusher | One only, rigid, the foremost part, with rounded edges. Not from a kit |
| Control | Microcontrollers are fine. No remote control during a run |
| Sensors | No cameras, and nothing that contains a laser |
| Start | You move an unsharpened pencil straight up to trigger it. No pushing |

> warn: Many tiny "time of flight" distance sensors have a laser inside. Read the data sheet before you buy one. Ultrasonic sensors and wheel encoders are fine.

The bottle is an ordinary clear 16.9 oz (500 mL) one, 6 to 7 cm wide and 18 to 22 cm tall, weighted to 80 to 100 g with no liquid in it. Brands differ, so practice with several.

## Planning the run {#planning}
Measure one important number on your car: **K**, the distance from the rear Measurement Point to the place inside the pusher that touches the bottle.

? Target Distance is 7.50 m, the Bottle Line is 1.75 m past the target, and K = 0.40 m. You want to clear the line by 10 cm. How far does the car drive each way?
The near side of the bottle must reach 7.50 + 1.75 + 0.10 = 9.35 m.
The Measurement Point is 0.40 m behind that, so forward = 9.35 − 0.40 = 8.95 m.
Reverse = 8.95 − 7.50 = 1.45 m.

$ turns = distance ÷ (π × wheel diameter) | measure the wheel by rolling it 10 turns

? With 8.0 cm wheels, how many turns is each part?
Circumference = π × 8.0 = 25.13 cm.
Forward: 895 ÷ 25.13 = 35.6 turns. Reverse: 145 ÷ 25.13 = 5.77 turns.
An encoder with 20 marks per wheel turn moves 1.26 cm per count, which is too coarse. Aim for 1 mm or better.

Put the day's numbers into a small sheet you have practiced with, so only the arithmetic changes and never the method.

## The bottle and the pusher {#pusher}
A narrow opening earns a bigger bonus but forgives less.

? The opening is 12.0 cm and the bottle is 7.0 cm wide. How accurate must the steering be to catch it 3.0 m from the start?
Room on each side = (12.0 − 7.0) ÷ 2 = 2.5 cm.
Allowed angle = arctan(2.5 ÷ 300) = 0.48°.
So aim within half a degree, or make the opening wider. Each centimeter wider costs 1.5 points.

!dia pusher | A shallow V centers the bottle. The mouth stays open so the bottle is left behind cleanly.

- Push low. Contact below the middle of the bottle keeps it upright. Too high and it tips.
- Slow down before contact and before stopping. A sudden stop lets the bottle slide on by itself.
- Smooth inside faces. Anything that grips the ridges can drag the bottle back when you reverse, which breaks the rules.

## Drive and control {#control}
| Choice | For | Against |
|---|---|---|
| Two driven wheels with separate motors | Can steer itself with a gyroscope | Needs good code |
| One motor and a solid axle | Runs straight, very simple | Steering must be set by hand |
| Encoder on the motor | Many counts per turn | Counts gear slack when the car reverses |
| Encoder on the wheel or axle | Measures real wheel turns | Fewer counts per turn |

**Closed-loop control** measures and corrects as it goes. **Open-loop** runs the motor for a set time and changes with battery charge. Use closed loop if you can.

A simple plan in steps:

```
1. Speed up gently for 0.5 m
2. Cruise, holding heading with the gyroscope
3. Slow down before the bottle, then push at a steady speed
4. Slow over the last 0.5 m and stop
5. Wait 0.3 s for everything to settle
6. Reverse at low speed, slow over the last 0.3 m and stop
```

**Backlash** is the free play between gears. When the motor reverses, it turns a little before the wheels do. Handle it by testing, not by theory:

? A reverse command of 1,100 counts stops 3.2 cm short of the target. A command of 1,150 stops 1.8 cm past it. What should you use?
50 counts moved the car 3.2 + 1.8 = 5.0 cm, so each count is 0.10 cm.
1,100 + 3.2 ÷ 0.10 = 1,132 counts.

## Building steps {#build}
1. Build a stiff, flat chassis with the axles exactly parallel. Check by measuring between the axles on both sides.
2. Use hard, narrow wheels with thin rubber tires. Soft tires change size with load.
3. Put batteries low and between the axles, over the driven wheels.
4. Fit the pencil trigger so that a straight upward pull starts the car and moves nothing else.
5. Get distance right first, with no bottle and no reverse.
6. Add reverse, then the pusher, then the bottle.
7. Add sights or a removable alignment device. Take any laser off your tools as well.

!dia aim | One degree of error at the start is almost 16 cm at 9 meters. Aim from as far apart as the car allows.

## Testing {#testing}
Test on the floor type you expect: gym wood, tile and smooth concrete all grip differently.

- For each setting do three runs. Write down where the car stopped, left or right as well as short or long.
- Measure battery voltage before each run. Charge to the same level every time.
- Practice a full event with a friend calling random distances. The set-up is where time disappears.

| Problem | Likely cause |
|---|---|
| Always curves the same way | Axles not parallel, or wheels of different size |
| Curves different ways | Loose axle, wheel slip at the start |
| Distance changes between runs | Slip. Accelerate and brake more gently |
| Good forward, poor reverse | Backlash, or the car turns slightly when it lets go of the bottle |
| Bottle falls over | Contact too high, or speed too great at contact |

## Competition day {#test-day}
- Put numbered cells in the impound bag and carry the exact number you need.
- Wipe the wheels and look at the track for seams and dust.
- Enter the numbers, have your partner read them back, then aim.
- Make the first run your safe one. After it, change only the distances, by the measured error.
- New this season: you may ask for a run to be scored as failed. Think twice, because a failed run scores around 2,600.
- Do not pick the car up until the supervisor says they have measured it.

## Facts to know cold {#notesheet}
- 1 cm of car distance = 2 points = 4 seconds of time error
- Eight AA cells, no lithium, no lasers, no cameras
- 80.0 cm long, 35.0 cm wide, Measurement Point under 1.0 cm high
- Bottle touched by the pusher only, upright, never pulled
- Forward distance = target + line + gap − K

## Videos and links {#resources}
!vid 4mWBpyJ_Q7A | Electric Vehicle: Event Guide | Science Olympiad TV | An overview of the event
!vid 3kiqHqQvXpA | 2027 Electric Vehicle Supervisor Guide | Science Olympiad TV | See how the supervisor will measure and score you
!vid _HRaWbUNNx8 | 4 Ways OnShape Can Help Design Your Devices | Science Olympiad TV | Free CAD for planning the chassis and pusher
!link https://www.arduino.cc/en/Guide | Arduino: getting started | First steps with a common microcontroller
!link https://www.soinc.org/events/rules-corrections | Official rules corrections | Check it the week before every tournament
