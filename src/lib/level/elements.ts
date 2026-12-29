/** Your level is an element: level 1 is hydrogen, level 118 is oganesson. */

export type Family = 'nonmetal' | 'noble' | 'alkali' | 'alkaline' | 'metalloid' | 'halogen' | 'transition' | 'post' | 'lanthanide' | 'actinide';

export interface Element { n: number; symbol: string; name: string; family: Family; row: number; col: number; fact: string }

export const FAMILY_NAMES: Record<Family, string> = {
  nonmetal: 'Nonmetal', noble: 'Noble gas', alkali: 'Alkali metal', alkaline: 'Alkaline earth metal', metalloid: 'Metalloid',
  halogen: 'Halogen', transition: 'Transition metal', post: 'Post-transition metal', lanthanide: 'Lanthanide', actinide: 'Actinide',
};

const LINES = `H|Hydrogen|The Sun fuses about 600 million tons of it every second.
He|Helium|Spotted in the Sun’s light in 1868, decades before anyone found it on Earth.
Li|Lithium|The lightest metal. It floats on water, and reacts with it.
Be|Beryllium|The James Webb telescope’s gold-coated mirrors are made of it.
B|Boron|It helps lab glass survive sudden changes in temperature.
C|Carbon|Diamond and graphite are both pure carbon. Only the bonding differs.
N|Nitrogen|It makes up 78% of the air you’re breathing.
O|Oxygen|The most common element in Earth’s crust, mostly locked up in rock.
F|Fluorine|The most electronegative element of all.
Ne|Neon|It glows red-orange. Most other “neon” colors come from other gases or coatings.
Na|Sodium|It gave older streetlights their yellow glow.
Mg|Magnesium|There is one atom of it at the center of every chlorophyll molecule.
Al|Aluminum|In the 1850s it cost more than gold. Now it’s soda cans.
Si|Silicon|Quartz, most sand and computer chips all start here.
P|Phosphorus|Discovered in 1669 by boiling down a huge amount of urine.
S|Sulfur|It’s behind the smell of onions, garlic and skunks.
Cl|Chlorine|One of every two atoms in table salt.
Ar|Argon|Nearly 1% of the air, and it reacts with almost nothing.
K|Potassium|Bananas are very slightly radioactive because of it.
Ca|Calcium|The most abundant metal in your body.
Sc|Scandium|Mendeleev predicted it before anyone found it.
Ti|Titanium|As strong as many steels at a little over half the weight.
V|Vanadium|Some sea squirts collect it in their blood, and nobody is sure why.
Cr|Chromium|Traces of it make rubies red and emeralds green.
Mn|Manganese|Lumps of it grow on the deep sea floor, millimeters every million years.
Fe|Iron|Fusing past iron costs a star energy instead of releasing it.
Co|Cobalt|It gave Ming porcelain its blue.
Ni|Nickel|Earth’s core is mostly iron with some of this mixed in.
Cu|Copper|Octopus blood uses it to carry oxygen, which turns the blood blue.
Zn|Zinc|It protects steel by corroding first.
Ga|Gallium|It melts in your hand, at about 30 °C.
Ge|Germanium|The first transistor, in 1947, was built with it.
As|Arsenic|Its odd electron count makes it useful for tuning computer chips.
Se|Selenium|Named for the Moon, because tellurium was named for the Earth.
Br|Bromine|One of only two elements that are liquid at room temperature.
Kr|Krypton|From 1960 to 1983 the meter was defined by its orange light.
Rb|Rubidium|GPS satellites carry atomic clocks that run on it.
Sr|Strontium|It makes fireworks red.
Y|Yttrium|One of four elements named after the same Swedish village, Ytterby.
Zr|Zirconium|Its mineral, zircon, holds the oldest known pieces of Earth.
Nb|Niobium|It’s in the superconducting magnets of MRI machines.
Mo|Molybdenum|Bacteria need it to turn nitrogen from the air into food for plants.
Tc|Technetium|The first element made artificially, and the lightest with no stable form.
Ru|Ruthenium|Named for Ruthenia, a Latin name for the lands of the Rus.
Rh|Rhodium|Catalytic converters use it to clean up car exhaust.
Pd|Palladium|It can soak up hundreds of times its own volume of hydrogen.
Ag|Silver|It conducts electricity and heat better than any other metal.
Cd|Cadmium|It gave painters like Monet a bright, lasting yellow.
In|Indium|Touchscreens have a see-through layer that contains it.
Sn|Tin|It has ten stable isotopes, more than any other element.
Sb|Antimony|Its symbol comes from stibium, the Latin name for its ore.
Te|Tellurium|One of the few elements gold will bond with in nature.
I|Iodine|Its vapor is violet, which is where the name comes from.
Xe|Xenon|Ion engines fire it out the back to push spacecraft along.
Cs|Cesium|It defines the second: 9,192,631,770 cycles of a cesium atom.
Ba|Barium|It makes fireworks green.
La|Lanthanum|Camera lenses often use glass made with it.
Ce|Cerium|The sparks from a lighter are mostly this metal burning.
Pr|Praseodymium|It tints glassblowers’ goggles so they can see past the glare.
Nd|Neodymium|The strongest permanent magnets are made with it.
Pm|Promethium|Earth’s whole crust holds only about half a kilogram at any moment.
Sm|Samarium|Its slow decay is used to date some of the oldest rocks.
Eu|Europium|It helps euro banknotes glow under ultraviolet light.
Gd|Gadolinium|Its compounds make MRI scans clearer.
Tb|Terbium|It gave fluorescent lamps and older TVs their green.
Dy|Dysprosium|Its name comes from the Greek for hard to get.
Ho|Holmium|Its atoms are the most magnetic of any natural element.
Er|Erbium|It boosts the light signals in undersea internet cables.
Tm|Thulium|Named for Thule, an old name for the far north.
Yb|Ytterbium|It runs some of the steadiest clocks ever built.
Lu|Lutetium|The hardest and densest of the lanthanides.
Hf|Hafnium|It hid inside zirconium ores until 1923.
Ta|Tantalum|Named for Tantalus, who could never reach the water he stood in.
W|Tungsten|It has the highest melting point of any metal, 3,422 °C.
Re|Rhenium|The last stable element to be found, in 1925.
Os|Osmium|The densest element, about twice as dense as lead.
Ir|Iridium|A thin layer of it worldwide points to the asteroid that ended the dinosaurs.
Pt|Platinum|For 130 years the official kilogram was a cylinder made mostly of it.
Au|Gold|One gram can be hammered into a sheet about a square meter in size.
Hg|Mercury|The only metal that’s liquid at room temperature.
Tl|Thallium|Its name means green shoot, after the bright line in its spectrum.
Pb|Lead|Uranium ends up here after a long chain of decays.
Bi|Bismuth|Its half-life is about a billion times the age of the universe.
Po|Polonium|Marie and Pierre Curie named it after Poland, where she was born.
At|Astatine|The rarest natural element in Earth’s crust.
Rn|Radon|It seeps out of rock and can build up in basements.
Fr|Francium|The last element to be discovered in nature, in 1939.
Ra|Radium|It once made watch dials glow in the dark.
Ac|Actinium|It’s so radioactive that it glows pale blue in the dark.
Th|Thorium|Its decay helps keep the inside of the Earth hot.
Pa|Protactinium|Scientists use it to trace how ocean currents moved long ago.
U|Uranium|The heaviest element found in large amounts in nature.
Np|Neptunium|Named after Neptune, the next planet out from Uranus.
Pu|Plutonium|It powers the Curiosity and Perseverance rovers on Mars.
Am|Americium|Many smoke detectors have a tiny speck of it.
Cm|Curium|Named after Marie and Pierre Curie.
Bk|Berkelium|Named after Berkeley, California, where it was first made.
Cf|Californium|Tiny amounts give off enough neutrons to help start a reactor.
Es|Einsteinium|First found in the debris of the first hydrogen bomb test.
Fm|Fermium|The heaviest element that can be made by adding neutrons in a reactor.
Md|Mendelevium|It was identified in 1955 from only 17 atoms.
No|Nobelium|Named after Alfred Nobel, who started the Nobel Prizes.
Lr|Lawrencium|Named after Ernest Lawrence, who invented the cyclotron.
Rf|Rutherfordium|Named after Ernest Rutherford, who discovered the atomic nucleus.
Db|Dubnium|Named after Dubna, the Russian town whose lab helped find it.
Sg|Seaborgium|Named after Glenn Seaborg while he was alive to see it.
Bh|Bohrium|Named after Niels Bohr. The atom on your badge is his model.
Hs|Hassium|Named after Hesse, the German state where it was first made.
Mt|Meitnerium|Named after Lise Meitner, who helped explain nuclear fission.
Ds|Darmstadtium|Named after Darmstadt, the German city where it was first made.
Rg|Roentgenium|Named after Wilhelm Röntgen, who discovered X-rays.
Cn|Copernicium|Named after Copernicus, who put the Sun at the center.
Nh|Nihonium|Named after Japan. It was the first element discovered in Asia.
Fl|Flerovium|Named after the Flerov Laboratory in Dubna, Russia.
Mc|Moscovium|Named after the region around Moscow.
Lv|Livermorium|Named after the Livermore lab in California.
Ts|Tennessine|Named after Tennessee. The last of all 118 to be found, in 2010.
Og|Oganesson|Named after Yuri Oganessian. Only a few atoms of it have ever existed.`;

const FAMILIES: Record<Family, number[]> = {
  nonmetal: [1, 6, 7, 8, 15, 16, 34],
  noble: [2, 10, 18, 36, 54, 86, 118],
  alkali: [3, 11, 19, 37, 55, 87],
  alkaline: [4, 12, 20, 38, 56, 88],
  metalloid: [5, 14, 32, 33, 51, 52],
  halogen: [9, 17, 35, 53, 85, 117],
  post: [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116],
  lanthanide: Array.from({ length: 15 }, (_, i) => 57 + i),
  actinide: Array.from({ length: 15 }, (_, i) => 89 + i),
  transition: [],
};
const familyOf = (n: number): Family => (Object.keys(FAMILIES) as Family[]).find(f => FAMILIES[f].includes(n)) ?? 'transition';

/** Where an element sits on the usual 18-column table. The two long rows go underneath, in rows 8 and 9. */
function place(n: number): { row: number; col: number } {
  if (n >= 57 && n <= 71) return { row: 8, col: n - 54 };
  if (n >= 89 && n <= 103) return { row: 9, col: n - 86 };
  const starts = [1, 3, 11, 19, 37, 55, 87, 119];
  const row = starts.findIndex((s, i) => n >= s && n < starts[i + 1]) + 1;
  const i = n - starts[row - 1];
  if (row === 1) return { row, col: i === 0 ? 1 : 18 };
  if (row <= 3) return { row, col: i < 2 ? i + 1 : i + 11 };
  if (row <= 5) return { row, col: i + 1 };
  return { row, col: i < 2 ? i + 1 : i - 13 };
}

export const ELEMENTS: Element[] = LINES.split('\n').map((line, i) => {
  const [symbol, name, fact] = line.split('|');
  return { n: i + 1, symbol, name, fact, family: familyOf(i + 1), ...place(i + 1) };
});

export const MAX_LEVEL = ELEMENTS.length;
export const elementOf = (level: number): Element => ELEMENTS[Math.max(1, Math.min(MAX_LEVEL, level)) - 1];

// ── Electrons ──
const ORDER = '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'.split(' ');
const ROOM: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };
/** Atoms that fill out of order: electrons moved, from which subshell, to which */
const SWAPS: Record<number, [number, string, string]> = {
  24: [1, '4s', '3d'], 29: [1, '4s', '3d'], 41: [1, '5s', '4d'], 42: [1, '5s', '4d'], 44: [1, '5s', '4d'], 45: [1, '5s', '4d'], 46: [2, '5s', '4d'], 47: [1, '5s', '4d'],
  57: [1, '4f', '5d'], 58: [1, '4f', '5d'], 64: [1, '4f', '5d'], 78: [1, '6s', '5d'], 79: [1, '6s', '5d'],
  89: [1, '5f', '6d'], 90: [2, '5f', '6d'], 91: [1, '5f', '6d'], 92: [1, '5f', '6d'], 93: [1, '5f', '6d'], 96: [1, '5f', '6d'], 103: [1, '6d', '7p'],
};

/** Electrons in each shell, inside out. Iron is [2, 8, 14, 2]. */
export function shellsOf(n: number): number[] {
  const sub: Record<string, number> = {};
  let left = n;
  for (const s of ORDER) { if (left <= 0) break; const k = Math.min(left, ROOM[s[1]]); sub[s] = k; left -= k; }
  const swap = SWAPS[n];
  if (swap) { sub[swap[1]] -= swap[0]; sub[swap[2]] = (sub[swap[2]] ?? 0) + swap[0]; }
  const shells: number[] = [];
  for (const [s, k] of Object.entries(sub)) if (k > 0) shells[Number(s[0]) - 1] = (shells[Number(s[0]) - 1] ?? 0) + k;
  return shells;
}
