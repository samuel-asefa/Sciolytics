export default k => {
  const V = 'Disease Terminology & Definitions', S = 'Study Designs & Types', B = 'Epidemiological Errors & Biases', C = 'Calculations (Risk, Odds, Rates)', O = 'Surveillance & Outbreak Investigation', H = "Causation & Hill's Criteria", P = 'Pathogens & Microorganisms', U = 'Public Health & Prevention Strategies', T = 'Epidemiological Triad & Chain of Infection', F = 'Epidemiology History & Famous Figures';
  k.terms(V, 'term', `
endemic | always present in an area at about its usual level
an epidemic | clearly more cases than expected in an area and time
an outbreak | more cases than expected, in a small area or group
a pandemic | spread across many countries or continents
a cluster | cases grouped in place and time, whether or not they are more than expected
incidence | new cases that appear in a period of time
prevalence | all existing cases, old and new, at one time
the attack rate | the share of people at risk who get sick during an outbreak
the secondary attack rate | the share of close contacts who get sick after being around a first case
the case fatality rate | the share of people with a disease who die from it
virulence | how severe a disease an agent causes
infectivity | how easily an agent settles into a host
pathogenicity | how often infection leads to clear illness
the incubation period | the time from infection by a germ to first symptoms
the latency period | the time from exposure to a chronic disease showing itself
the infectious period | the time when a person can pass the agent to others
the basic reproduction number | the average number of new cases from one case in a fully susceptible group
morbidity | illness in a population
mortality | deaths in a population`);
  k.terms(T, 'term', `
an agent | the germ, chemical or force that must be present for the disease
a host | the person or animal that can get the disease
the environment | outside conditions that bring agent and victim together
a reservoir | where an agent normally lives and multiplies
a vector | a living carrier, such as a mosquito or tick
a fomite | an object that carries germs, such as a doorknob
a vehicle | food, water or blood that carries an agent to many people
a portal of entry | the way an agent gets into the body
a portal of exit | the way an agent leaves the body
a zoonosis | a disease that passes from animals to people
an asymptomatic carrier | someone who feels well but can spread the agent
droplet spread | large sprays from a cough that fall within a short distance
airborne spread | tiny particles that stay in the air and travel far
direct contact | touching, kissing or sexual contact that passes an agent
the index case | the first patient that investigators notice
the primary case | the person who first brings a disease into a group`);
  k.table(S, { 'how it works': { ask: n => `How does ${n} work?`, back: v => `Which study design is this: ${v}?` }, 'measure': { ask: n => `Which measure or result fits ${n}?`, d: 'H' }, 'main weakness': { ask: n => `What is a main weakness of ${n}?`, d: 'H', back: v => `Which study design has this weakness: ${v}?`, dBack: 'H' } }, `
a cohort study | groups people by exposure, then compares who gets sick | relative risk | slow, costly and poor for rare diseases
a case-control study | starts with sick and well people, then looks back at exposures | odds ratio | people may remember past exposures wrongly
a cross-sectional study | measures exposure and disease at one moment | prevalence ratio | cannot show which came first
an ecological study | compares whole groups, such as countries | correlation between group averages | what is true for a group may not be true for a person
a randomized controlled trial | assigns people by chance to a treatment or a comparison | risk or rate reduction | often unethical for harmful exposures
a case series | describes a few patients with the same condition | a description only | has no comparison group
a community trial | gives a program to whole towns and compares them | change in community rates | few groups, so chance differences matter`);
  k.terms(B, 'error or bias', `
selection bias | the people studied differ from the target population in a way that matters
recall bias | sick people remember exposures differently from healthy people
interviewer bias | the person asking questions pushes answers one way
confounding | a third factor linked to both exposure and disease twists the result
the healthy worker effect | employed people look healthier than the general population
loss to follow-up | people who drop out differ from those who stay
misclassification | people are placed in the wrong exposure or disease group
random error | chance differences that shrink with a larger sample
systematic error | a flaw in design that a larger sample does not fix
a type I error | deciding there is an effect when there is none
a type II error | missing an effect that is really there
the Hawthorne effect | people act differently because they know they are being watched
lead time bias | earlier detection makes survival look longer without delaying death
publication bias | studies with striking results are more likely to be printed
effect modification | the size of an effect truly differs between groups, such as by age
matching | choosing controls similar to cases on things such as age, to limit mixing of effects
blinding | keeping people from knowing who had which treatment
randomization | using chance to assign groups so other factors even out`);
  k.terms(H, 'criterion', `
strength | a large relative risk is harder to explain away
consistency | different studies in different places find the same thing
specificity | one exposure leads to one disease
temporality | the exposure comes before the disease
biological gradient | more exposure goes with more disease
plausibility | the link makes sense with known biology
coherence | the link does not conflict with what is known about the disease
experiment | removing the exposure lowers the disease
analogy | a similar cause is known to have a similar effect`, { about: "as one of Hill's criteria" });
  k.terms(O, 'step or tool', `
verifying the diagnosis | checking lab results and records to be sure what the illness is
a case definition | standard rules of person, place, time and symptoms for who counts
a line list | a table with one row per patient and columns for key facts
descriptive epidemiology | organizing cases by time, place and person
an epi curve | a bar graph of cases by when illness began
a spot map | dots showing where patients live, work or got sick
control measures | actions to stop spread, which can start before the source is proven
passive surveillance | health departments wait for doctors and labs to report
active surveillance | health staff contact clinics to look for cases
syndromic surveillance | watching symptoms or sales of medicine before lab results come in
sentinel surveillance | a chosen set of clinics reports in detail
a point source curve | a steep rise and slower fall within one incubation period
a continuous common source curve | a rise to a plateau while exposure goes on
a propagated curve | a series of growing peaks about one incubation period apart
an intermittent source curve | uneven peaks as exposure comes and goes`);
  k.table(P, { 'agent': { ask: n => `What kind of agent causes ${n}?`, d: 'E' }, 'main way it spreads': { ask: n => `How does ${n} mainly spread?`, back: v => `Which disease mainly spreads this way: ${v}?` } }, `
measles | virus | tiny airborne particles that hang in a room for up to two hours
cholera | bacterium | water contaminated with feces
malaria | protozoan | bites of Anopheles mosquitoes
Lyme disease | bacterium | bites of black-legged ticks
rabies | virus | saliva in the bite of an infected mammal
giardiasis | protozoan | swallowing cysts in stream or lake water
ringworm | fungus | skin contact with people, pets or damp floors
tetanus | bacterium | spores entering a deep wound
Legionnaires' disease | bacterium | breathing mist from cooling towers or showers
hepatitis B | virus | blood and other body fluids
West Nile fever | virus | bites of Culex mosquitoes
Creutzfeldt-Jakob disease | prion | mostly random, rarely through contaminated tissue
trichinosis | parasitic worm | undercooked pork or wild game
hantavirus pulmonary syndrome | virus | breathing dust with mouse droppings`);
  k.table(P, { 'typical source': { ask: n => `Which food or source is classic for ${n}?`, back: v => `Which foodborne germ is best known from ${v}?` }, 'time to symptoms': { ask: n => `How soon do symptoms of ${n} usually start?`, d: 'H' }, 'clue': { ask: n => `Which clue points to ${n}?`, back: v => `Which foodborne germ fits this clue: ${v}?` } }, `
Staphylococcus aureus | ham and cream pastries handled by people | 30 minutes to 8 hours | sudden vomiting from a toxin already in the food
Clostridium perfringens | large batches of meat or gravy kept warm | 6 to 24 hours | cramps and diarrhea, rarely with fever or vomiting
Salmonella | eggs and poultry | 6 hours to 6 days | fever with diarrhea and cramps
E. coli O157:H7 | undercooked ground beef and leafy greens | usually 3 to 4 days | bloody diarrhea and sometimes kidney failure
Campylobacter | undercooked chicken and raw milk | 2 to 5 days | often bloody diarrhea, rarely followed by Guillain-Barré syndrome
Listeria | soft cheese and deli meat | up to several weeks or more | danger to pregnancy, and growth in the refrigerator
norovirus | salads and shellfish on cruise ships and in schools | 12 to 48 hours | vomiting that spreads fast from person to person
Clostridium botulinum | badly canned vegetables | 12 to 72 hours or longer | drooping eyelids and paralysis moving down
hepatitis A | shellfish and food touched by a sick worker | 15 to 50 days | yellow skin about a month later
Vibrio parahaemolyticus | raw oysters | about 24 hours | watery diarrhea after seafood`);
  k.table(U, { 'level of prevention': { ask: n => `Which level of prevention is ${n}?`, d: 'M' } }, `
a measles vaccine | primary
fluoride in drinking water | primary
a mammogram | secondary
a blood pressure check at a pharmacy | secondary
a skin test for tuberculosis in contacts | secondary
rehabilitation after a stroke | tertiary
insulin and foot care for someone with diabetes | tertiary
teaching handwashing in schools | primary`);
  k.lines(U, `
E | Which level of prevention stops disease before it starts? | Primary | Secondary ; Tertiary ; Quaternary | Vaccines, seat belts and clean water are examples.
E | Which level finds disease early, before symptoms? | Secondary | Primary ; Tertiary ; None of them | Screening tests belong here.
E | Which level limits harm from a disease a person already has? | Tertiary | Primary ; Secondary ; Primordial | Rehabilitation and treatment to avoid complications belong here.
M | What is the difference between isolation and quarantine? | Isolation separates people who are sick. Quarantine separates people who were exposed but are not sick yet.
H | A screening test is used in a town where the disease is very rare. What happens to its positive predictive value? | It falls, so more of the positives are false | It rises, so fewer positives are false ; It stays the same ; It becomes equal to the sensitivity | Sensitivity and specificity do not change, but with few true cases most positives come from healthy people.`);
  k.terms(F, 'person', `
John Snow | mapped cholera deaths around the Broad Street pump in 1854
Ignaz Semmelweis | cut childbed fever by making doctors wash their hands
Edward Jenner | used cowpox in 1796 to protect against smallpox
Robert Koch | set rules for linking a germ to a disease and found the tuberculosis bacterium
Louis Pasteur | showed microbes cause spoilage and made a rabies vaccine
Florence Nightingale | used statistics and charts to improve army hospitals
John Graunt | analyzed London death records in the 1600s
William Farr | built England's system of vital statistics
Austin Bradford Hill | listed nine points for judging cause and studied smoking with Doll
Mary Mallon | a healthy cook who spread typhoid in New York
James Lind | tested citrus fruit on sailors with scurvy in 1747
Walter Reed | led work proving mosquitoes carry yellow fever
Joseph Goldberger | showed pellagra comes from poor diet, not a germ`);
  k.lines(O, `
M | Which axis of an epi curve shows time? | The horizontal axis | The vertical axis ; Both ; Neither | Cases go on the vertical axis, with no gaps between bars.
H | On a point source curve, how do you estimate when exposure happened? | Count back one minimum incubation period from the first case and one average period from the peak. The two dates should be close.
H | An epi curve's bars should be about how wide? | A quarter to a third of the incubation period | Exactly one incubation period ; One year ; Twice the incubation period | Wider bars hide the shape of the curve.
M | What is an outlier at the start of an epi curve often? | A baseline case, an early exposure or the source, such as a sick food handler.
E | Which agency leads disease control in the United States? | CDC | FDA ; NASA ; NOAA | The World Health Organization works worldwide.`);
  const food = ['potato salad', 'chicken', 'cream pie', 'egg salad', 'coleslaw', 'beef stew', 'rice', 'ice cream', 'shrimp', 'turkey'];
  const two = r => { const a = r.int(12, 60), b = r.int(8, 60), c = r.int(4, 30), d = r.int(20, 90); return a / (a + b) > c / (c + d) * 1.3 ? { a, b, c, d } : null; };
  k.calc(C, 'M', 18, r => { const t = two(r); if (!t) return null; const { a, b, c, d } = t, f = r.pick(food); const v = (a / (a + b)) / (c / (c + d)); return { q: `Of ${a + b} people who ate ${f}, ${a} got sick. Of ${c + d} who did not, ${c} got sick. Find the relative risk.`, a: v, w: [a * d / (b * c), 1 / v, a / c], x: `${a}/${a + b} ÷ ${c}/${c + d} = ${(a / (a + b)).toFixed(3)} ÷ ${(c / (c + d)).toFixed(3)}.` }; });
  k.calc(C, 'M', 18, r => { const t = two(r); if (!t) return null; const { a, b, c, d } = t; return { q: `In a case-control study, ${a} of ${a + c} cases and ${b} of ${b + d} controls had the exposure. Find the odds ratio.`, a: a * d / (b * c), w: [(a / (a + b)) / (c / (c + d)), b * c / (a * d), a * b / (c * d)], x: `ad ÷ bc = (${a} × ${d}) ÷ (${b} × ${c}).` }; });
  k.calc(C, 'E', 14, r => { const n = r.int(40, 400), s = r.int(6, n * 0.7 | 0); return { q: `${s} of the ${n} people at a ${r.pick(['picnic', 'wedding', 'camp', 'school lunch', 'reunion', 'banquet'])} became ill. What is the attack rate?`, a: 100 * s / n, u: '%', w: [100 * s / (n - s), 100 * (n - s) / n, 100 * n / s / 10], x: `${s} ÷ ${n} × 100.` }; });
  k.calc(C, 'H', 14, r => { const t = two(r); if (!t) return null; const { a, b, c, d } = t; const e = a / (a + b), u = c / (c + d); return { q: `The attack rate was ${(e * 100).toFixed(1)}% in the exposed and ${(u * 100).toFixed(1)}% in the unexposed. What percent of illness among the exposed is due to the exposure?`, a: 100 * (e - u) / e, u: '%', w: [100 * (e - u), 100 * u / e, 100 * (e - u) / u], x: `Attributable risk percent = (${(e * 100).toFixed(1)} − ${(u * 100).toFixed(1)}) ÷ ${(e * 100).toFixed(1)} × 100.` }; });
  k.calc(C, 'H', 16, r => { const tp = r.int(40, 95), fn = r.int(3, 25), fp = r.int(8, 90), tn = r.int(150, 900); const w = r.pick([['sensitivity', tp / (tp + fn), 'TP ÷ (TP + FN)'], ['specificity', tn / (tn + fp), 'TN ÷ (TN + FP)'], ['positive predictive value', tp / (tp + fp), 'TP ÷ (TP + FP)'], ['negative predictive value', tn / (tn + fn), 'TN ÷ (TN + FN)']]); return { q: `A screening test gives ${tp} true positives, ${fp} false positives, ${fn} false negatives and ${tn} true negatives. Find the ${w[0]}.`, a: 100 * w[1], u: '%', w: [tp / (tp + fn), tn / (tn + fp), tp / (tp + fp), tn / (tn + fn)].map(v => 100 * v), x: `${w[2]}.` }; });
  k.calc(C, 'M', 14, r => { const p = r.pick([5000, 12000, 20000, 48000, 80000, 150000, 250000]), n = r.int(8, 90); const v = n / p * 100000; return { q: `A town of ${p.toLocaleString('en-US')} people had ${n} new cases this year. What is the incidence per 100,000?`, a: v, w: [n / p * 1000, n / p * 10000, p / n], x: `${n} ÷ ${p.toLocaleString('en-US')} × 100,000.` }; });
  k.calc(C, 'M', 12, r => { const d = r.int(3, 40), c = d * r.int(3, 30) + r.int(0, 9); return { q: `An outbreak had ${c} cases and ${d} deaths. Find the case fatality rate.`, a: 100 * d / c, u: '%', w: [100 * d / (c - d), 100 * d / (c + d), 1000 * d / c], x: `${d} ÷ ${c} × 100.` }; });
  k.calc(C, 'H', 12, r => { const e = r.step(0.05, 0.3, 0.01), t = +(e * r.step(0.3, 0.8, 0.1)).toFixed(3); return { q: `${(e * 100).toFixed(0)}% of an untreated group and ${(t * 100).toFixed(1)}% of a treated group get the disease. How many people must be treated to prevent one case?`, a: `${Math.ceil(1 / (e - t) - 1e-9)}`, w: [`${Math.ceil(1 / e)}`, `${Math.ceil(e / t)}`, `${Math.ceil(1 / t)}`, `${Math.ceil(2 / (e - t))}`], x: `1 ÷ (${e.toFixed(2)} − ${t.toFixed(3)}), rounded up.` }; });
  k.calc(C, 'M', 12, r => { const u = r.step(20, 80, 5), v = r.step(1, 15, 1); return { q: `In an outbreak, ${u}% of unvaccinated and ${v}% of vaccinated people got sick. What was the vaccine efficacy?`, a: 100 * (u - v) / u, u: '%', w: [u - v, 100 * v / u, 100 - v], x: `(${u} − ${v}) ÷ ${u} × 100.` }; });
  k.calc(C, 'H', 10, r => { const n = r.int(3, 8), i = Array.from({ length: n }, () => r.int(1, 10)); const s = i.reduce((a, b) => a + b, 0), c = r.int(2, Math.min(9, s)); return { q: `${n} people in a study were watched for ${i.join(', ')} years. ${c} new cases appeared. What is the incidence rate per 100 person-years?`, a: 100 * c / s, w: [100 * c / n, c / s, 100 * s / c / 10], x: `${c} ÷ ${s} person-years × 100.` }; });
};
