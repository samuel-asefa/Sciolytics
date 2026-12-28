export default k => {
  const R = '2027 Rules & Scoring', P = 'Planning a Run', M = 'Motors, Gears & Batteries', C = 'Sensors & Control', D = 'Building & Steering', F = 'Physics of Motion', T = 'Testing & Tuning';
  k.rules(R, `
E | What must the vehicle do in each run? | Push a bottle past the Bottle Line, then back up to the Target Point | Drive around two cones ; Stop at a wall ; Climb a ramp and return | Both jobs are scored.
E | Does a high or a low score win? | Low | High ; Closest to 100 ; It depends on the state | Every error adds points.
M | What does each centimeter from the Target Point cost? | 2.0 points | 0.5 points ; 1.0 point ; 5.0 points
M | What does each centimeter between the bottle and the Bottle Line cost? | 1.0 point | 0.5 points ; 2.0 points ; 4.0 points
M | What does each second of time error cost? | 0.5 points | 1.0 point ; 2.0 points ; 5.0 points
H | How much time error costs the same as 1 cm of distance from the Target Point? | 4 seconds | 1 second ; 2 seconds ; 10 seconds | 2.0 ÷ 0.5 = 4.
M | How large is the bonus for a bottle fully past its line? | 20 points off | 10 points off ; 35 points off ; 50 points off
H | What Distance Score does a failed run get? | 2,500 | 400 ; 1,000 ; 2,600
H | What is the bottle distance if it tips over? | It is set to 400 cm | It is measured from the cap ; 0 cm ; 100 cm
M | How many points does a competition violation add? | 150 | 25 ; 50 ; 300 | A construction violation adds 300.
E | What is the range of the Target Distance? | 5.00 to 9.00 m | 1.00 to 3.00 m ; 7.00 to 12.00 m ; 10.00 to 20.00 m
M | How far past the target can the Bottle Line be? | 1.00 to 3.00 m | 0.10 to 0.50 m ; 5.00 to 9.00 m ; 3.00 to 5.00 m
E | What is the range of the Target Time? | 10.0 to 20.0 s | 5.0 to 10.0 s ; 20.0 to 40.0 s ; 30.0 to 60.0 s
M | What batteries may power the vehicle? | Up to eight single AA cells | One lithium pack ; Any 12 V lead-acid ; Up to four 9 V batteries | Each is labeled 1.2 to 1.5 V, with no lithium or lead.
M | How large may the vehicle be? | 80.0 cm long and 35.0 cm wide | 50.0 cm long and 50.0 cm wide ; 100.0 cm long and 50.0 cm wide ; 35.0 cm long and 20.0 cm wide
E | How is the vehicle started? | By lifting an unsharpened pencil straight up | By a phone ; By a gentle push ; By clapping
H | Which part may not come from a kit? | The pusher | The wheels ; The motor ; The battery holder
E | Which sensors are banned? | Cameras and anything with a laser | Encoders ; Gyroscopes ; Push switches | Many "time of flight" sensors have a laser inside.
M | How many runs do you get, and which counts? | Two, and the lower score counts | One ; Three, averaged ; Two, added together`);
  k.terms(C, 'part or idea', `
an encoder | counts wheel or motor rotation to measure distance
a gyroscope | senses how fast the vehicle turns so it can hold a heading
closed-loop control | measures the result while running and corrects it
open-loop control | runs for a set time or power with no check on the result
PID control | corrects using the present error, its total so far and how fast it is changing
the proportional part | a correction that grows with the size of the error
the integral part | a correction that builds up while a small error lasts
the derivative part | a correction that damps fast changes and overshoot
PWM | switching power on and off quickly to set average voltage
an H-bridge | four switches that let a motor run both ways
a microcontroller | the small computer that reads sensors and drives motors
a limit switch | a contact that closes when something touches it
dead reckoning | working out position from distance and heading alone
a Hall effect sensor | senses a passing magnet
an acceleration ramp | raising speed gradually so wheels do not slip`);
  k.terms(M, 'term', `
stall torque | the most turning force, given when the shaft is held still
no-load speed | how fast a motor spins with nothing attached
stall current | the largest current a motor draws
back EMF | the voltage a spinning motor makes against its supply
gear ratio | driven teeth divided by driving teeth
backlash | free play between gears that shows when direction reverses
a gear reduction | trades speed for turning force
NiMH cells | rechargeable at 1.2 V each, with a steady voltage in use
alkaline cells | 1.5 V when fresh, dropping steadily as they drain
cells in series | voltages add and capacity stays the same
cells in parallel | capacities add and voltage stays the same
milliamp-hours | a measure of how much charge a cell holds`);
  k.terms(D, 'term', `
the wheelbase | the distance from the front axle to the rear axle
the track width | the distance between left and right wheels
traction | grip between the wheels and the floor
wheel slip | turning without rolling the matching distance
a differential drive | steers by running left and right wheels at different speeds
toe angle | how far wheels point in or out seen from above
camber angle | how far wheels lean seen from the front
bearings | parts that let an axle turn with little friction
the pusher | the open-mouthed front piece that moves the bottle
the Measurement Point | the mark at the rear from which distance is judged`);
  k.lines(D, `
E | Why should the pusher touch the bottle low? | Pushing above the middle tips it over | To hide the bottle ; Low is faster ; The rules measure height there | A low push stays under the center of mass.
M | Why keep the mouth of the pusher open? | So the bottle is not dragged back when the vehicle reverses.
M | Why does a longer wheelbase help? | Small axle errors turn the vehicle less | It makes the car lighter ; It raises the voltage ; It makes the wheels grip more | The same misalignment gives a gentler curve.
M | The car always drifts right. Name two causes to check. | Unequal wheel sizes or drag, or axles that are not parallel. Uneven mass is another.
E | Where should the encoder go if the car reverses? | On the wheel or axle, after the gears | On the battery ; On the motor before the gears ; On the pusher | Backlash then does not add error.`);
  k.lines(T, `
E | Why does timed driving drift from run to run? | Speed changes with battery charge and floor grip | Time zones change ; Wheels get bigger ; The bottle gets lighter | Counting wheel turns avoids this.
M | What causes most distance error with an encoder? | Wheel slip from hard acceleration or braking | Sound ; Paint ; The color of the floor | The encoder counts turns even if the wheel is sliding.
M | What do you record for every practice run? | Target settings, encoder counts, distance errors, time and battery voltage.
H | Runs land at +3, +2, +4 and +3 cm. What do you change? | The setting. The spread is small, so it is a steady offset of about +3 cm | The wheels, because results are random ; Nothing, the average is zero ; The battery type | A steady error is easy to subtract.
H | Runs land at −8, +7, −5 and +9 cm. What do you change? | The mechanics. The average is near zero but the spread is large | Only the target setting ; Nothing, the average is good ; The bottle | Look for slip, loose parts or backlash.`);
  k.calc(P, 'E', 26, r => { const d = r.pick([5, 6, 6.5, 7, 7.5, 8, 10, 12.5]), t = r.step(5, 12, 0.25); return { q: `How many turns does a wheel ${d} cm across make over ${t} m?`, a: t * 100 / (Math.PI * d), u: 'turns', w: [t * 100 / d, t * 100 / (2 * Math.PI * d), t * 100 * Math.PI / d], x: `${t * 100} ÷ (π × ${d}).` }; });
  k.calc(P, 'M', 24, r => { const T0 = r.step(5, 9, 0.25), B = r.step(1, 3, 0.25), K = r.step(30, 70, 1), g = r.pick([1, 2, 3]); return { q: `Target Distance is ${T0} m and the Bottle Line is ${B} m beyond it. The pusher touches the bottle ${K} cm ahead of the Measurement Point, and you want ${g} cm to spare. How far forward must the car drive?`, a: `${(T0 + B + g / 100 - K / 100).toFixed(2)} m`, w: [T0 + B + g / 100, T0 + B + g / 100 + K / 100, T0 + g / 100 - K / 100].map(v => `${v.toFixed(2)} m`), x: `${T0} + ${B} + ${g / 100} − ${K / 100}.` }; });
  k.calc(P, 'M', 20, r => { const T0 = r.step(5, 9, 0.25), f = +(T0 + r.step(0.6, 2.6, 0.05)).toFixed(2); return { q: `A car drives ${f.toFixed(2)} m forward and must finish at a Target Distance of ${T0.toFixed(2)} m. How far does it reverse?`, a: `${(f - T0).toFixed(2)} m`, w: [`${(f + T0).toFixed(2)} m`, `${T0.toFixed(2)} m`, `${((f - T0) / 2).toFixed(2)} m`], x: `${f.toFixed(2)} − ${T0.toFixed(2)}.` }; });
  k.calc(R, 'M', 26, r => { const v = r.step(0, 12, 0.5), b = r.step(0, 12, 0.5), t = r.step(0, 5, 0.5), bn = r.pick([0, 1]), W = r.step(10, 30, 1); const pb = (W - 35) * 1.5; const s = 2 * v + b + 0.5 * t - (bn ? 20 : 0) + pb; const f = z => (+z.toFixed(2)).toString().replace('-', '−'); return { q: `The car stops ${v} cm from the target, the bottle ends ${b} cm from its line, and time is off by ${t} s. The bottle is ${bn ? 'fully past' : 'not past'} the line and the pusher opening is ${W} cm. Find the run score.`, a: f(s), w: [s - 2 * pb, s + (bn ? 20 : -20), v + 2 * b + 0.5 * t - (bn ? 20 : 0) + pb, s + 1.5 * t + 4].map(f), x: `2 × ${v} + ${b} + 0.5 × ${t}${bn ? ' − 20' : ''} + (${W} − 35) × 1.5.` }; });
  k.calc(R, 'E', 16, r => { const W = r.step(8, 34, 0.5); const f = z => (+z.toFixed(2)).toString().replace('-', '−'); return { q: `What is the pusher bonus for an opening ${W} cm wide?`, a: f((W - 35) * 1.5), w: [(35 - W) * 1.5, W * -1.5, (W - 35) / 1.5].map(f), x: `(${W} − 35.0) × 1.5.` }; });
  k.calc(C, 'M', 24, r => { const n = r.pick([20, 48, 64, 100, 360, 600]), g = r.pick([1, 2, 3, 5, 10]), d = r.pick([5, 6, 7, 8, 10]); return { q: `An encoder gives ${n} counts per turn of a motor geared ${g}:1 to a wheel ${d} cm across. How far does the car move per count?`, a: Math.PI * d * 10 / (n * g), u: 'mm', w: [Math.PI * d * 10 / n * (g === 1 ? 2 : 1), Math.PI * d / (n * g), d * 10 / (n * g)], x: `π × ${d * 10} mm ÷ (${n} × ${g}).` }; });
  k.calc(T, 'H', 22, r => { const a = r.step(800, 3000, 50), s = r.pick([20, 40, 50, 100]), x = r.step(1, 6, 0.2), y = r.step(1, 6, 0.2); return { q: `A setting of ${a} counts stops ${x} cm short. A setting of ${a + s} counts stops ${y} cm long. What setting should you try?`, a: `${Math.round(a + s * x / (x + y))} counts`, w: [a + s * y / (x + y) + (x === y ? 7 : 0), a + s / 2 + (Math.abs(x - y) < 0.4 ? 11 : 0), a + s * x / 10 + 13].map(v => `${Math.round(v)} counts`), x: `${a} + ${s} × ${x} ÷ ${(x + y).toFixed(1)}.` }; });
  k.calc(M, 'M', 20, r => { const a = r.pick([8, 10, 12, 14, 16, 20]), b = r.pick([24, 30, 36, 40, 48, 60, 72]), n = r.step(1000, 9000, 500); return { q: `A motor at ${n.toLocaleString('en-US')} rpm drives a ${a}-tooth gear meshed with a ${b}-tooth gear on the axle. How fast does the axle turn?`, a: n * a / b, u: 'rpm', w: [n * b / a, n / b, n * a / (a + b)], x: `${n} × ${a}/${b}.` }; });
  k.calc(M, 'E', 16, r => { const c = r.int(2, 8), v = r.pick([1.2, 1.5]); return { q: `${c} AA cells of ${v} V each are in series. What is the total voltage?`, a: `${+(c * v).toFixed(1)} V`, w: [`${v} V`, `${+(c * (v === 1.2 ? 1.5 : 1.2)).toFixed(1)} V`, `${+(c / v).toFixed(1)} V`, `${c} V`], x: `${c} × ${v}.` }; });
  k.calc(M, 'H', 16, r => { const T0 = r.step(0.05, 0.6, 0.05), g = r.pick([3, 5, 10, 20, 30]), d = r.pick([5, 6, 7, 8, 10]); return { q: `A motor gives ${T0} N·cm of torque through a ${g}:1 reduction to wheels ${d} cm across. With no losses, what is the push at the floor?`, a: T0 * g / (d / 2), u: 'N', w: [T0 * g / d, T0 / (d / 2), T0 * g * d / 2], x: `${T0} × ${g} ÷ ${d / 2} cm.` }; });
  k.calc(F, 'M', 18, r => { const f = r.step(6, 11, 0.5), b = r.step(1, 3, 0.25), t = r.step(10, 20, 0.5); return { q: `A run is ${f} m forward and ${b} m back in ${t} s. What average speed is needed?`, a: (f + b) / t, u: 'm/s', w: [(f - b) / t, f / t, t / (f + b)], x: `${f + b} m ÷ ${t} s. Speed uses total path length.` }; });
  k.calc(F, 'M', 16, r => { const v = r.step(0.4, 2.5, 0.1), u = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]); return { q: `A car at ${v} m/s brakes on a floor with μ = ${u}. What is the shortest stopping distance?`, a: v * v / (2 * u * 9.81) * 100, u: 'cm', w: [v * v / (u * 9.81) * 100, v / (2 * u * 9.81) * 100, v * v / (2 * 9.81) * 100 * (u === 1 ? 2 : 1)], x: `v² ÷ 2μg.` }; });
  k.calc(D, 'M', 18, r => { const a = r.pick([0.25, 0.5, 1, 1.5, 2, 3]), d = r.step(5, 12, 0.5); return { q: `A car's heading is off by ${a}°. How far sideways is it after ${d} m?`, a: d * 100 * Math.tan(a * Math.PI / 180), u: 'cm', w: [d * a, d * 100 * a / 90, d * 100 * a / 100 * 3], x: `${d * 100} × tan ${a}°.` }; });
};
