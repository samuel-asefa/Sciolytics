---
focus: Rubber-powered airplanes. Your longer flight counts, multiplied by a flight log bonus
team: Up to 2 students
time: About 15 minutes, including a 10-minute Flight Period
bring: Up to 2 airplanes; up to 6 rubber motors; a winder and torque meter; flight log(s); tools; a Measurement Box
impound: None
score: Best single flight × log multiplier (1.2, 1.1 or 1.0). The other flight breaks ties
official: https://www.soinc.org/wright-stuff-c
wiki: https://scioly.org/wiki/Wright_Stuff
scioly: https://www.scio.ly/guides/wright-stuff
---
## How the event works {#overview}
You build a very light indoor airplane that is driven by a twisted loop of rubber, and try to keep it in the air for as long as possible. A good plane weighs about as much as three pennies plus the motor and flies at a slow walking pace.

You get up to **two official flights** in the Flight Period. The longer one, times your log multiplier, is your score, and the other breaks ties. So one excellent flight wins, but only if you have already made that flight many times in practice.

| Flight log | Multiplier |
|---|---|
| Complete | 1.2 |
| Partly complete | 1.1 |
| Missing | 1.0 |

? Team A flies 142.6 s with a complete log. Team B flies 150.0 s with no log. Who wins?
Team A: 142.6 × 1.2 = 171.1.
Team B: 150.0 × 1.0 = 150.0.
Team A wins by more than 20 points with the shorter flight.

## The rules that shape the airplane {#rules}
| Rule | 2027 limit |
|---|---|
| Airframe mass | At least 8.0 g without the motor |
| Motor mass | At most 1.5 g for all rubber on the plane, O-rings included |
| Size | The assembled plane must fit inside a lidless Measurement Box no bigger than 32.0 × 24.0 × 47.0 cm outside |
| Motors at check-in | Up to 6. The supervisor holds them until your Flight Period. Lubricant is allowed |
| Propeller | Made by you or bought, but nothing that actively changes pitch |
| Lift | From the wings only |
| Materials | No boron. Kits are fine without pre-glued joints or pre-covered surfaces |

> warn: The box replaces the wingspan limits of earlier seasons. Old plans and kits may not fit. Build the box first, then a plain foam mock-up of the plane.

## Where the time comes from {#physics}
Slow, level flight needs very little power. The airplane has to replace only the height it would lose by gliding.

$ P = W × v~sink~ | power needed to stay level: weight times the plane's natural sink rate
$ t = E × η ÷ P | time: E is energy in the rubber, η is propeller efficiency

? A plane weighs 9.5 g with its motor and sinks at 0.35 m/s without power. The rubber delivers 12 J and the propeller is 60% efficient. How long can it fly?
W = 0.0095 × 9.81 = 0.0932 N.
P = 0.0932 × 0.35 = 0.0326 W.
Useful energy = 12 × 0.60 = 7.2 J.
t = 7.2 ÷ 0.0326 = 221 s, or about 3 min 40 s.

The formula shows the three ways to fly longer: weigh less, sink more slowly, and waste less of the rubber's energy.

? The same plane is built 1.0 g too heavy. What does that cost?
W goes up by 10.5 ÷ 9.5, and sink rate goes up with the square root of that, to 0.368 m/s.
P = 0.0105 × 9.81 × 0.368 = 0.0379 W.
t = 7.2 ÷ 0.0379 = 190 s. One gram costs about 30 seconds.

!dia plane | A typical indoor plane. The wing sits ahead of the middle and the tail is large for its size.

| Part | What it does | What good looks like |
|---|---|---|
| Wing | Makes the lift | As much area as the box allows, thin curved ribs, light film covering |
| Wing posts | Set wing angle | Snug in paper tubes so the angle can be changed and measured |
| Motor stick | Holds the wound motor | Stiff. If it bends when wound, the trim changes during the flight |
| Tail boom and stabilizer | Keep pitch steady | Light, because weight at the back needs weight at the front |
| Wing tips | Roll stability | Raised (dihedral or tip plates) so it recovers from a bump |

## The rubber motor {#motor}
A motor is a loop of rubber strip, tied with a tight knot, lubricated, then twisted. As it unwinds it gives a big burst of torque, then a long, steady stretch, then a tired end.

!dia torque | Torque against turns left. Starting a few turns below the maximum skips the wild burst.

- Longer, thinner loop: more turns and less torque. The plane climbs gently and flies longer, if it can climb at all.
- Shorter, thicker loop: fewer turns and more torque. It climbs hard and finishes early.
- Rubber width is the main way to match a motor to your plane and to the height of the room.

**Breaking in.** Stretch a new loop to several times its length, a few times, and let it rest. The first hard wind of fresh rubber is not like the later ones.

**Winding.** Stretch the loop to four or five times its length before you start. Put in about half the turns while it is stretched, then walk slowly in as you add the rest. Stop by torque, not only by turns. Many teams then **back off** some turns to remove the launch burst so the plane stops climbing just under the ceiling.

? Test loops like yours break at about 1,650 turns. You wind to 85% with a 15:1 winder. How many cranks?
85% of 1,650 = 1,403 turns, so call it 1,400.
1,400 ÷ 15 = 93 cranks.
Break two or three test loops on purpose at home. Without that number, 85% is a guess.

> tip: Turns left over at landing are a message. Many left means the torque ran too low to stay up, so try a slightly wider strip or less pitch. Almost none means the motor was used well.

## The propeller {#propeller}
$ pitch = 2πr × tan β | distance the prop would screw forward in one turn: r is radius, β the blade angle there

? A blade is set at 40° at a radius of 8.0 cm. The propeller is 24 cm across. Find the pitch and the P/D ratio.
Pitch = 2π × 8.0 × tan 40° = 42.2 cm.
P/D = 42.2 ÷ 24 = 1.76.
Indoor propellers usually sit between about 1.3 and 2. Higher pitch turns more slowly and lasts longer, but needs more torque to climb.

Blade angle should drop from root to tip, so that every part of the blade moves forward at the same rate. Balance the propeller, and check that both blades match with a simple pitch gauge made from cardboard.

## Trimming {#trim}
Indoor planes fly in left-hand circles because the propeller's torque already rolls them left.

1. Glide it by hand with no motor. It should sink slowly and level.
2. Fly on a low-power wind, about a quarter of the turns.
3. Set the circle with a little left rudder or stabilizer tilt. Fit it well inside the walls.
4. If the inside (left) wing drops under full power, give that side a bit more angle, called **wash-in**.
5. Raise the power in steps and watch the climb.

| What you see | Try |
|---|---|
| Nose up, slows, drops | Lower the wing's front post slightly, or move the wing back |
| Dives or will not climb | Raise the front post slightly, or move the wing forward |
| Climbs hard and hits the ceiling | Back off more turns, or a thinner strip |
| Left wing drops in the climb | More wash-in on the left, or less launch torque |
| Flies straight at the wall | More rudder or stabilizer tilt |
| Bobs up and down in cruise | Stiffer motor stick, or move the center of gravity forward |

!dia profile | A strong flight: a steady climb to just under the ceiling, a flat cruise and a long let-down.

## Building steps {#build}
1. Build the box and a light jig that holds the motor stick level.
2. Weigh every stick before gluing. Use the lightest, straightest balsa for the wing and tail, and stiff balsa for the motor stick.
3. Lay out the wing over a plan on foam board and glue with tiny drops. A joint needs a dot, not a puddle.
4. Shape all the ribs over one curved form so they match.
5. Cover with thin plastic film. Spray a light mist of adhesive on the frame, lay it on the film, then trim.
6. Add tips at the right angle, then the posts, the boom and the tail.
7. Weigh the plane. If it is under 8.0 g, add clay at the center of gravity. If it is over, find out which part is heavy before you build the next one.

> mistake: Building one plane and saving it for the tournament. Teams that do well usually build three or more, crash the first, and learn to repair fast.

## The flight log {#log}
A complete log has **10 or more flights** and at least **six parameters**, with units:

1. Motor size before winding
2. Number of turns, or the torque, at launch
3. Flight time
4. Three more of your choice, such as peak height, turns left at landing, motor mass, wing angle, circle size or turns backed off

Record the room as well. Height, temperature and drafts all change your result.

## Competition day {#test-day}
- Give the supervisor motors that you have already broken in, each labeled with its length and mass.
- Look for vents and open doors, and pick a launch spot where the circle clears them.
- Use one motor for a low trim flight before the first official one.
- Wind behind a barrier or with safety glasses on. A breaking motor stings and can wreck a wing.
- Launch level with the turn. Release the propeller an instant before the plane, and let it fly out of your hand.
- After the first flight, write down time, height and turns left. Then make one small change, or none.

## Facts to know cold {#notesheet}
- 8.0 g minimum airframe, 1.5 g maximum rubber
- Two official flights, best one counts
- Log: 10 flights, 6 parameters
- Power needed = weight × sink rate
- Thinner rubber: more turns, less torque, slower climb
- Left circle works with propeller torque
- Turns left at landing tell you if the rubber matches the propeller

## Videos and links {#resources}
!vid HmXR_Lf1qPk | 2027 Elastic Launched Glider and Wright Stuff Event Guide | Science Olympiad TV | The official walk-through of this season's rules
!vid Mbxba3g1hMU | Super Simple Airplane Build for 2026-27 Science Olympiad | National Free Flight Society | A full build you can copy as a first plane
!vid _MCNDiLF06I | SO Wright Stuff 2026-27: rubber motor winding | National Free Flight Society | How to stretch, wind and back off
!vid VRJ7SvsAnT0 | The Science of Successful Flight: Wright Stuff | Science Olympiad TV | The ideas behind trimming
!link https://www.grc.nasa.gov/www/k-12/airplane/propeller.html | NASA Glenn: propellers | How a spinning wing makes thrust
!link https://www.soinc.org/events/rules-corrections | Official rules corrections | Check it the week before every tournament
