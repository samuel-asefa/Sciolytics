import { random } from '../kit.mjs';
/**
 * Every message here is our own sentence. Each one is encrypted below and then decrypted again,
 * and the build stops if the two do not match.
 */
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SQ = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // I and J share a place
const ES = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const mod = (a, n) => ((a % n) + n) % n;
const keyed = (word, abc = AZ) => [...new Set([...word, ...abc])].join('');
const letters = s => s.replace(/[^A-ZÑ]/g, '');
const five = s => s.match(/.{1,5}/g).join(' ');
const swap = (s, from, to) => [...s].map(c => (from.includes(c) ? to[from.indexOf(c)] : c)).join('');
const same = (a, b, what) => { if (a !== b) throw new Error(`codebusters: ${what} does not decrypt: ${a} / ${b}`); };

/** Two alphabets, plain over cipher, in which no letter stands for itself */
function alphabet(r, type, word, abc = AZ) {
  const turn = (s, n) => s.slice(n) + s.slice(0, n);
  const kw = word && keyed(word, abc);
  for (let i = 0; i < 400; i++) {
    const n = r.int(1, abc.length - 1);
    const [p, c] = type === 'K1' ? [kw, turn(abc, n)] : type === 'K2' ? [abc, turn(kw, n)] : type === 'K3' ? [kw, turn(kw, n)] : [abc, r.shuffle([...abc]).join('')];
    if ([...p].every((x, j) => x !== c[j])) return [p, c];
  }
  return null;
}
const porta = (text, key) => [...text].map((ch, i) => { const s = Math.floor(AZ.indexOf(key[i % key.length]) / 2), p = AZ.indexOf(ch); return AZ[p < 13 ? 13 + mod(p + s, 13) : mod(p - 13 - s, 13)]; }).join('');
const spot = (sq, c) => { const i = sq.indexOf(c === 'J' ? 'I' : c); return [Math.floor(i / 5), i % 5]; };
const number = (sq, c) => { const [a, b] = spot(sq, c); return (a + 1) * 10 + b + 1; };
const nihilist = (text, sq, key) => [...text].map((c, i) => number(sq, c) + number(sq, key[i % key.length]));
const BACON = 'ABCDEFGHIKLMNOPQRSTUWXYZ';
const bacon = c => BACON.indexOf(c === 'J' ? 'I' : c === 'V' ? 'U' : c).toString(2).padStart(5, '0').replace(/0/g, 'A').replace(/1/g, 'B');
const MORSE = Object.fromEntries('A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--..'.split(' ').map(s => [s[0], s.slice(1)]));
const GROUPS = [...'.-x'].flatMap(a => [...'.-x'].flatMap(b => [...'.-x'].map(c => a + b + c))).filter(g => g !== 'xxx');
const morse = s => s.split(' ').map(w => [...w].map(c => MORSE[c]).join('x')).join('xx');
const show = g => g.replace(/\./g, '•').replace(/-/g, '–');
function fracMorse(text, key) { let m = morse(text); while (m.length % 3) m += 'x'; const abc = keyed(key); return m.match(/.../g).map(g => abc[GROUPS.indexOf(g)]).join(''); }
function unFrac(cipher, key) { const abc = keyed(key), back = Object.fromEntries(Object.entries(MORSE).map(([a, b]) => [b, a])); return [...cipher].map(c => GROUPS[abc.indexOf(c)]).join('').replace(/x+$/, '').split('xx').map(w => w.split('x').map(l => back[l]).join('')).join(' '); }
function columnar(text, key) { const n = key.length; let t = text; while (t.length % n) t += 'X'; const order = [...key].map((c, i) => [c, i]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(z => z[1]); const col = i => [...t].filter((_, j) => j % n === i).join(''); return { cipher: order.map(col).join(''), plain: t, order }; }
function unColumnar(cipher, order) { const n = order.length, h = cipher.length / n, cols = []; order.forEach((c, i) => (cols[c] = cipher.slice(i * h, (i + 1) * h))); return Array.from({ length: h }, (_, i) => cols.map(c => c[i]).join('')).join(''); }
const homo = (c, row, key) => { const n = 25 * row + 1 + mod(SQ.indexOf(c === 'J' ? 'I' : c) - SQ.indexOf(key[row]), 25); return String(n % 100).padStart(2, '0'); };
const unHomo = (s, key) => { const n = (+s || 100) - 1, row = Math.floor(n / 25); return SQ[mod(n % 25 + SQ.indexOf(key[row]), 25)]; };

const LINES = `TEST THE DEVICE BEFORE YOU PAINT IT BECAUSE PAINT HIDES EVERY CRACK
THE BEST NOTES ARE THE ONES YOU CAN READ IN A HURRY
A GOOD PARTNER ASKS WHAT YOU SEE BEFORE SAYING WHAT THEY THINK
WE LOST THE FIRST MATCH BUT WE FOUND THE MISTAKE THAT CAUSED IT
MEASURE THE SAME THING TWICE AND YOU WILL TRUST IT ONCE
THE GLIDER FLEW FARTHER AFTER WE TOOK WEIGHT OFF THE TAIL
EVERY ROCK ON THIS TABLE IS OLDER THAN ANY STORY ABOUT IT
SHE WROTE DOWN THE WRONG UNIT AND THE WHOLE BRIDGE CAME OUT SHORT
CLOUDS ARE HEAVY BUT THE AIR BELOW THEM IS PATIENT
ASK A SMALL QUESTION FIRST AND THE LARGE ONE GETS EASIER
THE MAP WAS RIGHT AND WE WERE HOLDING IT UPSIDE DOWN
NOBODY REMEMBERS THE SCORE BUT EVERYONE REMEMBERS THE BUS RIDE
A RIVER NEVER TAKES THE SHORT WAY YET IT ALWAYS ARRIVES
KEEP THE FAILED PARTS IN A BOX BECAUSE THEY ARE YOUR BEST TEACHERS
THE OLDEST LIGHT WE CAN SEE LEFT BEFORE THERE WERE ANY STARS
IF YOUR DATA LOOK PERFECT CHECK WHETHER THE SCALE IS TURNED ON
HE PRACTICED THE HARD PART UNTIL IT BECAME THE BORING PART
A LABEL TAKES TWO SECONDS AND SAVES TWENTY MINUTES
THE EGG SURVIVED BUT THE CAPTAIN FAINTED
WRITE THE ANSWER YOU HAVE AND THEN LOOK FOR A BETTER ONE
MOSS GROWS SLOWLY BUT IT HAS NOWHERE ELSE TO BE
OUR ROBOT WORKED AT HOME WHICH IS WHERE WE LEFT THE BATTERY
THE QUIET STUDENT AT THE BACK HAD SOLVED IT AN HOUR AGO
IT IS HARD TO ARGUE WITH A GRAPH THAT HAS A TITLE
NEVER THROW AWAY A STRANGE RESULT UNTIL YOU KNOW ITS NAME
THE LAST FIVE MINUTES ARE LONGER WHEN YOU HAVE A PLAN
WIND SHAPES THE DUNE AND THE DUNE SHAPES THE WIND
A SPARE FUSE WEIGHS NOTHING UNTIL YOU DO NOT HAVE ONE
SOMEONE TAUGHT YOUR TEACHER TOO SO PASS IT ALONG
THE MOON MOVES AWAY FROM US ABOUT AS FAST AS FINGERNAILS GROW
PATIENCE IS A TOOL AND IT FITS IN EVERY TOOLBOX
WE GLUED THE LAST JOINT IN THE CAR ON THE WAY TO THE MEET
FROGS DRINK THROUGH THEIR SKIN SO CLEAN WATER MATTERS TO THEM
A FAST GUESS IS CHEAP AND A WRONG ONE IS NOT
THE VOLCANO GAVE A WEEK OF WARNINGS AND THE TOWN LISTENED
BRING A PENCIL FOR YOURSELF AND ONE FOR WHOEVER FORGOT
THE FIRST DRAFT IS ALLOWED TO BE TERRIBLE BUT NOT INVISIBLE
OCTOPUSES HAVE THREE HEARTS AND STILL GET TIRED
CHECK THE CLOCK BUT DO NOT STARE AT IT
THE SHORTEST PROOF WAS WRITTEN ON A NAPKIN AND NEARLY THROWN OUT
RUST IS JUST IRON REMEMBERING THE AIR
WHEN THE LIGHTS WENT OUT THE GLOW STICKS HAD THEIR MOMENT
READ THE WHOLE QUESTION AND THEN READ THE LAST LINE AGAIN
HALF OF ENGINEERING IS FINDING WHERE YOU PUT THE TAPE
THE CORAL REEF IS A CITY BUILT BY VERY SMALL WORKERS
CURIOUS PEOPLE ARE RARELY BORED ON A LONG WALK
THE BIRD DID NOT READ THE BOOK THAT SAYS IT CANNOT LIVE HERE
SMALL TEAMS WIN WHEN EVERYONE KNOWS THE NEXT STEP
A CLEAN BENCH IS THE CHEAPEST SAFETY EQUIPMENT IN THE ROOM
YOU CANNOT RUSH A PENDULUM BUT YOU CAN SHORTEN IT
THE COMET WILL RETURN LONG AFTER WE HAVE STOPPED WAITING FOR IT
SALT MAKES ICE MELT AND ALSO MAKES IT COLDER
BE KIND TO THE TIMER BECAUSE THE TIMER HAS A HARD JOB
THREE GOOD TRIALS TELL YOU MORE THAN ONE GREAT ONE
THE SECRET INGREDIENT WAS READING THE DIRECTIONS
A SEED CAN WAIT FOR YEARS BUT IT ONLY NEEDS ONE WET SPRING
LEARN THE NAME OF ONE TREE ON YOUR STREET THIS WEEK
THE PARACHUTE OPENED LATE AND SO DID OUR EYES
EVERY EXPERT ONCE HELD THE SCREWDRIVER BY THE WRONG END
GLACIERS WRITE THEIR HISTORY IN SCRATCHES ON THE ROCK
THE CODE WAS EASY ONCE WE STOPPED LOOKING FOR A HARD ONE
SLEEP IS PART OF STUDYING EVEN IF IT TAKES NO NOTES
HER HYPOTHESIS WAS WRONG AND HER REPORT WAS EXCELLENT
BEES DANCE TO GIVE DIRECTIONS AND NEVER GET LOST TWICE
IT TAKES EIGHT MINUTES FOR SUNLIGHT TO FIND YOUR WINDOW
TRADE JOBS WITH YOUR PARTNER ONCE AND YOU WILL BOTH IMPROVE`.split('\n');
const SHORT = `CHECK THE BATTERY FIRST|BRING A SECOND EGG|THE ICE IS OLDER THAN US|LOOK UNDER THE MICROSCOPE|MEET ME AT THE GREENHOUSE|COUNT THE TREE RINGS|HIDE THE KEY IN THE LAB|THE COMET ARRIVES AT DAWN|FOLLOW THE RIVER NORTH|TURN LEFT AT THE FOSSIL|SAVE THE LAST SAMPLE|WATCH THE NEEDLE MOVE|THE MAGNET IS TOO STRONG|OPEN THE VALVE SLOWLY|WE NEED MORE TAPE|THE OWL KNOWS THE WAY|DO NOT SHAKE THE BOTTLE|LEAVE BEFORE THE STORM|THE ANSWER IS IN THE NOTES|ADD ACID TO WATER|LISTEN FOR THE THIRD BELL|PACK THE SPARE WHEEL|THE TIDE TURNS AT NOON|WRITE DOWN THE UNITS|KEEP THE SEEDS DRY|THE LEVER SNAPPED AGAIN|START THE TIMER NOW|A FROG STOLE THE SWITCH|PAINT IT AFTER THE TEST|THE MOON IS OUR LAMP|TRUST THE SECOND TRIAL|BRIDGE HOLDS TEN BRICKS|THE CODE IS NOT A CAESAR|SEND HELP AND SNACKS|MARS HAS TWO SMALL MOONS|LABEL EVERY TUBE|THE BEAKER HAS A CRACK|FIND THE NORTH STAR|WEIGH IT ONE MORE TIME|OUR GLIDER IS ON THE ROOF`.split('|');
const WORDS = `ATOM ORBIT PLANET FOSSIL MAGNET ENZYME GLACIER COMET PRISM LEVER CANYON NEURON CRYSTAL TORNADO BEAKER VOLCANO GALAXY MINERAL BATTERY COMPASS ECLIPSE PULLEY RIVER SPIDER TELESCOPE THUNDER BRIDGE CARBON ROCKET OXYGEN PROTEIN LANTERN MONSOON NEBULA PARTICLE QUARTZ REACTOR SEDIMENT TURBINE VACCINE WETLAND CIRCUIT DIAMOND ESTUARY FRICTION GRANITE HORMONE ISLAND KELVIN LAGOON METEOR NICKEL PENDULUM RADIUS SATURN TUNDRA VECTOR ZEBRA ANTENNA BASALT`.split(' ');
const KEYS = `ORBIT PLANET ROCKET GRANITE TUNDRA COMPASS MAGNET LANTERN RIVER ENZYME CANYON PRISM VOLTAGE HARVEST KITCHEN JUPITER WINTER SAILBOAT TROPHY BICYCLE DOLPHIN FALCON MEADOW THUNDER PYTHON CASTLE VIOLIN WIZARD`.split(' ');
const FIVE = `HOUSE PLANT BRICK MOUTH FLAME CLOUD TIGER WORLD GHOST PIANO TRAIN SUGAR LEMON KNIFE CRANE STORM`.split(' ');
const FOUR = `MARS LAKE BIRD FROG WIND GOLD STEM CORN DUST PAWN FISH JUMP VOLT HAZE LIME ROPE`.split(' ');
const SPANISH = `EL PERRO DE MI TIA DUERME TODO EL DIA EN LA COCINA
LA LLUVIA CAE DESPACIO SOBRE LAS CASAS DEL PUEBLO
NO HAY PEOR ERROR QUE EL QUE NADIE QUIERE VER
EL RIO BAJA DE LA MONTAÑA Y LLEGA AL MAR SIN PRISA
MI HERMANA LEE UN LIBRO NUEVO CADA SEMANA DEL AÑO
LOS NIÑOS BUSCAN CARACOLES EN LA ARENA CUANDO BAJA LA MAREA
LA LUNA NO TIENE LUZ PROPIA PERO NOS ILUMINA LA NOCHE
QUIEN PREGUNTA MUCHO APRENDE MAS QUE QUIEN CALLA SIEMPRE
EL MAESTRO ESCRIBE LA RESPUESTA EN LA PIZARRA CON TIZA BLANCA
EN EL BOSQUE LOS ARBOLES MAS ALTOS RECIBEN LA PRIMERA LUZ
CADA MAÑANA EL GATO ESPERA SU LECHE JUNTO A LA PUERTA
LAS ESTRELLAS SIGUEN AHI AUNQUE NO LAS PUEDAS VER DE DIA
EL TREN DE LAS SEIS SALE TARDE PERO LLEGA A TIEMPO
UNA SEMILLA PEQUEÑA PUEDE SER MAÑANA UN ARBOL ENORME
GUARDA TUS NOTAS PORQUE LAS VAS A NECESITAR EN EL EXAMEN
EL VOLCAN DUERME DESDE HACE SIGLOS PERO LA TIERRA NO OLVIDA
MI ABUELO DICE QUE EL PAN SABE MEJOR CUANDO SE COMPARTE
LA CIENCIA EMPIEZA CON UNA DUDA Y TERMINA CON OTRA`.split('\n');
const SPANISH_KEYS = 'MONTE PLAYA CIELO VERANO LIBRO FUEGO NIEVE CAMINO TIERRA PUERTA'.split(' ');
const SUMS = 'LESS REEFS APPLE, TIDE HEART RACES, BLUE ALL GREEN, SLEEP OCEAN PLANTS, SLEEP STARS ANIMAL, FOOT BAT RACES, SEVEN RIVER PLANET, DIVE SEEDS PULLEY, GOAL TEAM TEAMS, LESS LEAD GRADE, SALT ANT CORAL, TREES TEN SCORE, ZERO SEVEN MIRROR, STARS ALGAE TREATS, READ SEND ROADS, PLUM ALL GREEN, SPEED NINE COLORS, SCALE OCEAN FORCES, EVENT DIVE SCALES, TEAMS ZERO FORCE, MONEY MORE LEMON, SCORE MORE ANIMAL, RACE DEER SEEDS, GEAR SEES SCALE, SEES GAMES CREAM, BEAM TEA WRITE, SAND MOON TREES, ANIMAL MEDAL PLANET, SALT GAS PRISM, NINE GREEN PLANTS, DAY TREES SCORE, ARM PEAR FORCE, WRITE COLOR COLORS, ANT TEAMS MONEY, SLEEP APPLE ANIMAL, RAIN NINE GENES, DATA DATE PLANT, SCORE FOOD CODES, ALL CAKE SPEED, BAT ANT BEES, SCREW REEFS WATER, SEA RIVER STATE, NOTE TREE GREEN, LEAF SAIL APPLE, GAS CARS ORBIT, SUGAR LEG LEMON, BEE TREE READ, RACE NIGHT CREAM, RED CORAL LEMON, LENS CELL COMET, STATE DREAM LENSES, CODES ICE BREAD, BREAD STARS COLOR, LESS EAT APPLE, SEES GAS TRAIN, TEST SCREW WRITE, SALT BALL SPACE, BLUE APPLE SEEDS, STAR RNA NIGHT, READ SEES SPACE, LAVA LAKE RIVER, SLEEP BEE PRISM, CREAM CELL RACES, STEAM FOOT PLANTS, STEM LESS SCALE, TIN WING ALGAE, BAT HEART RIVER, NONE WOLF WHEEL, GAMES BASE STEAM, AIR BEAR THREE, OCEAN GAME GAMES, LESS TEN TONE, OCEAN TIN EIGHT, LEAD TAIL APPLE'.split(', ').map(s => s.split(' '));

/** Every digit assignment for a + b = c, so a puzzle with two answers can never get in */
function solutions(a, b, c) {
  const lead = new Set([a[0], b[0], c[0]]), m = {}, used = [], out = [], at = (w, i) => (i < w.length ? w[w.length - 1 - i] : null);
  const col = (i, carry) => {
    if (out.length > 1) return;
    if (i === c.length) { if (!carry) out.push({ ...m }); return; }
    const t = [at(a, i), at(b, i)], s = at(c, i);
    const pick = j => {
      if (j === 2) {
        const sum = (t[0] ? m[t[0]] : 0) + (t[1] ? m[t[1]] : 0) + carry, d = sum % 10, up = sum > 9 ? 1 : 0;
        if (m[s] !== undefined) { if (m[s] === d) col(i + 1, up); return; }
        if (used[d] || (d === 0 && lead.has(s))) return;
        m[s] = d; used[d] = true; col(i + 1, up); used[d] = false; delete m[s]; return;
      }
      const x = t[j];
      if (!x || m[x] !== undefined) return pick(j + 1);
      for (let d = lead.has(x) ? 1 : 0; d < 10; d++) if (!used[d]) { m[x] = d; used[d] = true; pick(j + 1); used[d] = false; delete m[x]; }
    };
    pick(0);
  };
  col(0, 0);
  return out;
}

export default k => {
  const { r, add } = k;
  const A = 'Aristocrat Cipher', P = 'Patristocrat Cipher', X = 'Xenocrypt Cipher', B = 'Baconian Cipher', O = 'Porta Cipher', N = 'Nihilist Cipher', C = 'Checkerboard Cipher', F = 'Fractionated Morse Cipher', T = 'Complete Columnar Cipher', H = 'Homophonic Cipher', Y = 'Cryptarithm', Q = 'Atbash and Caesar', R = 'Rules & Strategy';
  const three = (word, list = WORDS) => r.shuffle(list.filter(w => w !== word && w.length === word.length)).concat(r.shuffle(list.filter(w => w !== word && w.length !== word.length))).slice(0, 3);

  k.rules(R, `
E | How many students can be on a Codebusters team? | Up to 3 | Up to 2 ; Up to 4 ; Up to 5
E | What may a team bring to Codebusters? | Writing utensils only | A calculator ; One page of notes ; A binder | A resource sheet is provided.
E | How many wrong letters are free in a plaintext answer? | 2 | 0 ; 1 ; 5 | Each one after that costs 100 points.
M | How many errors are free in a cryptarithm answer? | None | 1 ; 2 ; 3
M | Which cipher is new for 2027? | Homophonic | Porta ; Nihilist ; Baconian
M | Which two ciphers were removed for 2027? | Affine and Hill | Porta and Nihilist ; Atbash and Caesar ; Baconian and Checkerboard
M | Which two ciphers appear only in Division B? | Atbash and Caesar | Porta and Nihilist ; Affine and Hill ; Homophonic and Porta
M | What is a crib? | A known piece of the plaintext | A stolen answer key ; A blank square ; A wrong letter | It helps you find the key.
H | What is the special bonus for solving two of the marked questions? | 400 points | 150 points ; 300 points ; 750 points | One earns 150 and three earn 750.`);
  k.terms(R, 'cipher', `
an aristocrat | a letter-for-letter swap with the spaces kept
a patristocrat | a letter-for-letter swap with no spaces, in groups of five
a Xenocrypt | a letter-for-letter swap of a Spanish message
the Baconian cipher | five two-way symbols for each letter
the Porta cipher | paired key letters that each choose one of 13 rows
the Nihilist cipher | row-and-column numbers added to the numbers of a repeating key
the checkerboard cipher | a pair of letters naming a row and a column
Fractionated Morse | dots, dashes and x marks cut into threes and swapped for letters
a complete columnar transposition | the same letters read down columns in key order
the Homophonic cipher | four possible numbers for every letter
Atbash | the alphabet flipped end to end
a Caesar shift | every letter moved the same number of places
a cryptarithm | a sum in which each letter stands for one digit`);
  k.lines(A, `
E | In an aristocrat, what can a letter never stand for? | Itself | A vowel ; A rare letter ; The letter E
E | A one-letter word stands alone in an English aristocrat. What is it? | A or I | E or O ; T or S ; Any letter
E | Which letter is most common in English text? | E | A ; S ; R | T comes next.
M | Where is the keyword in a K1 alphabet? | In the plaintext alphabet | In the ciphertext alphabet ; In both alphabets ; In the first word of the message
M | Where is the keyword in a K2 alphabet? | In the ciphertext alphabet | In the plaintext alphabet ; In both alphabets ; In the last word of the message
H | What makes an alphabet K3? | The same keyed alphabet is in both rows, shifted | Two different keywords are used ; Three letters are left out ; The alphabet runs backward
M | Which three-letter English word is the most common? | THE | AND ; FOR ; YOU
M | A three-letter pattern keeps ending longer words. What should you try first? | ING | THE ; QUE ; ATE`);
  k.lines(X, `
E | Which language is a Xenocrypt in? | Spanish | French ; Latin ; German
M | Which two letters are most common in Spanish? | E and A | T and H ; S and Z ; O and U
M | Which short words should you look for first in a Xenocrypt? | DE, LA, EL and QUE | THE, AND and OF ; LE, UN and ET ; DER, DIE and DAS`);

  // Aristocrats
  const kinds = [['K1', 'Both'], ['K1', 'Both'], ['random', 'Both'], ['K2', 'C'], ['K3', 'C']];
  const asked = new Set();
  LINES.forEach((line, i) => {
    const [type, div] = kinds[i % kinds.length], word = r.pick(KEYS), ab = alphabet(r, type, word);
    if (!ab) return;
    const c = swap(line, ab[0], ab[1]); same(swap(c, ab[1], ab[0]), line, 'aristocrat');
    const how = type === 'random' ? 'a random alphabet' : `a ${type} alphabet`;
    if (i % 3 === 0) { const hint = [...new Set(letters(line))].slice(0, 3).map(x => `${ab[1][ab[0].indexOf(x)]} = ${x}`).join(', '); add({ sub: A, d: 'M', div, q: `Solve this aristocrat, which uses ${how}. You are told that ${hint}.\n${c}`, a: line, x: 'Fill in the letters you are given everywhere, then look for short words.' }); }
    else add({ sub: A, d: type === 'K1' ? 'M' : 'H', div, q: `Solve this aristocrat, which uses ${how}.\n${c}`, a: line, x: type === 'random' ? 'There is no keyword to help, so lean on short words and letter counts.' : `The keyword is ${word}.` });
    if (type !== 'random' && !asked.has(type + word)) { asked.add(type + word); const full = keyed(word), at = r.int(3, 22), rows = `${type === 'K2' ? 'cipher' : 'plain'}: ${full.slice(at)}${full.slice(0, at)}`; const ks = keyed(word).slice(0, new Set(word).size); add({ sub: A, d: 'H', div, q: `This is the keyed row of a solved ${type} aristocrat, starting partway through. What is the keyword, with repeated letters dropped?\n${rows}`, a: ks, w: r.shuffle(KEYS.filter(z => z !== word)).slice(0, 3).map(z => keyed(z).slice(0, new Set(z).size)), x: 'After the keyword, the unused letters run in order.', fact: `keyword ${word}` }); }
  });
  const pattern = w => { const s = [...new Set(w)]; return [...w].map(c => s.indexOf(c)).join(); };
  const POOL = [...WORDS, ...KEYS, ...'LETTER BETTER RABBIT PEOPLE LITTLE BUTTER SUMMER HAMMER COFFEE NEEDLE BOTTLE KITTEN PEPPER BANANA COMMON SETTLE MIRROR CARROT YELLOW SCHOOL STREET PUZZLE'.split(' ')];
  k.calc(A, 'E', 34, q => { const w = q.pick(POOL.filter(z => z.length >= 6)), ab = alphabet(q, 'random'); const o = POOL.filter(z => z.length === w.length && z !== w && pattern(z) !== pattern(w)); if (o.length < 3 || new Set(w).size === w.length) return null; return { q: `In an aristocrat, which word could ${swap(w, ab[0], ab[1])} stand for?`, a: w, w: q.shuffle([...new Set(o)]).slice(0, 3), x: 'Repeated letters must fall in the same places.', mcq: true }; });

  // Patristocrats
  r.shuffle(LINES).slice(0, 36).forEach((line, i) => {
    const type = i % 3 === 2 ? 'K2' : 'K1', word = r.pick(KEYS), ab = alphabet(r, type, word), t = letters(line);
    if (!ab) return;
    const c = swap(t, ab[0], ab[1]); same(swap(c, ab[1], ab[0]), t, 'patristocrat');
    const crib = line.split(' ').sort((a, b) => b.length - a.length)[0];
    add({ sub: P, d: i % 2 ? 'H' : 'M', div: type === 'K2' ? 'C' : 'Both', q: `Solve this patristocrat, which uses a ${type} alphabet. ${i % 2 ? `The message contains the word ${crib}.` : `The keyword is ${word}, and plaintext ${ab[0][0]} is ciphertext ${ab[1][0]}.`}\n${five(c)}`, a: line, x: i % 2 ? `The keyword is ${word}. Slide the crib along until its repeated letters fit.` : 'Write both alphabets out, then read the letters straight off.' });
  });

  // Xenocrypts
  SPANISH.forEach((line, i) => [0, 1].forEach(j => {
    const type = (i + j) % 2 ? 'random' : 'K1', word = r.pick(SPANISH_KEYS), ab = alphabet(r, type, word, ES);
    if (!ab) return;
    const c = swap(line, ab[0], ab[1]); same(swap(c, ab[1], ab[0]), line, 'xenocrypt');
    const hint = j ? ` You are told that ${[...new Set(letters(line))].slice(0, 4).map(x => `${ab[1][ab[0].indexOf(x)]} = ${x}`).join(', ')}.` : '';
    add({ sub: X, d: j ? 'M' : 'H', q: `Solve this Spanish Xenocrypt, which uses a ${type === 'K1' ? 'K1' : 'random'} alphabet.${hint}\n${c}`, a: line, x: type === 'K1' ? `The keyword is ${word}. The alphabet includes Ñ.` : 'E and A are the most common letters. The alphabet includes Ñ.' });
  }));

  // Atbash and Caesar
  const atbash = s => swap(s, AZ, [...AZ].reverse().join('')), caesar = (s, n) => swap(s, AZ, AZ.slice(n) + AZ.slice(0, n));
  SHORT.forEach((line, i) => {
    const n = r.int(1, 25);
    same(caesar(caesar(line, n), 26 - n), line, 'caesar');
    if (i % 2) add({ sub: Q, d: 'E', div: 'B', q: `Decrypt this Atbash message.\n${atbash(line)}`, a: line, x: 'A and Z swap, B and Y swap, and so on.' });
    else add({ sub: Q, d: 'M', div: 'B', q: `Decrypt this Caesar message. The shift is not given.\n${caesar(line, n)}`, a: line, x: `Each letter was moved ${n} place${n > 1 ? 's' : ''} forward.` });
  });
  k.calc(Q, 'E', 22, q => { const w = q.pick(WORDS), n = q.int(1, 25), b = q.pick([0, 1]); return { q: b ? `What does ${atbash(w)} say in Atbash?` : `A Caesar cipher with a shift of ${n} gives ${caesar(w, n)}. What was the word?`, a: w, w: three(w), x: b ? 'Count the same distance from the other end of the alphabet.' : `Move each letter back ${n}.` }; }, { div: 'B' });

  // Baconian
  const looks = [['●', '○'], ['▲', '▽'], ['+', '−'], ['1', '0'], ['♦', '♣'], ['X', 'O']];
  k.calc(B, 'E', 26, q => { const w = q.pick(WORDS.filter(z => z.length <= 6 && !/[JUV]/.test(z))); return { q: `Decode this Baconian message: ${[...w].map(bacon).join(' ')}`, a: w, w: three(w, WORDS), x: 'Read A as 0 and B as 1, and count from A = 0. I and J share a code, and so do U and V.' }; });
  k.calc(B, 'M', 22, q => { const w = q.pick(WORDS.filter(z => z.length <= 7 && !/[JUV]/.test(z))), [a, b] = q.shuffle(q.pick(looks)); return { q: `Decode this Baconian message, where the two symbols stand for A and B: ${[...w].map(c => [...bacon(c)].map(z => (z === 'A' ? a : b)).join('')).join(' ')}`, a: w, w: three(w), x: `${a} is A and ${b} is B. No group can start with BB.` }; });
  SHORT.filter(s => !/[JUV]/.test(s)).slice(0, 14).forEach(line => { const t = letters(line); const c = [...t].map(z => [...bacon(z)].map(b => r.pick([...(b === 'A' ? 'BCDFGHKLMNPRST' : 'AEIOU')])).join('')).join(' '); add({ sub: B, d: 'H', q: `Decode this Baconian message. Vowels are one kind of symbol and consonants are the other.\n${c}`, a: line, x: 'Consonants are A and vowels are B.' }); });
  k.calc(B, 'E', 12, q => { const c = q.pick([...BACON]); return { q: `What is the Baconian code for ${c}?`, a: bacon(c), w: q.shuffle([...BACON].filter(z => z !== c)).slice(0, 3).map(bacon), x: `${c} is number ${BACON.indexOf(c)} when A is 0. Write that in binary.` }; });

  // Porta
  k.calc(O, 'E', 26, q => { const w = q.pick(WORDS), key = q.pick(FOUR), c = porta(w, key); same(porta(c, key), w, 'porta'); return { q: `Decrypt ${c}, a Porta message with the key ${key}.`, a: w, w: three(w), x: 'Write the key over the letters. Each key letter picks a row, and the letters in that row swap.' }; });
  k.calc(O, 'M', 16, q => { const w = q.pick(WORDS), key = q.pick(FOUR), c = porta(w, key); return { q: `Encrypt ${w} with Porta and the key ${key}.`, a: c, w: [porta(w, q.pick(FOUR.filter(z => z !== key))), porta(w, [...key].reverse().join('')), porta(w, key.slice(1) + key[0])], x: 'Letters from A to M always turn into letters from N to Z, and the other way round.' }; });
  SHORT.slice(0, 16).forEach((line, i) => { const key = KEYS[i], t = letters(line), c = porta(t, key); same(porta(c, key), t, 'porta'); add({ sub: O, d: i % 2 ? 'H' : 'M', q: i % 2 ? `Decrypt this Porta message. It starts with ${line.split(' ').slice(0, 2).join(' ')}, and the key is a common word of ${key.length} letters.\n${five(c)}` : `Decrypt this Porta message with the key ${key}.\n${five(c)}`, a: line, x: i % 2 ? `The key is ${key}. Each crib letter narrows a key letter to a pair.` : 'The same steps encrypt and decrypt.' }); });

  // Nihilist and Checkerboard
  k.calc(N, 'M', 28, q => { const w = q.pick(WORDS), sqw = q.pick(KEYS), key = q.pick(FOUR), sq = keyed(sqw.replace(/J/g, 'I'), SQ), c = nihilist(w, sq, key); same(c.map((v, i) => { const n = v - number(sq, key[i % key.length]); return sq[(Math.floor(n / 10) - 1) * 5 + (n % 10) - 1]; }).join(''), w.replace(/J/g, 'I'), 'nihilist'); return { q: `Decrypt this Nihilist message. The square is keyed with ${sqw} and the key is ${key}.\n${c.join(' ')}`, a: w, w: three(w), x: `Key numbers are ${[...key].map(z => number(sq, z)).join(', ')}. Subtract them in turn.` }; });
  SHORT.slice(16, 32).forEach((line, i) => { const sqw = KEYS[i + 4], key = FOUR[i], sq = keyed(sqw.replace(/J/g, 'I'), SQ), t = letters(line), c = nihilist(t, sq, key); add({ sub: N, d: i % 2 ? 'H' : 'M', q: i % 2 ? `Decrypt this Nihilist message. The square is keyed with ${sqw}, the key has 4 letters, and the message starts with ${line.split(' ').slice(0, 2).join(' ')}.\n${c.join(' ')}` : `Decrypt this Nihilist message. The square is keyed with ${sqw} and the key is ${key}.\n${c.join(' ')}`, a: line, x: i % 2 ? `The key is ${key}. Subtract the crib's numbers from the first few sums.` : 'Subtract the key numbers, then look up row and column.' }); });
  k.calc(N, 'E', 14, q => { const sqw = q.pick(KEYS), sq = keyed(sqw.replace(/J/g, 'I'), SQ), c = q.pick([...SQ]); return { q: `A Polybius square is keyed with ${sqw}, with I and J in one cell. What number is ${c}, row first?`, a: `${number(sq, c)}`, w: [String(number(sq, c)).split('').reverse().join('') === String(number(sq, c)) ? (number(sq, c) % 10 < 5 ? number(sq, c) + 1 : number(sq, c) - 1) : +String(number(sq, c)).split('').reverse().join(''), number(sq, q.pick([...SQ].filter(z => z !== c))), number(sq, sq[(sq.indexOf(c) + 5) % 25]), number(sq, sq[(sq.indexOf(c) + 1) % 25])], x: `Write ${keyed(sqw.replace(/J/g, 'I'), SQ).slice(0, 5)} in the first row and keep going.` }; });
  const board = (t, sq, a, b) => [...t].map(z => { const [y, x] = spot(sq, z); return a[y] + b[x]; }).join(' ');
  k.calc(C, 'M', 28, q => { const w = q.pick(WORDS), sqw = q.pick(KEYS), [a, b] = q.some(FIVE, 2), sq = keyed(sqw.replace(/J/g, 'I'), SQ), c = board(w, sq, a, b); same(c.split(' ').map(z => sq[a.indexOf(z[0]) * 5 + b.indexOf(z[1])]).join(''), w.replace(/J/g, 'I'), 'checkerboard'); return { q: `Decrypt this checkerboard message. The square is keyed with ${sqw}, the rows are ${a} and the columns are ${b}.\n${c}`, a: w, w: three(w), x: 'The first letter of each pair names the row and the second names the column.' }; });
  r.shuffle(SHORT).slice(0, 16).forEach((line, i) => { const sqw = KEYS[(i * 3) % KEYS.length], [a, b] = r.some(FIVE, 2), sq = keyed(sqw.replace(/J/g, 'I'), SQ), c = board(letters(line), sq, a, b), all = [new Set(c.split(' ').map(z => z[0])).size, new Set(c.split(' ').map(z => z[1])).size]; const hard = i % 2 && all[0] === 5 && all[1] === 5; add({ sub: C, d: hard ? 'H' : 'M', q: hard ? `Decrypt this checkerboard message. The square is keyed with ${sqw}. The row and column words are not given, but the message starts with ${line.split(' ').slice(0, 2).join(' ')}.\n${c}` : `Decrypt this checkerboard message. The square is keyed with ${sqw}, the rows are ${a} and the columns are ${b}.\n${c}`, a: line, x: hard ? `The rows are ${a} and the columns are ${b}. They are anagrams of the first and second letters you see.` : 'Find each row and column in the keyed square.' }); });

  // Fractionated Morse
  k.calc(F, 'E', 14, q => { const g = q.pick(GROUPS), key = q.pick(KEYS), abc = keyed(key); return { q: `Fractionated Morse with the keyword ${key}: which letter stands for the group ${show(g)}?`, a: abc[GROUPS.indexOf(g)], w: q.shuffle([...abc].filter(z => z !== abc[GROUPS.indexOf(g)])).slice(0, 3), x: `Groups run dot, dash, x in each place, so this is number ${GROUPS.indexOf(g) + 1}.` }; });
  k.calc(F, 'M', 26, q => { const w = q.pick(WORDS), key = q.pick(KEYS), c = fracMorse(w, key); same(unFrac(c, key), w, 'fractionated morse'); return { q: `Decrypt ${c}, a Fractionated Morse message with the keyword ${key}.`, a: w, w: three(w), x: `The groups are ${show([...c].map(z => GROUPS[keyed(key).indexOf(z)]).join(' '))}.` }; });
  SHORT.slice(4, 24).forEach((line, i) => { const key = KEYS[(i * 5) % KEYS.length], c = fracMorse(line, key); same(unFrac(c, key), line, 'fractionated morse'); add({ sub: F, d: i % 2 ? 'H' : 'M', q: i % 2 ? `Decrypt this Fractionated Morse message. It starts with ${line.split(' ').slice(0, -1).join(' ')}.\n${five(c)}` : `Decrypt this Fractionated Morse message with the keyword ${key}.\n${five(c)}`, a: line, x: i % 2 ? `The keyword is ${key}. Write the crib in Morse to fill most of the table.` : 'One x ends a letter and two end a word.' }); });
  k.calc(F, 'E', 12, q => { const w = q.pick(['SOS', ...WORDS.filter(z => z.length <= 6)]); return { q: `Which word is this in Morse code? ${[...w].map(c => show(MORSE[c])).join(' / ')}`, a: w, w: three(w), x: 'Each slash ends a letter.' }; });

  // Complete Columnar
  k.calc(T, 'M', 24, q => { const line = letters(q.pick(SHORT)), key = q.pick(KEYS.filter(z => new Set(z).size === z.length && z.length <= 7)), o = columnar(line, key); same(unColumnar(o.cipher, o.order), o.plain, 'columnar'); return { q: `Decrypt this complete columnar message with the key ${key}.\n${five(o.cipher)}`, a: SHORT.find(s => letters(s) === line), w: q.shuffle(SHORT.filter(s => letters(s) !== line)).slice(0, 3), x: `Each column has ${o.plain.length / key.length} letters. Read them back in the order of ${[...key].sort().join(', ')}.${o.plain.length > line.length ? ' Any X at the end is filler.' : ''}`, free: true }; });
  LINES.filter(s => letters(s).length <= 48).slice(0, 18).forEach((line, i) => { const n = 5 + (i % 4), key = r.shuffle([...AZ]).slice(0, n).join(''), o = columnar(letters(line), key); same(unColumnar(o.cipher, o.order), o.plain, 'columnar'); const crib = line.split(' ').sort((a, b) => b.length - a.length)[0]; add({ sub: T, d: 'H', q: `Decrypt this complete columnar message. It has no more than 9 columns and contains the word ${crib}.\n${five(o.cipher)}`, a: line, x: `There are ${n} columns of ${o.plain.length / n} letters.${o.plain.length > letters(line).length ? ' Any X at the end is filler.' : ''}` }); });
  k.calc(T, 'E', 14, q => { const n = q.pick([24, 28, 30, 32, 35, 36, 40, 42, 45, 48, 54, 56, 60, 63]); const f = [2, 3, 4, 5, 6, 7, 8, 9].filter(z => n % z === 0), no = [4, 5, 6, 7, 8, 9].filter(z => n % z); const g = q.pick(f.filter(z => z >= 4)); return no.length < 3 || !g ? null : { q: `A complete columnar message has ${n} letters. Which of these could be its number of columns?`, a: `${g}`, w: q.shuffle(no).slice(0, 3).map(String), x: `${n} ÷ ${g} = ${n / g} with nothing left over.`, mcq: true }; });

  // Homophonic
  k.calc(H, 'M', 30, q => { const w = q.pick(WORDS), key = q.pick(FOUR), c = [...w].map(z => homo(z, q.int(0, 3), key.replace(/J/g, 'I'))); same(c.map(z => unHomo(z, key.replace(/J/g, 'I'))).join(''), w.replace(/J/g, 'I'), 'homophonic'); return { q: `Decrypt this Homophonic message with the key ${key}: ${c.join(' ')}`, a: w, w: three(w), x: `${key[0]} is 01, ${key[1]} is 26, ${key[2]} is 51 and ${key[3]} is 76. Count up from there, with I and J together.` }; });
  k.calc(H, 'E', 18, q => { const key = q.pick(FOUR.filter(z => !z.includes('J'))), row = q.int(0, 3), c = q.pick([...SQ].filter(z => z !== key[row])); const v = homo(c, row, key); return { q: `A Homophonic table has the key ${key}. Which number from ${['01 to 25', '26 to 50', '51 to 75', '76 to 00'][row]} stands for ${c}?`, a: v, w: [1, -1, 2, -2, 3].map(z => homo(SQ[mod(SQ.indexOf(c) + z, 25)], row, key)), x: `${key[row]} is ${homo(key[row], row, key)} in that row. Count up through the alphabet, with I and J together.` }; });
  SHORT.slice(20, 40).forEach((line, i) => { const key = FOUR.filter(z => !z.includes('J'))[i % 15], t = letters(line), c = [...t].map(z => homo(z, r.int(0, 3), key)); same(c.map(z => unHomo(z, key)).join(''), t.replace(/J/g, 'I'), 'homophonic'); const known = [0, 1, 2, 3].map(row => { const at = c.findIndex(z => Math.floor(((+z || 100) - 1) / 25) === row); return at < 0 ? null : `${c[at]} = ${t[at]}`; }).filter(Boolean); add({ sub: H, d: 'H', q: `Decrypt this Homophonic message. You are told that ${known.join(', ')}.\n${c.join(' ')}`, a: line, x: `The key is ${key}. One known letter fixes a whole row, because each row counts up in order.` }); });

  // Cryptarithms
  SUMS.forEach(([a, b, c], i) => {
    const s = solutions(a, b, c);
    if (s.length !== 1) throw new Error(`codebusters: ${a} + ${b} = ${c} has ${s.length || 'no'} solutions`);
    const m = s[0], n = w => +[...w].map(z => m[z]).join('');
    if (n(a) + n(b) !== n(c)) throw new Error(`codebusters: ${a} + ${b} = ${c} is wrong`);
    const q = random(a + b + c), L = Object.keys(m).sort((x, y) => m[x] - m[y]);
    const base = `${a} + ${b} = ${c}. Each letter stands for one digit, and no number starts with 0.`;
    if (i % 2) add({ sub: Y, d: 'H', q: `${base} What digit does each letter stand for?`, a: L.map(z => `${z} = ${m[z]}`).join(', '), x: `${n(a)} + ${n(b)} = ${n(c)}.`, fact: base });
    else { const giv = q.some(L, 2); const ask = q.pick(L.filter(z => !giv.includes(z))); add({ sub: Y, d: 'M', q: `${base} You are told that ${giv.map(z => `${z} = ${m[z]}`).join(' and ')}. What digit is ${ask}?`, a: `${m[ask]}`, w: q.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(z => z !== m[ask] && !giv.some(g => m[g] === z))).slice(0, 3).map(String), x: `${n(a)} + ${n(b)} = ${n(c)}.`, fact: base }); }
  });
  k.lines(Y, `
E | In a two-number sum, the total has one more digit than either number. What is that extra digit? | 1 | 0 ; 2 ; 9 | Two numbers can carry at most 1.
E | Which digit can no number in a cryptarithm start with? | 0 | 1 ; 5 ; 9
M | A column reads B + B = A with nothing carried in. What do you know about A? | It is even | It is odd ; It is 9 ; It is 0
M | A column reads X + Y = Y. What are the two possible values of X? | 0, or 9 with a carry in | 1 or 2 ; 5 or 6 ; Any digit`);
  k.lines(H, `
E | How many numbers stand for each letter in a Homophonic cipher? | 4 | 1 ; 2 ; 5
E | What does 00 mean in a Homophonic cipher? | 100 | 0 ; A space ; The letter A
M | Why do letter counts fail against a Homophonic cipher? | Each letter can be written in four ways, so no number stands out.
M | How many letters must you know in one band of 25 to fill the whole row? | 1 | 5 ; 12 ; 25 | Every row counts up in order.`);
  k.lines(N, `
M | A Nihilist sum is 22. Which two numbers made it? | 11 and 11 | 10 and 12 ; 20 and 2 ; 15 and 7 | Every digit in the square is 1 to 5.
H | A Nihilist sum is 110. Which two numbers made it? | 55 and 55 | 50 and 60 ; 100 and 10 ; 54 and 56 | It is the largest sum possible.`);
};
