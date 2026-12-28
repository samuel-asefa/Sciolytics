import { useId } from 'react';
import Bunsen, { Buddy } from './Bunsen';

/** Soft cumulus, drawn around its own baseline so it can sit on any horizon. */
function Cloud({ x, y, s = 1, o = 1, drift }: { x: number; y: number; s?: number; o?: number; drift?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="sc-cloud" style={{ opacity: o, animationDuration: drift ? `${drift}s` : undefined, animationName: drift ? undefined : 'none' }}>
        <path d="M-92 0C-112 0 -118 -26 -96 -31C-100 -58 -66 -70 -50 -52C-40 -86 14 -88 24 -54C44 -72 78 -58 74 -31C98 -30 102 0 82 0Z" />
        <path className="sc-cloud-shade" d="M-92 0C-112 0 -118 -26 -96 -31C-86 -16 -60 -14 -44 -24C-30 -10 4 -10 20 -24C38 -12 60 -16 74 -31C98 -30 102 0 82 0Z" />
      </g>
    </g>
  );
}

function Pine({ x, y, s = 1, tone = 'a' }: { x: number; y: number; s?: number; tone?: 'a' | 'b' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={`sc-pine sc-pine-${tone}`}>
      <rect x="-2.500" y="-8" width="5" height="10" rx="2" className="sc-trunk" />
      <path d="M0 -62L13 -38H7L18 -22H10L22 -5H-22L-10 -22H-18L-7 -38H-13Z" strokeLinejoin="round" strokeWidth="5" />
      <path d="M0 -62L13 -38H7L18 -22H10L22 -5H0Z" className="sc-pine-shade" strokeLinejoin="round" />
    </g>
  );
}

function Peak({ d, cap, shade, tone }: { d: string; cap: string; shade: string; tone: string }) {
  return (
    <g>
      <path d={d} className={tone} />
      <path d={shade} className="sc-peak-shade" />
      <path d={cap} className="sc-snow" />
    </g>
  );
}

/** Observatory on the ridge: dome, slit and a warm window. */
function Observatory({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-26" y="-30" width="52" height="32" rx="3" className="sc-wall" />
      <rect x="6" y="-30" width="20" height="32" rx="3" className="sc-wall-shade" />
      <path d="M-31 -30A31 31 0 0 1 31 -30Z" className="sc-dome" />
      <path d="M2 -61A31 31 0 0 1 31 -30H14C14 -44 9 -54 2 -61Z" className="sc-dome-shade" />
      <path d="M-8 -59L-2 -61L4 -30H-6Z" fill="#1b2440" />
      <path d="M-13 -66L-1 -44" stroke="#eef3fa" strokeWidth="7" strokeLinecap="round" />
      <rect x="-33" y="-33" width="66" height="6" rx="3" className="sc-wall" />
      <rect x="-16" y="-18" width="10" height="12" rx="5" fill="#ffd873" />
    </g>
  );
}

const FLOWERS: [number, number, string][] = [
  [120, 398, '#ffd45e'], [196, 412, '#fff'], [288, 392, '#ff9ac4'], [402, 408, '#fff'], [520, 416, '#ffd45e'],
  [980, 404, '#fff'], [1066, 416, '#ff9ac4'], [1152, 394, '#ffd45e'], [1260, 410, '#fff'], [1356, 396, '#ff9ac4'],
];

/**
 * Themeable valley with the lab cast. `footer` fades up into the page,
 * `banner` fills a rounded panel, `night` is the tall sign-in version.
 */
export default function Scene({ variant, className = '', cast = true }: { variant: 'footer' | 'banner' | 'night'; className?: string; cast?: boolean }) {
  const id = useId().replace(/:/g, '');

  if (variant === 'night') {
    const stars = Array.from({ length: 84 }, (_, i) => {
      const x = (i * 193.7) % 640, y = ((i * 127.3) % 470) + 8;
      return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={i % 9 === 0 ? 2.1 : i % 4 === 0 ? 1.4 : 0.9} fill="#fff" opacity={0.35 + ((i * 37) % 60) / 100} className={i % 7 === 0 ? 'sc-twinkle' : undefined} style={{ animationDelay: `${(i % 11) * 0.4}s` }} />;
    });
    return (
      <svg className={`scene scene-night ${className}`} viewBox="0 0 640 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`n-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="nsky-0" /><stop offset="0.5" className="nsky-1" /><stop offset="0.82" className="nsky-2" />
          </linearGradient>
          <radialGradient id={`nm-${id}`}><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="640" height="900" fill={`url(#n-${id})`} />
        {stars}
        <path d="M96 128L170 92L232 138L306 120L352 176" className="sc-constellation" /><g fill="#fff"><circle cx="96" cy="128" r="3.400" /><circle cx="170" cy="92" r="4.200" /><circle cx="232" cy="138" r="3.200" /><circle cx="306" cy="120" r="3.800" /><circle cx="352" cy="176" r="3" /></g>
        <circle cx="496" cy="196" r="130" fill={`url(#nm-${id})`} />
        <circle cx="496" cy="196" r="52" fill="#fff6d8" /><circle cx="478" cy="182" r="9" fill="#f2e2b4" /><circle cx="510" cy="212" r="13" fill="#f2e2b4" /><circle cx="512" cy="174" r="5" fill="#f2e2b4" />
        <Cloud x={120} y={352} s={1.05} o={0.2} drift={70} /><Cloud x={560} y={404} s={0.9} o={0.16} drift={90} />
        <Peak tone="n-far" d="M-40 660L120 420L214 556L330 372L470 580L560 470L700 660Z" shade="M120 420L214 556L190 660H112ZM330 372L470 580L450 660H318ZM560 470L700 660H556Z" cap="M120 420L154 470L136 480L122 466L106 484L88 468ZM330 372L370 432L350 446L332 428L312 448L292 432ZM560 470L586 504L570 512L556 500L540 508L534 502Z" />
        <path className="n-mid" d="M-20 640C70 576 150 590 238 626C340 668 440 570 660 616V900H-20Z" />
        <Observatory x={150} y={606} s={0.95} />
        {[38, 72, 236, 262, 508, 548, 590, 620].map((x, i) => <Pine key={x} x={x} y={[634, 622, 634, 646, 622, 614, 614, 618][i]} s={[0.9, 1.1, 0.8, 1, 1.1, 0.9, 1.2, 0.9][i]} tone="b" />)}
        <path className="n-near" d="M-20 742C90 678 214 690 330 722C440 752 548 706 660 728V900H-20Z" />
        <path className="n-front" d="M-20 836C120 776 260 792 380 812C480 828 580 800 660 806V900H-20Z" />
        {cast && (
          <>
            <g transform="translate(228 612)"><Bunsen size={168} /></g>
            <g transform="translate(112 706)"><Buddy kind="beaker" size={104} mood="cheer" /></g>
            <g transform="translate(410 690)"><Buddy kind="quartz" size={116} /></g>
            <g transform="translate(508 736)"><Buddy kind="sprout" size={82} mood="sleep" /></g>
          </>
        )}
      </svg>
    );
  }

  return (
    <svg className={`scene scene-${variant} ${className}`} viewBox="0 0 1440 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`s-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="sky-0" /><stop offset="0.45" className="sky-1" /><stop offset="0.85" className="sky-2" />
        </linearGradient>
        <radialGradient id={`h-${id}`}><stop offset="0" className="sun-0" /><stop offset="1" className="sun-1" /></radialGradient>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="grass-0" /><stop offset="1" className="grass-1" /></linearGradient>
      </defs>
      <rect width="1440" height="430" fill={`url(#s-${id})`} />
      <circle cx="1010" cy="176" r="190" fill={`url(#h-${id})`} />
      <circle cx="1010" cy="176" r="44" className="sc-sun" />
      <Cloud x={180} y={150} s={1.15} o={0.85} drift={80} />
      <Cloud x={560} y={104} s={0.7} o={0.7} drift={62} />
      <Cloud x={1270} y={128} s={1.05} o={0.85} drift={92} />
      <Cloud x={860} y={76} s={0.5} o={0.55} drift={54} />
      <Peak tone="sc-far" d="M-40 330L150 158L262 262L392 128L560 320L720 226L840 306L1010 180L1150 296L1290 172L1500 330Z" shade="M150 158L262 262L240 330H140ZM392 128L560 320V330H384ZM720 226L840 306V330H712ZM1010 180L1150 296V330H1000ZM1290 172L1500 330H1280Z" cap="M150 158L190 195L172 204L152 190L134 206L112 192ZM392 128L436 178L414 190L394 172L372 192L346 176ZM1010 180L1048 211L1030 220L1010 206L994 218L970 210ZM1290 172L1334 205L1312 214L1290 200L1272 214L1252 204Z" />
      <path className="sc-mist" d="M0 300C200 270 420 318 700 292S1180 276 1440 304V430H0Z" />
      <path className="sc-mid" d="M-20 324C120 262 260 268 420 306C600 348 760 282 920 288C1100 296 1240 246 1460 300V430H-20Z" />
      <Observatory x={1196} y={284} s={1.05} />
      {[[54, 306, 0.9], [92, 296, 1.15], [128, 290, 0.8], [330, 292, 0.9], [366, 300, 1.1], [820, 296, 0.8], [856, 294, 1.05], [1092, 292, 0.95], [1300, 278, 0.95], [1336, 280, 1.2], [1380, 286, 0.9]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} tone="b" />)}
      <path className="sc-near" d="M-20 368C140 306 330 312 520 344C720 378 900 324 1100 330C1250 334 1360 312 1460 330V430H-20Z" />
      <path className="sc-lake" d="M598 366C660 350 790 352 846 364C800 378 660 380 598 366Z" /><path d="M640 362H700M730 368H790" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" opacity="0.6" />
      {[[180, 334, 1.3], [226, 328, 1], [1010, 334, 1.05], [1300, 328, 1.35], [1352, 330, 1]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} />)}
      <path fill={`url(#g-${id})`} d="M-20 412C160 352 380 372 600 392C840 414 1080 362 1460 384V440H-20Z" />
      {FLOWERS.map(([x, y, c]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M0 0V12" className="sc-stem" /><circle r="4.500" fill={c} /><circle r="1.700" fill="#e59a10" /></g>)}
      {cast && (
        <>
          <g transform="translate(648 262)"><Bunsen size={128} /></g>
          <g transform="translate(560 318)"><Buddy kind="beaker" size={82} mood="cheer" /></g>
          <g transform="translate(790 312)"><Buddy kind="quartz" size={90} /></g>
          <g transform="translate(884 338)"><Buddy kind="sprout" size={64} mood="sleep" /></g>
        </>
      )}
    </svg>
  );
}
