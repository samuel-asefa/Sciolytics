---
focus: Classical, molecular and population genetics, plus biotechnology
team: Up to 2 students
time: About 50 minutes
bring: One 8.5 × 11 in sheet of notes per team, both sides; up to 2 Class II (scientific) calculators
score: Points for correct, well-explained answers. High score wins
official: https://www.soinc.org/designer-genes-c
wiki: https://scioly.org/wiki/Designer_Genes
scioly: https://www.scio.ly/guides/designer-genes
---
## How the event works {#overview}
Designer Genes covers how traits are inherited, how DNA makes proteins, how genes change in populations, and how labs read and edit genomes. Tests mix short questions, crosses and probability, pedigrees, gels, sequencing data and figures from real papers.

> tip: Split the topics by type. One partner takes calculations (crosses, mapping, Hardy-Weinberg, chi-square) and the other takes molecular biology and lab methods. Both should be able to read a gel.

## Mendel and patterns of inheritance {#inheritance}
A **gene** is a stretch of DNA that codes for a product. **Alleles** are its versions. **Genotype** is the pair you carry, **phenotype** is what shows. Mendel's law of segregation says the two alleles separate into different gametes. Independent assortment says that genes on different chromosomes are sorted separately.

| Cross | Expected ratio |
|---|---|
| Aa × Aa | 3 : 1 phenotype, 1 : 2 : 1 genotype |
| Aa × aa (testcross) | 1 : 1 |
| AaBb × AaBb | 9 : 3 : 3 : 1 |
| AaBb × aabb | 1 : 1 : 1 : 1 |

For more than one gene, multiply instead of drawing a giant square. For AaBbCc × AaBbCc, the chance of A_ bb C_ is ¾ × ¼ × ¾ = 9/64.

- Incomplete dominance: the heterozygote is in between (red × white gives pink).
- Codominance: both show at once (blood type AB).
- Epistasis: one gene hides another. Recessive epistasis gives 9:3:4 (Labrador coats). Two genes needed together give 9:7.
- Pleiotropy: one gene, many effects (sickle cell).
- Polygenic: many genes add up to a smooth range (height).
- Penetrance: the share of people with the genotype who show the trait. Expressivity: how strongly they show it.
- Lethal allele: Aa × Aa gives 2:1 among survivors.

| Pattern in a pedigree | What to look for |
|---|---|
| Autosomal dominant | Every generation, affected child has an affected parent, males and females equal |
| Autosomal recessive | Skips generations, unaffected parents with affected children, more common with related parents |
| X-linked recessive | Mostly males, no father-to-son passing, affected mother has all affected sons |
| X-linked dominant | Affected father has all affected daughters and no affected sons |
| Y-linked | Father to every son only |
| Mitochondrial | Affected mother passes to all children, affected father to none |

? Two healthy parents have a child with cystic fibrosis (recessive). What is the chance that their healthy son is a carrier?
Both parents must be Cc. The square gives ¼ CC, ½ Cc, ¼ cc.
The son is healthy, so cc is ruled out. That leaves 1 CC to 2 Cc.
The chance he is a carrier is 2/3, not 1/2.

? If the same couple have three more children, what is the chance that exactly one is affected?
Each child has a ¼ chance of being affected and ¾ of not being.
There are 3 orders in which exactly one can be affected.
3 × ¼ × ¾ × ¾ = 27/64, about 42%.

## Linkage, mapping and chi-square {#mapping}
Genes close together on a chromosome tend to travel together. Crossing over in prophase I separates them now and then. The farther apart they are, the more often it happens.

$ Recombination frequency = recombinant offspring ÷ total offspring × 100% | 1% = 1 map unit (centimorgan). It cannot go above 50%, which looks the same as unlinked.

? A testcross AaBb × aabb gives 412 AB, 398 ab, 97 Ab and 93 aB. How far apart are the genes?
The two large groups (412 and 398) are parental. The two small groups are recombinant.
Recombinants = 97 + 93 = 190. Total = 1,000.
190 ÷ 1,000 = 19%, so the genes are 19 map units apart.

For a three-gene cross, the smallest pair of classes is the double crossover. Compare it with the parental classes: the one gene that switched is the gene in the middle.

$ χ^2^ = Σ (observed − expected)^2^ ÷ expected | Degrees of freedom = number of classes − 1

| Degrees of freedom | Critical value at p = 0.05 |
|---|---|
| 1 | 3.84 |
| 2 | 5.99 |
| 3 | 7.81 |

? Mendel counted 315, 108, 101 and 32 peas in a dihybrid cross. Do they fit 9:3:3:1?
Total = 556, so expect 312.75, 104.25, 104.25 and 34.75.
χ^2^ = 0.016 + 0.135 + 0.101 + 0.218 = 0.47.
There are 4 classes, so 3 degrees of freedom and a critical value of 7.81.
0.47 is smaller, so the data fit. You fail to reject the 9:3:3:1 model.

## Chromosomes, mitosis and meiosis {#chromosomes}
DNA winds around histones to make nucleosomes, which fold into chromatin and then chromosomes. Humans have 46: 22 pairs of autosomes and 2 sex chromosomes.

| | Mitosis | Meiosis |
|---|---|---|
| Divisions | 1 | 2 |
| Cells made | 2 identical diploid | 4 different haploid |
| Homologs pair and cross over? | No | Yes, in prophase I |
| What separates | Sister chromatids | Homologs in I, sisters in II |

Meiosis makes variety through crossing over, independent assortment (2^23^ combinations in humans, about 8.4 million) and random fertilization.

**Nondisjunction** is a failure to separate. In meiosis I all four gametes are abnormal. In meiosis II half are normal.

| Condition | Karyotype |
|---|---|
| Down syndrome | Trisomy 21 |
| Edwards syndrome | Trisomy 18 |
| Patau syndrome | Trisomy 13 |
| Turner syndrome | 45,X |
| Klinefelter syndrome | 47,XXY |
| Cri du chat | Deletion on 5p |
| Chronic myeloid leukemia | Translocation t(9;22), the Philadelphia chromosome |

In female mammals one X in each cell is shut down into a **Barr body** by the RNA *XIST*. A calico cat's patches show which X is active. The number of Barr bodies is the number of X chromosomes minus one.

**Imprinting** means a gene is used only from one parent. Loss of the same region of chromosome 15 gives Prader-Willi syndrome when it is missing from the father's copy and Angelman syndrome when it is missing from the mother's.

## DNA structure and replication {#replication}
DNA is two antiparallel strands of nucleotides (phosphate, deoxyribose, base). A pairs with T by two hydrogen bonds, G with C by three. **Chargaff's rule:** A = T and G = C in double-stranded DNA. The double helix turns about every 10.5 base pairs, or 3.4 nm.

? A sample of double-stranded DNA is 22% adenine. How much is guanine?
A = T, so A + T = 44%.
G + C = 100 − 44 = 56%, shared equally.
G = 28%.

!dia fork | The replication fork. DNA polymerase only builds 5′ to 3′, so one strand has to be made in pieces.

| Protein | Job |
|---|---|
| Helicase | Unzips the strands |
| Topoisomerase (gyrase) | Relieves twisting ahead of the fork |
| Single-strand binding proteins | Stop the strands from closing |
| Primase | Lays down an RNA primer |
| DNA polymerase III | Builds most new DNA in bacteria, 5′ to 3′ |
| DNA polymerase I | Swaps RNA primers for DNA in bacteria |
| Ligase | Seals the gaps between Okazaki fragments |
| Telomerase | Extends chromosome ends using its own RNA template |

Meselson and Stahl used heavy nitrogen to show that replication is **semiconservative**: each new helix keeps one old strand. After one round all the DNA was medium weight. After two, half was medium and half light.

> mistake: Polymerase reads the template 3′ to 5′ and builds 5′ to 3′. Questions often ask for one and list the other as a choice.

## From gene to protein {#expression}
**Transcription.** RNA polymerase binds the promoter (often with a TATA box in eukaryotes) and builds RNA 5′ to 3′. The mRNA matches the coding strand, with U in place of T.

**Processing** happens only in eukaryotes: a 5′ cap, a poly-A tail, and **splicing** that cuts out introns and joins exons. Alternative splicing lets one gene make several proteins.

**Translation.** Ribosomes read codons in threes. AUG starts and codes for methionine. UAA, UAG and UGA stop. tRNA brings amino acids to the A site, the chain grows at the P site, and empty tRNA leaves from the E site.

? Coding strand 5′-ATG GCA TTC TGA-3′. What does it make?
The mRNA has the same sequence with U: 5′-AUG GCA UUC UGA-3′.
AUG = Met, GCA = Ala, UUC = Phe, UGA = stop.
The peptide is Met-Ala-Phe, three amino acids.

| Mutation | Effect |
|---|---|
| Silent | New codon, same amino acid |
| Missense | One amino acid changes (sickle cell: Glu to Val in beta-globin) |
| Nonsense | New stop codon, short protein |
| Frameshift | Insertion or deletion not divisible by 3 changes every codon after it |
| Splice site | Exon lost or intron kept |
| Repeat expansion | CAG in Huntington disease, CGG in fragile X |

A **transition** swaps purine for purine or pyrimidine for pyrimidine (A↔G, C↔T). A **transversion** swaps between the two kinds.

DNA repair: polymerase proofreading, mismatch repair (faults cause Lynch syndrome), nucleotide excision repair (cuts out UV-made thymine dimers; faults cause xeroderma pigmentosum), base excision repair, and double-strand break repair by end joining or by homologous recombination, which uses BRCA1 and BRCA2.

## Turning genes on and off {#regulation}
!dia lac | The *lac* operon in *E. coli*. Lactose removes the repressor; low glucose brings in the activator CAP.

| Glucose | Lactose | *lac* operon |
|---|---|---|
| High | None | Off |
| High | Present | Low |
| Low | None | Off |
| Low | Present | High |

The *lac* operon is **inducible**: allolactose pulls the repressor off. The *trp* operon is **repressible**: tryptophan switches the repressor on, so the cell stops making what it already has.

Eukaryotes control genes at many steps:

- Chromatin: histone acetylation opens it, and DNA methylation at CpG sites usually silences.
- Transcription: enhancers can sit far away and loop over to touch the promoter through proteins.
- RNA: alternative splicing. microRNA and siRNA guide the RISC complex to block or cut mRNA.
- Protein: ubiquitin tags proteins for the proteasome.

**Epigenetic** marks change expression without changing the sequence, and cells pass them on when they divide.

## Biotechnology {#biotech}
**PCR** copies one region. Denature at about 95 °C, anneal primers at about 50 to 65 °C, extend at 72 °C with heat-stable *Taq* polymerase.

$ N = N~0~ × 2^n^ | N~0~ = starting copies, n = cycles

? You start with 10 copies and run 30 cycles. How many copies could you get?
2^30^ is about 1.07 × 10^9^.
10 × 1.07 × 10^9^ = 1.07 × 10^10^ copies, if every cycle is perfect.

In **qPCR** the cycle where fluorescence crosses a threshold is the Ct. A lower Ct means more starting material. Three cycles lower means 2^3^ = 8 times more. **RT-PCR** begins with RNA and reverse transcriptase.

**Gel electrophoresis** pulls DNA toward the positive end because its phosphates are negative. Small pieces travel farther.

!dia gel | Reading a restriction digest. Match each band to the ladder, then check that the pieces in each lane add up to the same total.

? A circular plasmid gives one 6.0 kb band with EcoRI, 4.0 and 2.0 kb bands with HindIII, and 4.0, 1.5 and 0.5 kb bands with both. Where does EcoRI cut?
EcoRI makes one piece from a circle, so it cuts once. The plasmid is 6.0 kb.
HindIII makes two pieces, so it cuts twice.
With both, the 4.0 kb piece is untouched and the 2.0 kb piece has become 1.5 + 0.5.
EcoRI cuts inside the 2.0 kb HindIII piece, 0.5 kb from one end.

| Method | Finds | Memory aid |
|---|---|---|
| Southern blot | DNA | **S**outhern, **D**NA |
| Northern blot | RNA | N, R |
| Western blot | Protein, using antibodies | W, P (SNoW DRoP) |
| Microarray or RNA-seq | Which genes are expressed, and how much | |
| ChIP-seq | Where a protein sits on DNA | |

**Sequencing.** Sanger sequencing uses dideoxynucleotides, which lack the 3′ OH, so the chain stops wherever one is added. Read a Sanger gel from the bottom (shortest) up, 5′ to 3′ of the new strand. Illumina reads millions of short pieces at once. PacBio and Oxford Nanopore give long reads, good for repeats.

**Cloning.** Cut the plasmid and insert with the same restriction enzyme so the sticky ends match, join with ligase, transform bacteria, and select on antibiotic. In blue-white screening, white colonies carry the insert because it breaks *lacZ*.

**CRISPR-Cas9.** A guide RNA leads Cas9 to a matching sequence next to a PAM (NGG for the common *S. pyogenes* Cas9). Cas9 cuts both strands about 3 bases before the PAM. The cell repairs by end joining, which often breaks the gene, or by copying a supplied template, which can write in a chosen change.

## Population genetics and evolution {#populations}
$ p + q = 1 and p^2^ + 2pq + q^2^ = 1 | p^2^ = AA, 2pq = Aa, q^2^ = aa

Hardy-Weinberg holds when there is no mutation, no migration, no selection, random mating and a very large population.

? A recessive disease affects 1 in 2,500 newborns. How common are carriers?
q^2^ = 1/2,500 = 0.0004, so q = 0.02.
p = 1 − 0.02 = 0.98.
2pq = 2 × 0.98 × 0.02 = 0.0392, about 1 person in 26.

> tip: For an X-linked recessive trait, the share of affected males is q itself, since males have one X. Affected females are q^2^.

| Force | Effect |
|---|---|
| Genetic drift | Random change, strongest in small groups; bottleneck and founder effects |
| Gene flow | Makes populations more alike |
| Selection | Directional, stabilizing or disruptive |
| Mutation | Adds new alleles, slowly |
| Nonrandom mating | Changes genotype frequencies more than allele frequencies |

**Trees.** Sister groups share the most recent common ancestor. A clade is an ancestor and all of its descendants. Parsimony picks the tree with the fewest changes. Rotating a branch point does not change the tree. **Orthologs** split by speciation, **paralogs** by gene duplication.

## Somatic recombination, complementation and fitness {#more-genetics}
**V(D)J recombination** (State and Nationals) is how B and T cells make millions of different receptors from a few genes. In a developing cell, the enzymes **RAG1 and RAG2** cut the DNA and join one V, one D and one J segment. The DNA between them is lost for good. Light chains use only V and J. Extra bases added at the joints make even more variety.

? A cell can choose from 40 V, 23 D and 6 J heavy segments. Its light chain has 320 possible combinations. How many antibodies can it make by choosing alone?
Heavy chains = 40 × 23 × 6 = 5,520.
Pairs = 5,520 × 320 = 1,766,400, before any extra variety at the joints.

**Class switching** happens later, in active B cells. The enzyme AID helps swap the constant region, so IgM becomes IgG, IgA or IgE. The part that binds the antigen stays the same.

**Complementation test.** Cross two mutants that look the same and are both recessive. If the offspring are **normal**, the mutations are in **different genes**, because each parent supplies the working copy the other lacks. If the offspring are **mutant**, they are in the **same gene**.

**Relative fitness (w)** compares each genotype with the most successful one. The selection coefficient is s = 1 − w.

? AA and Aa average 5.0 offspring and aa averages 4.0. Allele a starts at q = 0.50. What is q after one generation?
w for aa = 4.0 ÷ 5.0 = 0.80, so s = 0.20.
Mean fitness = 1 − 0.20 × 0.50^2^ = 0.95.
New q = (0.25 + 0.25 × 0.80) ÷ 0.95 = 0.47.

**Reading a tree.** A **clade** is an ancestor and all of its descendants. The **outgroup** branched off first. Two species are closer if their shared branch point is more recent. How close the tips are drawn means nothing.

**Gene therapy** adds or fixes a gene in a patient's cells. *Ex vivo* means the cells are treated outside the body and returned. *In vivo* means the treatment goes straight into the body, often carried by a harmless virus (AAV) or a lipid particle.

## Facts for your notesheet {#notesheet}
- Stops: UAA, UAG, UGA. Start: AUG
- Purines: A and G (two rings). Pyrimidines: C, U, T (one ring)
- Human genome: about 3.1 billion base pairs, roughly 20,000 protein-coding genes
- Mitochondrial genome: circular, 16,569 base pairs, 37 genes
- Prokaryote ribosome 70S (50S + 30S); eukaryote 80S (60S + 40S)
- Prokaryotes join transcription and translation, have operons and usually no introns
- G2 cell: 46 chromosomes, 92 chromatids. After meiosis I: 23 chromosomes, 46 chromatids
- PCR rule of thumb: T~m~ = 2(A + T) + 4(G + C) in °C, for short primers
- DNA polymerase needs a primer; RNA polymerase does not
- Copy a full codon table, a pedigree key and the χ^2^ table onto your sheet

## Test-day tips {#test-day}
- For a pedigree, first test dominant or recessive (do two unaffected parents have an affected child?), then test X-linkage (is there an affected daughter with an unaffected father?).
- Write the 5′ and 3′ ends every time you copy a sequence.
- When a question shows a figure from a paper, read the axis labels and the control lane before the question.
- Leave long three-point crosses for last. They cost minutes and are often worth the same as short ones.

## Videos and links {#resources}
!link https://www.genome.gov/genetics-glossary | NHGRI Talking Glossary | Short, reliable definitions from the National Human Genome Research Institute.
!link https://learn.genetics.utah.edu/ | Learn.Genetics | Interactive lessons on PCR, gels and epigenetics from the University of Utah.
!link https://openstax.org/details/books/biology-2e | OpenStax Biology 2e | Free textbook. Chapters 11 to 17 cover this event.
