import { useId, type ReactNode } from 'react';
import type { Badge, BadgeArt } from '../../lib/level/badges';

/** rim light, rim dark, face light, face dark */
const METAL: [string, string, string, string][] = [
  ['#f0b48c', '#a9592c', '#fbdcc6', '#dd935f'],
  ['#e9eef4', '#8593a5', '#f8fafc', '#bcc8d6'],
  ['#ffe08a', '#c48410', '#fff3c9', '#f5bf3a'],
  ['#d5ecf5', '#5a89a4', '#f1fafe', '#9ccbe0'],
];
const SPECIAL: [string, string, string, string] = ['#c9b8f7', '#6a4bbf', '#efe9ff', '#a48cec'];

const line = (w = 3) => ({ fill: 'none', strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const });
const ART: Record<BadgeArt, ReactNode> = {
  flame: <><path d="M48 24C52 34 64 39 64 53A16 16 0 0 1 32 53C32 46 36 42 38 36C41 39 42 41 43 44C47 38 48 31 48 24Z" fill="#f0642f" /><path d="M48 46C50 51 55 53 55 59A7 7 0 0 1 41 59C41 54 46 52 48 46Z" fill="#ffd35c" /></>,
  check: <><path d="M42 26V38L31 58C29 62 31 66 36 66H60C65 66 67 62 65 58L54 38V26Z" fill="#fff" /><path d="M36.500 48H59.500L65 58C67 62 65 66 60 66H36C31 66 29 62 31 58Z" fill="#35b374" /><path d="M39 25H57" stroke="#1f7d4e" {...line(4.500)} /><path d="M41 56L46 61L56 51" stroke="#fff" {...line(4)} /></>,
  anvil: <><path d="M28 34H60C60 40 66 42 71 42C68 49 60 51 55 52L57 60H63V66H35V60H41L43 52C34 52 28 46 28 34Z" fill="#4d5f78" /><path d="M28 34H60C60 36 60.500 37.500 61.500 39H29C28.300 37.500 28 36 28 34Z" fill="#8296b3" /><path d="M50 22L55 28M44 20V27M38 22L34 28" stroke="#f0642f" {...line(3)} /></>,
  loop: <><path d="M62 38A17 17 0 1 0 65 51" stroke="#3b78d8" {...line(6)} /><path d="M65 26V40H51" stroke="#3b78d8" {...line(6)} /><path d="M41 49L46.500 54.500L55 44" stroke="#22b35e" {...line(5)} /></>,
  compass: <><circle cx="48" cy="46" r="21" fill="#fff" /><circle cx="48" cy="46" r="21" stroke="#2f6f9f" {...line(4)} /><path d="M48 30L53 46H43Z" fill="#e2483f" /><path d="M48 62L43 46H53Z" fill="#9db4c6" /><circle cx="48" cy="46" r="2.600" fill="#1f4c6d" /></>,
  cards: <><rect x="28" y="31" width="25" height="33" rx="5" fill="#8fb6f7" transform="rotate(-13 40 47)" /><rect x="40" y="28" width="26" height="35" rx="5" fill="#fff" transform="rotate(9 53 45)" /><path d="M48 39L60 41M47 46L56 47.500" stroke="#4f7fe0" {...line(3.400)} /></>,
  bolt: <path d="M53 21L31 50H46L42 71L66 41H51Z" fill="#ffc53d" stroke="#d17f0c" strokeWidth="2.600" strokeLinejoin="round" />,
  chain: <><circle cx="33" cy="54" r="8" fill="#e85c9c" /><circle cx="48" cy="35" r="9.500" fill="#4f7fe0" /><circle cx="63" cy="54" r="8" fill="#35b374" /><path d="M38 47L42 42M54 42L58 47M42 56H54" stroke="#3a4a63" {...line(4)} /></>,
  scroll: <><path d="M34 26H61V60A6 6 0 0 1 55 66H36Z" fill="#fffdf5" /><path d="M34 26A5 5 0 0 0 29 31V34H37V31A4 4 0 0 0 34 26ZM36 66A6 6 0 0 0 42 60V57H67V60A6 6 0 0 1 61 66Z" fill="#e8c48b" /><path d="M42 36L44.500 38.500L49 34M42 47L44.500 49.500L49 45" stroke="#22b35e" {...line(3)} /><path d="M53 37H56M53 48H56" stroke="#c0a67c" {...line(3)} /></>,
  glider: <><path d="M25 49L71 26L56 64L47 53Z" fill="#fff" /><path d="M47 53L71 26L56 64Z" fill="#a9cdf3" /><path d="M47 53L45 65L52 57.500" fill="#4f7fe0" /><path d="M27 60C31 62 35 62 38 60" stroke="#4f7fe0" {...line(2.600)} /></>,
  gem: <><path d="M36 28H60L70 42L48 68L26 42Z" fill="#58c7e8" /><path d="M36 28L42 42H26ZM60 28L54 42H70Z" fill="#a4e4f7" /><path d="M42 42H54L48 68Z" fill="#8bd9f2" /><path d="M36 28H60L54 42H42Z" fill="#d8f5fd" /></>,
  hands: <><path d="M33 65V45A3.600 3.600 0 0 1 40 45V33A3.400 3.400 0 0 1 46.800 33V65Z" fill="#ffb27a" /><path d="M63 65V45A3.600 3.600 0 0 0 56 45V33A3.400 3.400 0 0 0 49.200 33V65Z" fill="#a8683d" /><rect x="31" y="59" width="16" height="9" rx="2.500" fill="#4f7fe0" /><rect x="49" y="59" width="16" height="9" rx="2.500" fill="#e85c9c" /><path d="M48 19V25M35 23L38 28M61 23L58 28" stroke="#f0642f" {...line(3)} /></>,
  swords: <><circle cx="48" cy="49" r="18" fill="#fff" /><circle cx="48" cy="49" r="18" stroke="#e2483f" {...line(4.500)} /><path d="M44 24H52M48 24V30" stroke="#a32d2b" {...line(4)} /><path d="M50 38L42 50H48L46 60L55 47H49Z" fill="#ffc53d" stroke="#d17f0c" strokeWidth="1.600" strokeLinejoin="round" /></>,
  target: <><circle cx="47" cy="48" r="20" fill="#fff" /><circle cx="47" cy="48" r="20" stroke="#e2483f" {...line(5)} /><circle cx="47" cy="48" r="9" stroke="#e2483f" {...line(5)} /><path d="M47 48L65 29" stroke="#3a4a63" {...line(3.600)} /><path d="M61 25L62 32L69 33L74 27L68 26L67 20Z" fill="#4f7fe0" /></>,
  pie: <><path d="M27 46H69L63 63A5 5 0 0 1 58 66H38A5 5 0 0 1 33 63Z" fill="#cfd8e3" /><path d="M25 46C25 33 36 28 48 28C60 28 71 33 71 46Z" fill="#e6a455" /><path d="M41 45V38M40 38H57M54 38V43C54 45 55 45.500 57 45" stroke="#8a4d12" {...line(3)} /></>,
  mole: <><path d="M27 64C27 44 35 31 48 31C61 31 69 44 69 64Z" fill="#6b5a57" /><ellipse cx="48" cy="50" rx="7" ry="5" fill="#f59ab5" /><circle cx="39" cy="43" r="2.200" fill="#221a19" /><circle cx="57" cy="43" r="2.200" fill="#221a19" /><path d="M31 64V58M36 65V59M60 65V59M65 64V58" stroke="#f7c4b0" {...line(4)} /><path d="M24 66H72" stroke="#9a6a3a" {...line(5)} /></>,
  finch: <><path d="M31 53C31 40 40 33 50 33C60 33 65 40 64 48C63 58 55 63 44 63L27 67Z" fill="#c78a4a" /><path d="M63 40L73 45L62 49Z" fill="#6a4a2a" /><circle cx="55" cy="42" r="2.500" fill="#241a10" /><path d="M36 52C42 47 49 48 52 53C48 59 42 60 36 57Z" fill="#8a5a2b" /><path d="M46 63V69M52 62V68" stroke="#6a4a2a" {...line(2.600)} /></>,
  moon: <><circle cx="46" cy="50" r="19" fill="#dfe5ee" /><circle cx="39" cy="45" r="4" fill="#b8c2d1" /><circle cx="50" cy="59" r="5" fill="#b8c2d1" /><circle cx="54" cy="47" r="2.600" fill="#b8c2d1" /><path d="M57 34V19" stroke="#5b6a80" {...line(3)} /><path d="M58 19H73L69 24L73 29H58Z" fill="#e2483f" /></>,
  globe: <><circle cx="48" cy="47" r="21" fill="#5ab3ec" /><path d="M36 30C43 32 45 38 41 42C37 45 34 42 28 47C27 40 30 34 36 30ZM52 45C60 42 66 45 68.500 50C67 58 61 65 53 67C50 60 46 52 52 45ZM52 26C57 27 62 30 65 34C60 36 54 34 52 26Z" fill="#4fbf6f" /></>,
  party: <><path d="M29 67L41 36L60 55Z" fill="#8054c7" /><path d="M36 49L50 63M32 59L38 65" stroke="#ffd35c" {...line(3.400)} /><path d="M51 38C52 31 57 31 56 24M58 45C65 42 66 47 72 44" stroke="#e85c9c" {...line(3.200)} /><circle cx="46" cy="25" r="2.800" fill="#4f7fe0" /><circle cx="67" cy="32" r="3" fill="#ffc53d" /><circle cx="68" cy="56" r="2.800" fill="#35b374" /></>,
};

/** A round medal for the four metals, a star-edged one for special days. Grey until it's earned. */
export default function Medal({ badge, size = 84 }: { badge: Pick<Badge, 'art' | 'metal' | 'got'>; size?: number }) {
  const id = useId().replace(/:/g, '');
  const [rl, rd, fl, fd] = badge.metal === null ? SPECIAL : METAL[badge.metal];
  const edge = badge.metal === null
    ? `M${Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, r = i % 2 ? 39.500 : 45; return `${(48 + Math.cos(a) * r).toFixed(1)} ${(48 + Math.sin(a) * r).toFixed(1)}`; }).join('L')}Z`
    : 'M48 3A45 45 0 1 1 48 93A45 45 0 1 1 48 3Z';
  return (
    <svg className={`medal${badge.got ? '' : ' is-locked'}`} width={size} height={size} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`r${id}`} x1="20" y1="6" x2="78" y2="92" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={rl} /><stop offset="1" stopColor={rd} /></linearGradient>
        <linearGradient id={`f${id}`} x1="26" y1="14" x2="72" y2="84" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={fl} /><stop offset="1" stopColor={fd} /></linearGradient>
      </defs>
      <path d={edge} fill={`url(#r${id})`} strokeLinejoin="round" />
      <circle cx="48" cy="48" r="35.500" fill={`url(#f${id})`} />
      <circle cx="48" cy="48" r="35.500" fill="none" stroke={rd} strokeOpacity="0.35" strokeWidth="1.500" />
      <g transform="translate(5.500 6.500) scale(0.885)">{ART[badge.art]}</g>
      {badge.got && <path className="medal-shine" d="M22 34C26 24 34 17.500 44 16" stroke="#fff" strokeOpacity="0.8" fill="none" strokeWidth="4" strokeLinecap="round" />}
    </svg>
  );
}
