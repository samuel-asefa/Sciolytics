---
focus: A wooden cantilever arm that holds as much load as possible for its own mass
team: Up to 2 students
time: About 10 minutes, with 6 minutes to set up and test
bring: One boomilever; safety glasses; your estimate of the load it will hold
eye: Category B (impact rated, Z87+)
impound: None
score: Credited load ÷ mass of the boomilever. High score wins
official: https://www.soinc.org/boomilever-c
wiki: https://scioly.org/wiki/Boomilever
scioly: https://www.scio.ly/guides/boomilever
---
## How the event works {#overview}
A boomilever is an arm that sticks out from a vertical wall and holds a load near its far end. You build it from wood and glue, in one piece. At the tournament it hangs on a bolt in the wall, a chain and bucket hang from it, and sand is poured in until it breaks or the bucket holds the most the rules count.

$ Score = credited load ÷ mass of the boomilever | Load counts up to 15,000 g, so after that only a lighter build raises the score

| 2027 rule | Division B | Division C |
|---|---|---|
| Load hangs this far from the wall | 40 to 45 cm | 40 to 45 cm |
| Most load that counts | 15,000 g | 15,000 g |
| Lowest wall contact allowed | 20 cm below the bolt | 15 cm below the bolt |
| Lowest contact for the bonus | 15 cm | 10 cm |
| Bonus, only if it holds the full load | + 5,000 g | + 7,500 g |
| Where it may touch the wall | Within 4.0 cm either side of the bolt | Only more than 4.0 cm to either side |

The loading block has to start above the center of the bolt. Before you test you also hand in an **estimate** of the load it will hold, which helps break ties.

? Division B. An 11.5 g boomilever holds the full load and meets the bonus rule. A 9.0 g one breaks at 10,000 g. Which scores higher?
First: (15,000 + 5,000) ÷ 11.5 = 1,739.
Second: 10,000 ÷ 9.0 = 1,111.
Holding the full load comes first. Take mass off after that.

> warn: These are the 2027 numbers in short form. Check the current manual and the rules corrections page before you cut wood.

> tip: Build five light boomilevers and test them all, rather than one heavy one you are afraid to break. You learn where a design fails only by breaking it.

## Tension and compression {#forces}
A boomilever is a **cantilever**: held at one end, loaded at the other. The load tries to rotate the arm down around the wall, so the top is pulled apart and the bottom is pushed together.

!dia forces | The top member runs from the bolt to the load and is in tension. The lower member pushes against the wall and is in compression.

| Member | Force | Fails by | What that means for you |
|---|---|---|---|
| Tension member (top) | Pulled apart | The wood tearing, or the glue joint letting go | Thin is fine. Joints are the weak point |
| Compression member (bottom) | Pushed together | **Buckling**, almost never crushing | Length and shape matter more than area |

That difference is the whole event. A tension piece can be a very thin strip, because wood is strong when pulled along the grain. A compression piece of the same size folds sideways long before it is crushed.

$ T = W × L ÷ h and C = W ÷ sin θ | L is the reach, h the depth from the bolt to the wall contact, and tan θ = h ÷ L

? A 15 kg load hangs 0.40 m out, and the lower member meets the wall 0.20 m below the bolt. What forces do the members carry?
W = 15 × 9.81 = 147 N.
Top tension T = 147 × 0.40 ÷ 0.20 = 294 N.
tan θ = 0.20 ÷ 0.40, so θ = 26.6° and sin θ = 0.447.
Bottom compression C = 147 ÷ 0.447 = 329 N.
Both are at least twice the load.

| Depth h | Top tension | Bottom compression | Length of the lower member |
|---|---|---|---|
| 20 cm | 294 N | 329 N | 44.7 cm |
| 15 cm | 392 N | 419 N | 42.7 cm |
| 10 cm | 589 N | 607 N | 41.2 cm |

**Is the bonus worth it?** In Division B the credited load goes up by a third (15,000 to 20,000 g), and the top force also goes up by a third. In Division C both go up by half. So the bonus build pays off as long as it weighs less than 1.33 times (B) or 1.5 times (C) your base build. Try it on paper, then test both.

> note: Use all the depth your line allows. Every centimeter of depth you give up raises the force in both members.

## Why compression members buckle {#buckling}
A long thin column pushed from both ends does not crush. It bows out sideways and folds. The load it can take before that happens is the **Euler buckling load**.

$ P = π^2^EI ÷ (KL)^2^ | E is stiffness, I the second moment of area, L the length, K depends on the ends

$ I = bh^3^ ÷ 12 | For a rectangle, b wide and h deep in the bending direction

!dia buckle | Halving the free length of a column multiplies the load it can carry by four.

? A square balsa stick 3.0 mm on a side is 200 mm long, pinned at both ends, with E = 3.0 GPa. What load buckles it?
I = 0.003 × 0.003^3^ ÷ 12 = 6.75 × 10^−12^ m^4^.
P = π^2^ × 3.0 × 10^9^ × 6.75 × 10^−12^ ÷ 0.200^2^ = 5.0 N.
Cut the free length to 100 mm and the same stick holds 20 N, four times as much, for no extra mass.

Three things follow, and they decide most designs:

1. **Length squared.** Bracing a long strut in the middle is the cheapest strength you can buy. Lacing and cross-bracing exist for this reason.
2. **Depth cubed.** Moving material away from the center of a member helps far more than adding material in the middle. That is why a hollow box or a laminated L beats a solid square of the same mass.
3. **Both directions.** A member braced only side to side still buckles up and down. Check both.

| K | End condition |
|---|---|
| 1.0 | Pinned at both ends, the usual case for a glued truss member |
| 0.5 | Fixed at both ends |
| 0.7 | Fixed at one end, pinned at the other |
| 2.0 | Fixed at one end, free at the other |

## Wood and glue {#materials}
| Wood | Density | Use it for |
|---|---|---|
| Balsa | About 100 to 200 kg/m^3^ | Nearly everything. Sort it by weight |
| Basswood | About 400 kg/m^3^ | Short, heavily loaded compression pieces and mounting blocks |
| Bamboo or spruce | Higher | Tension ties where thinness matters |

Wood is far stronger along the grain than across it, so every member should run with the grain, and joints should never rely on cross-grain strength.

**Sorting balsa.** Weigh each stick and measure it. Density = mass ÷ volume. Keep the lightest sticks for tension and the stiffest (usually slightly denser, straight-grained) for compression. Mark each stick with its density so you can repeat a good build.

**Glue.** Cyanoacrylate (CA) is fast and brittle. Wood glue is slower and tougher. Epoxy is heavy. Use the least glue that fully wets both surfaces: a glob adds mass and does not add strength. The strongest joints have the largest contact area, so cut your members to meet flush rather than butting end to end.

> warn: Follow the rules on allowed materials and adhesives exactly. A boomilever that breaks no rule but weighs two grams more than it needed to has already lost.

## Design choices {#design}
| Choice | Gains | Costs |
|---|---|---|
| More depth at the wall | Much lower member forces | A contact line that is too low loses the bonus, or drops you a tier |
| Laminated or box compression members | Far better buckling resistance per gram | Fiddly, needs careful gluing |
| Lacing (small cross pieces) on long struts | Shorter effective length, so four times the load for little mass | Many small joints to make well |
| Two struts instead of one | Shares the load, resists twisting | More joints, more glue |
| Thinner tension ties | Saves mass where it is safe | Joints become the limit |
| Light mounting block | Saves mass | Must still spread the load into the wall |

**Sketch before you build.** Draw the triangle to scale, mark the lengths, and work out the force in each member with the formulas above. Then choose each member's size for the force it actually carries, not for how it looks.

**Think about the whole load path.** The load goes from the hook, into the members, into the mounting hardware, into the wall. Any point along the way can fail first. Most failed boomilevers break at a joint, not in the middle of a stick.

## Building steps {#build}
1. Draw a full-size plan on paper and tape it down. Build on top of it with wax paper between, so glue does not stick.
2. Cut members slightly long, then sand each to an exact fit. Gaps are weak.
3. Pin or clamp pieces to the plan while the glue sets, and keep everything flat.
4. Build the main triangle first and let it cure before adding lacing.
5. Add bracing to every long compression member, spaced evenly.
6. Attach the mounting block last, and check it sits square to the wall.
7. Weigh the finished boomilever and write the mass on it.
8. Sand off any excess glue after curing. Every milligram counts.

## Testing and the log {#testing}
Test to failure. A boomilever you never broke taught you nothing.

- Load in steps, slowly and evenly, and watch where the structure moves.
- Record the mass, the load at failure, where it failed and how.
- Film the test if you can. Failures happen too fast to see.
- Change one thing before the next build.

| Where it failed | What to change next time |
|---|---|
| A compression member bowed and folded | Shorten the free length with lacing, or deepen the member |
| A joint let go | More contact area, better fit, check the glue wetted both faces |
| The tension tie tore at the hole | Spread the load with a reinforcement or a wrap |
| The mounting block crushed or tore out | Harder wood at the block, larger bearing area |
| It twisted sideways and then folded | Add bracing in the second direction |
| It held but the score was low | It was too heavy. Thin the tension members and the lacing |

Keep a table of every build: number, mass, load held, score, and one line on the failure. The table is what turns five builds into a design you can trust.

## Competition day {#test-day}
- Bring one boomilever in a rigid box, your safety glasses and your estimated load. The supervisor supplies the bolt, chain, bucket and sand.
- Check the size and the mounting fit before you leave home, with the same hardware the tournament uses if you can.
- Handle it by the mounting block, never by the far end.
- Mount it carefully and squarely. A crooked mount loads one side first.
- Watch the loading. If the structure starts to move, remember where.
- Write down what happened straight after, while you still remember it.

## Facts for your notesheet {#notesheet}
- Score = load ÷ mass, so mass and load are worth the same
- Top in tension, bottom in compression, for a load hung below the far end
- T = W × L ÷ h; C = W ÷ sin θ, with tan θ = h ÷ L
- Contact lines: B 20 cm (bonus 15), C 15 cm (bonus 10); load 40 to 45 cm out
- Euler: P = π^2^EI ÷ (KL)^2^; I = bh^3^ ÷ 12
- Halving a free length quadruples the buckling load
- Balsa about 100 to 200 kg/m^3^; wood is strong along the grain only
- Your own build log, with masses and failure loads

## Videos and links {#resources}
!vid S4ldQFfr75U | 2027 Boomilever build and test | Science Olympiad TV | The current season's build, loaded until it breaks.
!vid bP6OzJWU_qM | Building better boomilevers | Science Olympiad TV | Design, construction and testing explained by an event expert.
!vid xn9G99UeJG0 | 2027 Division B options | Science Olympiad TV | Compares the base and bonus builds for Division B.

!link https://openstax.org/details/books/university-physics-volume-1 | OpenStax University Physics Vol. 1 | Chapter 12 covers static equilibrium, stress and strain.
!link https://www.engineeringtoolbox.com/wood-density-d_40.html | Engineering ToolBox: wood density | Densities for comparing the woods you can buy.
!link https://phet.colorado.edu/en/simulations/balancing-act | PhET Balancing Act | Practice torque, which is what a cantilever has to resist.
