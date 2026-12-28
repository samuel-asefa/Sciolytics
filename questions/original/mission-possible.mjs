export default k => {
  const R = '2027 Rules & Scoring', S = 'Simple Machines', C = 'Chemistry', E = 'Electricity & Light', W = 'Energy & Work', T = 'Timing & Reliability', B = 'Building';
  k.rules(R, `
E | How large may the device be? | 80.0 cm in each direction | 50.0 cm in each direction ; 60.0 cm in each direction ; 100.0 cm in each direction
E | What is the Target Operation Time at Regionals? | 60 seconds | 30 seconds ; 90 seconds ; 120 seconds
M | What is the range of the Target Operation Time at State? | 61 to 90 seconds | 30 to 60 seconds ; 91 to 120 seconds ; 120 to 180 seconds | Nationals uses 91 to 120.
E | What is the final action? | Dropping a pack of gum onto a tray | Ringing a bell ; Raising a flag ; Popping a balloon | It must fall at least 50 cm.
M | How much is the final action worth? | 250 points | 50 points ; 100 points ; 500 points
E | How much is each scored action worth? | 50 points | 10 points ; 25 points ; 75 points | Each counts once, up to twelve.
M | How much is a start by only the quarter worth? | 200 points | 25 points ; 50 points ; 100 points
M | What does each touch during the run cost? | 25 points | 10 points ; 50 points ; 100 points | You also lose the 75 points for no touches.
H | What is the penalty for using electricity after 30 seconds? | 250 points | 25 points ; 50 points ; 100 points | Actions it starts do not count either.
M | How much is the Action Sequence List worth? | Up to 100 points | Up to 25 points ; Up to 50 points ; Up to 250 points | It has four parts of 25.
M | What does the first escaped solid or liquid cost? | 50 points | 10 points ; 25 points ; 250 points
H | What breaks a tie first? | Fewest penalty points | Smallest device ; Most actions ; Fastest setup
M | Which sides must be open or see-through? | The top and two vertical sides | All six sides ; Only the front ; The bottom and one side
E | Are Arduinos allowed? | No, microcontrollers are banned | Yes, one per device ; Yes, for timing only ; Yes, at Nationals
M | How is run time scored? | 2 points per full second up to the target | 1 point per second with no limit ; 5 points per second ; 10 points for an exact match | Each full second past it takes 2 away.
E | What eye protection is needed? | Category C splash goggles | Sunglasses ; Reading glasses ; None
M | What is the highest voltage a battery may have? | 9 V each | 1.5 V each ; 12 V each ; 24 V each`);
  k.terms(S, 'machine or term', `
an inclined plane | a ramp that trades distance for force
a wedge | a moving ramp that splits or holds things
a screw | a ramp wrapped around a cylinder
a first-class lever | the fulcrum is in the middle, as in a seesaw
a second-class lever | the load is in the middle, as in a wheelbarrow
a third-class lever | the effort is in the middle, as in tweezers
a wheel and axle | a large circle and a small one fixed together
a fixed pulley | only changes the direction of a pull
a movable pulley | rides with the load and halves the effort
a block and tackle | several grooved wheels sharing the load over many rope segments
the lead | how far a threaded part moves in one full turn
an Archimedes screw | a turning helix that raises marbles or water
a compound machine | two or more simple ones working together
actual mechanical advantage | load force divided by effort force
the effort arm | the distance from the fulcrum to the applied force`);
  k.terms(E, 'part or term', `
an LED | gives off light when current flows the right way
a photodiode | lets a small current flow when light hits it
a photoresistor | has lower resistance in brighter light
infrared light | wavelengths just longer than red, which eyes cannot see
a transistor | a small current or voltage controls a larger one
a relay | a coil that pulls a switch closed
a solenoid | a coil that pulls in an iron rod when powered
nichrome wire | thin metal that gets hot enough to melt fishing line
a series circuit | one path for current
a parallel circuit | separate branches with the same voltage
a conductor | lets current pass easily
a short circuit | an accidental path with almost no resistance
a limit switch | a contact pressed closed by a moving part`);
  k.terms(C, 'term', `
an endothermic change | takes in heat, so the surroundings cool
an exothermic change | gives off heat
a neutralization | an acid and a base making water and a salt
carbon dioxide | the gas made by vinegar and baking soda
citric acid | the sour solid in fizzing tablets
ammonium chloride | a salt that cools water when it dissolves
a precipitate | a solid that forms when two solutions mix
a catalyst | speeds a reaction without being used up
a limiting reactant | runs out first and stops the reaction
surface area | more of it makes a solid react faster`);
  k.terms(W, 'term', `
gravitational potential energy | energy stored by height
elastic potential energy | energy stored in a stretched or squeezed object
kinetic energy | energy of motion
work | force times distance moved
power | work divided by time
efficiency | useful output divided by input
chemical energy | what is stored in batteries and reactants
thermal energy | motion of particles, where friction losses go
an energy transfer | the same form passing from one object to another
an energy transformation | one form changing into another`);
  k.lines(S, `
E | How do you find the ideal advantage of a pulley system? | Count the rope segments holding up the moving part | Count every wheel ; Measure the rope's length ; Weigh the load | Four segments give 4.
M | What is the steepest ramp that still has an ideal advantage of 2? | 30° | 15° ; 45° ; 60° | 1 ÷ sin 30° = 2.
M | Which lever class always has an ideal advantage above 1? | Second class | First class ; Third class ; All of them | The effort is always farther from the fulcrum than the load.
M | Which lever class always has an ideal advantage below 1? | Third class | First class ; Second class ; None of them | The load is farther out than the effort.
E | What is the ideal advantage of one fixed pulley? | 1 | 0 ; 2 ; 4 | It only changes direction.`);
  k.lines(C, `
M | How can a chemical reaction start the next action without a flame? | Gas from vinegar and baking soda can inflate a balloon or push a piston that closes a switch or tips a lever.
M | Why does Alka-Seltzer stay quiet until water is added? | Its acid and bicarbonate must dissolve before their ions can meet | Water is a catalyst ; Water is the acid ; It needs heat first | Dry solids barely touch.
H | How would you prove that an endothermic action worked? | Show the starting and ending temperatures on a thermometer, with a drop larger than chance.`);
  k.lines(T, `
E | Which action should you build first? | The final one, because everything depends on it | The most colorful one ; The first one ; The longest one | It is worth the most and must always work.
E | Why build actions as separate modules? | You can test, fix and swap one alone | They weigh less ; Rules require it ; They look better | One bad part does not hold up the rest.
M | What is the best way to adjust a water timer? | Change the starting volume of water, not the hole | Drill a new hole each time ; Shake the device ; Use hotter water | Volume is easy to set and repeat.
M | Why not use sand timers in humid places without testing? | Damp sand clumps and changes the flow.
H | Two designs: ten actions at 99% each, or six at 94% each. Which chain works more often? | Ten at 99%, about 90% against 69% | Six at 94%, because it is shorter ; They are equal ; Neither ever works | Multiply the chances: 0.99 ten times and 0.94 six times.`);
  k.lines(B, `
E | Why must every action be labeled? | Judges match labels on the device to the Action Sequence List.
M | Why slide a magnet off sideways? | It takes much less force than pulling it straight off | It makes the magnet stronger ; It creates electricity ; It is quieter | You only fight friction.
M | What does the infrared receiver have to be? | A photodiode with no integrated circuit | A camera ; A TV remote receiver chip ; A phone | It must be at least 20 cm from the infrared LED.`);
  k.calc(R, 'M', 26, r => { const T0 = r.pick([60, 65, 72, 80, 88, 90, 100, 110, 120]), t = +(T0 + r.step(-20, 15, 0.5)).toFixed(1); const s = t <= T0 ? 2 * Math.floor(t) : 2 * T0 - 2 * Math.floor(t - T0); return { q: `The Target Operation Time is ${T0} s and the device runs for ${t} s. How many time points does it earn?`, a: `${s}`, w: [2 * Math.floor(t) + (t <= T0 ? 10 : 0), Math.floor(t), 2 * T0 + (s === 2 * T0 ? 6 : 0), s - 2].map(String), x: t <= T0 ? `2 × ${Math.floor(t)} full seconds.` : `2 × ${T0} − 2 × ${Math.floor(t - T0)}.` }; });
  k.calc(R, 'H', 18, r => { const a = r.int(4, 12), t = r.int(0, 3), tm = r.int(40, 60); const s = 200 + 250 + 50 * a + 2 * tm + (t ? -25 * t : 75); return { q: `At a target of 60 s, a device starts with only the quarter, finishes ${a} scored actions and the final action, and runs for ${tm} s with ${t === 0 ? 'no touches' : t === 1 ? 'one touch' : `${t} touches`}. Not counting the action list, what is its score?`, a: s.toLocaleString('en-US'), w: [s - 250, s + (t ? 75 : -75), s - tm].map(v => v.toLocaleString('en-US')), x: `200 + 250 + 50 × ${a} + 2 × ${tm} ${t ? `− 25 × ${t}` : '+ 75'}.` }; });
  k.calc(S, 'E', 26, r => { const b = r.int(0, 2), a = r.step(10, 60, 2), c = r.step(4, 40, 2); if (a === c) return null; return [{ q: `A ramp is ${a + c} cm long and rises ${c} cm. Find its ideal mechanical advantage.`, a: (a + c) / c, w: [c / (a + c), a, a / c], x: `Length ÷ height.` }, { q: `A lever has the effort ${a} cm from the fulcrum and the load ${c} cm from it. Find its ideal mechanical advantage.`, a: a / c, w: [c / a, a + c, a - c > 0 ? a - c : c - a], x: `Effort arm ÷ load arm.` }, { q: `A wheel of ${a + c} cm radius is fixed to an axle of ${c} cm radius, and the effort is on the wheel. Find the ideal mechanical advantage.`, a: (a + c) / c, w: [c / (a + c), a, 2 * (a + c) / c], x: `Wheel radius ÷ axle radius.` }][b]; });
  k.calc(S, 'M', 20, r => { const n = r.int(2, 6), m = r.step(200, 1500, 50), e = r.pick([60, 70, 75, 80, 90]); return { q: `A pulley system with ${n} supporting rope segments lifts a ${m} g load at ${e}% efficiency. What mass must hang on the effort side to just lift it?`, a: m / (n * e / 100), u: 'g', w: [m / n, m * e / 100 / n, m * n], x: `Actual advantage is ${n} × ${e / 100} = ${(n * e / 100).toFixed(2)}.` }; });
  k.calc(S, 'H', 18, r => { const l = r.pick([1, 1.25, 1.5, 2, 2.5, 5, 8]), R0 = r.step(1, 8, 0.5); return { q: `A screw has a lead of ${l} mm and is turned by a wheel of ${R0} cm radius. Find its ideal mechanical advantage.`, a: 2 * Math.PI * R0 * 10 / l, w: [R0 * 10 / l, 2 * Math.PI * R0 / l, Math.PI * R0 * 10 / l], x: `Circumference ${(2 * Math.PI * R0 * 10).toFixed(1)} mm ÷ ${l} mm.` }; });
  k.calc(W, 'E', 24, r => { const m = r.step(100, 1500, 50), h = r.step(5, 70, 5); return { q: `How much work does it take to lift ${m} g straight up ${h} cm?`, a: m / 1000 * 9.81 * h / 100, u: 'J', w: [m / 1000 * h / 100, m / 1000 * 9.81 * h, m * 9.81 * h / 1000], x: `${m / 1000} × 9.81 × ${h / 100}.` }; });
  k.calc(W, 'M', 20, r => { const m = r.step(100, 1200, 50), h = r.step(20, 70, 5), M0 = r.step(50, 900, 50), e = r.pick([40, 50, 60, 70, 80]); const v = m * h * e / 100 / M0; return v > 75 ? null : { q: `A ${m} g mass falls ${h} cm. If ${e}% of its energy goes into lifting a ${M0} g object, how high does the object rise?`, a: v, u: 'cm', w: [m * h / M0, M0 * h / m, h * e / 100], x: `${m} × ${h} × ${e / 100} ÷ ${M0}.` }; });
  k.calc(W, 'M', 16, r => { const kk = r.step(20, 400, 10), x = r.step(2, 12, 0.5); return { q: `A spring with k = ${kk} N/m is squeezed ${x} cm. How much energy does it store?`, a: 0.5 * kk * (x / 100) ** 2, u: 'J', w: [kk * (x / 100) ** 2, 0.5 * kk * x / 100, 0.5 * kk * x * x / 100], x: `½kx² = ½ × ${kk} × ${x / 100}².` }; });
  k.calc(T, 'M', 22, r => { const n = r.int(5, 15), p = r.pick([90, 92, 95, 96, 97, 98, 99]); return { q: `A device has ${n} hand-offs, and each works ${p}% of the time. How often does the whole chain work?`, a: 100 * (p / 100) ** n, u: '%', w: [p, Math.max(1, 100 - n * (100 - p) - 6), 100 * (p / 100) ** (n / 2)], x: `${p / 100} multiplied by itself ${n} times.` }; });
  k.calc(E, 'M', 18, r => { const V = r.pick([3, 4.5, 6, 9]), f = r.pick([['red', 2.0], ['yellow', 2.1], ['green', 3.0], ['infrared', 1.3]]), i = r.pick([10, 15, 20, 30]); return V - f[1] < 0.9 ? null : { q: `${/^i/.test(f[0]) ? 'An' : 'A'} ${f[0]} LED drops ${f[1].toFixed(1)} V and should carry ${i} mA from a ${V} V supply. What series resistor does it need?`, a: (V - f[1]) / (i / 1000), u: 'Ω', w: [V / (i / 1000), f[1] / (i / 1000), (V + f[1]) / (i / 1000)], x: `(${V} − ${f[1].toFixed(1)}) ÷ ${i / 1000}.` }; });
  k.calc(C, 'H', 18, r => { const g = r.step(1, 12, 0.5); return { q: `${g} g of baking soda (84.0 g/mol) reacts fully with vinegar. What volume of CO₂ forms at 24.5 L/mol?`, a: g / 84 * 24.5, u: 'L', w: [g / 84 * 22.4 * 2, g * 24.5 / 44, g / 44 * 24.5 * 2], x: `${g} ÷ 84.0 = ${(g / 84).toFixed(4)} mol, and each gives one CO₂.` }; });
};
