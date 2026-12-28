const genes = [['round seeds', 'wrinkled seeds', 'R', 'r'], ['tall stems', 'short stems', 'T', 't'], ['purple flowers', 'white flowers', 'P', 'p'], ['yellow pods', 'green pods', 'Y', 'y'], ['black fur', 'brown fur', 'B', 'b'], ['long wings', 'short wings', 'L', 'l'], ['spots', 'no spots', 'S', 's'], ['curly tails', 'straight tails', 'C', 'c']];
const cross = (p, q) => { const o = {}; for (const a of p) for (const b of q) { const g = [a, b].sort().join(''); o[g] = (o[g] ?? 0) + 1; } return o; };
export default k => {
  const W = 'Vocabulary', P = 'Punnett Squares & Probability', N = 'Patterns of Inheritance', D = 'DNA, RNA & Proteins', C = 'Cell Division', K = 'Karyotypes & Conditions', G = 'Pedigrees', T = 'Genetic Technology';
  k.terms(W, 'word', `
an allele | one version of a gene
a genotype | the pair of letters or versions an organism carries, such as Bb
a phenotype | the trait you can see or measure, such as brown fur
homozygous | having two of the same version, such as BB or bb
heterozygous | having two different versions, such as Bb
a dominant allele | one that shows even when only one copy is present
a recessive allele | one that shows only when there are two copies
a carrier | someone with one hidden copy who does not show the trait
a gene | a stretch of DNA that holds the instructions for a product, usually a protein
a chromosome | a long DNA molecule wound around proteins
a gamete | a sperm or egg cell with one set of chromosomes
a zygote | the first cell made when sperm and egg join
the law of segregation | the two copies a parent has separate, so each sex cell gets one
the law of independent assortment | genes on different chromosomes are sorted into sex cells separately
a test cross | mating an unknown dominant with a homozygous recessive to learn its hidden letters
a true-breeding parent | one that gives offspring just like itself every time when selfed`);
  k.terms(N, 'pattern', `
incomplete dominance | the mixed offspring look in between, such as pink flowers from red and white
codominance | both versions show fully at once, such as AB blood or roan cattle
multiple alleles | more than two versions of a gene exist in the population, as with ABO blood
polygenic inheritance | many genes add up to give a smooth range, as with height
pleiotropy | one gene affects several different traits
epistasis | one gene hides or changes the effect of another, as in Labrador coat color
X-linked recessive inheritance | sons are affected more often because they have only one X
Y-linked inheritance | passed from every affected father to all of his sons
mitochondrial inheritance | passed from a mother to all of her children
sex-influenced traits | on an ordinary chromosome but shown differently by males and females, as with some baldness
environmental effects | outside conditions change a trait, as with the dark ears of a Siamese cat`);
  k.terms(D, 'molecule, part or step', `
a nucleotide | a sugar, a phosphate and a base
the double helix | two strands twisted together with paired bases inside
messenger RNA | carries a copy of the instructions from the nucleus to a ribosome
transfer RNA | brings amino acids and has an anticodon
ribosomal RNA | makes up most of the ribosome and joins amino acids
transcription | copying a gene into RNA
translation | reading RNA to build a protein
DNA replication | copying both strands before a cell divides, each new one keeping an old strand
a codon | three RNA bases in a row that call for one amino acid
the start codon | AUG, which also calls for methionine
a stop codon | UAA, UAG or UGA, which ends the protein
helicase | the enzyme that unzips the two strands
DNA polymerase | the enzyme that adds new bases and checks its work
ligase | the enzyme that seals gaps in the sugar-phosphate backbone
a point mutation | a change in a single base
a frameshift mutation | adding or losing a base so every later group of three changes`);
  k.terms(C, 'stage or event', `
interphase | the long stage when the cell grows and copies its DNA
prophase | chromosomes condense and the nuclear envelope breaks down
metaphase | chromosomes line up in the middle of the cell
anaphase | sister chromatids are pulled apart
telophase | two new nuclei form
cytokinesis | the cytoplasm splits to make separate cells
mitosis | one division that gives two identical diploid cells
meiosis | two divisions that give four different haploid cells
crossing over | matching chromosomes trade pieces in prophase I
nondisjunction | chromosomes fail to separate, so a sex cell has one too many or too few
sister chromatids | two identical copies joined at the centromere
homologous chromosomes | a matching pair, one from each parent, with the same genes
the cell plate | the wall that grows across a dividing plant cell
the cleavage furrow | the pinch that splits an animal cell`);
  k.table(K, { 'cause': { ask: n => `What causes ${n}?`, back: v => `Which condition has this cause: ${v}?` }, 'main effect': { ask: n => `What is a main effect of ${n}?`, back: v => `Which condition shows this: ${v}?` } }, `
Down syndrome | an extra copy of chromosome 21 | short height, flat face and learning delays
Turner syndrome | only one X chromosome, written 45,X | a short woman who usually cannot have children
Klinefelter syndrome | a male with an extra X, written 47,XXY | tall build and low fertility in a man
Patau syndrome | an extra copy of chromosome 13 | severe defects and a cleft lip in a newborn
Edwards syndrome | an extra copy of chromosome 18 | clenched fists and severe heart defects
Cri du chat | a missing piece of chromosome 5 | a high cry that sounds like a cat
cystic fibrosis | two recessive copies of a faulty CFTR gene | thick mucus in lungs and gut
sickle cell disease | two recessive copies of a changed hemoglobin gene | red blood cells that bend and clog vessels
Huntington's disease | one dominant copy with too many CAG repeats | loss of nerve cells starting in middle age
hemophilia A | an X-linked recessive gene for clotting factor VIII | bleeding that is slow to stop
Tay-Sachs disease | two recessive copies of a gene for a lysosome enzyme | fat building up in the nerve cells of babies
phenylketonuria (PKU) | two recessive copies of a gene for breaking down an amino acid | brain damage unless the diet is limited from birth
red-green color blindness | an X-linked recessive gene for eye pigments | trouble telling two colors apart
achondroplasia | one dominant copy of a changed growth gene | short arms and legs with an average-size trunk`);
  k.terms(G, 'part of a pedigree', `
a square | a male
a circle | a female
a filled-in shape | a person who shows the trait
a half-filled shape | a person who carries the trait without showing it
a horizontal line between two shapes | parents who had children together
a double horizontal line | parents who are related to each other
a slash through a shape | a person who has died
a Roman numeral at the left | the generation number
two lines meeting at one point above two shapes | twins`, { about: 'in a pedigree' });
  k.terms(T, 'method', `
gel electrophoresis | sorts DNA pieces by size as they move toward the positive end
PCR | copies one stretch of DNA millions of times with heating and cooling
CRISPR | a guide RNA leads an enzyme to cut DNA at a chosen place
DNA sequencing | reads the order of the bases
gene therapy | adds or fixes a gene to treat a disease
cloning | makes a genetic copy of a cell or an organism
selective breeding | people choose which plants or animals reproduce
a restriction enzyme | cuts DNA at a certain short sequence
recombinant DNA | made by joining pieces from two sources, as in bacteria that make insulin
a karyotype | a picture of all the chromosomes arranged by size`);
  k.lines(D, `
E | Which bases pair in DNA? | A with T, and G with C | A with G, and T with C ; A with C, and G with T ; A with U, and G with C | RNA uses U in place of T.
E | Which base is in RNA but not DNA? | Uracil | Thymine ; Guanine ; Cytosine | RNA also has the sugar ribose.
M | How many hydrogen bonds hold a G-C pair and an A-T pair? | Three and two | Two and three ; Two and two ; Three and three | That is why DNA rich in G and C is harder to pull apart.
M | Name three ways RNA differs from DNA. | RNA is usually single stranded, has the sugar ribose, and uses uracil in place of thymine.
H | Why can a change in one base leave a protein exactly the same? | Several codons call for the same amino acid, so the new codon may mean the same thing. This is a silent mutation.
E | Who worked out the double helix in 1953, using an X-ray image by Rosalind Franklin? | Watson and Crick | Mendel and Morgan ; Hershey and Chase ; Avery and Griffith | Her Photo 51 showed the helix shape.
M | What does the 3′ end of tRNA hold? | An amino acid | An anticodon ; A phosphate cap ; A ribosome | The anticodon sits at the opposite end.`);
  k.lines(C, `
E | How many chromosomes are in a normal human body cell? | 46 | 23 ; 44 ; 48 | That is 23 pairs. A sperm or egg has 23.
M | In which stage of meiosis do matching pairs separate? | Anaphase I | Anaphase II ; Metaphase I ; Prophase II | Sister chromatids wait until anaphase II.
H | Name two ways meiosis makes offspring differ. | Crossing over in prophase I, and the random lineup of pairs in metaphase I. Random fertilization adds more.`);
  k.lines(G, `
M | Two unaffected parents have an affected daughter. Which pattern fits best? | Autosomal recessive | Autosomal dominant ; X-linked recessive ; Y-linked | Both parents must be carriers. For X-linked recessive, the father would have to be affected.
M | A trait never skips a generation, and every affected child has an affected parent. Which pattern is most likely? | Autosomal dominant | Autosomal recessive ; X-linked recessive ; Mitochondrial | One copy is enough to show, so it cannot hide.
H | Mostly males are affected, and an affected father never passes the trait to his sons. Explain the pattern. | X-linked recessive. A father gives his sons his Y, not his X, and a male needs only one copy to be affected.
M | An affected mother passes a trait to all her children, and affected fathers pass it to none. What is the pattern? | Mitochondrial | X-linked dominant ; Autosomal dominant ; Y-linked | Mitochondria come from the egg.`);
  const same = ([dom, rec, A, a]) => ({ dom, rec, A, a });
  k.calc(P, 'E', 24, r => { const g = same(r.pick(genes)); const t = r.pick([[g.A + g.a, g.A + g.a], [g.A + g.a, g.a + g.a], [g.A + g.A, g.a + g.a], [g.A + g.A, g.A + g.a]]); const o = cross(t[0], t[1]); const rec = (o[g.a + g.a] ?? 0) / 4 * 100; const want = r.pick([0, 1]); return { q: `${g.A} gives ${g.dom} and ${g.a} gives ${g.rec}. In a cross of ${t[0]} × ${t[1]}, what percent of offspring should have ${want ? g.dom : g.rec}?`, a: `${want ? 100 - rec : rec}%`, w: ['0%', '25%', '50%', '75%', '100%'], x: `Offspring: ${Object.entries(o).map(([x, n]) => `${n}/4 ${x}`).join(', ')}.` }; });
  k.calc(P, 'M', 14, r => { const g = same(r.pick(genes)); const t = r.pick([[g.A + g.a, g.A + g.a], [g.A + g.a, g.a + g.a], [g.A + g.A, g.A + g.a]]); const o = cross(t[0], t[1]); const f = z => `${z[0]} ${g.A}${g.A} : ${z[1]} ${g.A}${g.a} : ${z[2]} ${g.a}${g.a}`; const v = [o[g.A + g.A] ?? 0, o[g.A + g.a] ?? 0, o[g.a + g.a] ?? 0]; return { q: `Give the genotypes, out of four, for ${t[0]} × ${t[1]} (${g.dom} dominant to ${g.rec}).`, a: f(v), w: [f([1, 2, 1]), f([0, 2, 2]), f([2, 2, 0]), f([0, 4, 0]), f([3, 0, 1])], x: `Pair each letter from one parent with each letter from the other.` }; });
  k.calc(P, 'M', 16, r => { const g = same(r.pick(genes)), n = r.pick([80, 120, 160, 200, 240, 320, 400, 600]); const b = r.pick([0.25, 0.5]); return { q: `${b === 0.25 ? `Two ${g.A}${g.a} parents` : `A ${g.A}${g.a} parent and a ${g.a}${g.a} parent`} have ${n} offspring. About how many should have ${g.rec}?`, a: `${n * b}`, w: [`${n * 0.75}`, `${n * (b === 0.25 ? 0.5 : 0.25)}`, `${n}`, `${n / 8}`], x: `${b === 0.25 ? 'One fourth' : 'One half'} of ${n}.` }; });
  k.calc(P, 'H', 16, r => { const [p, q] = r.some(genes, 2).map(same); const w = r.pick([[9, 'both dominant traits', p.dom, q.dom], [3, 'one', p.dom, q.rec], [3, 'one', p.rec, q.dom], [1, 'both recessive traits', p.rec, q.rec]]); const n = r.pick([160, 320, 480, 640]); return { q: `Two parents are both ${p.A}${p.a}${q.A}${q.a}, and the genes are on different chromosomes. Of ${n} offspring, about how many should have ${w[2]} and ${w[3]}?`, a: `${n * w[0] / 16}`, w: [9, 3, 1, 4, 12].map(z => `${n * z / 16}`), x: `The ratio is 9:3:3:1, so ${w[0]}/16 of ${n}.` }; });
  k.calc(P, 'H', 16, r => { const n = r.int(2, 5), rec = r.pick([1, 0]); const v = rec ? 0.25 ** n : 0.75 ** n; return { q: `Both parents are carriers of ${r.pick(['cystic fibrosis', 'sickle cell disease', 'Tay-Sachs disease', 'PKU'])}. What is the chance that ${n === 2 ? 'both of their' : `all ${n} of their`} children ${rec ? 'have the condition' : 'do not have the condition'}?`, a: v * 100, u: '%', w: [rec ? 25 / n : 75 / n, rec ? 75 ** 1 : 25, (rec ? 0.5 : 0.25) ** n * 100], x: `Each child is separate: ${rec ? '¼' : '¾'} multiplied by itself ${n} times.` }; });
  k.calc(N, 'M', 18, r => { const T = { 'IAi': 'A', 'IAIA': 'A', 'IBi': 'B', 'IBIB': 'B', 'IAIB': 'AB', 'ii': 'O' }; const key = Object.keys(T); const p = r.pick(key), q = r.pick(key); const al = g => (g === 'ii' ? ['i', 'i'] : [g.slice(0, 2), g.slice(2) || 'i']); const type = (a, b) => { const s = new Set([a, b]); return s.has('IA') && s.has('IB') ? 'AB' : s.has('IA') ? 'A' : s.has('IB') ? 'B' : 'O'; }; const c = new Set(); for (const a of al(p)) for (const b of al(q)) c.add(type(a, b)); const f = s => ['A', 'B', 'AB', 'O'].filter(z => s.includes(z)).join(', '); return { q: `One parent has the blood genotype ${p} and the other has ${q}. Which blood types can their children have?`, a: f([...c]), w: [f(['A', 'B', 'AB', 'O']), f(['A', 'B']), f(['AB', 'O']), f(['A', 'O']), f(['B', 'O']), f(['A', 'AB', 'B'])], x: 'I^A and I^B both show when together, and i is hidden by either.'.replace('I^A', 'IA').replace('I^B', 'IB') }; });
  k.calc(N, 'M', 12, r => { const f = r.pick([['red', 'white', 'pink', 'snapdragons'], ['black', 'white', 'gray', 'chickens'], ['long', 'round', 'oval', 'radishes'], ['curly', 'straight', 'wavy', 'dogs']]); const m = r.pick([[2, 2, [25, 50, 25]], [2, 1, [50, 50, 0]], [2, 3, [0, 50, 50]]]); const nm = i => [null, f[0], f[2], f[1]][i]; const i = r.int(0, 2); return { q: `In these ${f[3]}, ${f[0]} and ${f[1]} blend to give ${f[2]} (incomplete dominance). Cross ${nm(m[0])} × ${nm(m[1])}. What percent should be ${[f[0], f[2], f[1]][i]}?`, a: `${m[2][i]}%`, w: ['0%', '25%', '50%', '75%', '100%'], x: `Expected: ${m[2][0]}% ${f[0]}, ${m[2][1]}% ${f[2]}, ${m[2][2]}% ${f[1]}.` }; });
  k.calc(N, 'H', 10, r => { const t = r.pick(['red-green color blindness', 'hemophilia']); const c = r.pick([['a carrier mother and an unaffected father', [50, 0, 25]], ['a carrier mother and an affected father', [50, 50, 50]], ['an affected mother and an unaffected father', [100, 0, 50]], ['an unaffected mother who is not a carrier and an affected father', [0, 0, 0]]]); const i = r.int(0, 2); return { q: `${t[0].toUpperCase() + t.slice(1)} is X-linked recessive. For ${c[0]}, what percent of their ${['sons', 'daughters', 'children overall'][i]} should be affected?`, a: `${c[1][i]}%`, w: ['0%', '25%', '50%', '75%', '100%'], x: `Sons ${c[1][0]}%, daughters ${c[1][1]}%, all children ${c[1][2]}%.` }; });
  const comp = { A: 'T', T: 'A', G: 'C', C: 'G' }, rna = { A: 'U', T: 'A', G: 'C', C: 'G' }, seq = (r, n) => Array.from({ length: n }, () => r.pick('ATGC'.split(''))).join('');
  k.calc(D, 'E', 16, r => { const s = seq(r, r.pick([6, 9])); const f = m => [...s].map(c => m[c]).join(''); return { q: `Write the DNA strand that pairs with ${s}, base by base.`, a: f(comp), w: [f(rna), [...f(comp)].reverse().join('') + '', s, f({ A: 'G', G: 'A', T: 'C', C: 'T' })], x: 'A pairs with T, and G pairs with C.' }; });
  k.calc(D, 'M', 16, r => { const s = seq(r, 9); const f = m => [...s].map(c => m[c]).join(''); return { q: `A DNA template strand reads ${s}. Write the mRNA made from it, base by base.`, a: f(rna), w: [f(comp), s.replaceAll('T', 'U'), f({ A: 'T', T: 'U', G: 'C', C: 'G' }), f({ A: 'U', T: 'A', G: 'G', C: 'C' })], x: 'Template A gives U, T gives A, G gives C and C gives G.' }; });
  k.calc(D, 'M', 16, r => { const v = r.int(12, 38), b = r.pick('ATGC'.split('')), o = r.pick('ATGC'.split('').filter(z => z !== b)); const p = comp[b] === o ? v : 50 - v; return { q: `In a double-stranded DNA sample, ${v}% of the bases are ${b}. What percent are ${o}?`, a: `${p}%`, w: [`${v}%`, `${50 - v}%`, `${100 - v}%`, `${100 - 2 * v}%`, `${v * 2}%`], x: `${b} equals ${comp[b]}, so together they make ${2 * v}%. The other two share the remaining ${100 - 2 * v}%.` }; });
  k.calc(D, 'M', 10, r => { const n = r.int(40, 400); return { q: `A protein has ${n} amino acids. How many mRNA bases code for it, not counting the stop codon?`, a: `${3 * n}`, w: [`${n}`, `${n / 3 | 0}`, `${3 * n + 3}`, `${2 * n}`], x: `Three bases for each amino acid: 3 × ${n}.` }; });
  k.calc(C, 'E', 14, r => { const n = r.pick([['a dog', 78], ['a cat', 38], ['a fruit fly', 8], ['corn', 20], ['a pea plant', 14], ['a horse', 64], ['a chimpanzee', 48], ['a mouse', 40], ['rice', 24], ['a chicken', 78]]), m = r.pick([0, 1]); return { q: `A body cell of ${n[0]} has ${n[1]} chromosomes. How many are in ${m ? 'a sperm or egg cell' : 'each cell after mitosis'}?`, a: `${m ? n[1] / 2 : n[1]}`, w: [`${n[1] * 2}`, `${n[1] / 2}`, `${n[1]}`, `${n[1] / 4 | 0}`], x: m ? 'Meiosis cuts the number in half.' : 'Mitosis keeps the number the same.' }; });
};
