/**
 * Names for the public leagues. They're picked from these two lists and never typed, so nobody can put
 * a real name, a school or anything rude on the board. The database only stores the positions in the
 * lists: add new words at the end, and never remove or reorder any.
 */
export const FIRST = 'Quiet Swift Bright Calm Bold Clever Steady Brave Quick Silent Golden Silver Amber Scarlet Crimson Violet Emerald Sapphire Copper Ivory Misty Frosty Sunny Stormy Northern Southern Eastern Western Coastal Alpine Arctic Desert Wild Noble Lucky Happy Gentle Mighty Rapid Agile Nimble Sharp Keen Patient Curious Daring Loyal Proud Humble Cosmic Lunar Solar Stellar Electric Midnight Morning Evening Winter Summer Autumn Royal Rustic Modern Hidden'.split(' ');
export const SECOND = 'Falcon Otter Fox Wolf Hawk Owl Bear Lynx Raven Heron Eagle Tiger Panther Jaguar Leopard Cheetah Lion Puma Cougar Bobcat Badger Beaver Bison Moose Elk Deer Hare Rabbit Marten Seal Dolphin Orca Whale Shark Marlin Salmon Turtle Penguin Puffin Pelican Crane Swan Sparrow Robin Finch Wren Osprey Condor Kestrel Kingfisher Gecko Iguana Cobra Viper Python Panda Koala Horse Mustang Stallion Zebra Gazelle Antelope Mongoose'.split(' ');

export interface Alias { a: number; b: number; n: number }
export const aliasName = ({ a, b, n }: Alias) => `${FIRST[a] ?? FIRST[0]} ${SECOND[b] ?? SECOND[0]} ${n}`;
export function newAlias(): Alias {
  const r = crypto.getRandomValues(new Uint32Array(3));
  return { a: r[0] % FIRST.length, b: r[1] % SECOND.length, n: 1 + (r[2] % 99) };
}

/** Faces for the board. More open up as you level. */
export const FACES: { name: string; level: number }[] = [
  { name: 'Bunsen', level: 1 }, { name: 'Beaker', level: 1 }, { name: 'Quartz', level: 1 }, { name: 'Sprout', level: 1 },
  { name: 'Comet', level: 5 }, { name: 'Volcano', level: 10 }, { name: 'Tardigrade', level: 16 }, { name: 'Saturn', level: 24 },
  { name: 'Octopus', level: 34 }, { name: 'Trilobite', level: 46 }, { name: 'Astronaut', level: 60 }, { name: 'Black hole', level: 79 },
];
