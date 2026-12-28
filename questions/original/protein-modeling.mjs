export default k => {
  const A = 'Amino Acids', S = 'Secondary Structure', F = 'Folding & Higher Structure', B = 'Binding Sites', V = 'Influenza & Immunity', T = 'Structure Tools & the PDB', M = 'Building the Model', P = 'General Biochemistry';
  k.table(A, { 'three-letter and one-letter codes': { ask: n => `What are the codes for ${n}?`, back: v => `Which amino acid has the codes ${v}?`, d: 'M', dBack: 'E' }, 'side chain type': { ask: n => `What kind of side chain does ${n} have?`, d: 'M' }, 'special fact': { ask: n => `What is special about ${n}?`, back: v => `Which amino acid fits: ${v}?`, dBack: 'M' } }, `
glycine | Gly, G | nonpolar, a single hydrogen | the smallest, and the only one that is not chiral
alanine | Ala, A | nonpolar, a methyl group | a strong helix former
valine | Val, V | nonpolar, branched at the beta carbon | favors beta sheets
leucine | Leu, L | nonpolar, branched at the end | the most common in proteins and the key to zippers
isoleucine | Ile, I | nonpolar, branched, with a second chiral center | an isomer of the other branched six-carbon one
methionine | Met, M | nonpolar with a sulfur | usually the first one made, from AUG
proline | Pro, P | nonpolar ring tied to the backbone | breaks helices and stiffens the chain
phenylalanine | Phe, F | nonpolar aromatic ring | builds up in the disease PKU
tryptophan | Trp, W | the largest, a double aromatic ring | absorbs 280 nm light most strongly
tyrosine | Tyr, Y | aromatic with an OH | can be phosphorylated and has a pKa near 10
serine | Ser, S | polar with an OH | the attacking group in chymotrypsin
threonine | Thr, T | polar with an OH, plus a second chiral center | a common site for O-linked sugars
cysteine | Cys, C | polar with an SH | pairs up to make disulfide bonds
asparagine | Asn, N | polar amide, the shorter one | the attachment site for N-linked sugars
glutamine | Gln, Q | polar amide, the longer one | carries nitrogen in the blood
aspartate | Asp, D | acidic with the shorter chain | negative at pH 7 with a side chain pKa near 3.7
glutamate | Glu, E | acidic with the longer chain | negative at pH 7 and also a neurotransmitter
lysine | Lys, K | basic with a long chain ending in NH₃⁺ | the site for ubiquitin and acetyl groups
arginine | Arg, R | basic with a guanidinium group | keeps its positive charge even at high pH, pKa near 12.5
histidine | His, H | basic ring called imidazole | gains or loses a proton near pH 6`);
  k.terms(S, 'term', `
an alpha helix | a right-handed coil with 3.6 residues per turn
a beta sheet | strands side by side, joined by hydrogen bonds between them
an antiparallel sheet | neighboring strands run opposite ways, with straight, strong hydrogen bonds
a parallel sheet | neighboring strands run the same way, with slanted hydrogen bonds
a beta turn | a tight four-residue reversal, often with glycine and proline
a 3₁₀ helix | a tighter coil with hydrogen bonds from i to i + 3
a pi helix | a wide, rare coil with hydrogen bonds from i to i + 5
a random coil | a stretch with no repeating pattern
phi | rotation around the bond from nitrogen to the alpha carbon
psi | rotation around the bond from the alpha carbon to the carbonyl carbon
omega | rotation around the peptide bond, nearly always 180°
a Ramachandran plot | a map of allowed backbone angles
an amphipathic helix | one side is oily and the other is polar`);
  k.terms(F, 'term', `
primary structure | the order of residues in the chain
secondary structure | local patterns held by backbone hydrogen bonds
tertiary structure | the full 3-D fold of one chain
quaternary structure | several chains joined into one working unit
the hydrophobic effect | oily groups gather in the core, which frees ordered water
a salt bridge | attraction between an acidic and a basic side chain
a disulfide bond | a covalent link between two sulfur atoms
van der Waals forces | weak attractions that add up in a tightly packed core
a domain | a part of a chain that folds on its own
a motif | a small, common arrangement such as helix-turn-helix
a chaperone | a helper that keeps unfolded chains from clumping
a prion | a misfolded protein that makes others misfold
denaturation | loss of shape from heat, acid or urea while the chain stays whole
Anfinsen's experiment | ribonuclease refolded by itself, so sequence sets shape
Levinthal's paradox | a chain cannot try every shape, so folding must follow paths
an intrinsically disordered region | a part with no fixed shape until it binds something`);
  k.terms(B, 'term', `
the active site | the pocket where an enzyme works on its substrate
induced fit | both partners adjust shape as they bind
lock and key | the older idea that the fit is perfect from the start
a ligand | any molecule that binds a protein
Kd | the concentration at which half the sites are filled, lower meaning tighter
Km | the substrate level that gives half the top speed
a competitive inhibitor | blocks the active site and raises Km without changing the top speed
a noncompetitive inhibitor | binds elsewhere and lowers the top speed
allosteric regulation | binding at one site changes activity at another
cooperativity | binding one ligand makes the next easier, as in hemoglobin
a conserved residue | the same across many species, so probably important
an epitope | the patch of an antigen that an antibody touches
aromatic stacking | flat rings lying against each other`);
  k.terms(V, 'part or event', `
hemagglutinin | the spike that attaches to sialic acid and later fuses membranes
neuraminidase | the enzyme that cuts sialic acid so new viruses can leave
the M2 channel | lets protons into the virus so it can come apart
the receptor binding pocket | a shallow dip at the tip of each HA1 head
HA1 | the outer piece of the spike, which holds the sugar-binding site
HA2 | the stem piece, which carries the fusion peptide
the fusion peptide | an oily tip that inserts into the cell membrane at low pH
sialic acid | the sugar on host cells that the virus grabs
antigenic drift | small changes from copying errors
antigenic shift | a sudden new mix of RNA segments from two strains
oseltamivir | a drug that blocks release of new viruses
baloxavir | a drug that blocks the viral cap-snatching enzyme
the viral polymerase | copies RNA and makes many mistakes
a neutralizing antibody | binds the head and stops attachment
a cytotoxic T cell | kills infected cells that show viral peptides on MHC I`);
  k.terms(T, 'tool or term', `
the Protein Data Bank | the public archive of 3-D structures, each with a four-character code
X-ray crystallography | builds a map from how a crystal scatters X-rays
cryo-electron microscopy | averages many images of molecules frozen in thin ice
NMR spectroscopy | finds distances between atoms in solution, best for small proteins
AlphaFold | software that predicts shape from sequence
resolution | the finest detail a structure shows, in ångströms, lower being sharper
the B-factor | a number showing how much an atom moves
an ATOM record | a file line with coordinates of a standard residue
a HETATM record | a file line for ligands, ions and water
JUDE | the browser viewer allowed during the 2027 exam
a cartoon view | ribbons for helices and arrows for strands
a spacefill view | atoms drawn at full size to show packing`);
  k.rules(M, `
E | Which PDB entry is the 2027 prebuild model based on? | 3UBE | 1HTM ; 4INS ; 1UBQ | It is an influenza hemagglutinin structure.
M | Which chain and residues of 3UBE do you model? | Chain A, residues 153 to 252 | Chain B, residues 1 to 100 ; Chain A, residues 1 to 153 ; Chain C, residues 153 to 252 | That is 100 residues.
E | What is the scale of the model? | 2 cm per residue | 1 cm per residue ; 1 inch per residue ; 5 cm per residue
M | How long is the backbone for 100 residues? | 200 cm | 100 cm ; 150 cm ; 360 cm
M | What must the legend say about each added feature? | What it is, how it is shown and why it matters | Only its color ; Its mass ; Who built it
E | Which way must every helix on the model turn? | Right-handed | Left-handed ; Either way ; Alternating
M | What does the long bent piece of the model stand for? | The alpha carbon backbone | The surface of the protein ; Only the helices ; Every atom`);
  k.lines(M, `
M | Why mark the backbone every 2 cm before bending? | Each mark is one residue, so helices, strands and binding residues land in the right place.
M | Why wind every helix around the same rod? | So all helices have the same diameter and rise.
H | A helix runs from residue 187 to 195. How many residues is that, and about how many turns? | 9 residues, or 2.5 turns.
H | What makes an added side chain or label worth points? | It must be correct, placed at the right residue, and tied to the protein's job in the legend.`);
  k.lines(P, `
E | Which bond links amino acids in a chain? | Peptide bond | Glycosidic bond ; Phosphodiester bond ; Ester bond | A carboxyl group and an amino group join and lose water.
M | Why is the peptide bond flat? | It has partial double bond character | It is held by metal ions ; It has no electrons ; It is a triple bond | Resonance stops it from turning.
E | In which direction is a protein sequence written? | N-terminus to C-terminus | C-terminus to N-terminus ; Largest to smallest ; Alphabetical | It is also the order in which the ribosome builds it.
M | Name three things that hold a folded protein together. | The hydrophobic effect, hydrogen bonds, salt bridges, disulfide bonds and van der Waals forces are all correct.
M | Where do you expect valine and lysine in a protein that floats in water? | Valine inside, lysine outside | Lysine inside, valine outside ; Both inside ; Both at the ends only | Oily groups hide from water.
H | A leucine in a protein's core mutates to aspartate. What is likely to happen? | A charge is buried in an oily core, so the protein is less stable and may misfold.
H | Why does binding at low pH trigger influenza fusion? | Protons change the charge on residues in the spike, so HA2 springs out and pushes the fusion peptide into the cell's membrane.`);
  k.calc(M, 'M', 22, r => { const n = r.int(6, 40), b = r.pick([0, 1]); return b ? { q: `How long is a ${n}-residue alpha helix in a real protein? (1.5 Å per residue)`, a: 1.5 * n, u: 'Å', w: [3.5 * n, 3.6 * n, 5.4 * n], x: `${n} × 1.5.` } : { q: `How many turns does a ${n}-residue alpha helix make?`, a: n / 3.6, u: 'turns', w: [n / 5.4, n * 3.6, n / 1.5], x: `${n} ÷ 3.6.` }; });
  k.calc(M, 'M', 16, r => { const n = r.int(4, 24); return { q: `On a model built at 2 cm per residue, how much backbone does a stretch of ${n} residues use?`, a: `${2 * n} cm`, w: [`${n} cm`, `${1.5 * n} cm`, `${3.6 * n} cm`.replace(/(\.\d)\d+/, '$1'), `${2 * n + 2} cm`], x: `${n} × 2.` }; });
  k.calc(S, 'M', 14, r => { const n = r.int(4, 16); return { q: `About how long is a beta strand of ${n} residues? (3.5 Å per residue)`, a: 3.5 * n, u: 'Å', w: [1.5 * n, 3.6 * n * 1.5, n / 3.5], x: `${n} × 3.5.` }; });
  k.calc(S, 'M', 12, r => { const i = r.int(100, 300), t = r.pick([['an alpha helix', 4], ['a 3₁₀ helix', 3], ['a pi helix', 5]]); return { q: `In ${t[0]}, the C=O of residue ${i} makes a hydrogen bond with the N-H of which residue?`, a: `${i + t[1]}`, w: [3, 4, 5, 2].map(z => `${i + z}`), x: `The pattern is i to i + ${t[1]}.` }; });
  k.calc(P, 'E', 14, r => { const n = r.step(50, 900, 10); return { q: `Estimate the mass of a protein with ${n} residues, using 110 Da for each.`, a: n * 110 / 1000, u: 'kDa', w: [n / 110, n * 180 / 1000, n * 330 / 1000], x: `${n} × 110 = ${(n * 110).toLocaleString('en-US')} Da.` }; });
  const one = { A: 0, V: 0, L: 0, S: 0, T: 0, G: 0, Q: 0, N: 0, F: 0, K: 1, R: 1, D: -1, E: -1 };
  k.calc(P, 'H', 18, r => { const s = Array.from({ length: r.int(6, 9) }, () => r.pick(Object.keys(one))).join(''); const c = [...s].reduce((z, a) => z + one[a], 0); const f = v => (v > 0 ? `+${v}` : String(v).replace('-', '−')); return /[KRDE]/.test(s) ? { q: `What is the net charge of the peptide ${s} at pH 7? Count the two ends.`, a: f(c), w: [f(c + 1), f(c - 1), f(-c || 2), f(c + 2)], x: `K and R are +1, D and E are −1. The ends cancel: +1 and −1.` } : null; });
  k.calc(B, 'M', 16, r => { const K = r.pick([1, 2, 5, 10, 20, 50, 100]), L = r.pick([0.5, 1, 2, 5, 10, 20, 30, 50, 100, 200]); return { q: `A ligand binds with Kd = ${K} µM. What share of the sites is filled at ${L} µM free ligand?`, a: 100 * L / (L + K), u: '%', w: [100 * K / (L + K) === 100 * L / (L + K) ? 75 : 100 * K / (L + K), Math.min(99, 100 * L / K), 100 * L / (L + 2 * K)], x: `${L} ÷ (${L} + ${K}).` }; });
  k.calc(B, 'H', 14, r => { const V0 = r.step(20, 200, 10), K = r.pick([2, 4, 5, 10, 20, 25]), s = r.pick([1, 2, 4, 5, 8, 10, 20, 40, 60]); return { q: `An enzyme has Vmax = ${V0} µM/s and Km = ${K} µM. What is its rate at ${s} µM substrate?`, a: V0 * s / (K + s), u: 'µM/s', w: [V0 * K / (K + s) === V0 * s / (K + s) ? V0 * 0.8 : V0 * K / (K + s), V0 * s / K, V0], x: `${V0} × ${s} ÷ (${K} + ${s}).` }; });
};
