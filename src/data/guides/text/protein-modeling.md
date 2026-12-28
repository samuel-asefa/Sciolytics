---
focus: Protein structure, and building a physical model of one protein
team: Up to 2 students
time: About 50 minutes
bring: Pre-built model; printed model legend; one 8.5 × 11 in sheet of notes per person, both sides; one laptop, tablet or phone per team
impound: The model and its legend
score: Pre-built model about 40%, written exam about 60%. High score wins
official: https://www.soinc.org/protein-modeling-c
wiki: https://scioly.org/wiki/Protein_Modeling
scioly: https://www.scio.ly/guides/protein-modeling
---
## How the event works {#overview}
Protein Modeling asks how a protein's shape gives it its job. For 2027 there are two parts: a **pre-built model** that you make at home and hand in (about 40%), and a **written exam** with questions you answer by exploring a structure on screen (about 60%). There is no building at the tournament this season.

The 2027 protein is **influenza hemagglutinin** from the 2009 H1N1 pandemic virus. You model the part that grabs a sugar called sialic acid on human cells.

| The model | 2027 rule |
|---|---|
| Structure | PDB entry **3UBE**, chain A, residues 153 to 252 (100 residues) |
| Scale | 2 cm of material for each residue |
| Material | A bendable backbone 0.75 to 1.25 cm thick, mostly gray |
| Size | Fits in a 50 cm cube |
| Legend | A printed half sheet (8.5 × 5.5 in) with three columns: what, how and why |
| Judging | Mostly the fold at Regionals. Side chains and other features count more at State, and most at Nationals |

During the exam your team may use one laptop, tablet or phone, only to run **JUDE**, a Jmol viewer in the browser. No other site may be open.

> warn: Seasons differ. Older guides describe an on-site build with a mini-toober, which is not part of 2027. Check the current manual and the rules corrections page.

## Amino acids {#amino-acids}
Every amino acid has the same backbone piece and a different **side chain** (the R group).

!dia aminoacid | Every amino acid has an amino group, a carboxyl group, a hydrogen and an R group on the same central carbon.

The central carbon is the **alpha carbon**. Because four different things hang off it, all amino acids except glycine are chiral, and proteins use the L form. At the pH inside a cell, the amino group is protonated and the carboxyl group has lost its proton, so the molecule is a **zwitterion**: positive at one end, negative at the other, neutral overall.

| Group | Members | What they do in a protein |
|---|---|---|
| Nonpolar (hydrophobic) | Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp | Pack into the core, away from water |
| Polar uncharged | Ser, Thr, Cys, Tyr, Asn, Gln | Hydrogen bond; often on the surface or lining pockets |
| Acidic (negative) | Asp, Glu | Salt bridges; bind positive ions and groups |
| Basic (positive) | Lys, Arg, His | Salt bridges; bind negative groups such as phosphates |

Four to know on their own:

- **Glycine** has only a hydrogen for a side chain, so the backbone can bend in ways it cannot anywhere else. It shows up in tight turns.
- **Proline** loops its side chain back onto the backbone nitrogen. That stiffens the chain and removes the N-H that would make a hydrogen bond, so proline breaks helices and often starts turns.
- **Cysteine** can pair with another cysteine to make a **disulfide bond**, the only covalent cross-link in a folded protein.
- **Histidine** has a side chain that gains or loses a proton near physiological pH, which makes it useful in active sites and in anything that responds to pH.

## Primary and secondary structure {#secondary}
**Primary structure** is the order of amino acids, written from the **N-terminus** to the **C-terminus**. Amino acids join by a **peptide bond**: the carboxyl of one and the amino of the next lose a water molecule between them.

The peptide bond behaves partly like a double bond, so the six atoms around it sit flat and cannot rotate. Rotation happens only at the two single bonds on either side of each alpha carbon, called **phi** (φ) and **psi** (ψ). A **Ramachandran plot** maps which φ and ψ pairs are physically possible, and real structures cluster in the regions for alpha helices and beta sheets.

!dia secondary | An alpha helix is held by hydrogen bonds down its own length. A beta sheet is held by bonds between strands.

**Alpha helix**

- About 3.6 residues per turn, a rise of about 1.5 Å per residue, so about 5.4 Å per turn.
- Hydrogen bond from the C=O of residue *i* to the N-H of residue *i + 4*, running along the helix.
- Right-handed in proteins. Side chains point outward.
- Proline and glycine break helices.

**Beta sheet**

- Strands lie side by side and hydrogen bond to their neighbors, not to themselves.
- **Antiparallel** strands run in opposite directions and have straight, even hydrogen bonds. **Parallel** strands run the same way and their bonds are slanted.
- The chain is pleated, with side chains pointing alternately up and down, about 3.5 Å per residue.

**Turns and loops** connect the pieces. They are not disordered junk: a loop often carries the residues that do the work, including the ones lining a binding pocket.

| Feature | Hydrogen bond pattern | Typical place |
|---|---|---|
| Alpha helix | Within one chain, i to i + 4 | Spanning membranes, forming cores, binding DNA |
| Beta sheet | Between strands | Barrels, sandwiches, the sides of binding grooves |
| Beta turn | i to i + 3, four residues | Reversing direction at the surface |
| Loop | Varies | Binding sites, hinges, flexible ends |

## Tertiary and quaternary structure {#tertiary}
**Tertiary structure** is the whole three-dimensional shape of one chain. Five things hold it:

| Force | Strength | Where it matters |
|---|---|---|
| Hydrophobic effect | Strong overall | The main reason a protein folds. Nonpolar side chains hide from water |
| Hydrogen bonds | Weak each, many together | Backbone and side chains, inside and on the surface |
| Ionic bonds (salt bridges) | Moderate | Between acidic and basic side chains |
| Van der Waals | Very weak each | Tight packing in the core |
| Disulfide bonds | Covalent, strong | Cysteine pairs, mostly in proteins sent outside the cell |

!dia levels | The four levels of protein structure, from sequence to assembled subunits.

The hydrophobic effect is not an attraction between oily groups. Water near a nonpolar surface has to arrange itself into an ordered cage, which costs entropy. Burying the nonpolar groups frees that water, and the entropy gain drives folding. So a soluble protein ends up with a greasy core and a polar, charged surface. A protein that sits in a membrane is turned inside out: greasy where the lipid is.

**Anfinsen's experiment** showed that a small protein can unfold and refold on its own, so the sequence contains the instructions for the fold. Inside a crowded cell, **chaperones** help proteins fold without sticking to each other. **Denaturation** by heat, extreme pH, urea or detergents breaks the weak forces and unfolds the chain, often for good.

**Quaternary structure** is two or more chains assembled together. The chains are called **subunits**, and the same forces hold them to each other. Hemoglobin is four subunits; influenza hemagglutinin is a **trimer**, three copies of the same unit standing side by side on the virus surface.

**Domains, motifs and folds.** A **motif** is a small recurring arrangement such as a helix-turn-helix or a beta hairpin. A **domain** is a larger part of a chain that folds and often works on its own. A **fold** is the overall architecture, such as a beta barrel or a Rossmann fold.

## How shape makes a binding site {#binding}
A binding site is a dent, groove or pocket whose shape, charge and hydrogen bonding partners match one particular molecule.

- **Shape complementarity.** The pocket and the ligand fit without gaps, so the van der Waals contacts add up.
- **Chemistry complementarity.** Positive against negative, hydrogen bond donor against acceptor, flat aromatic rings stacked against each other, greasy against greasy.
- **Lock and key** describes a rigid match. **Induced fit** is closer to the truth: both the protein and the ligand shift a little as they come together.
- **Conserved residues.** If the same residues appear in that spot across many related proteins and many species, they usually matter. Conservation is one of the strongest hints about which residues are doing the work.

!dia pocket | A shallow pocket framed by a loop, a helix and a second loop, with conserved residues at the base.

**Hemagglutinin.** The protein is made as one chain that is then cut into two pieces, **HA1** and **HA2**, held together by a disulfide bond. Three of these pairs form the trimer. The protein has two jobs:

1. **Attach.** At the tip of each HA1 head, far from the membrane, sits a shallow pocket that binds **sialic acid**, a sugar on the ends of chains on the host cell surface. The pocket is framed by a loop on one side, a short helix on another and a second loop below, with conserved aromatic and polar residues at the base that hydrogen bond the sugar.
2. **Fuse.** After the virus is taken into the cell, the compartment around it turns acidic. The low pH triggers a large change in HA2's shape, which brings the viral membrane and the cell membrane together so they can join.

Sialic acid is attached to the next sugar, galactose, by one of two linkages, written **α2-3** and **α2-6**. They put the rest of the sugar chain at different angles, so a pocket of a given shape fits one better than the other. Different species and different tissues carry different proportions of the two, which is one of the things that decides which cells a given influenza virus can attach to.

> note: Residue numbers are the one thing you should take from the structure file, not from a guide. Open the season's PDB entry, select the ligand, show residues within about 5 Å, and write down what you see.

## Building the model {#model}
You bend one long piece of soft wire, foam-covered wire or modeling tie into the path of the backbone, then add side chains and labels. Each residue is one 2 cm step.

? How much material do residues 153 to 252 need, and how big is one turn of a helix?
Residues = 252 − 153 + 1 = 100, so 100 × 2 cm = 200 cm. Cut a little extra.
Neighboring alpha carbons are 3.8 Å apart, so 1 Å = 2 ÷ 3.8 = 0.53 cm.
One helix turn rises 5.4 Å, which is 5.4 × 0.53 = 2.8 cm in the model.
It has 3.6 residues, so it uses 3.6 × 2 = 7.2 cm of material.

1. **Get the blueprint.** Open 3UBE in a viewer, show only chain A residues 153 to 252, and switch to an alpha carbon backbone.
2. **Measure and mark.** Mark every 2 cm before you bend anything, and write the residue number at every tenth mark. Mark the N-terminus clearly.
3. **Make the helices.** Wrap the material around a rod so every helix has the same diameter and the right number of turns, and check that each one is **right-handed**: going away from you, the chain turns clockwise.
4. **Make the strands.** Beta strands are nearly straight with a slight pleat. Keep strands in a sheet parallel to each other and the right distance apart.
5. **Set the turns.** The turns decide whether the finished fold is right. Follow the blueprint rather than guessing.
6. **Check the fold.** Hold the model next to the structure on screen, turn both the same way, and compare. Fix the big shape before you worry about details.
7. **Mark the function.** Add the side chains that touch the sugar, any disulfide bonds and the two ends. Use one color code for side chains and explain it in the legend. Every marker should be there for a reason you can explain.
8. **Make it survive the trip.** Secure the markers, pack the model so nothing is crushed, and bring a repair kit.

| Common build mistake | How to avoid it |
|---|---|
| Left-handed alpha helix | Check handedness on every helix before you move on |
| Helices of different diameters | Wind them all on the same rod |
| Stretched or squashed spacing | Mark the whole length first, then bend |
| Wrong direction through the fold | Mark N and C ends before the first bend |
| Markers with no explanation | Be ready to say what each one shows and why |
| Floppy model | Firm the bends and check the model holds its shape upside down |

**Write the legend last.** For each feature say *what* it is, *how* you showed it, and *why* it matters to the job of the protein. "Yellow foam ball; hydrophobic side chain at the base of the pocket; stacks against the sugar" is a full row.

## Software and the PDB {#tools}
The **Protein Data Bank** stores experimentally determined structures. Each entry has an ID, and the file holds the atom coordinates along with information about how the structure was determined.

| Thing to know | Why it matters |
|---|---|
| Resolution (X-ray) | Lower numbers are sharper. Around 1.5 Å is very good, 3.5 Å is blurry |
| Method | X-ray crystallography, cryo-electron microscopy or NMR |
| Chains | Letters such as A and B. A trimer has three chains, which may be in the file or generated by symmetry |
| HETATM records | Non-protein atoms: ligands, sugars, ions, water |
| B-factor | How much an atom wobbles. High usually means a flexible loop |

Practice most in **JUDE**, because it is the only viewer you may use in the event. It runs Jmol in a browser. **Mol\*** on the RCSB site is good for studying at home. Learn to switch between cartoon, ball-and-stick and surface views, to color by secondary structure or by chain, to select a ligand and show what is near it, and to measure a distance between two atoms.

**Reading a pocket in a viewer**

1. Load the entry and show the cartoon.
2. Select the ligand and display it as ball-and-stick.
3. Show residues within about 5 Å of the ligand.
4. Turn on hydrogen bonds and look at which side chains reach the ligand.
5. Note which of those residues sit in a loop, which in a helix, and write the list down.

## What the written test asks {#test}
- Identify secondary structure from a hydrogen bonding pattern or a picture.
- Read a Ramachandran plot and say which region a residue is in.
- Name amino acids from structures, one-letter codes or properties.
- Say which force holds two named side chains together.
- Explain why a change at a given position would matter, using the structure.
- Interpret a figure from the season's protein: which part binds what, and how you know.
- Explain how the influenza virus infects a cell and how the immune system answers.
- Use the viewer to find helices, strands, residues and the ligand in a structure.

Practice writing one-sentence structure-to-function answers: name the feature, name the interaction, name the result. For example, "the pocket is lined with aromatic rings that stack against the sugar, which holds it in place without a covalent bond."

## Influenza infection and immunity {#influenza}
The 2027 exam asks how viruses infect cells and how the body fights back, with influenza as the example.

| Step | What happens | Who acts here |
|---|---|---|
| 1 Attach | Hemagglutinin (HA) binds sialic acid on the cell surface | Antibodies against the HA head block this |
| 2 Enter | The cell takes the virus in by endocytosis | |
| 3 Fuse | Low pH in the endosome changes HA2, and the membranes join | Antibodies against the HA stem can stop this |
| 4 Release and copy | The eight RNA segments go to the **nucleus** and are copied by the viral polymerase | Baloxavir blocks the cap-stealing step |
| 5 Assemble | New proteins and RNA gather at the cell membrane | |
| 6 Leave | **Neuraminidase (NA)** cuts sialic acid so new viruses can let go | Oseltamivir (Tamiflu) blocks this |

**The name H1N1** gives the type of HA and NA on the virus.

- **Antigenic drift** is small changes from copying errors. It is why the flu vaccine is updated.
- **Antigenic shift** is a sudden new mix of segments when two viruses infect the same cell. It can start a pandemic, as in 2009.

**The immune response.** Infected cells release **interferons**, which warn their neighbors, and natural killer cells attack. Days later **cytotoxic T cells** kill infected cells that show viral peptides on MHC I. Helper T cells help **B cells** make antibodies. Antibodies that cover the receptor pocket are the best at stopping infection. Memory B and T cells make the next response faster.

> note: Numbers for the same residue can differ between papers, because some use H3 numbering and some use H1. The 3UBE file has its own numbers. Use the ones in the file on your model.

## Facts for your notesheet {#notesheet}
- 20 standard amino acids, grouped by side chain, with one-letter codes
- Alpha helix: 3.6 residues per turn, 1.5 Å rise per residue, 5.4 Å pitch, i to i + 4 bonds, right-handed
- Beta sheet: about 3.5 Å per residue, parallel against antiparallel bond geometry
- Peptide bond is planar; φ and ψ are the rotatable angles
- Four levels of structure and the forces that hold each
- Hydrophobic effect is driven by entropy of water
- Glycine flexible, proline rigid and a helix breaker, cysteine makes disulfides, histidine titrates near pH 7
- Your own list of the pocket residues read off the season's structure
- Hemagglutinin: trimer, HA1 binds, HA2 fuses at low pH
- The steps of a flu infection, and which protein or drug acts at each step
- JUDE and Jmol commands you use most

## Test-day tips {#test-day}
- Pack the model so it cannot be crushed, and keep the printed legend with it. Both go into impound.
- Bring one charged laptop or tablet that you have already tested with JUDE. A mouse helps.
- Know every marker on your model. Expect to be asked what one is and why it is there.
- Divide the test: one partner takes structure questions, the other takes the featured protein, then swap to check.
- Answer in structure terms. "It binds there because the pocket is the right shape and charge" earns more than "because that is the binding site."

## Videos and links {#resources}
!link https://www.rcsb.org/structure/3UBE | PDB entry 3UBE | The 2027 structure: hemagglutinin from the 2009 pandemic virus with a human-type receptor in the pocket.
!link https://pdb101.rcsb.org/events/science-olympiad | PDB-101 Science Olympiad | Background on the event and past seasons' structures.
!link https://pdb101.rcsb.org/events/science-olympiad/quick-hints | PDB-101 quick hints | Short advice from the people who run the event.
!link https://www.rcsb.org/ | RCSB Protein Data Bank | Search structures, open them in Mol* and read the entry details.
!link https://molstar.org/ | Mol* viewer | The viewer used on the RCSB site, with its own documentation.
!link https://openstax.org/details/books/biology-2e | OpenStax Biology 2e | Chapter 3 covers amino acids, peptide bonds and the levels of protein structure.
