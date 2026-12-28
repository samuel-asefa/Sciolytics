export default k => {
  const M = 'Mendelian Genetics', C = 'Cell Cycle & Replication', X = 'Gene Expression', B = 'Biotechnology', P = 'Population Genetics', L = 'Molecular Genetics';
  k.terms(M, 'idea', `
penetrance | the share of people with a genotype who show any sign of the trait
expressivity | how strongly a trait shows among people who have it
epistasis | one gene masks the effect of another, giving ratios such as 9:3:4
pleiotropy | one gene affects many traits, as in Marfan syndrome
codominance | both alleles are fully visible in the heterozygote
incomplete dominance | the heterozygote is a blend between the two homozygotes
a lethal allele | one that removes a genotype from the offspring, giving 2:1 instead of 3:1
genomic imprinting | whether a gene is on depends on which parent it came from
X inactivation | one X in each female mammal cell is shut down as a Barr body
linkage | genes close together on a chromosome tend to be inherited together
a centimorgan | the map distance that gives 1% recombinant offspring
interference | one crossover making a second one nearby less likely
complementation | two recessive mutants cross to give normal offspring, so the mutations are in different genes
maternal effect | the mother's genotype sets the embryo's trait, whatever the embryo's own genes
anticipation | a disorder starting earlier or getting worse in each generation as repeats grow
mosaicism | one body containing cells with different genotypes`);
  k.terms(C, 'stage, part or enzyme', `
G1 phase | the cell grows and decides whether to divide
S phase | DNA is copied
G2 phase | the cell checks copied DNA and prepares to divide
the G1/S checkpoint | a stop point where p53 can halt a cell with damaged DNA
the spindle checkpoint | holds the cell in metaphase until every kinetochore is attached
cyclins | proteins whose levels rise and fall to switch on kinases
cohesin | the protein ring that holds sister chromatids together
separase | the enzyme that cuts cohesin at the start of anaphase
the synaptonemal complex | the protein zipper that holds homologs together in prophase I
a chiasma | the visible crossing point where homologs have traded segments
helicase | separates the two parental strands
topoisomerase | relieves the twisting ahead of the fork
primase | lays down short RNA primers
DNA polymerase III | the main bacterial enzyme for making new strands
DNA polymerase I | removes RNA primers and fills the gaps in bacteria
ligase | joins Okazaki fragments
single-strand binding proteins | keep opened strands from pairing again
telomerase | an enzyme with its own RNA template that lengthens chromosome ends`);
  k.terms(X, 'part or process', `
a promoter | the DNA where RNA polymerase binds to start
an enhancer | a DNA site, sometimes far away, that raises transcription when activators bind
the TATA box | a short sequence about 25 to 30 bases before the start site in many eukaryotic genes
the sigma factor | helps bacterial RNA polymerase find a start site
the spliceosome | cuts out introns and joins exons
alternative splicing | choosing different exons so one gene gives several proteins
the 5′ cap | a modified guanine that protects mRNA and helps ribosomes attach
the poly-A tail | a run of adenines that slows breakdown of mRNA
the wobble position | the third base of a codon, where pairing is looser
aminoacyl-tRNA synthetase | the enzyme that loads the correct amino acid onto its tRNA
the Shine-Dalgarno sequence | positions a bacterial ribosome just before AUG
DNA methylation | adding methyl groups to cytosines, which usually silences a gene
histone acetylation | loosens chromatin and usually turns genes on
microRNA | short RNA that blocks or destroys matching messages
an operon | several bacterial genes controlled by one switch
a repressor | a protein that binds an operator and blocks transcription
the proteasome | breaks down proteins tagged with ubiquitin`);
  k.table(X, { 'state of the lac operon': { ask: n => `What is the lac operon doing with ${n}?`, back: v => `In which condition is this true of the lac operon: ${v}?` , dBack: 'H'} }, `
lactose present and glucose absent | strongly on, because the repressor is off and CAP helps
lactose present and glucose present | on at a low level, because CAP is not helping
lactose absent and glucose present | off, with the repressor bound and no help from CAP
lactose absent and glucose absent | off, because the repressor blocks it even though CAP is ready`);
  k.terms(B, 'tool or method', `
PCR | copies a chosen DNA region by cycles of heating, primer binding and extension
Taq polymerase | a heat-stable enzyme from a hot spring bacterium
reverse transcriptase | makes DNA from an RNA template
quantitative PCR | watches fluorescence in real time to measure starting DNA
Sanger sequencing | uses chain-ending dideoxynucleotides
nanopore sequencing | reads bases from changes in current as one strand passes through a pore
Illumina sequencing | reads millions of short fragments with reversible fluorescent stops
a Southern blot | finds a DNA sequence on a membrane with a labeled probe
a Northern blot | finds and sizes RNA with a labeled probe
a Western blot | finds a protein with antibodies
a restriction enzyme | cuts DNA at a specific, often palindromic, sequence
a plasmid vector | a small circular DNA that carries an insert into bacteria
Cas9 | a nuclease led by a guide RNA to a site next to a PAM
a DNA microarray | thousands of spotted probes that show which genes are active
RNA interference | double-stranded RNA used to knock down a chosen gene
Gibson assembly | joins overlapping DNA pieces in one tube without restriction sites
a gene drive | an element that copies itself so nearly all offspring inherit it
cDNA | DNA made from mRNA, so it has no introns`);
  k.terms(P, 'idea', `
genetic drift | random change in allele frequency, strongest in small populations
the founder effect | a few individuals start a new population with less variety
a bottleneck | a population crashes and only a random sample of alleles survives
gene flow | alleles moving between populations as individuals migrate
stabilizing selection | average forms do best, as with human birth weight
directional selection | one extreme does best, as with antibiotic resistance
disruptive selection | both extremes do better than the middle
heterozygote advantage | carriers do best, as with sickle cell trait where malaria is common
fitness | an individual's reproductive success compared with others
inbreeding | mating between relatives, which raises the share of homozygotes
allopatric speciation | new species form after a physical barrier splits a population
sympatric speciation | new species form in the same place, as when a plant doubles its chromosomes
the molecular clock | using a steady mutation rate to estimate when lineages split`);
  k.terms(L, 'mutation or repair type', `
a transition | a purine swapped for a purine, or a pyrimidine for a pyrimidine
a transversion | a purine swapped for a pyrimidine or the reverse
a missense mutation | a codon change that calls for a different amino acid
a nonsense mutation | a codon change that makes an early stop
a silent mutation | a codon change that leaves the amino acid the same
a frameshift | an insertion or deletion not divisible by three
an inversion | a chromosome segment flipped end to end
a translocation | a segment moved to a different chromosome
mismatch repair | fixes pairing errors left just after copying
nucleotide excision repair | removes bulky damage such as thymine dimers
base excision repair | removes a single damaged base with a glycosylase
homologous recombination repair | fixes a double-strand break using the sister chromatid
nonhomologous end joining | sticks broken ends together, often losing bases
aneuploidy | a missing or extra single chromosome
polyploidy | having extra complete sets of chromosomes`);
  k.table(L, { 'what it showed': { ask: n => `What did the ${n} experiment show?`, back: v => `Which experiment showed this: ${v}?` }, 'how it was done': { ask: n => `How was the ${n} experiment done?`, back: v => `Whose experiment used this method: ${v}?`, dBack: 'H', d: 'H' } }, `
Griffith | something in dead bacteria can transform living ones | mice were injected with smooth and rough pneumonia strains
Avery-MacLeod-McCarty | the transforming substance is DNA | enzymes destroyed protein, RNA or DNA one at a time
Hershey-Chase | phages inject DNA, not protein | phosphorus-32 and sulfur-35 labels were followed
Meselson-Stahl | DNA copies semiconservatively | heavy nitrogen and density gradients were used
Beadle-Tatum | one gene makes one enzyme | bread mold mutants were grown on limited food
Nirenberg-Matthaei | UUU codes for phenylalanine | artificial RNA was added to a cell-free extract`);
  k.lines(C, `
M | Which strand is made in short pieces? | The lagging strand | The leading strand ; The template strand ; The sense strand | Polymerase only builds 5′ to 3′, so this strand is made away from the fork.
H | A cell has 24 chromosomes in G1. How many chromatids does it have in G2? | 48 | 24 ; 12 ; 96 | Each chromosome is copied into two sister chromatids. The chromosome count stays 24.
H | Compare nondisjunction in meiosis I and meiosis II for the gametes made. | In meiosis I all four gametes are abnormal: two n + 1 and two n − 1. In meiosis II two are normal, one is n + 1 and one is n − 1.
M | Which way does DNA polymerase add bases? | 5′ to 3′ | 3′ to 5′ ; Both ways ; Toward the centromere | It adds to a free 3′ OH.`);
  k.lines(B, `
M | Put the PCR steps in order with typical temperatures. | Denature near 95 °C, anneal near 55 °C, extend near 72 °C | Anneal near 95 °C, denature near 55 °C, extend near 72 °C ; Extend near 95 °C, anneal near 72 °C, denature near 55 °C ; Denature near 72 °C, extend near 55 °C, anneal near 95 °C | The strands must separate before primers can bind.
M | Why does DNA move toward the positive end of a gel? | Its phosphate groups are negative | Its bases are positive ; Its sugars are acidic ; It is pushed by the buffer flow | Smaller pieces slip through the gel faster.
H | Why use cDNA, not genomic DNA, to make a human protein in bacteria? | Bacteria cannot remove introns, and cDNA made from mature mRNA has none.
H | In blue-white screening, what does a white colony mean, and why? | It likely has the insert, because the insert breaks the lacZ gene, so X-gal is not turned blue.
H | Cas9 cuts, but the edit you wanted never appears, only small deletions. Why? | The cell repaired the break by end joining. A precise edit needs homology-directed repair with a supplied template.`);
  k.calc(P, 'M', 18, r => { const q = r.pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6]); const w = r.pick([['carriers', 2 * q * (1 - q)], ['homozygous dominant', (1 - q) ** 2], ['showing the dominant trait', 1 - q * q]]); return { q: `A population is in Hardy-Weinberg equilibrium and ${+(q * q * 100).toFixed(4)}% show a recessive trait. What percent are ${w[0]}?`, a: w[1] * 100, u: '%', w: [q * 100, (1 - q) * 100, 2 * q * q * 100, q * (1 - q) * 100], x: `q = √${+(q * q).toFixed(6)} = ${q} and p = ${+(1 - q).toFixed(2)}.` }; });
  k.calc(P, 'M', 12, r => { const a = r.int(20, 90), b = r.int(20, 120), c = r.int(10, 80), n = a + b + c; return { q: `A sample has ${a} AA, ${b} Aa and ${c} aa individuals. What is the frequency of allele A?`, a: (2 * a + b) / (2 * n), w: [a / n, (2 * c + b) / (2 * n), (a + b) / n], x: `(2 × ${a} + ${b}) ÷ (2 × ${n}).` }; });
  k.calc(P, 'H', 12, r => { const p = r.step(0.2, 0.8, 0.05), f = r.pick([0.0625, 0.1, 0.125, 0.25]); return { q: `Allele A has frequency ${p} and the inbreeding coefficient is ${f}. What share of the population is expected to be heterozygous?`, a: 2 * p * (1 - p) * (1 - f), w: [2 * p * (1 - p), 2 * p * (1 - p) * f, 2 * p * (1 - p) * (1 + f)], x: `2pq(1 − F) = 2 × ${p} × ${+(1 - p).toFixed(2)} × ${1 - f}.` }; });
  k.calc(M, 'M', 14, r => { const t = r.pick([400, 500, 800, 1000, 1200, 2000]), rf = r.step(0.03, 0.35, 0.01); const a = Math.round(t * rf / 2 + r.int(-3, 3)), b = Math.round(t * rf) - a; const p = (a + b) / t * 100; return a < 1 || b < 1 ? null : { q: `A test cross gives ${t} offspring, with ${a} and ${b} in the two recombinant classes. How far apart are the genes?`, a: p, u: 'cM', w: [100 - p, p / 2, (a + b) / (t - a - b) * 100], x: `(${a} + ${b}) ÷ ${t} × 100.` }; });
  k.calc(M, 'H', 14, r => { const a = r.int(5, 25), b = r.int(5, 25), n = r.pick([1000, 2000, 5000]); const e = a * b / 10000 * n; const o = Math.max(1, Math.round(e * r.step(0.3, 0.95, 0.05))); return { q: `Genes are in the order A–B–C, ${a} cM and ${b} cM apart. Among ${n} offspring, ${o} are double crossovers. Find the interference.`, a: 1 - o / e, w: [o / e, e / o, o / n], x: `Expected doubles = ${a / 100} × ${b / 100} × ${n} = ${e.toFixed(1)}. Interference = 1 − ${o}/${e.toFixed(1)}.` }; });
  k.calc(M, 'H', 14, r => { const n = r.pick([160, 200, 240, 320, 400]); const o = Math.round(n * 0.75 + r.int(-18, 18)); const e1 = n * 0.75, e2 = n * 0.25; const x = (o - e1) ** 2 / e1 + (n - o - e2) ** 2 / e2; if (Math.abs(x - 3.84) < 0.5 || x < 0.05) return null; const rej = x > 3.84; return { q: `A cross expected to give 3:1 produced ${o} dominant and ${n - o} recessive offspring. Find chi-square and decide whether the 3:1 ratio fits at the 0.05 level (critical value 3.84).`, a: `${x.toFixed(2)}, ${rej ? 'reject 3:1' : '3:1 fits'}`, w: [`${x.toFixed(2)}, ${rej ? '3:1 fits' : 'reject 3:1'}`, `${(x * 3).toFixed(2)}, ${x * 3 > 3.84 ? 'reject 3:1' : '3:1 fits'}`, `${(x / 4).toFixed(2)}, 3:1 fits`, `${(x + 4).toFixed(2)}, reject 3:1`], x: `Expected ${e1} and ${e2}. Add (observed − expected)² ÷ expected for both groups.` }; });
  k.calc(B, 'M', 12, r => { const n = r.int(15, 35), s = r.pick([1, 5, 10, 50, 100]); return { q: `Starting from ${s} double-stranded cop${s === 1 ? 'y' : 'ies'}, how many copies does perfect PCR give after ${n} cycles?`, a: s * 2 ** n, w: [s * 2 * n, s * n * n, s * 2 ** (n - 2), s * 2 ** (n + 1)], x: `${s} × 2^${n}.`.replace('^', ' to the power ') }; });
  k.calc(B, 'M', 14, r => { const L = r.step(3000, 9000, 100), a = r.step(200, 1300, 50), b = r.step(1500, 2800, 50); const c = r.pick([1, 0]); const f = c ? [b - a, L - (b - a)] : [a, b - a, L - b]; const s = z => `${[...z].sort((x, y) => y - x).join(', ')} bp`; return { q: `A ${c ? 'circular plasmid' : 'linear DNA piece'} of ${L} bp is cut at positions ${a} and ${b}. What fragment sizes appear on the gel?`, a: s(f), w: [s(c ? [a, b - a, L - b] : [b - a, L - (b - a)]), s([a, b, L - b]), s([b, L - b]), s([a, L - a])], x: `${c ? 'Two cuts in a circle give two pieces' : 'Two cuts in a line give three pieces'}, and they add up to ${L}.` }; });
  k.calc(L, 'E', 12, r => { const g = r.int(31, 69); const o = r.pick(['A', 'C']); return { q: `A genome is ${g}% G + C. What percent of its bases are ${o}?`, a: `${o === 'A' ? (100 - g) / 2 : g / 2}%`, w: [`${g}%`, `${100 - g}%`, `${o === 'A' ? g / 2 : (100 - g) / 2}%`, `${g / 4}%`], x: 'A equals T and G equals C, so split each share in half.' }; });
  const code = { UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', CUU: 'Leu', AUG: 'Met', AUU: 'Ile', GUU: 'Val', UCU: 'Ser', CCU: 'Pro', ACU: 'Thr', GCU: 'Ala', UAU: 'Tyr', CAU: 'His', CAA: 'Gln', AAU: 'Asn', AAA: 'Lys', GAU: 'Asp', GAA: 'Glu', UGU: 'Cys', UGG: 'Trp', CGU: 'Arg', GGU: 'Gly' };
  k.calc(X, 'H', 16, r => { const c = r.some(Object.keys(code).filter(z => z !== 'AUG'), 3); const m = 'AUG' + c.join('') + 'UAA'; const back = { A: 'T', U: 'A', G: 'C', C: 'G' }; const f = z => z.map(y => code[y]).join('-'); return { q: `Codon key: ${r.shuffle([...c, 'AUG']).map(z => `${z} ${code[z]}`).join(', ')}, UAA stop. The template DNA strand is 3′-${[...m].map(z => back[z]).join('')}-5′. Which peptide is made?`, a: f(['AUG', ...c]), w: [f([...c, 'AUG']), f(['AUG', c[1], c[0], c[2]]), f(['AUG', c[2], c[1], c[0]]), f(['AUG', c[0], c[1]])], x: `The mRNA is 5′-${m}-3′. Read it in threes until the stop.` }; });
  k.calc(C, 'M', 14, r => { const n = r.int(2, 14), w = r.pick([['pairs line up in meiosis I in how many different ways', 2 ** n, `2 to the power ${n}`], ['chromosomes are in a diploid cell', 2 * n, `2 × ${n}`], ['chromatids are in a diploid cell in G2', 4 * n, `2 × ${n} chromosomes, two chromatids each`]]); return { q: w[1] === 2 ** n ? `An organism has n = ${n}. Without crossing over, how many different gametes can independent assortment make?` : `An organism has n = ${n}. How many ${w[0]}?`, a: w[1].toLocaleString('en-US'), w: [n, 2 * n, 4 * n, 2 ** n, n * n].map(z => z.toLocaleString('en-US')), x: w[2] + '.' }; });
};
