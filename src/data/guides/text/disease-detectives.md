---
focus: Epidemiology: surveillance, outbreak investigation, study design and prevention
team: Up to 2 students
time: About 50 minutes
bring: One 8.5 × 11 in sheet of notes per team, both sides; up to 2 Class II (scientific) calculators
score: Points for correct, well-explained answers. High score wins
official: https://www.soinc.org/disease-detectives-c
wiki: https://scioly.org/wiki/Disease_Detectives
scioly: https://www.scio.ly/guides/disease-detectives
---
## How the event works {#overview}
Disease Detectives is about **epidemiology**, the study of how health problems spread through groups of people and how to stop them. A test usually gives you one or more made-up outbreaks and asks you to work them like a health department: define the cases, draw the curve, do the math, name the study, and recommend what to do.

The 2027 rules split the test into three areas of about equal weight: background and surveillance, outbreak investigation, and patterns, control and prevention.

Marks go to people who use the right word and show their work. "Relative risk of 3.75, so people who ate the salad were 3.75 times as likely to get sick" beats "the salad made people sick."

## Core vocabulary {#basic-epi}
| Term | Meaning |
|---|---|
| Endemic | Always present at a usual level in an area |
| Cluster | A group of cases close in time and place, which may or may not be more than expected |
| Outbreak | More cases than expected in a limited area |
| Epidemic | More cases than expected over a larger area |
| Pandemic | An epidemic across many countries |
| Incidence | New cases in a period |
| Prevalence | All cases, old and new, at one time |
| Vector | A living carrier, such as a mosquito or tick |
| Fomite | An object that carries germs, such as a doorknob |
| Reservoir | Where a germ normally lives and multiplies |
| Zoonosis | A disease passed from animals to people |
| Incubation period | Exposure to first symptoms |
| Latent period | Exposure to being able to infect others |
| Index case | The first case found |
| Virulence | How severe the disease is |
| Asymptomatic carrier | Infected and able to spread it without feeling ill |

Epidemiologists look for patterns by **person, place and time**. The word "epidemiology" is built from Greek for "study of what is upon the people." John Snow is the classic example. In London in 1854 he mapped cholera deaths, traced them to the Broad Street water pump and had its handle removed.

!dia chain | The chain of infection. Break any link and the disease stops spreading.

**The epidemiologic triad** is agent, host and environment. For chronic disease, use the web of causation, because many causes add up.

| Agent | Example diseases | Treated with |
|---|---|---|
| Bacteria | Salmonellosis, cholera, tuberculosis, strep throat | Antibiotics |
| Virus | Influenza, measles, norovirus, COVID-19 | Antivirals for some; vaccines to prevent |
| Fungus | Ringworm, histoplasmosis | Antifungals |
| Protist | Malaria, giardiasis | Antiparasitics |
| Worm (helminth) | Hookworm, tapeworm | Antiparasitics |
| Prion | Creutzfeldt-Jakob disease | No cure |

## Steps of an outbreak investigation {#investigation}
The CDC teaches this order. Real teams do several steps at once, and control measures should start as soon as there is a likely source.

1. Prepare for field work.
2. Establish that there is an outbreak. Compare with the usual number of cases.
3. Verify the diagnosis with records and lab tests.
4. Construct a working case definition.
5. Find cases systematically and record them in a line list.
6. Perform descriptive epidemiology (person, place, time).
7. Develop hypotheses.
8. Evaluate the hypotheses with a study.
9. Reconsider and refine the hypotheses as needed.
10. Compare with laboratory and environmental studies.
11. Implement control and prevention measures.
12. Start or keep up surveillance.
13. Communicate the findings.

**Case definition.** Write four parts: clinical signs, person, place and time. For example: "Vomiting or diarrhea in a person who attended the Lakeview School picnic on May 4, starting between May 4 and May 7." Do not include the cause you suspect, or you will only find cases that agree with you.

| Level | Usual meaning |
|---|---|
| Confirmed | Lab test positive |
| Probable | Typical symptoms plus a link to the outbreak, no lab result |
| Possible (suspect) | Some of the symptoms |

A **line list** is a table with one row per patient and one column per fact. A **spot map** shows where cases live or got sick.

## Epidemic curves {#epi-curves}
An epi curve is a histogram of cases by onset time. Bars touch each other. Choose a time unit of about one eighth to one third of the incubation period.

!dia epicurves | Three common shapes. The shape tells you how people were exposed.

| Shape | Exposure | Example |
|---|---|---|
| Point source | Everyone exposed at about the same time; steep rise, slower fall, within one incubation period | Bad food at a wedding |
| Continuous common source | Exposure goes on; long plateau | Polluted well |
| Intermittent common source | Exposure comes and goes; irregular peaks | Contaminated product sold now and then |
| Propagated | Person to person; peaks get taller, about one incubation period apart | Measles in a school |

An early case can be the source, and a late one can be a secondary case or a long incubation. Such cases are called outliers and they are worth investigating.

? The incubation period of a germ is 12 to 36 hours. A point-source outbreak starts with the first case at 6 a.m. Tuesday and ends with the last at 6 a.m. Wednesday. When was the exposure?
Count back the shortest incubation from the first case: 6 a.m. Tuesday minus 12 hours is 6 p.m. Monday.
Count back the longest incubation from the last case: 6 a.m. Wednesday minus 36 hours is 6 p.m. Monday.
Both point to Monday evening, so ask about Monday's dinner.

## Study designs {#study-designs}
| Study | How it works | Measure | Good for | Weak point |
|---|---|---|---|---|
| Ecologic | Compares whole groups | Correlation | Quick ideas | Cannot say who in the group was exposed |
| Cross-sectional | Exposure and disease at the same moment | Prevalence | Surveys | Cannot tell which came first |
| Case-control | Starts with sick and well people, looks back | Odds ratio | Rare diseases, long delays | Recall bias, choosing controls |
| Cohort | Starts with exposed and unexposed, follows them | Relative risk | Rare exposures, outbreaks in a known group | Slow and costly if done forward |
| Randomized trial | Researchers assign the exposure | Relative risk, efficacy | Strongest evidence for cause | Cost and ethics |

A **retrospective cohort** is the usual choice for a picnic or wedding, because you have the guest list and can compute attack rates for everyone.

> mistake: Case-control or cohort? Look at how people were picked. Chosen because they were **sick or well**: case-control. Chosen because they were **exposed or not**: cohort.

**What can go wrong**

- Selection bias: the people studied are not like the people you care about.
- Recall bias: sick people remember exposures better.
- Observer or interviewer bias: the way a question is asked changes the answer.
- Confounding: a third factor is tied to both exposure and disease. Coffee looks linked to lung cancer because more coffee drinkers smoked.
- Random error: small samples swing by chance.

## The math {#calculations}
!dia twobytwo | The 2 × 2 table. Put disease across the top and exposure down the side, every time.

$ Attack rate = ill ÷ total exposed × 100% | Compute it for people who ate a food and people who did not
$ Relative risk = [a/(a + b)] ÷ [c/(c + d)] | For cohort studies
$ Odds ratio = ad ÷ bc | For case-control studies
$ Attributable risk = [a/(a + b)] − [c/(c + d)] | Extra risk among the exposed

? At a picnic, 60 people ate potato salad and 45 got sick. 40 did not eat it and 8 got sick. How strong is the link?
Attack rate if they ate it = 45/60 = 75%. If not = 8/40 = 20%.
Relative risk = 75 ÷ 20 = 3.75.
Attributable risk = 75 − 20 = 55 percentage points.
People who ate the salad were 3.75 times as likely to become ill as those who did not.

? A case-control study finds that 24 of 30 cases and 9 of 30 controls drank from a well. What is the odds ratio?
a = 24, b = 9, c = 6, d = 21.
Odds ratio = (24 × 21) ÷ (9 × 6) = 504 ÷ 54 = 9.3.
The odds of having drunk well water were 9.3 times higher among cases.

| Value | Meaning |
|---|---|
| Greater than 1 | Exposure linked to more disease |
| Equal to 1 | No link |
| Less than 1 | Exposure linked to less disease (protective) |

If a 95% confidence interval includes 1, the result is not statistically significant. A p-value under 0.05 is the usual cut-off.

**Rates**

$ Incidence rate = new cases ÷ population at risk × 10^n^ | Use a multiplier such as per 1,000 or per 100,000
$ Prevalence = all current cases ÷ population × 10^n^ | Prevalence ≈ incidence × average duration, when things are steady
$ Case fatality = deaths from the disease ÷ people with it × 100%
$ Secondary attack rate = new cases among contacts ÷ (contacts − those already sick) × 100%

**Screening tests**

| | Sick | Well |
|---|---|---|
| Test positive | True positive (TP) | False positive (FP) |
| Test negative | False negative (FN) | True negative (TN) |

$ Sensitivity = TP ÷ (TP + FN) | Share of sick people the test catches
$ Specificity = TN ÷ (TN + FP) | Share of well people the test clears
$ PPV = TP ÷ (TP + FP) and NPV = TN ÷ (TN + FN) | These change with how common the disease is

? In a town of 1,000, 100 have a disease. A test is positive in 90 of them and in 45 healthy people. Find sensitivity, specificity and PPV.
Sensitivity = 90/100 = 90%.
Healthy people = 900, and 900 − 45 = 855 test negative. Specificity = 855/900 = 95%.
PPV = 90 ÷ (90 + 45) = 66.7%. One positive in three is false, even with a good test.

**Vaccines and spread**

$ Vaccine efficacy = (ARU − ARV) ÷ ARU × 100% | ARU and ARV are attack rates in unvaccinated and vaccinated people
$ Herd immunity threshold = 1 − 1/R~0~ | R~0~ is how many people one case infects when nobody is immune

? 8% of unvaccinated and 1% of vaccinated students caught an illness with R~0~ = 4. Find the efficacy and the share who must be immune.
Efficacy = (8 − 1) ÷ 8 = 87.5%.
Threshold = 1 − 1/4 = 75% immune.
Since the vaccine is 87.5% effective, about 75 ÷ 0.875 = 86% need the vaccine.

## Deciding if it is a cause {#causation}
A link is not proof. The **Bradford Hill** considerations help you judge:

- Strength: a large relative risk
- Consistency: other studies agree
- Temporality: the exposure came first. This one is required.
- Dose-response: more exposure, more disease
- Plausibility: there is a sensible mechanism
- Coherence: fits what is already known
- Experiment: removing the exposure lowers disease
- Specificity and analogy: weaker clues

**Koch's postulates** tie a germ to a disease: find it in every case, grow it in pure culture, cause the disease with it in a healthy host, and recover the same germ.

## Surveillance and prevention {#prevention}
**Surveillance** is the ongoing collection, analysis and use of health data. *Passive*: doctors and labs send in reports. *Active*: the health department calls and looks. *Sentinel*: a few chosen sites report in detail. *Syndromic*: watches symptoms, such as emergency visits for fever, before diagnoses arrive.

| Level of prevention | Goal | Example |
|---|---|---|
| Primary | Stop disease before it starts | Vaccines, clean water, seat belts |
| Secondary | Find it early | Blood pressure checks, mammograms |
| Tertiary | Limit damage | Rehab after a stroke, insulin |

**Quarantine** separates people who were exposed but are not sick. **Isolation** separates people who are sick. Good recommendations match the link in the chain: cook meat fully (agent), cover coughs (exit), wash hands (transmission), vaccinate (host).

## Foodborne and waterborne clues {#foodborne}
Match incubation time and symptoms to narrow the germ. These are typical ranges.

| Agent | Usual onset | Common source | Clue |
|---|---|---|---|
| *Staphylococcus aureus* toxin | 30 minutes to 8 hours | Food handled then left warm: ham, salads, cream | Sudden vomiting |
| *Bacillus cereus* | 30 minutes to 6 hours (vomiting) or 6 to 15 hours (diarrhea) | Rice left out; sauces | Two forms |
| *Clostridium perfringens* | 6 to 24 hours | Big pots of meat or gravy | Diarrhea and cramps, no fever |
| *Salmonella* | 6 hours to 6 days | Eggs, poultry, reptiles | Fever, diarrhea |
| Norovirus | 12 to 48 hours | Sick food workers, shellfish, cruise ships | Vomiting, spreads fast |
| *Campylobacter* | 2 to 5 days | Undercooked poultry, raw milk | Diarrhea, often bloody |
| *E. coli* O157:H7 | 3 to 4 days | Ground beef, leafy greens, raw milk | Bloody diarrhea, kidney failure (HUS) |
| Hepatitis A | 15 to 50 days | Shellfish, produce, infected workers | Jaundice |
| *Listeria* | Days to weeks (up to 10) | Soft cheese, deli meat | Dangerous in pregnancy |
| *Clostridium botulinum* | 12 to 72 hours | Home-canned food | Paralysis moving downward |
| *Vibrio cholerae* | Hours to 5 days | Contaminated water | Rice-water stool |

> tip: Vomiting within a few hours means a toxin already in the food. Fever and diarrhea a day or more later mean an infection growing in the gut.

## Natural history and the spectrum of disease {#natural-history}
**Natural history** is how a disease runs in one person if nobody treats it.

| Stage | What is happening | Prevention that fits |
|---|---|---|
| Susceptible | Exposed or at risk, not yet ill | **Primary**: vaccines, clean water, seat belts |
| Subclinical | Changes have started, no symptoms. Called **incubation** for infections and **latency** for chronic disease | **Secondary**: screening, early treatment |
| Clinical | Symptoms appear | Treatment |
| Recovery, disability or death | The outcome | **Tertiary**: rehabilitation, preventing complications |

The **spectrum of disease** runs from no symptoms to death. Surveillance usually sees only the severe end, like the tip of an iceberg. People with no symptoms can still be **carriers** who infect others.

$ Infectivity = infected ÷ exposed; pathogenicity = ill ÷ infected; virulence = severe or fatal ÷ ill

? Of 200 people exposed, 80 are infected, 60 of those get ill and 3 become severely ill. Find all three.
Infectivity = 80 ÷ 200 = 40%.
Pathogenicity = 60 ÷ 80 = 75%.
Virulence = 3 ÷ 60 = 5%.

**Judging a surveillance system.** The usual attributes are simplicity, flexibility, data quality, acceptability, sensitivity, predictive value positive, representativeness, timeliness and stability. Questions often ask what you give up. A broader case definition raises sensitivity and lowers predictive value positive.

| Person | Known for |
|---|---|
| John Graunt | Counted deaths in London, 1662 |
| Ignaz Semmelweis | Hand washing cut deaths in a maternity ward, 1847 |
| John Snow | Cholera map and the Broad Street pump, 1854 |
| Florence Nightingale | Used charts to change army hospitals |
| Doll and Hill | Linked smoking to lung cancer, 1950s |

## Facts for your notesheet {#notesheet}
- The 13 steps in order, plus one sentence on each
- A blank 2 × 2 table with every formula beside it
- Epi curve shapes with a sketch
- Foodborne agent table: onset, source, clue
- Study designs: how people are chosen, measure, strength, weakness
- Relative risk for cohort, odds ratio for case-control
- Quarantine: exposed. Isolation: sick
- Mode, median and mean: use the median incubation when a few values are extreme

## Test-day tips {#test-day}
- State the formula, put in numbers, then write one sentence that says what the answer means.
- Give units and a multiplier with every rate.
- If a question asks for recommendations, name who should act, what they should do and which link it breaks.
- Label both axes and the title when you draw a curve. Graders look for it.

## Videos and links {#resources}
!vid 2TQDrnOSX7I | Disease Detectives: last minute tips | Science Olympiad TV | A quick review of what earns points.
!vid Wu7LszA9an8 | How Disease Detectives run outbreak investigations | Science Olympiad TV | The outbreak steps, explained with real work.

!link https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html | CDC Principles of Epidemiology | The free CDC course that most tests are built on. Lessons 1, 3, 4 and 6 matter most.
!link https://www.cdc.gov/field-epi-manual/ | CDC Field Epidemiology Manual | How real teams run an investigation.
!link https://www.cdc.gov/mmwr/ | MMWR | Weekly reports on real outbreaks. Good practice for reading data.
