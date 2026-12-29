/** Emoji for messages and reactions, with the words people search for. */
const LIST = `
👍 yes agree thumbsup +1|👎 no disagree thumbsdown -1|✅ done check yes|❌ no cross wrong|❤️ heart love|🎉 party tada congrats|🔥 fire hot|👀 eyes looking|🙏 thanks please pray|💯 hundred perfect|😂 joy laugh lol|🙌 hooray hands
😀 grin happy smile|😄 smile happy|😁 beaming|😅 sweat phew|🤣 rofl laugh|😊 blush happy|🙂 slight smile|😉 wink|😍 love eyes|🤩 star struck wow|😎 cool sunglasses|🤓 nerd study|🧐 inspect monocle|🤔 think hmm|🤨 raised eyebrow|😐 neutral|😴 sleep tired|😮 surprised wow|😱 scream shock|😬 grimace yikes|😭 cry sob|😢 sad tear|😤 huff determined|😡 angry mad|🤯 mind blown|🥳 party celebrate|😇 angel|🤗 hug|🫡 salute|🫠 melting|🥲 smile tear|😵‍💫 dizzy|🤝 deal handshake partner|👏 clap applause|👋 wave hi hello bye|💪 strong muscle|✌️ peace|🤞 fingers crossed luck|👌 ok|☝️ point up|👇 point down|🖖 vulcan|🧠 brain smart
🧪 test tube chemistry|⚗️ alembic chemistry|🔬 microscope bio|🔭 telescope astronomy|🧬 dna genes|🦠 microbe disease|🧫 petri dish|🌡️ thermometer heat|⚡ circuit electric fast|💡 idea light|🔋 battery|🧲 magnet|⚙️ gear build|🔧 wrench fix|🔨 hammer build|🪚 saw build|📐 triangle ruler|📏 ruler measure|✂️ scissors|🚀 rocket launch|✈️ plane flight|🛩️ glider plane|🪂 parachute|🚗 car vehicle|🎢 roller coaster|🏗️ build tower|🌋 volcano|🪨 rock mineral|💎 gem mineral|🌿 plant botany|🌱 seedling|🌊 water wave|☁️ cloud weather|🌪️ tornado|🌍 earth planet|🪐 saturn planet|🌙 moon|☀️ sun|⭐ star|✨ sparkles|🦴 bone anatomy|🫀 heart anatomy|🫁 lungs anatomy|🔐 cipher lock code|💻 laptop code|🤖 robot|🧮 calculate math
🏆 trophy win|🥇 gold first|🥈 silver second|🥉 bronze third|🏅 medal|🎯 target goal|📚 books study|📖 book read|📝 notes write|✏️ pencil|📌 pin|📎 clip|📅 calendar date|⏰ alarm time|⏳ hourglass time|📣 announce|🔔 bell|📊 chart|🗺️ map|🚌 bus travel|🥽 goggles safety|🥼 lab coat|🎒 backpack bring|🍕 pizza|🍩 donut|🍪 cookie|☕ coffee|🧋 boba|🎵 music|🎮 game|📷 photo|💤 sleep|❓ question|❗ important|⚠️ warning|🆘 help|➕ plus add|🔁 repeat|🚫 no stop`;

export const EMOJI: { char: string; words: string }[] = LIST.trim().split(/[|\n]/).map(x => {
  const i = x.indexOf(' ');
  return { char: x.slice(0, i), words: x.slice(i + 1) };
});

export const QUICK = ['👍', '✅', '🎉', '❤️', '😂', '👀'];

export function findEmoji(q: string, max = EMOJI.length) {
  const t = q.trim().toLowerCase();
  if (!t) return EMOJI.slice(0, max);
  const starts = EMOJI.filter(e => e.words.split(' ').some(w => w.startsWith(t)));
  return [...starts, ...EMOJI.filter(e => !starts.includes(e) && e.words.includes(t))].slice(0, max);
}
