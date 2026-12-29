import type { ReactNode } from 'react';
import Bunsen from './Bunsen';

export type StickerName =
  | 'questions' | 'rush' | 'notes' | 'cards' | 'chart' | 'partner' | 'planner' | 'wiki' | 'tutor' | 'team' | 'medal' | 'builder' | 'bookmark' | 'calendar' | 'key' | 'rules' | 'chat' | 'build' | 'trophy' | 'atom' | 'duel';

const SET: Record<StickerName, { bg: string; line: string; art: ReactNode }> = {
  questions: {
    bg: '#e5e9ff', line: '#cbd3ff',
    art: (
      <>
        <rect x="15" y="4" width="34" height="14" rx="6" fill="#aab6ff" />
        <rect x="8" y="10" width="48" height="48" rx="11" fill="#fff" />
        <circle cx="20" cy="24" r="5" fill="#d9dfff" /><circle cx="20" cy="37" r="5" fill="#5863f0" /><circle cx="20" cy="50" r="5" fill="#d9dfff" />
        <path d="M17.800 37.200l1.600 1.700 3-3.300" stroke="#fff" strokeWidth="1.900" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="30" y="21.500" width="19" height="5" rx="2.500" fill="#e3e7ff" /><rect x="30" y="34.500" width="15" height="5" rx="2.500" fill="#aab6ff" /><rect x="30" y="47.500" width="18" height="5" rx="2.500" fill="#e3e7ff" />
      </>
    ),
  },
  rules: {
    bg: '#fff0e2', line: '#fddfc1',
    art: (
      <>
        <rect x="8" y="5" width="38" height="52" rx="8" fill="#fff" /><path d="M8 13A8 8 0 0 1 16 5H38A8 8 0 0 1 46 13V19H8Z" fill="#ff9d4d" />
        <rect x="14" y="10" width="17" height="4.500" rx="2.250" fill="#ffd9b8" />
        <circle cx="16" cy="28" r="3" fill="#ffb877" /><circle cx="16" cy="38" r="3" fill="#ffb877" /><circle cx="16" cy="48" r="3" fill="#ffb877" />
        <rect x="22" y="26" width="17" height="4" rx="2" fill="#efe7df" /><rect x="22" y="36" width="13" height="4" rx="2" fill="#efe7df" /><rect x="22" y="46" width="10" height="4" rx="2" fill="#efe7df" />
        <g transform="rotate(-38 46 44)"><rect x="27" y="37" width="37" height="14" rx="4" fill="#ffcf4a" /><path d="M33 37v6M39 37v4M45 37v6M51 37v4M57 37v6" stroke="#a86d06" strokeWidth="2.200" strokeLinecap="round" /></g>
      </>
    ),
  },
  chat: {
    bg: '#e2f8f4', line: '#bfece4',
    art: (
      <>
        <path d="M27 21H49A10 10 0 0 1 59 31V40A10 10 0 0 1 52 49.500V59L42 50H27A9 9 0 0 1 18 41V30A9 9 0 0 1 27 21Z" fill="#7fd8c8" />
        <path d="M15 5H40A11 11 0 0 1 51 16V25A11 11 0 0 1 40 36H23L12 46V35.500A11 11 0 0 1 4 25V16A11 11 0 0 1 15 5Z" fill="#fff" />
        <circle cx="17" cy="20.500" r="3.600" fill="#2bb39b" /><circle cx="27.500" cy="20.500" r="3.600" fill="#2bb39b" /><circle cx="38" cy="20.500" r="3.600" fill="#2bb39b" />
        <circle cx="53" cy="14" r="7" fill="#ff6b5e" />
      </>
    ),
  },
  build: {
    bg: '#e0f1f8', line: '#bbdfed',
    art: (
      <>
        <path d="M6 58H58" stroke="#8cc6dc" strokeWidth="4" strokeLinecap="round" /><path d="M8 51H56L51 40H13Z" fill="#2f8fb3" />
        <path d="M17 40V31A6 6 0 0 1 23 25H36L42 40Z" fill="#7cc3dd" /><path d="M23 30H33L36.5 38H22V31A1 1 0 0 1 23 30Z" fill="#fff" />
        <path d="M46 40V20" stroke="#2f8fb3" strokeWidth="4" strokeLinecap="round" />
        <circle cx="46" cy="16" r="13" fill="#fff" /><circle cx="46" cy="16" r="13" fill="none" stroke="#ffc53d" strokeWidth="4" />
        <path d="M46 16V9M46 16L51 19" stroke="#2f8fb3" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  rush: {
    bg: '#eefcd6', line: '#d9f2ac',
    art: (
      <>
        <rect x="26" y="1" width="12" height="9" rx="3" fill="#8bc53f" /><path d="M50 14l5 5" stroke="#8bc53f" strokeWidth="5.500" strokeLinecap="round" />
        <circle cx="32" cy="35" r="26" fill="#a8dc5c" /><circle cx="32" cy="35" r="19.500" fill="#fff" />
        <path d="M35.500 20.500L22.500 38h8l-2.500 12L41.500 32h-8z" fill="#6fae27" />
      </>
    ),
  },
  notes: {
    bg: '#fff8cf', line: '#fbeb9c',
    art: (
      <>
        <path d="M10 14A8 8 0 0 1 18 6H42L54 18V50A8 8 0 0 1 46 58H18A8 8 0 0 1 10 50Z" fill="#fff" /><path d="M42 6L54 18H47A5 5 0 0 1 42 13Z" fill="#f3d655" />
        <rect x="17" y="17" width="17" height="6" rx="3" fill="#f7dd6b" /><rect x="17" y="28" width="13" height="4" rx="2" fill="#eceae0" /><rect x="17" y="35" width="13" height="4" rx="2" fill="#eceae0" /><rect x="17" y="42" width="10" height="4" rx="2" fill="#eceae0" />
        <g transform="rotate(42 46 42)"><rect x="42" y="22" width="9" height="28" fill="#f5b731" /><rect x="42" y="17" width="9" height="6" rx="2.500" fill="#ff9d8a" /><path d="M42 50H51L46.500 59Z" fill="#ffe7bd" /><path d="M45 56L46.500 59L48 56Z" fill="#54401a" /></g>
      </>
    ),
  },
  cards: {
    bg: '#e8f5ff', line: '#cae6fd',
    art: (
      <>
        <rect x="20" y="10" width="38" height="46" rx="8" fill="#b5dcfb" transform="rotate(12 39 33)" />
        <rect x="7" y="8" width="38" height="48" rx="8" fill="#fff" />
        <g stroke="#4facf3" strokeWidth="2.600" fill="none"><ellipse cx="26" cy="30" rx="13" ry="5" transform="rotate(35 26 30)" /><ellipse cx="26" cy="30" rx="13" ry="5" transform="rotate(-35 26 30)" /></g><circle cx="26" cy="30" r="3.400" fill="#ffc53d" />
        <rect x="17" y="47" width="18" height="4" rx="2" fill="#dcecf9" />
      </>
    ),
  },
  chart: {
    bg: '#f3edff', line: '#e0d4fd',
    art: (
      <>
        <rect x="6" y="36" width="11" height="22" rx="4" fill="#d9c9fd" /><rect x="21" y="27" width="11" height="31" rx="4" fill="#c5adfb" /><rect x="36" y="31" width="11" height="27" rx="4" fill="#d9c9fd" /><rect x="50" y="17" width="11" height="41" rx="4" fill="#a783f5" />
        <path d="M9 24L26 14L41 19L56 5" stroke="#7a45e0" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="26" cy="14" r="4.400" fill="#fff" stroke="#7a45e0" strokeWidth="3" /><circle cx="56" cy="5" r="4.400" fill="#ffc53d" />
      </>
    ),
  },
  partner: {
    bg: '#ffedf5', line: '#fbd4e6',
    art: (
      <>
        <circle cx="22" cy="20" r="12" fill="#f58ab9" /><path d="M3 57C3 43 11 35 22 35S41 43 41 57Z" fill="#f58ab9" />
        <circle cx="44" cy="22" r="11" fill="#7cc4f8" stroke="#ffedf5" strokeWidth="3" /><path d="M26 58C26 45 33 37 44 37S62 45 62 58Z" fill="#7cc4f8" stroke="#ffedf5" strokeWidth="3" />
        <circle cx="33" cy="50" r="9" fill="#fff" /><path d="M29 50l3 3 5.500-6" stroke="#e5498c" strokeWidth="3.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  planner: {
    bg: '#fff0e2', line: '#ffdcbc',
    art: (
      <>
        <rect x="6" y="10" width="52" height="48" rx="11" fill="#fff" /><path d="M6 21A11 11 0 0 1 17 10H47A11 11 0 0 1 58 21V25H6Z" fill="#ff9b52" />
        <rect x="17" y="4" width="6" height="13" rx="3" fill="#c9601a" /><rect x="41" y="4" width="6" height="13" rx="3" fill="#c9601a" />
        <rect x="14" y="32" width="9" height="8" rx="3" fill="#ffe3cb" /><rect x="28" y="32" width="9" height="8" rx="3" fill="#ffe3cb" /><rect x="42" y="32" width="9" height="8" rx="3" fill="#ffbf8c" /><rect x="14" y="45" width="9" height="8" rx="3" fill="#ffe3cb" /><circle cx="40" cy="49" r="8" fill="#ff8430" /><path d="M36.500 49l2.500 2.600 4.800-5.200" stroke="#fff" strokeWidth="2.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  wiki: {
    bg: '#ddf8f1', line: '#b9eee1',
    art: (
      <>
        <path d="M32 16C25 9 14 8 5 10V50C14 48 25 49 32 56C39 49 50 48 59 50V10C50 8 39 9 32 16Z" fill="#fff" /><path d="M32 16C39 9 50 8 59 10V50C50 48 39 49 32 56Z" fill="#c4f0e5" />
        <path d="M45 8.500V28L49.500 24L54 28V9Z" fill="#ff8a7a" />
        <path d="M12 21C17 20.500 22 21.500 26 24M12 30C17 29.500 22 30.500 26 33M12 39C17 38.500 22 39.500 26 42" stroke="#5ccdb4" strokeWidth="3.600" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  tutor: { bg: '#e3f4ff', line: '#c3e5fd', art: null },
  team: {
    bg: '#ffeaea', line: '#ffd0d0',
    art: (
      <>
        <path d="M10 8H54V34C54 47 44 55 32 60C20 55 10 47 10 34Z" fill="#ff8d8d" /><path d="M32 8H54V34C54 47 44 55 32 60Z" fill="#ef6c6c" />
        <path d="M32 17l4.300 8.900 9.700 1.300-7.100 6.800 1.800 9.700L32 39l-8.700 4.700 1.800-9.700-7.100-6.800 9.700-1.300z" fill="#fff" />
      </>
    ),
  },
  medal: {
    bg: '#fff3d1', line: '#fce1a0',
    art: (
      <>
        <path d="M16 2H29L38 26L27 32Z" fill="#6ab7f5" /><path d="M48 2H35L26 26L37 32Z" fill="#3f93db" />
        <circle cx="32" cy="41" r="20" fill="#ffc53d" /><circle cx="32" cy="41" r="14" fill="#ffe08a" /><path d="M32 32l2.800 5.800 6.300.800-4.600 4.400 1.200 6.300L32 46.200l-5.700 3.100 1.200-6.300-4.600-4.400 6.300-.800z" fill="#e59a10" />
      </>
    ),
  },
  builder: {
    bg: '#eaeef3', line: '#d3dbe4',
    art: (
      <>
        <rect x="6" y="8" width="52" height="42" rx="9" fill="#fff" /><rect x="13" y="16" width="24" height="5" rx="2.500" fill="#8fa1b5" /><rect x="13" y="26" width="34" height="4.500" rx="2.200" fill="#dbe2ea" /><rect x="13" y="34" width="28" height="4.500" rx="2.200" fill="#dbe2ea" />
        <circle cx="48" cy="46" r="13" fill="#33475c" /><path d="M48 40v12M42 46h12" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" />
      </>
    ),
  },
  bookmark: {
    bg: '#fff0ee', line: '#ffd5cf',
    art: (
      <>
        <path d="M12 12A8 8 0 0 1 20 4H46A8 8 0 0 1 54 12V56C54 59 51 60 49 58L33 45L17 58C15 60 12 59 12 56Z" fill="#ff8a7a" />
        <path d="M33 4H46A8 8 0 0 1 54 12V56C54 59 51 60 49 58L33 45Z" fill="#ef6a59" />
        <path d="M22 15H40" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.9" /><path d="M22 26H34" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      </>
    ),
  },
  calendar: {
    bg: '#e4f3ff', line: '#c2e2fc',
    art: (
      <>
        <rect x="5" y="9" width="54" height="50" rx="11" fill="#fff" /><path d="M5 20A11 11 0 0 1 16 9H48A11 11 0 0 1 59 20V25H5Z" fill="#4facf3" />
        <rect x="17" y="3" width="6" height="13" rx="3" fill="#1f78c8" /><rect x="41" y="3" width="6" height="13" rx="3" fill="#1f78c8" />
        <path d="M23 31V53" stroke="#33475c" strokeWidth="3.600" strokeLinecap="round" /><path d="M24 32C31 27 36 37 45 32V44C36 49 31 39 24 44Z" fill="#ffc53d" />
      </>
    ),
  },
  key: {
    bg: '#f0ebff', line: '#dbd0fc',
    art: (
      <>
        <path d="M36 30L58 52V59H49V53H43V47H37L30 40Z" fill="#b99bf8" />
        <circle cx="24" cy="24" r="19" fill="#9a74ee" /><circle cx="24" cy="24" r="19" fill="#fff" opacity="0.14" /><circle cx="19" cy="19" r="6.500" fill="#f0ebff" />
      </>
    ),
  },
  trophy: {
    bg: '#fff1cf', line: '#fbdf9c',
    art: (
      <>
        <path d="M17 12H8C6 24 11 31 20 32M47 12H56C58 24 53 31 44 32" stroke="#f0a92b" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M15 5H49V22C49 34 42 41 32 41C22 41 15 34 15 22Z" fill="#ffc53d" /><path d="M32 5H49V22C49 34 42 41 32 41Z" fill="#f5ae22" />
        <path d="M28 40H36V50H28Z" fill="#e59a10" /><rect x="18" y="49" width="28" height="10" rx="3.500" fill="#6a4bbf" /><rect x="25" y="52" width="14" height="3.600" rx="1.800" fill="#c9b8f7" />
        <path d="M32 12l2.700 5.500 6 .900-4.300 4.200 1 6L32 25.800l-5.400 2.800 1-6-4.300-4.200 6-.900z" fill="#fff" />
      </>
    ),
  },
  atom: {
    bg: '#e3edff', line: '#c5d9fd',
    art: (
      <>
        <ellipse cx="32" cy="32" rx="28" ry="11" fill="none" stroke="#6ea2f5" strokeWidth="4" /><ellipse cx="32" cy="32" rx="28" ry="11" fill="none" stroke="#4f7fe0" strokeWidth="4" transform="rotate(60 32 32)" /><ellipse cx="32" cy="32" rx="28" ry="11" fill="none" stroke="#8fb6f7" strokeWidth="4" transform="rotate(120 32 32)" />
        <circle cx="32" cy="32" r="8" fill="#ff7d5c" /><circle cx="29.500" cy="29.500" r="2.600" fill="#ffd0c2" /><circle cx="59" cy="29" r="4.500" fill="#ffc53d" /><circle cx="20" cy="8.500" r="4.500" fill="#ffc53d" /><circle cx="19" cy="55" r="4.500" fill="#ffc53d" />
      </>
    ),
  },
  duel: {
    bg: '#ffe7e4', line: '#fbccc5',
    art: (
      <>
        <rect x="19" y="2" width="8" height="6" rx="2" fill="#a32d2b" /><circle cx="23" cy="27" r="19" fill="#ff7d6b" /><circle cx="23" cy="27" r="13" fill="#fff" /><path d="M23 27V18M23 27L29 30" stroke="#a32d2b" strokeWidth="3.400" strokeLinecap="round" />
        <circle cx="42" cy="42" r="21" fill="#ffe7e4" /><rect x="38" y="18" width="8" height="6" rx="2" fill="#1f5f97" /><circle cx="42" cy="42" r="18" fill="#5fa8f5" /><circle cx="42" cy="42" r="12" fill="#fff" /><path d="M42 42V34M42 42L36 45" stroke="#1f5f97" strokeWidth="3.400" strokeLinecap="round" />
      </>
    ),
  },
};

/** Pastel tile with a small flat illustration: the app's product icon set. */
export default function Sticker({ name, size = 88, className = '' }: { name: StickerName; size?: number; className?: string }) {
  const s = SET[name];
  return (
    <span className={`sticker ${className}`} style={{ ['--st' as string]: s.bg, ['--st-line' as string]: s.line, ['--st-size' as string]: `${size}px` }} aria-hidden="true">
      {name === 'tutor' ? <Bunsen shadow={false} mood="cheer" /> : <svg viewBox="0 0 64 64" focusable="false">{s.art}</svg>}
    </span>
  );
}
