export default k => {
  const R = '2027 Rules & Checklist', V = 'Variables', D = 'Designing an Experiment', S = 'Statistics', G = 'Graphs & Data Tables', E = 'Error & Analysis', C = 'Claim, Evidence, Reasoning';
  k.rules(R, `
E | About how long is the event? | 50 minutes | 20 minutes ; 75 minutes ; 90 minutes | The first 20 are for the design and data.
M | Which measuring tools may a team bring? | One timepiece and one linear measuring device | Any lab equipment ; A balance and a thermometer ; None
E | May a team bring notes? | No | Yes, one page ; Yes, a binder ; Only for statistics
M | What happens to a report with made-up data? | Its score is multiplied by 0.25 | It loses 5 points ; Nothing, if the graph is good ; It is multiplied by 0.95
M | What does a messy station cost? | The score is multiplied by 0.95 | 10 points ; The score is multiplied by 0.5 ; Nothing
H | Which section breaks ties first? | Claim, evidence, reasoning | The graph ; The title ; The hypothesis | Procedure, variables, data table and graph follow.
E | What eye protection is needed? | Category C splash goggles | Sunglasses ; Safety glasses with open sides ; None`);
  k.terms(V, 'term', `
the independent variable | the one thing changed on purpose
the dependent variable | what is measured as the result
a controlled variable | something kept the same in every trial
the control group | the normal or untreated condition used for comparison
a level | one chosen value of the thing being changed
a confounding variable | something else that changes at the same time and could explain the result
an operational definition | exactly how a quantity will be measured
the standard of comparison | the condition the others are judged against`);
  k.terms(D, 'term', `
the statement of the problem | a question asking how one variable affects another
a hypothesis | a testable prediction with a direction and a reason
a repeated trial | the same test run again to show variation
randomization | assigning things by chance to spread out hidden differences
a replicate | an independent copy of the whole setup
sample size | how many things are measured
a blind test | the person judging does not know which condition is which
a placebo | a fake treatment that looks like the real one
a procedure | numbered steps clear enough for a stranger to repeat
qualitative data | descriptions such as color or sound
quantitative data | measurements with numbers and units`);
  k.terms(S, 'statistic', `
the mean | the total divided by how many values there are
the median | the middle value after sorting
the mode | the value that appears most often
the range | the largest value minus the smallest
standard deviation | a typical distance of values from their average
variance | the average squared distance from the center
the interquartile range | the third quartile minus the first
an outlier | a value far from the rest, often past 1.5 times the middle spread
standard error | how much an average would vary between samples
R² | the share of variation that a fitted line explains
a p-value | how likely such a difference would be if chance alone were at work
a confidence interval | a range likely to hold the true value
the line of best fit | the straight path that keeps squared misses smallest`);
  k.terms(E, 'term', `
random error | scatter in both directions, which more trials reduce
systematic error | a shift the same way every time, which more trials do not fix
accuracy | how close a result is to the true value
precision | how close repeated results are to each other
percent error | the difference from the accepted value, compared with that value
extrapolation | predicting outside the tested values
interpolation | estimating between tested values
parallax | a reading that shifts because the eye is at an angle
a zero error | a tool that does not read nothing when it should`);
  k.lines(G, `
E | Which variable goes on the x-axis? | The independent variable | The dependent variable ; The controlled variable ; Time, always | You choose it, so it runs along the bottom.
E | Which graph suits results for four brands of paper towel? | A bar graph | A scatter plot with a line ; A pie chart of times ; A line graph | Brands are categories, not numbers.
E | Which graph suits ramp height against distance? | A scatter plot with a best-fit line | A pie chart ; A bar graph with no numbers ; A picture | Both are numbers.
E | Name four things every graph needs. | A title, axis names, units and an even scale
M | What goes in a complete data table? | A title, the levels, every trial, averages and units.
M | What does the slope of a best-fit line tell you? | How much the result changes for each unit of the variable you changed | The average of all results ; The number of trials ; The largest error
M | What do error bars show? | How much repeated results vary | Mistakes made by the team ; The highest score ; The scale of the axis
H | Error bars for two levels overlap heavily. What can you say? | The data do not clearly show a difference | The levels are certainly equal ; The experiment failed ; The second level is better`);
  k.lines(D, `
E | How many levels of the independent variable should you use at least? | 4 | 1 ; 2 ; 10 | More levels show the shape of a trend.
E | How many controlled variables should you list at least? | 3 | 1 ; 5 ; 8 | Give the value of each.
E | What is the best form for the statement of the problem? | How does X affect Y? | X is better than Y. ; Why do we test X? ; Is X fun?
M | What is missing here: "If the ramp is higher, the car goes farther"? | A reason that uses science, such as more potential energy becoming motion.
M | Why change only one variable? | So any change in the result has one clear cause.
M | "Drop the ball and measure the bounce. Repeat." Name three things this procedure is missing. | The heights, how the bounce is measured, how many trials, the surface, the units and the setup are all correct.
H | You test four liquids with four different cups. Why is that a problem? | The cup changes along with the liquid, so either could cause the result.`);
  k.lines(C, `
E | What do the letters C, E and R stand for? | Claim, evidence, reasoning | Cause, effect, result ; Control, error, range ; Calculate, estimate, record
E | What counts as good evidence? | Specific numbers from your own data | A famous quote ; Your opinion ; A general fact
E | Which word should replace "prove" in a conclusion? | Support | Show for certain ; Confirm forever ; Guarantee | One experiment cannot prove an idea.
M | What does the reasoning do? | It connects the evidence to the claim with a science idea.
M | Your hypothesis was wrong. What should you write? | Say that the data do not support it and explain why | Change the data ; Change the hypothesis ; Leave it out | A wrong prediction loses no points.
M | Why is "human error" a weak answer? | It names no cause and no effect on the results.
H | Write a strong claim for these means: 10 cm, 21 cm; 20 cm, 40 cm; 30 cm, 62 cm (ramp height, distance). | As ramp height rises from 10 to 30 cm, distance rises from 21 to 62 cm, about 2 cm for each cm of height.`);
  k.lines(E, `
M | A stopwatch is always started late. What kind of error is this? | Systematic | Random ; Outlier ; None | Every time comes out too short.
M | Different people start the stopwatch, some early and some late. What kind of error is this? | Random | Systematic ; Zero error ; None | It scatters both ways.
M | A balance reads 0.4 g when empty and no one notices. What does this do to every mass? | It makes each one 0.4 g too high | It makes some high and some low ; Nothing ; It halves each one
H | Results are close together but all 8% above the accepted value. Describe them. | Precise but not accurate, which points to a systematic error.`);
  const ex = [
    ['a paper helicopter with wings of 4, 6, 8 and 10 cm is dropped from 2 m and timed', 'wing length', 'time to fall', ['drop height', 'paper type', 'number of paper clips']],
    ['a ball is dropped from 25, 50, 75 and 100 cm and its bounce is measured', 'drop height', 'bounce height', ['the ball', 'the floor surface', 'air temperature']],
    ['a pendulum with strings of 20, 40, 60 and 80 cm is timed for ten swings', 'string length', 'time for ten swings', ['mass of the bob', 'release angle', 'type of string']],
    ['a toy car rolls down a ramp set 5, 10, 15 and 20 cm high, and its distance is measured', 'ramp height', 'distance rolled', ['the car', 'the floor surface', 'the release point']],
    ['paper boats with bases of 25, 36, 49 and 64 cm² are loaded with pennies until they sink', 'area of the base', 'number of pennies held', ['type of paper', 'wall height', 'amount of water']],
    ['a rubber band is stretched 5, 10, 15 and 20 cm and launched, and its range is measured', 'stretch distance', 'range', ['the rubber band', 'launch angle', 'launch height']],
    ['sugar cubes are stirred into water at 10, 25, 40 and 55 °C and timed until they are gone', 'water temperature', 'time to dissolve', ['volume of water', 'stirring speed', 'size of the cube']],
    ['a paper bridge folded into 1, 2, 3 and 4 layers holds washers until it falls', 'number of layers', 'number of washers held', ['span between supports', 'type of paper', 'where the washers sit']],
    ['water drains from a cup with a hole 2, 4, 6 or 8 mm wide while it is timed', 'hole width', 'time to drain', ['starting water level', 'shape of the cup', 'water temperature']],
    ['a magnet picks up paper clips through 1, 2, 3 and 4 sheets of card', 'number of sheets', 'number of clips lifted', ['the magnet', 'size of the clips', 'type of card']],
    ['drops of water are counted on coins of 4 different widths until they spill', 'coin width', 'number of drops held', ['the dropper', 'drop height', 'cleanliness of the coins']],
    ['seeds are given 5, 10, 15 and 20 mL of water a day and their height is measured after two weeks', 'daily amount of water', 'plant height', ['kind of seed', 'hours of light', 'type of soil']],
    ['fizzing tablets are dropped in water at 5, 20, 35 and 50 °C and timed until they stop', 'water temperature', 'time until fizzing stops', ['volume of water', 'size of the tablet', 'shape of the cup']],
    ['a spinning top is given 1, 2, 3 and 4 added washers and timed until it falls', 'number of washers', 'spinning time', ['the surface', 'how it is spun', 'the top']],
    ['parachutes 20, 30, 40 and 50 cm wide carry the same load from 3 m and are timed', 'canopy width', 'time to fall', ['the load', 'drop height', 'canopy material']],
  ];
  for (const [s, iv, dv, cv] of ex) {
    const q = `In an experiment, ${s}.`, Q = v => v[0].toUpperCase() + v.slice(1);
    const o = ex.filter(z => z[1] !== iv && z[2] !== dv);
    k.add({ sub: V, d: 'E', q: `${q} What is the independent variable?`, a: Q(iv), w: [dv, cv[0], cv[1]].map(Q), x: 'It is the one thing changed on purpose.', fact: s });
    k.add({ sub: V, d: 'E', q: `${q} What is the dependent variable?`, a: Q(dv), w: [iv, cv[0], cv[2]].map(Q), x: 'It is what gets measured.', fact: s });
    k.add({ sub: V, d: 'M', q: `${q} Name three variables to keep the same.`, a: `${Q(cv[0])}, ${cv[1]} and ${cv[2]} all count, along with anything else that could change the result.`, fact: s });
    k.add({ sub: V, d: 'M', q: `${q} Which of these should be kept the same?`, a: Q(cv[1]), w: [iv, dv, 'Nothing, since everything should vary'].map(Q), x: `If ${cv[1]} changed too, you could not tell what caused the result.`, fact: s });
    k.add({ sub: D, d: 'M', q: `${q} Write the statement of the problem.`, a: `How does ${iv} affect ${dv}?`, fact: s });
    k.add({ sub: D, d: 'H', q: `${q} Write a complete hypothesis.`, a: `It should say which way ${dv} will change as ${iv} goes up, and give a science reason.`, fact: s });
    void o;
  }
  const list = (r, n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
  const sum = a => a.reduce((x, y) => x + y, 0);
  const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const sd = a => { const m = sum(a) / a.length; return Math.sqrt(sum(a.map(v => (v - m) ** 2)) / (a.length - 1)); };
  k.calc(S, 'E', 26, r => { const b = r.int(10, 80), a = list(r, r.pick([4, 5, 6]), b, b + 14); const m = sum(a) / a.length; return { q: `Find the mean of ${a.join(', ')}.`, a: m, sig: 4, w: [med(a) === m ? m + 2.5 : med(a), sum(a) / (a.length - 1), (Math.max(...a) + Math.min(...a)) / 2 === m ? m - 1.7 : (Math.max(...a) + Math.min(...a)) / 2], x: `${sum(a)} ÷ ${a.length}.` }; });
  k.calc(S, 'E', 24, r => { const b = r.int(10, 80), a = list(r, r.pick([4, 5, 6, 7]), b, b + 25); const v = med(a), mid = a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2; return { q: `Find the median of ${a.join(', ')}.`, a: `${v}`, w: [mid, Math.max(...a) - Math.min(...a), +(sum(a) / a.length).toFixed(1), Math.max(...a)].map(String), x: `Sorted: ${[...a].sort((x, y) => x - y).join(', ')}.` }; });
  k.calc(S, 'H', 28, r => { const b = r.int(10, 60), a = list(r, r.pick([4, 5]), b, b + 9); const s = sd(a), m = sum(a) / a.length; return s < 0.6 ? null : { q: `Find the sample standard deviation of ${a.join(', ')}.`, a: s, w: [s * Math.sqrt((a.length - 1) / a.length), s * s, (Math.max(...a) - Math.min(...a))], x: `The mean is ${m}. Squared distances add to ${+sum(a.map(v => (v - m) ** 2)).toFixed(2)}. Divide by ${a.length - 1}, then take the root.` }; });
  k.calc(E, 'M', 24, r => { const t = r.pick([9.81, 9.81, 2.7, 8.96, 100, 343, 4.18, 7.87, 334, 1.0]), e = r.step(-0.18, 0.18, 0.01); if (Math.abs(e) < 0.015) return null; const m = +(t * (1 + e)).toPrecision(3); return { q: `The accepted value is ${t} and you measure ${m}. Find the percent error.`, a: 100 * Math.abs(m - t) / t, u: '%', w: [100 * Math.abs(m - t) / m * 1.3, 100 * m / t, Math.abs(m - t)], x: `|${m} − ${t}| ÷ ${t} × 100.` }; });
  k.calc(S, 'H', 24, r => { const b = r.int(20, 60), a = [...list(r, 7, b, b + 10), r.pick([b + r.int(12, 40), b + 10])].sort((x, y) => x - y); const q1 = (a[1] + a[2]) / 2, q3 = (a[5] + a[6]) / 2, hi = q3 + 1.5 * (q3 - q1); const top = a[7]; return q3 - q1 < 2 || Math.abs(top - hi) < 0.5 ? null : { q: `Sorted data: ${a.join(', ')}. By the 1.5 × IQR rule, is ${top} an outlier?`, a: top > hi ? `Yes, because the limit is ${hi}` : `No, because the limit is ${hi}`, w: [top > hi ? `No, because the limit is ${hi}` : `Yes, because the limit is ${hi}`, top > hi ? `No, because the limit is ${q3 + 3 * (q3 - q1)}` : `Yes, because the limit is ${q3}`, `Yes, because it is the largest value`], x: `Q1 = ${q1} and Q3 = ${q3}, so the IQR is ${q3 - q1}. The limit is ${q3} + 1.5 × ${q3 - q1}.`, mcq: true }; });
  k.calc(G, 'M', 24, r => { const x1 = r.step(5, 30, 5), x2 = x1 + r.step(10, 60, 5), y1 = r.step(10, 60, 1), y2 = y1 + r.step(8, 90, 1); return { q: `A best-fit line passes through (${x1}, ${y1}) and (${x2}, ${y2}). Find its slope.`, a: (y2 - y1) / (x2 - x1), w: [(x2 - x1) / (y2 - y1), (y2 + y1) / (x2 + x1), y2 / x2], x: `(${y2} − ${y1}) ÷ (${x2} − ${x1}).` }; });
  k.calc(G, 'M', 24, r => { const m = r.step(0.5, 5, 0.1), b = r.step(1, 20, 0.5), x = r.step(5, 50, 1), hi = r.pick([20, 25, 30, 40]); return { q: `The best-fit line is y = ${m}x + ${b}, from tests with x between 5 and ${hi}. Predict y at x = ${x}, and say whether this is interpolation or extrapolation.`, a: `${+(m * x + b).toFixed(2)}, ${x <= hi ? 'interpolation' : 'extrapolation'}`, w: [`${+(m * x + b).toFixed(2)}, ${x <= hi ? 'extrapolation' : 'interpolation'}`, `${+(m * x).toFixed(2)}, ${x <= hi ? 'interpolation' : 'extrapolation'}`, `${+(m * (x + b)).toFixed(2)}, ${x <= hi ? 'interpolation' : 'extrapolation'}`], x: `${m} × ${x} + ${b}. ${x} is ${x <= hi ? 'inside' : 'outside'} the tested range.` }; });
  k.calc(S, 'M', 18, r => { const n = r.pick([4, 5, 9, 16, 25]), s = r.step(0.5, 9, 0.1); return { q: `A sample of ${n} values has a standard deviation of ${s}. Find the standard error of the mean.`, a: s / Math.sqrt(n), w: [s / n, s * Math.sqrt(n), s], x: `${s} ÷ √${n}.` }; });
};
