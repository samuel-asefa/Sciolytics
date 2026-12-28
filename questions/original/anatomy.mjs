export default k => {
  const R = 'Respiratory System', D = 'Digestive System', I = 'Immune System';
  k.terms(R, 'structure or cell', `
nasal conchae | curved shelves of bone in the nose that stir incoming air so it is warmed, moistened and filtered
the epiglottis | leaf-shaped elastic cartilage that folds over the larynx opening during swallowing
the glottis | the vocal folds together with the opening between them
the thyroid cartilage | the largest cartilage of the larynx, which forms the Adam's apple
the cricoid cartilage | the only complete ring of cartilage in the airway, just below the voice box
the trachea | a tube held open by C-shaped rings of hyaline cartilage, with a soft back wall against the esophagus
the carina | the ridge where the windpipe splits in two, with a very sensitive cough reflex
the right main bronchus | the wider, shorter and steeper main branch, where inhaled objects usually lodge
terminal bronchioles | the last part of the conducting zone, with no gas exchange
respiratory bronchioles | the first airways with alveoli budding from their walls
type I pneumocytes | very thin flat cells that cover about 95% of the alveolar surface and let gas pass
type II pneumocytes | rounded cells that make surfactant and can replace damaged neighbors
alveolar macrophages | dust cells that wander the air sacs and swallow particles and microbes
goblet cells | cells of the airway lining that secrete mucus
the visceral pleura | the membrane stuck directly to the lung surface
the parietal pleura | the membrane that lines the chest wall and the top of the diaphragm
the diaphragm | the dome-shaped muscle that flattens to do most of the work of quiet breathing in
the external intercostals | rib muscles that lift the rib cage up and out during inhalation`);
  k.terms(R, 'term', `
tidal volume | the air moved in or out in one normal quiet breath, about 500 mL
inspiratory reserve volume | the extra air that can be forced in after a normal breath in
expiratory reserve volume | the extra air that can be pushed out after a normal breath out
residual volume | the air left in the lungs after the hardest possible breath out, about 1,200 mL
vital capacity | the most air that can be breathed out after the deepest breath in
functional residual capacity | the air left in the lungs after a normal quiet breath out
total lung capacity | all the air the lungs hold after the deepest breath in
anatomical dead space | the roughly 150 mL of each breath that stays in the conducting airways
surfactant | a mix of lipids and proteins that lowers surface tension so alveoli do not collapse
lung compliance | how easily the lungs stretch for a given change in pressure
the Bohr effect | more carbon dioxide or acid makes hemoglobin let go of oxygen more easily
the Haldane effect | blood with less oxygen on its hemoglobin can carry more carbon dioxide
the chloride shift | chloride enters red blood cells as bicarbonate leaves, keeping charge balanced
carbonic anhydrase | the red blood cell enzyme that turns carbon dioxide and water into carbonic acid
the Hering-Breuer reflex | stretch receptors in the lungs that stop a breath in before it goes too far
Boyle's law in breathing | when the chest gets bigger its pressure falls, so air flows in`);
  k.terms(R, 'disorder', `
asthma | airways that overreact, tighten and swell, with attacks that can be reversed
emphysema | walls between alveoli break down, so surface area and elastic recoil are lost
chronic bronchitis | a cough with mucus for at least three months in two years in a row
cystic fibrosis | a faulty CFTR chloride channel that makes mucus thick and sticky
pneumonia | infection that fills alveoli with fluid and pus
tuberculosis | a bacterial infection that the body walls off in lung nodules called granulomas
pneumothorax | air gets into the pleural space and a lung collapses
pulmonary embolism | a clot that travels to the lung and blocks an artery there
sleep apnea | breathing stops again and again at night, often because the throat closes
pulmonary fibrosis | scar tissue stiffens the lungs, so they are hard to fill
infant respiratory distress syndrome | premature babies lack surfactant and their alveoli collapse
carbon monoxide poisoning | a gas binds hemoglobin over 200 times more tightly than oxygen does`);
  k.lines(R, `
E | How many lobes do the right and left lungs have? | Right 3, left 2 | Right 2, left 3 ; Right 3, left 3 ; Right 2, left 2 | The left lung has two lobes and a notch that leaves room for the heart.
M | Which nerve drives the diaphragm? | Phrenic nerve | Vagus nerve ; Intercostal nerve ; Glossopharyngeal nerve | It starts from C3, C4 and C5 in the neck.
M | How is most carbon dioxide carried in blood? | As bicarbonate ions | Dissolved in plasma ; Bound to hemoglobin ; Bound to albumin | About 70% travels as bicarbonate, 20 to 23% on hemoglobin and 7 to 10% dissolved.
M | Which gas level normally controls breathing rate the most? | Carbon dioxide | Oxygen ; Nitrogen ; Carbon monoxide | Central chemoreceptors sense the pH change that carbon dioxide causes in brain fluid.
H | A shift of the oxygen-hemoglobin curve to the right means what? | Hemoglobin gives up oxygen more easily | Hemoglobin holds oxygen more tightly ; Blood carries no carbon dioxide ; Total hemoglobin has risen | Heat, acid, carbon dioxide and 2,3-BPG all shift it right.
H | Which change shifts the oxygen-hemoglobin curve to the left? | A lower temperature | A higher temperature ; A lower pH ; More 2,3-BPG | Cold, high pH and low 2,3-BPG raise hemoglobin's hold on oxygen.
H | FEV1/FVC is 0.55. Which kind of disease does this suggest? | Obstructive | Restrictive ; Neither, this is normal ; Only a heart problem | Below about 0.70 means air leaves too slowly. Restrictive disease keeps the ratio normal or high.
M | What does a spirometer fail to measure directly? | Residual volume | Tidal volume ; Vital capacity ; Inspiratory reserve volume | That air never leaves the lungs, so another method such as helium dilution is needed.
H | Why is quiet breathing out called passive? | The diaphragm relaxes and elastic lungs recoil, so no muscle has to contract.
H | Explain why breathing pure oxygen helps little when blood flow skips part of the lung completely. | Blood that never passes a ventilated alveolus cannot pick up the oxygen, and the rest of the hemoglobin is already nearly full.
M | Where are the main breathing rhythm centers? | Medulla oblongata | Cerebellum ; Hypothalamus ; Thalamus | The pons then smooths the rhythm.
E | Which part of the pharynx carries only air? | Nasopharynx | Oropharynx ; Laryngopharynx ; Esophagus | The other two parts carry food and air.
H | Hyperventilating does what to blood pH, and why? | It raises pH, because carbon dioxide leaves faster than the body makes it. This is respiratory alkalosis.
H | At high altitude, name two changes the body makes over days to weeks. | More erythropoietin, so more red blood cells, and more 2,3-BPG, so hemoglobin releases oxygen more easily. Deeper breathing also continues.`);
  k.calc(R, 'E', 14, r => { const tv = r.step(350, 700, 10), rr = r.int(10, 22); return { q: `Tidal volume is ${tv} mL and the breathing rate is ${rr} breaths per minute. Find the minute ventilation in L/min.`, a: tv * rr / 1000, u: 'L/min', w: [(tv - 150) * rr / 1000, tv / rr, tv * rr / 100], x: `${tv} mL × ${rr} = ${tv * rr} mL per minute, or ${(tv * rr / 1000).toFixed(2)} L/min.` }; });
  k.calc(R, 'M', 14, r => { const tv = r.step(400, 800, 10), ds = r.step(120, 180, 10), rr = r.int(10, 24); return { q: `Tidal volume is ${tv} mL, dead space is ${ds} mL and the rate is ${rr} breaths per minute. Find the alveolar ventilation.`, a: (tv - ds) * rr / 1000, u: 'L/min', w: [tv * rr / 1000, (tv + ds) * rr / 1000, ds * rr / 1000], x: `(${tv} − ${ds}) × ${rr} = ${(tv - ds) * rr} mL/min. Dead space air never reaches the alveoli.` }; });
  k.calc(R, 'M', 16, r => { const tv = r.step(400, 600, 50), irv = r.step(2000, 3300, 100), erv = r.step(700, 1300, 100), rv = r.step(1000, 1400, 100); const o = r.pick([['vital capacity', irv + tv + erv, 'IRV + TV + ERV'], ['inspiratory capacity', irv + tv, 'IRV + TV'], ['functional residual capacity', erv + rv, 'ERV + RV'], ['total lung capacity', irv + tv + erv + rv, 'IRV + TV + ERV + RV']]); return { q: `TV = ${tv} mL, IRV = ${irv} mL, ERV = ${erv} mL and RV = ${rv} mL. Find the ${o[0]}.`, a: `${o[1].toLocaleString('en-US')} mL`, w: [irv + tv + erv, irv + tv, erv + rv, irv + tv + erv + rv, irv + erv, tv + erv].map(v => `${v.toLocaleString('en-US')} mL`), x: `${o[2]} = ${o[1].toLocaleString('en-US')} mL.` }; });
  k.calc(R, 'M', 12, r => { const p = r.step(500, 760, 10); return { q: `Dry air is 20.9% oxygen. What is the partial pressure of oxygen when the air pressure is ${p} mmHg?`, a: 0.209 * p, u: 'mmHg', w: [0.209 * (p - 47), 0.791 * p, p / 0.209], x: `0.209 × ${p} = ${(0.209 * p).toFixed(0)} mmHg.` }; });
  k.calc(R, 'H', 16, r => { const pb = r.step(520, 760, 20), f = r.pick([0.21, 0.21, 0.28, 0.4]), co = r.step(28, 60, 2); const v = f * (pb - 47) - co / 0.8; return v < 25 ? null : { q: `Use the alveolar gas equation with FiO₂ = ${f}, barometric pressure ${pb} mmHg, water vapor 47 mmHg, PaCO₂ = ${co} mmHg and R = 0.8. Find the alveolar PO₂.`, a: `${v.toFixed(0)} mmHg`, w: [f * pb - co / 0.8, f * (pb - 47) - co, f * (pb - 47), f * (pb - 47) - co * 0.8].map(z => `${z.toFixed(0)} mmHg`), x: `${f} × (${pb} − 47) − ${co}/0.8 = ${(f * (pb - 47)).toFixed(0)} − ${(co / 0.8).toFixed(0)} = ${v.toFixed(0)} mmHg.` }; });
  k.calc(R, 'H', 12, r => { const fvc = r.step(2.8, 5.6, 0.1), rat = r.step(0.45, 0.9, 0.01), fev = +(fvc * rat).toFixed(1); const q = fev / fvc; if (Math.abs(q - 0.7) < 0.03) return null; const o = q < 0.7; return { q: `FEV1 is ${fev} L and FVC is ${fvc} L. Give the ratio as a percentage and say whether it points to obstructive disease.`, a: `${(q * 100).toFixed(0)}%, ${o ? 'obstructive' : 'not obstructive'}`, w: [`${(q * 100).toFixed(0)}%, ${o ? 'not obstructive' : 'obstructive'}`, `${(100 / q).toFixed(0)}%, not obstructive`, `${(100 - q * 100).toFixed(0)}%, ${o ? 'not obstructive' : 'obstructive'}`], x: `${fev} ÷ ${fvc} = ${(q * 100).toFixed(0)}%. Under about 70% suggests obstruction.` }; });

  k.table(D, { 'made by': { ask: n => `Where is ${n} made?`, back: v => `Which of these is made by: ${v}?`, dBack: 'M' }, 'job': { ask: n => `What does ${n} do?`, back: v => `Which substance does this job: ${v}?` } }, `
salivary amylase | salivary glands | starts breaking down starch in the mouth
lingual lipase | glands in the tongue | starts on fats, working best in stomach acid
pepsinogen | chief cells of the stomach | becomes pepsin, which cuts proteins
hydrochloric acid | parietal cells of the stomach | kills microbes, unfolds proteins and activates pepsin
intrinsic factor | parietal cells of the stomach | lets the ileum absorb vitamin B12
trypsin | the pancreas, as inactive trypsinogen | cuts proteins and switches on other pancreatic enzymes
enteropeptidase | the duodenal brush border | turns trypsinogen into trypsin
lactase | brush border cells of the small intestine | splits milk sugar into glucose and galactose
bile | the liver | breaks fat into small droplets without being an enzyme
gastrin | G cells in the stomach | raises stomach acid and movement
secretin | S cells in the duodenum | makes the pancreas release bicarbonate
cholecystokinin (CCK) | I cells in the duodenum | squeezes the gallbladder and calls for pancreatic enzymes
ghrelin | the empty stomach's lining | makes you feel hungry
leptin | fat tissue | tells the brain there is enough stored energy
somatostatin | D cells | slows down nearly all digestive activity`);
  k.terms(D, 'structure', `
the lower esophageal sphincter | the ring of muscle that keeps stomach acid out of the food pipe
the pyloric sphincter | the valve that lets chyme into the duodenum a little at a time
rugae | folds that let the stomach stretch as it fills
the duodenum | the first 25 cm of small intestine, where bile and pancreatic juice arrive
the jejunum | the middle part of the small intestine, where most nutrients are absorbed
the ileum | the last part of the small intestine, which takes up vitamin B12 and bile salts
villi | finger-like folds of the small intestine lining, each with capillaries and a lacteal
microvilli | tiny projections on single cells that form the brush border
lacteals | lymph vessels in the gut that carry off absorbed fat as chylomicrons
Peyer's patches | clusters of lymphoid tissue in the wall of the ileum
the cecum | the pouch at the start of the large intestine, with the appendix attached
haustra | the pouches that give the colon its segmented look
the hepatic portal vein | carries nutrient-rich blood from the gut to the liver
Kupffer cells | macrophages that live in the liver and clear old red blood cells and bacteria
the ampulla of Vater | where the common bile duct and pancreatic duct join before entering the duodenum
the myenteric plexus | the nerve network between muscle layers that controls gut movement
the submucosal plexus | the nerve network that controls gut secretions and local blood flow`);
  k.terms(D, 'disorder', `
GERD | stomach acid keeps flowing back and irritates the esophagus
a peptic ulcer | an open sore, most often from Helicobacter pylori or painkillers such as ibuprofen
celiac disease | an immune reaction to gluten that flattens villi
Crohn's disease | patchy inflammation through the full wall, anywhere from mouth to anus
ulcerative colitis | continuous inflammation of the inner lining of the colon and rectum only
lactose intolerance | too little of the enzyme that splits milk sugar, so bacteria ferment it
cirrhosis | long-term damage that replaces liver tissue with scars
gallstones | hardened cholesterol or bilirubin that can block bile flow
diverticulitis | small pouches in the colon wall become inflamed or infected
appendicitis | a blocked and infected pouch, with pain that moves to the lower right belly
pancreatitis | digestive enzymes switch on too early and damage the gland that makes them
hepatitis | inflammation of the liver, often from a virus`);
  k.lines(D, `
E | What is the wave-like squeezing that moves food along the gut? | Peristalsis | Segmentation ; Emulsification ; Absorption | Segmentation mixes food back and forth instead.
M | List the four layers of the gut wall from the inside out. | Mucosa, submucosa, muscularis externa, serosa | Serosa, submucosa, mucosa, muscularis externa ; Submucosa, mucosa, serosa, muscularis externa ; Mucosa, muscularis externa, submucosa, serosa | The mucosa touches the food.
H | Which layer does the stomach have that the rest of the tract does not? | An inner oblique muscle layer | A second serosa ; An outer circular layer ; A cartilage layer | It adds the twisting churn that makes chyme.
M | Which vitamins are absorbed along with fat? | A, D, E and K | B and C ; B12 and folate ; C, D and K | These four dissolve in fat, so they travel in micelles.
H | How do glucose and fructose cross into an intestinal cell? | Glucose by SGLT1 with sodium, fructose by GLUT5 | Both by simple diffusion ; Glucose by GLUT5, fructose by SGLT1 ; Both by SGLT1 | Both then leave on the blood side through GLUT2.
H | A patient has had the ileum removed. Which vitamin must be given by injection, and why? | Vitamin B12, because the ileum is the only place that absorbs it bound to intrinsic factor.
M | Where does most water absorption happen? | Small intestine | Large intestine ; Stomach ; Esophagus | The small intestine takes back most of it. The colon absorbs much of what is left.
H | Trace a fat molecule from the duodenum to the blood. | Bile emulsifies it, pancreatic lipase splits it, micelles carry the products to the cell, the cell rebuilds triglycerides and packs them in chylomicrons, and these enter lacteals, then the thoracic duct, then the blood.
M | Name the three phases of stomach control. | Cephalic, gastric and intestinal.
E | Which organ stores bile? | Gallbladder | Liver ; Pancreas ; Spleen | The liver makes it and the gallbladder concentrates it.
M | What pigment gives stool its brown color? | Stercobilin | Bilirubin ; Urobilin ; Melanin | Gut bacteria make it from bilirubin.`);
  k.calc(D, 'E', 14, r => { const c = r.int(10, 60), p = r.int(4, 35), f = r.int(3, 28); return { q: `A meal has ${c} g of carbohydrate, ${p} g of protein and ${f} g of fat. How many Calories is that?`, a: `${4 * c + 4 * p + 9 * f} Cal`, w: [`${4 * (c + p + f)} Cal`, `${9 * c + 4 * p + 4 * f} Cal`, `${4 * c + 9 * p + 9 * f} Cal`], x: `4 × ${c} + 4 × ${p} + 9 × ${f} = ${4 * c + 4 * p + 9 * f}.` }; });
  k.calc(D, 'H', 10, r => { const f = r.int(8, 30), c = r.int(20, 70), p = r.int(5, 30); const t = 9 * f + 4 * c + 4 * p; return { q: `A food has ${f} g of fat, ${c} g of carbohydrate and ${p} g of protein. What percent of its Calories come from fat?`, a: 900 * f / t, u: '%', w: [100 * f / (f + c + p), 400 * f / t, 400 * c / t], x: `Fat gives ${9 * f} of ${t} Calories.` }; });
  k.calc(D, 'M', 10, r => { const kg = r.int(45, 95), g = r.pick([0.8, 1.0, 1.2, 1.6]); return { q: `A diet plan calls for ${g} g of protein per kg of body mass each day. How much protein should a ${kg} kg person eat daily?`, a: kg * g, u: 'g', w: [kg / g, kg * g * 4, kg * g / 2.2], x: `${kg} × ${g} = ${(kg * g).toFixed(0)} g.` }; });

  k.table(I, { 'main job': { ask: n => `What is the main job of ${n}?`, back: v => `Which cell does this: ${v}?` }, 'arm of immunity': { ask: n => `Which arm of immunity do ${n} belong to, and what sets them apart?` } }, `
neutrophils | swallow bacteria first and die in large numbers as pus | innate, and the most common white blood cell
macrophages | swallow microbes and debris and show pieces to T cells | innate, and they grow from monocytes
dendritic cells | carry antigen to lymph nodes and activate naive T cells | innate, but they are the best link to adaptive immunity
natural killer cells | kill infected or tumor cells that are missing MHC I | innate, though they are lymphocytes
eosinophils | attack parasitic worms and take part in allergy | innate, with granules that stain red-orange
basophils | release histamine and heparin in the blood | innate, and the rarest white blood cell
mast cells | release histamine in tissues when IgE is cross-linked | innate, and they live in tissue rather than blood
helper T cells | use cytokines to direct B cells, macrophages and killer cells | adaptive, with CD4 on the surface
cytotoxic T cells | kill body cells that show foreign peptide on MHC I | adaptive, with CD8 on the surface
regulatory T cells | calm the response and protect the body's own tissue | adaptive, with FOXP3 as their marker
plasma cells | pour out antibodies | adaptive, and grown from activated B cells
memory B cells | wait for years and respond fast to a second exposure | adaptive, and the reason boosters work`);
  k.table(I, { 'structure': { ask: n => `What is the structure of ${n}?` , d: 'H' }, 'main role': { ask: n => `What is ${n} best known for?`, back: v => `Which antibody class is this: ${v}?` } }, `
IgG | a monomer with four subclasses | the most common antibody in blood, and it crosses the placenta
IgA | a dimer in secretions | guards mucus, tears, saliva and breast milk
IgM | a pentamer | the first antibody made in a new infection
IgE | a monomer in tiny amounts, held on mast cells | allergies and defense against worms
IgD | a monomer on naive cells | a receptor on B cells that have not met antigen`);
  k.terms(I, 'term', `
an antigen | anything the adaptive immune system can recognize and bind
an epitope | the exact small part of a molecule that an antibody attaches to
MHC class I | found on all nucleated cells, it shows peptides made inside the cell to CD8 cells
MHC class II | found on professional presenting cells, it shows swallowed peptides to CD4 cells
opsonization | coating a microbe so phagocytes can grab it more easily
the membrane attack complex | complement proteins C5b to C9 that punch a hole in a cell
clonal selection | only the lymphocyte whose receptor fits is copied many times
affinity maturation | mutation and selection in germinal centers that make antibodies bind more tightly
class switching | a B cell changes from making IgM to another type with the same target
negative selection | T cells that react strongly to self are killed in the thymus
V(D)J recombination | cutting and joining gene segments to build millions of different receptors
interferons | signals from virus-infected cells that warn their neighbors
chemotaxis | cells moving toward a chemical signal
diapedesis | white blood cells squeezing out between vessel wall cells
perforin | the protein killer cells use to make pores in a target
herd immunity | enough people are protected that a disease cannot spread easily`);
  k.terms(I, 'organ or tissue', `
the thymus | where T cells mature and are tested, shrinking after puberty
red bone marrow | where all blood cells form and B cells mature
the spleen | filters blood, removes old red cells and mounts responses to blood-borne microbes
lymph nodes | filter lymph and are where lymphocytes meet antigen
the tonsils | guard the entrance to the throat
MALT | scattered lymphoid tissue in the lining of the gut, airway and other tracts
the thoracic duct | returns lymph from most of the body to the left subclavian vein`);
  k.terms(I, 'disorder', `
type I hypersensitivity | IgE and mast cells react within minutes, as in hay fever or anaphylaxis
type II hypersensitivity | IgG or IgM attacks the body's own cell surfaces, as in a transfusion mismatch
type III hypersensitivity | clumps of antigen and antibody settle in tissue, as in lupus
type IV hypersensitivity | T cells cause a reaction after one to three days, as in poison ivy
AIDS | HIV destroys CD4 cells until rare infections take hold
SCID | babies are born without working T cells and often B cells
lupus | antibodies against the body's own nuclei harm skin, joints and kidneys
rheumatoid arthritis | the immune system attacks the lining of joints on both sides of the body
multiple sclerosis | the immune system strips myelin from the brain and spinal cord
Graves' disease | antibodies switch on the TSH receptor and the thyroid overworks
myasthenia gravis | antibodies block acetylcholine receptors, so muscles tire quickly`);
  k.lines(I, `
E | What are the four classic signs of inflammation? | Redness, heat, swelling and pain | Fever, cough, rash and pain ; Pus, itching, fever and rash ; Heat, sweating, fever and chills | Wider, leakier vessels cause the first three.
M | A flu shot gives which kind of immunity? | Artificial active | Natural active ; Artificial passive ; Natural passive | The body makes its own antibodies after being given antigen on purpose.
M | Antibodies passed through the placenta are which kind of immunity? | Natural passive | Natural active ; Artificial active ; Artificial passive | The baby receives them ready made, so they fade in months.
H | Which signals does a naive T cell need to be fully activated? | Its receptor must bind peptide on MHC, and CD28 must bind B7 on the presenting cell. Cytokines then decide what kind of cell it becomes.
H | Name the three complement pathways and what starts each. | Classical: antibody bound to antigen. Lectin: mannose-binding lectin on microbial sugars. Alternative: C3b settling on a surface by itself.
M | Which blood type can receive red cells from any ABO and Rh type? | AB positive | O negative ; O positive ; AB negative | It has no antibodies against A, B or Rh.
M | Which blood type's red cells can be given to anyone in an emergency? | O negative | AB positive ; O positive ; A negative | Its cells carry no A, B or Rh antigen.
H | When does Rh disease of the newborn threaten a pregnancy? | When an Rh-negative mother who has already made anti-Rh antibodies carries an Rh-positive baby.
E | Which chemical causes itching, swelling and leaky vessels in an allergy? | Histamine | Insulin ; Pepsin ; Surfactant | Mast cells and basophils release it.
M | Which drug treats anaphylaxis first? | Epinephrine | Aspirin ; Penicillin ; Insulin | It opens airways and tightens blood vessels within minutes.`);
  k.calc(I, 'H', 12, r => { const r0 = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 18, 3.5]); return { q: `A disease has R₀ = ${r0}. About what share of people must be immune for herd immunity?`, a: (1 - 1 / r0) * 100, u: '%', w: [100 / r0, r0 * 5, (1 - 1 / (r0 + 1)) * 100], x: `1 − 1/R₀ = 1 − 1/${r0} = ${((1 - 1 / r0) * 100).toFixed(1)}%.` }; });
  k.calc(I, 'M', 12, r => { const w = r.step(4, 14, 0.5), p = r.int(20, 75); return { q: `A blood sample has ${w} × 10³ white cells per µL and ${p}% of them are neutrophils. Find the absolute neutrophil count per µL.`, a: `${(w * p * 10).toLocaleString('en-US')} per µL`, w: [w * 1000, w * p, w * (100 - p) * 10, w * p * 100].map(v => `${v.toLocaleString('en-US')} per µL`), x: `${w * 1000} × ${p / 100} = ${(w * p * 10).toLocaleString('en-US')}.` }; });
};
