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

// Turf hanging over the cut edge of the soil: a wavy top and a run of uneven lobes
const TURF = (() => {
  let d = 'M1460 422C1080 412 840 438 600 426C380 414 160 412 -20 440V447', x = -20, i = 0;
  while (x < 1460) {
    const w = 15 + ((i * 29) % 19), drop = 13 + ((i * 47) % 19);
    d += `Q${x + w / 2} ${447 + drop} ${x + w} 447`;
    x += w; i += 1;
  }
  return `${d}Z`;
})();

const STONES: [number, number, number, number, number][] = [
  [64, 486, 15, 9, -8], [246, 502, 9, 6, 12], [268, 494, 6, 4, 0], [470, 478, 12, 7, 6], [612, 506, 8, 5, -10], [716, 480, 17, 10, 8], [742, 494, 7, 4.5, 0], [1004, 500, 11, 7, -6], [1136, 476, 14, 8, 10], [1160, 490, 6, 4, 0], [1392, 494, 13, 8, -12],
];

/** Topsoil under the footer's valley: roots under the plants, a worm, and some lost glassware. */
function Soil() {
  return (
    <g>
      <path className="so-earth" d="M-20 440H1460V560H-20Z" />
      <path className="so-rock" d="M-20 530C130 512 300 516 480 530C690 546 860 540 1050 524C1220 510 1360 514 1460 526V562H-20Z" />
      <path className="so-turf" d={TURF} />
      {STONES.map(([x, y, rx, ry, a], i) => <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${a} ${x} ${y})`} className={i % 3 === 1 ? 'so-stone-b' : 'so-stone'} />)}
      {/* under the sprout */}
      <g className="so-root"><path strokeWidth="4.500" d="M916 446C914 468 922 480 916 512" /><path strokeWidth="3" d="M916 462C900 470 892 484 884 502M917 470C934 476 944 488 956 498M917 488C908 498 904 506 900 520" /><path strokeWidth="2" d="M892 482C884 484 878 488 872 494M942 486C948 484 956 484 962 480M919 498C926 504 930 512 932 522" /></g>
      {/* under the pines */}
      <g className="so-root"><path strokeWidth="5" d="M180 446C178 464 186 476 180 500M1304 446C1308 466 1300 480 1306 506" /><path strokeWidth="3" d="M180 460C164 468 156 478 146 492M182 470C196 478 206 484 214 498M1304 460C1288 468 1280 476 1268 488M1305 470C1322 474 1334 486 1342 500" /></g>
      {/* worm */}
      <path className="so-worm" d="M352 496C362 480 376 482 384 494S404 508 414 492" /><path className="so-worm-lit" d="M354 491C363 478 375 479 384 490S403 504 412 490" /><circle cx="413" cy="490" r="1.700" fill="#4b1f24" />
      {/* a dropped test tube, still corked */}
      <g transform="translate(556 488) rotate(-24)">
        <path d="M0 -11H52A11 11 0 0 1 52 11H0Z" fill="#fff" opacity="0.26" /><path d="M14 0H63A11 11 0 0 1 52 11H8Z" className="so-gem" opacity="0.9" /><path d="M6 -6H48" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity="0.6" />
        <rect x="-4" y="-13.500" width="6" height="27" rx="3" fill="#fff" opacity="0.65" /><path d="M-4 -8L-17 -10V10L-4 8Z" fill="#d9a066" />
      </g>
      {/* a small vein of crystals */}
      <g transform="translate(1078 510)"><path className="so-gem" d="M-24 6L-19 -14L-9 -20L-3 6ZM-6 6L0 -26L10 -31L17 6ZM14 6L23 -10L32 -12L34 6Z" /><path className="so-gem-lit" d="M-19 -14L-9 -20L-12 6H-20ZM0 -26L10 -31L6 6H-2ZM23 -10L32 -12L26 6H19Z" /></g>
    </g>
  );
}

const CLOUD_ROWS = [
  { y: 520, s: 1.25, step: 176, n: 10, cls: 'cl-back' },
  { y: 574, s: 1.6, step: 222, n: 8, cls: 'cl-mid' },
  { y: 640, s: 2.1, step: 268, n: 7, cls: 'cl-front' },
];

/** Above the weather: summits poking through a sea of cloud that melts into the page below. */
function CloudSea({ id, className }: { id: string; className: string }) {
  return (
    <svg className={`scene scene-banner ${className}`} viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`c-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="sky-0" /><stop offset="0.5" className="sky-1" /><stop offset="0.85" className="sky-2" /></linearGradient>
        <radialGradient id={`ch-${id}`}><stop offset="0" className="sun-0" /><stop offset="1" className="sun-1" /></radialGradient>
      </defs>
      <rect width="1440" height="640" fill={`url(#c-${id})`} />
      <circle cx="1262" cy="128" r="210" fill={`url(#ch-${id})`} /><circle cx="1262" cy="128" r="50" className="sc-sun" />
      <Cloud x={330} y={86} s={0.62} o={0.7} drift={80} /><Cloud x={1352} y={330} s={0.7} o={0.7} drift={64} />
      <Peak tone="sc-far" d="M150 560L300 376L372 452L430 404L560 560ZM930 560L1070 420L1130 476L1212 372L1370 560Z" shade="M300 376L372 452L352 560H284ZM430 404L560 560H424ZM1070 420L1130 476L1112 560H1060ZM1212 372L1370 560H1200Z" cap="M300 376L340 418L322 430L302 414L282 434L262 422ZM430 404L460 440L444 448L430 436L414 446L400 432ZM1070 420L1096 444L1082 454L1068 442L1052 454L1040 450ZM1212 372L1250 417L1232 428L1212 410L1192 430L1174 418Z" />
      {/* weather balloon */}
      <g transform="translate(98 200)"><g className="sc-bob"><path d="M0 62C-30 40 -42 18 -42 -2A42 42 0 0 1 42 -2C42 18 30 40 0 62Z" fill="#fff" /><path d="M6 -43A42 42 0 0 1 42 -2C42 18 30 40 0 62C16 30 24 -8 6 -43Z" className="sc-dome" opacity="0.45" /><path d="M-26 -10C-25 -20 -20 -27 -12 -31" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M0 62V104" stroke="#fff" strokeWidth="2" /><rect x="-9" y="104" width="18" height="15" rx="4" fill="#ffd45e" /><path d="M-4 111H4" stroke="#a86a00" strokeWidth="2" strokeLinecap="round" /></g></g>
      {/* a balsa glider, straight out of Wright Stuff */}
      <g transform="translate(1040 372) rotate(-9)"><g className="sc-glide"><path d="M-70 6L66 0" stroke="#c98f55" strokeWidth="4" strokeLinecap="round" /><path d="M-14 -4L22 -44L42 -45L14 -3Z" fill="#fff4dc" /><path d="M-14 6L-34 48L-12 49L14 5Z" fill="#f2dcb5" /><path d="M-70 5L-60 -15L-48 -16L-54 4ZM-70 7L-78 23L-65 24L-54 7Z" fill="#fff4dc" /><ellipse cx="68" cy="0" rx="3" ry="19" fill="#fff" opacity="0.75" /></g></g>
      {CLOUD_ROWS.map(({ y, s, step, n, cls }, row) => (
        <g key={cls} className={cls}>
          {Array.from({ length: n }, (_, i) => <Cloud key={i} x={i * step - 40 + row * 60} y={y + ((i * 37) % 26)} s={s * (0.86 + ((i * 53) % 30) / 100)} drift={64 + ((i * 17) % 40)} />)}
          <rect x="-20" y={y - 6} width="1480" height="140" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Themeable valley with the lab cast. `footer` adds a cut through the soil below it and
 * leaves the sky to the page, `banner` fills a rounded panel, `clouds` is the view from
 * above the weather and `night` is the tall sign-in version.
 */
export default function Scene({ variant, className = '', cast = true }: { variant: 'footer' | 'banner' | 'clouds' | 'night'; className?: string; cast?: boolean }) {
  const id = useId().replace(/:/g, '');
  const cut = variant === 'footer';

  if (variant === 'clouds') return <CloudSea id={id} className={className} />;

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
    <svg className={`scene scene-${variant} ${className}`} viewBox={`0 0 1440 ${cut ? 560 : 430}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`s-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="sky-0" /><stop offset="0.45" className="sky-1" /><stop offset="0.85" className="sky-2" />
        </linearGradient>
        <radialGradient id={`h-${id}`}><stop offset="0" className="sun-0" /><stop offset="1" className="sun-1" /></radialGradient>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="grass-0" /><stop offset="1" className="grass-1" /></linearGradient>
      </defs>
      {!cut && <rect width="1440" height="430" fill={`url(#s-${id})`} />}
      <circle cx="1010" cy="176" r="190" fill={`url(#h-${id})`} />
      <circle cx="1010" cy="176" r="44" className="sc-sun" />
      <Cloud x={180} y={150} s={1.15} o={0.85} drift={80} />
      <Cloud x={560} y={104} s={0.7} o={0.7} drift={62} />
      <Cloud x={1270} y={128} s={1.05} o={0.85} drift={92} />
      <Cloud x={950} y={58} s={0.5} o={0.55} drift={54} />
      <Peak tone="sc-far" d="M-40 330L150 158L262 262L392 128L560 320L720 226L840 306L1010 180L1150 296L1290 172L1500 330Z" shade="M150 158L262 262L240 330H140ZM392 128L560 320V330H384ZM720 226L840 306V330H712ZM1010 180L1150 296V330H1000ZM1290 172L1500 330H1280Z" cap="M150 158L190 195L172 204L152 190L134 206L112 192ZM392 128L436 178L414 190L394 172L372 192L346 176ZM1010 180L1048 211L1030 220L1010 206L994 218L970 210ZM1290 172L1334 205L1312 214L1290 200L1272 214L1252 204Z" />
      <path className="sc-mist" d="M0 300C200 270 420 318 700 292S1180 276 1440 304V430H0Z" />
      <path className="sc-mid" d="M-20 324C120 262 260 268 420 306C600 348 760 282 920 288C1100 296 1240 246 1460 300V430H-20Z" />
      <Observatory x={1196} y={284} s={1.05} />
      {[[54, 306, 0.9], [92, 296, 1.15], [128, 290, 0.8], [330, 292, 0.9], [366, 300, 1.1], [820, 296, 0.8], [856, 294, 1.05], [1092, 292, 0.95], [1300, 278, 0.95], [1336, 280, 1.2], [1380, 286, 0.9]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} tone="b" />)}
      <path className="sc-near" d="M-20 368C140 306 330 312 520 344C720 378 900 324 1100 330C1250 334 1360 312 1460 330V430H-20Z" />
      <path className="sc-lake" d="M598 366C660 350 790 352 846 364C800 378 660 380 598 366Z" /><path d="M640 362H700M730 368H790" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" opacity="0.6" />
      {[[180, 334, 1.3], [226, 328, 1], [1010, 334, 1.05], [1300, 328, 1.35], [1352, 330, 1]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} />)}
      <path fill={`url(#g-${id})`} d="M-20 412C160 352 380 372 600 392C840 414 1080 362 1460 384V470H-20Z" />
      {cut && <Soil />}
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
