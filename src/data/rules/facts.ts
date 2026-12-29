// Written by `npm run rules`. Edit the sheets in ./text instead.
import type { Division } from '../../lib/events';
import type { RuleFacts } from '../../lib/rulesFormat';

export interface RuleSummary {
  sum: string;
  trial: boolean;
  /** Has a 3D model */
  model: boolean;
  /** Printed page in each division's manual */
  pages: Partial<Record<Division, number>>;
  facts: Partial<Record<Division, RuleFacts>>;
  /** Lines that are new or changed for 2027 */
  fresh: Partial<Record<Division, number>>;
}

export const RULE_FACTS: Record<string, RuleSummary> = {
 anatomy: {
  sum: "A test or a set of stations on the respiratory, digestive and immune systems.",
  trial: false,
  model: false,
  pages: { B: 3, C: 3
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }
  },
  fresh: { B: 9, C: 11
  }
 },
 astronomy: {
  sum: "Questions on how stars evolve in normal and starburst galaxies, using charts, spectra and distance math.",
  trial: false,
  model: false,
  pages: { C: 6
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "Two binders, two laptops or tablets, or one of each", calc: "IV" }
  },
  fresh: { C: 0
  }
 },
 boomilever: {
  sum: "Build a wooden arm that hangs from a wall bolt and holds a bucket of sand 40 to 45 cm away. The best load for its weight wins.",
  trial: false,
  model: true,
  pages: { B: 5, C: 7
  },
  facts: { B: { team: "2", time: "10 minutes", notes: "None listed", eye: "B", impound: "No" }, C: { team: "2", time: "10 minutes", notes: "None listed", eye: "B", impound: "No" }
  },
  fresh: { B: 2, C: 1
  }
 },
 botany: {
  sum: "A test or stations on how plants are built, how they live and how people use them.",
  trial: false,
  model: false,
  pages: { B: 11, C: 13
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }
  },
  fresh: { B: 0, C: 0
  }
 },
 "chemistry-lab": {
  sum: "Lab tasks and questions on gases and kinetics, each worth half your score.",
  trial: false,
  model: false,
  pages: { C: 14
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet each, both sides", eye: "C", calc: "III" }
  },
  fresh: { C: 3
  }
 },
 "circuit-lab": {
  sum: "A written test on electricity and electronics, plus hands-on tasks with a breadboard and multimeter.",
  trial: false,
  model: false,
  pages: { B: 12, C: 16
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "Any amount, on paper", calc: "III" }, C: { team: "2", time: "50 minutes", notes: "Any amount, on paper", calc: "III" }
  },
  fresh: { B: 9, C: 9
  }
 },
 "code-craze": {
  sum: "Quizzes, debugging and coding on CodeHS, based on this year’s practice module.",
  trial: true,
  model: false,
  pages: { B: 63, C: 66
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "None" }, C: { team: "2", time: "50 minutes", notes: "None" }
  },
  fresh: { B: 2, C: 2
  }
 },
 codebusters: {
  sum: "Decode as many secret messages as you can, starting with one timed question.",
  trial: false,
  model: false,
  pages: { B: 14, C: 18
  },
  facts: { B: { team: "3", time: "50 minutes", notes: "None. A resource sheet is provided" }, C: { team: "3", time: "50 minutes", notes: "None. A resource sheet is provided" }
  },
  fresh: { B: 4, C: 4
  }
 },
 "crime-busters": {
  sum: "Test mystery powders, liquids and metals, study the evidence and write up who did it.",
  trial: false,
  model: false,
  pages: { B: 16
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet each, both sides", eye: "C", calc: "II" }
  },
  fresh: { B: 1
  }
 },
 "designer-genes": {
  sum: "Genetics from Mendel to gene editing, with an emphasis on data and calculations.",
  trial: false,
  model: false,
  pages: { C: 20
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }
  },
  fresh: { C: 8
  }
 },
 "disease-detectives": {
  sum: "Investigate outbreaks and public health problems with data. It’s about method, not memorizing diseases.",
  trial: false,
  model: false,
  pages: { B: 18, C: 22
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }
  },
  fresh: { B: 1, C: 0
  }
 },
 "dynamic-planet": {
  sum: "Earth’s fresh water this season: rivers, lakes, wetlands, groundwater and the water cycle.",
  trial: false,
  model: false,
  pages: { B: 20, C: 24
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One binder, any size", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One binder, any size", calc: "II" }
  },
  fresh: { B: 0, C: 0
  }
 },
 "elastic-launch-glider": {
  sum: "New this season. Build a small glider, launch it with an elastic band on a handle and keep it in the air.",
  trial: false,
  model: true,
  pages: { B: 22
  },
  facts: { B: { team: "2", time: "10 minutes", notes: "Your flight log", eye: "B" }
  },
  fresh: { B: 10
  }
 },
 "electric-vehicle": {
  sum: "Build a battery-powered car that pushes a water bottle down the track, then backs up and stops on a target. Low score wins.",
  trial: false,
  model: true,
  pages: { C: 26
  },
  facts: { C: { team: "2", time: "12 minutes", notes: "Impounded papers only", impound: "Yes" }
  },
  fresh: { C: 19
  }
 },
 "engineering-cad": {
  sum: "Read engineering drawings, model the parts together in Onshape and put them into an assembly.",
  trial: false,
  model: false,
  pages: { C: 32
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "None" }
  },
  fresh: { C: 2
  }
 },
 "experimental-design": {
  sum: "Design, run and write up an experiment on the spot with materials you’ve never seen.",
  trial: false,
  model: false,
  pages: { B: 25, C: 33
  },
  facts: { B: { team: "3", time: "50 minutes", notes: "None listed", eye: "C", calc: "II" }, C: { team: "3", time: "50 minutes", notes: "None listed", eye: "C", calc: "III" }
  },
  fresh: { B: 0, C: 0
  }
 },
 "food-science": {
  sum: "The science of milk: run experiments at home, do lab tasks on the day and take a test.",
  trial: false,
  model: false,
  pages: { B: 27
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet each, both sides", eye: "C", calc: "III", impound: "Yes" }
  },
  fresh: { B: 0
  }
 },
 forensics: {
  sum: "Test powders, plastics, fibers and hair, read the evidence and write up who did it.",
  trial: false,
  model: false,
  pages: { C: 35
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet each, both sides", eye: "C", calc: "III" }
  },
  fresh: { C: 1
  }
 },
 general: {
  sum: "These apply to every event. When an event sheet says something different, the event sheet wins.",
  trial: false,
  model: false,
  pages: { B: 1, C: 1
  },
  facts: { B: {}, C: {}
  },
  fresh: { B: 0, C: 0
  }
 },
 heredity: {
  sum: "Genetics from Punnett squares to PCR, with an emphasis on data and calculations.",
  trial: false,
  model: false,
  pages: { B: 29
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", calc: "II" }
  },
  fresh: { B: 4
  }
 },
 hovercraft: {
  sum: "Build a craft that floats on air, carries nickels down a track and arrives at a set time.",
  trial: false,
  model: true,
  pages: { B: 31, C: 37
  },
  facts: { B: { team: "2", time: "10 minutes", notes: "Impounded papers only", eye: "B", calc: "III", impound: "Yes" }, C: { team: "2", time: "10 minutes", notes: "Impounded papers only", eye: "B", calc: "III", impound: "Yes" }
  },
  fresh: { B: 15, C: 15
  }
 },
 hydraulics: {
  sum: "Build a syringe-powered arm that pushes batteries across a line, and take a test on fluids.",
  trial: true,
  model: true,
  pages: { B: 64, C: 67
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "Any amount, on paper", calc: "III", impound: "Yes" }, C: { team: "2", time: "50 minutes", notes: "Any amount, on paper", calc: "III", impound: "Yes" }
  },
  fresh: { B: 0, C: 0
  }
 },
 "junkyard-challenge": {
  sum: "Build a device on the spot, from materials you packed, to solve a challenge you only learn that day.",
  trial: true,
  model: false,
  pages: { C: 70
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "None listed", eye: "B", impound: "Yes" }
  },
  fresh: { C: 0
  }
 },
 meteorology: {
  sum: "Severe weather and storms this season. At least half the questions ask you to read weather data.",
  trial: false,
  model: false,
  pages: { B: 35
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One binder, any size", calc: "II" }
  },
  fresh: { B: 1
  }
 },
 "mission-possible": {
  sum: "Build a chain-reaction machine that starts with a coin and ends by dropping a pack of gum on a tray.",
  trial: false,
  model: true,
  pages: { C: 41
  },
  facts: { C: { team: "2", time: "40 minutes", notes: "Your action list", eye: "C", impound: "State and Nationals only" }
  },
  fresh: { C: 0
  }
 },
 "ping-pong-parachute": {
  sum: "Launch a bottle rocket with air and keep a ping pong ball on a parachute in the air as long as you can.",
  trial: false,
  model: true,
  pages: { B: 37, C: 46
  },
  facts: { B: { team: "2", time: "5 minutes", notes: "Your practice log", eye: "B" }, C: { team: "2", time: "5 minutes", notes: "Your practice log", eye: "B" }
  },
  fresh: { B: 8, C: 8
  }
 },
 "protein-builders": {
  sum: "Fold a short protein from an amino acid sequence, then take a test on how proteins hold their shape.",
  trial: true,
  model: false,
  pages: { B: 67
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet each, both sides" }
  },
  fresh: { B: 0
  }
 },
 "protein-modeling": {
  sum: "Build a scale model of part of a flu protein at home, then take a test using protein software.",
  trial: false,
  model: false,
  pages: { C: 48
  },
  facts: { C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet each, both sides", impound: "Yes" }
  },
  fresh: { C: 4
  }
 },
 "remote-sensing": {
  sum: "Read satellite images and data. Division B maps the Earth’s surface, and Division C studies climate change.",
  trial: false,
  model: false,
  pages: { B: 39, C: 50
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One binder, any size", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One binder, any size", calc: "II" }
  },
  fresh: { B: 0, C: 2
  }
 },
 "rocks-and-minerals": {
  sum: "Identify rocks and minerals and explain how they formed, usually by moving between stations.",
  trial: false,
  model: false,
  pages: { B: 41, C: 52
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One binder, one field guide and the official list", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One binder, one field guide and the official list", calc: "II" }
  },
  fresh: { B: 4, C: 7
  }
 },
 "roller-coaster": {
  sum: "Build a track that keeps a ball rolling for a set time, with elevators and a loop for extra points.",
  trial: false,
  model: true,
  pages: { B: 46
  },
  facts: { B: { team: "2", time: "12 minutes", notes: "Impounded papers only", eye: "B", impound: "Yes" }
  },
  fresh: { B: 0
  }
 },
 scrambler: {
  sum: "Use a falling mass to launch a car that carries a raw egg and stops just short of a wall. Low score wins.",
  trial: false,
  model: true,
  pages: { B: 49
  },
  facts: { B: { team: "2", time: "12 minutes", notes: "Impounded papers only", eye: "B", calc: "III", impound: "Yes" }
  },
  fresh: { B: 12
  }
 },
 "solar-system": {
  sum: "Could life exist there? Planets, moons, small bodies and exoplanets, with math you do by hand.",
  trial: false,
  model: false,
  pages: { B: 55
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "Two 8.5 × 11 in. sheets, both sides", calc: "None allowed" }
  },
  fresh: { B: 1
  }
 },
 thermodynamics: {
  sum: "Build a box that uses a heat lamp to warm a cup of water, predict its final temperature and take a test.",
  trial: false,
  model: true,
  pages: { B: 56, C: 57
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "Any amount, on paper", calc: "III", impound: "Yes" }, C: { team: "2", time: "50 minutes", notes: "Any amount, on paper", calc: "III", impound: "Yes" }
  },
  fresh: { B: 0, C: 1
  }
 },
 "water-quality": {
  sum: "Saltwater this season: ocean and estuary ecology, coral reef life, water data and a salinity meter you build.",
  trial: false,
  model: false,
  pages: { B: 59, C: 60
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", eye: "C", calc: "II" }, C: { team: "2", time: "50 minutes", notes: "One 8.5 × 11 in. sheet, both sides", eye: "C", calc: "II" }
  },
  fresh: { B: 1, C: 3
  }
 },
 "wright-stuff": {
  sum: "Build a light indoor airplane powered by a rubber band and keep it in the air as long as you can.",
  trial: false,
  model: false,
  pages: { C: 62
  },
  facts: { C: { team: "2", time: "15 minutes", notes: "Your flight log" }
  },
  fresh: { C: 0
  }
 },
 "write-it-do-it": {
  sum: "One partner sees an object and writes how to build it. The other builds it from the writing alone.",
  trial: false,
  model: false,
  pages: { B: 61
  },
  facts: { B: { team: "2", time: "50 minutes", notes: "None" }
  },
  fresh: { B: 0
  }
 }
};
