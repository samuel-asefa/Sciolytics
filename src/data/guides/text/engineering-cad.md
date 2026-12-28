---
focus: Build parts from paper drawings in Onshape. Parts are scored by volume, the assembly by its center of mass
team: Up to 2 students
time: About 50 minutes
bring: Two laptops that run Onshape, each with a mouse; chargers; something to write with. No notes
score: Part scores + assembly score. High score wins. Less modeling time breaks ties
official: https://www.soinc.org/engineering-cad-c
wiki: https://scioly.org/wiki/Engineering_CAD
scioly: https://www.scio.ly/guides/engineering-cad
---
## How the event works {#overview}
You get paper drawings and a starter Onshape document that already holds some of the pieces. Your team models the missing parts, puts everything together in the assembly, and submits it. Both partners can work in the same document at once.

| Tournament | Parts to model |
|---|---|
| Regional | 3 to 6 |
| State and National | 4 to 8 |

Before the tournament each of you needs a free Onshape account, and your team sends both email addresses to the supervisor. A typo there can stop you from getting the test, so check it twice and sign in on the laptop you will bring.

## How it is scored {#scoring}
$ Part score = 100 × (1 − |your volume − right volume| ÷ right volume) | for each part, never below 0
$ Assembly score = 100 × (1 − Δx ÷ 3 − Δy ÷ 3 − Δz ÷ 3) | Δ is the relative error of the center of mass on each axis

? A plate is 60 × 40 × 10 mm with two 8 mm holes through it. What do common mistakes cost?
Right volume = 24,000 − 2 × π × 4^2^ × 10 = 24,000 − 1,005.3 = 22,994.7 mm^3^.
Forgot one hole: 23,497.3. Error = 502.7 ÷ 22,994.7 = 2.2%, so the score is 97.8.
Typed 8 mm as the *radius*: 19,978.8. Error = 13.1%, so the score is 86.9.
Built it in inches, not millimeters: the volume is thousands of times too big, so the score is 0.

Small slips cost little and a unit slip costs everything. With up to eight parts at 100 points each, parts are worth far more than the assembly. Finish every part before you polish one.

> tip: Never leave a part empty. A plain block of about the right size may score 80 or more. Add details after every part exists.

## Reading a drawing {#drawings}
!dia views | Third-angle projection, used in the United States. The top view sits above the front view and the right side view sits to its right.

| Line | Meaning |
|---|---|
| Thick, solid | An edge you can see |
| Thin, dashed | An edge hidden behind something |
| Long and short dashes | Center line: the axis of a hole or a symmetric shape |
| Thin with arrowheads | A dimension |
| Thin, closely spaced slanted lines | Cut surface in a section view |

| Symbol | Meaning |
|---|---|
| Ø10 | Diameter of 10 |
| R5 | Radius of 5 |
| 4× Ø6 | Four holes, each 6 across |
| Ø6 THRU | The hole goes all the way through |
| CBORE Ø10 × 4 DEEP | Counterbore: a flat-bottomed wider hole, 10 across and 4 deep |
| CSK Ø10 × 90° | Countersink: a cone-shaped opening |
| 2 × 45° | A chamfer: a corner cut off at an angle |
| TYP | The same size applies to all similar features |

Read in this order: **title block** (units, material, scale), then all the views together, then dimensions. Never measure the paper with a ruler, because prints are often scaled.

? The front view shows a width of 60 and a height of 30. The top view shows 60 and 40. Which dimension is the depth?
Width appears in the front and top views: 60. Height appears in the front view: 30.
Depth is the one the front view cannot show: 40.

## Modeling in Onshape {#modeling}
A part is a **sketch** (a flat outline) that a **feature** turns into a solid.

| Feature | What it does | Use it for |
|---|---|---|
| Extrude | Pushes a sketch straight out, adding or removing material | Plates, blocks, holes |
| Revolve | Spins a sketch around an axis | Shafts, knobs, pulleys |
| Sweep | Pushes a profile along a path | Bent tubes, handles |
| Loft | Blends one profile into another | Funnels, shapes that change |
| Fillet and chamfer | Round or cut off edges | Finishing. Add them last |
| Shell | Hollows a solid to a set thickness | Boxes and covers |
| Hole | Makes counterbored and countersunk holes | Screw holes |
| Pattern and mirror | Repeats features | Bolt circles, symmetric parts |

!dia extrude | One sketch, two results. Look for the shape's best single outline before you draw anything.

**Constraints** say how sketch lines relate: horizontal, vertical, equal, concentric, tangent, midpoint. **Dimensions** set sizes. A sketch turns black when it is fully defined. Blue lines can still move, and that means something is missing.

1. Choose the outline that shows the most of the part, often the front view.
2. Start at the origin. If the part is symmetric, center it there.
3. Sketch, constrain, then add dimensions.
4. Extrude or revolve. Type the units with the number if you are unsure, such as `2 in`.
5. Add holes, patterns, then fillets.
6. Name the part exactly as the drawing does.

> mistake: Setting the document units after you begin. Do it first, straight from the title block.

### Checking a part
Select the part and open **Mass properties**. Compare the volume with a rough hand calculation.

$ box = l × w × h, cylinder = πr^2^h, 1 in = 25.4 mm | 1 in^3^ = 16,387 mm^3^

? A shaft is 20 mm across and 50 mm long. Onshape says 62,832 mm^3^. Is it right?
π × 10^2^ × 50 = 15,708 mm^3^.
Onshape's number is 4 times bigger, which means the diameter was typed as a radius.

## Building the assembly {#assembly}
A **mate** connects two parts and sets how they can move.

| Mate | Movement left | Example |
|---|---|---|
| Fastened | None | Bracket bolted to a plate |
| Revolute | Turns on one axis | Hinge, wheel |
| Slider | Slides on one axis | Drawer |
| Cylindrical | Turns and slides on one axis | Pin in a hole |
| Planar | Slides and turns on a flat face | Box on a table |
| Ball | Turns in every direction | Ball joint |

Fix the base part first. Then add parts one at a time with the right mate. Drag a part to see whether it moves the way it should.

### Center of mass
The assembly score compares the x, y and z of the center of mass, so a part that is flipped or sits on the wrong side costs points even if it looks fine.

$ x̄ = (m~1~x~1~ + m~2~x~2~ + …) ÷ (m~1~ + m~2~ + …) | the same for y and z

? A base of 60 × 40 × 10 mm has an upright of 60 × 10 × 40 mm along its back edge, both in the same material. Where is the center of mass?
Both volumes are 24,000 mm^3^, so they count equally.
Base center: (30, 20, 5). Upright center: (30, 5, 30).
Average: (30, 12.5, 17.5) mm.
Put the upright on the *front* edge by mistake and y becomes 27.5. That is an error of 15 ÷ 12.5 = 1.2, which costs 40 points.

!dia com | The center of mass can sit outside the solid. It moves toward the heavier piece.

If the materials differ, mass counts and volume does not. Take the material from the drawing: aluminum is about 2.70 g/cm^3^, steel about 7.85 and ABS plastic about 1.05.

An axis with a small correct value is very sensitive. If the right answer is 0.5 mm, an error of 1 mm is 200%. Keep the parts in the same place and direction as the starter assembly.

## Working as a pair {#teamwork}
1. Minutes 0 to 3: read the whole packet. Write the units and parts list on scratch paper.
2. Minutes 3 to 35: split the parts. The person who finishes first takes the next one on the list.
3. Minutes 20 to 40: one partner starts the assembly while the other models.
4. Minutes 40 to 47: swap and check each other's volumes and names.
5. Last 3 minutes: check the assembly's center of mass, then submit.

## Practice plan {#practice}
- Week 1: finish Onshape's free beginner lessons. Learn shortcuts for line, circle, dimension and extrude.
- Weeks 2 and 3: model household items from your own hand drawings, such as a phone stand or a hinge.
- Weeks 4 and 5: timed parts. A simple plate with holes should take under 4 minutes.
- Week 6 on: whole practice sets with a partner, no notes. Compare volumes at the end.

## Test-day tips {#test-day}
- Charge both laptops, bring both chargers, and test a mouse with the school's Wi-Fi if you can.
- Sign in before the event starts.
- If a feature fails, read the message. Most failures are an open sketch or two lines that overlap.
- Do not chase a hard fillet. It may be worth less than one point.
- Submit early once, then improve. Only work before your last submission counts.

## Facts to memorize {#notesheet}
- 1 in = 25.4 mm, 1 in^3^ = 16,387 mm^3^, 1 cm^3^ = 1,000 mm^3^
- Ø is diameter, R is radius
- Third angle: top view above the front, right view on the right
- Part score loses 1 point for each 1% of volume error
- Assembly score loses 1 point for each 3% of error on one axis
- Fillets and chamfers last

## Videos and links {#resources}
!vid cRewspCH_qE | Engineering CAD for Students and Coaches | Science Olympiad TV | The best place to start for this event
!vid oU_WN7ukc00 | Engineering CAD for Event Supervisors | Science Olympiad TV | See how your work is collected and scored
!link https://learn.onshape.com/ | Onshape Learning Center | Free lessons from first sketch to assemblies
!link https://www.onshape.com/en/education/ | Onshape Education | Free accounts for students
!link https://www.soinc.org/events/rules-corrections | Official rules corrections | Check it the week before every tournament
