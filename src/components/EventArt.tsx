import { useId } from 'react';
import type { ReactNode } from 'react';

/** Cog outline centred on the origin. */
function gear(r: number, teeth: number, depth: number) {
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const s = (Math.PI * 2) / teeth;
    const p = (ang: number, rad: number) => `${(Math.cos(ang) * rad).toFixed(1)} ${(Math.sin(ang) * rad).toFixed(1)}`;
    d += `${i ? 'L' : 'M'}${p(a, r)}L${p(a + s * 0.12, r + depth)}L${p(a + s * 0.42, r + depth)}L${p(a + s * 0.54, r)}`;
  }
  return d + 'Z';
}

/** One full turn is 120 units long and the strand runs a turn past the frame, so sliding it by 120 reads as DNA turning. */
function helix() {
  const at = (y: number) => Math.sin(((y + 78) / 60) * Math.PI) * 24;
  const strand = (k: number) => Array.from({ length: 75 }, (_, i) => { const y = -80 + i * 3.8; return `${(at(y) * k).toFixed(1)} ${y.toFixed(1)}`; }).join('L');
  const rungs = Array.from({ length: 19 }, (_, i) => {
    const y = -72 + i * 15, x = at(y).toFixed(1), even = i % 2 === 0;
    return <g key={i} strokeWidth="5"><path d={`M${x} ${y}H0`} stroke={even ? '#ffd45e' : '#7ff0d8'} /><path d={`M0 ${y}H${(-at(y)).toFixed(1)}`} stroke={even ? '#ff9ac4' : '#8fc7ff'} /></g>;
  });
  return { a: `M${strand(1)}`, b: `M${strand(-1)}`, rungs };
}
const HELIX = helix();

/**
 * A part that moves while the card is pointed at or selected. `a` is an animation from
 * personality.css; `o` is the pivot in drawing units (default: the part's own centre).
 * Every animation starts from the resting pose and is paused, never reset, on the way out.
 */
function Live({ a, o, children }: { a: string; o?: [number, number]; children: ReactNode }) {
  return <g className="ea" style={{ animation: a, transformBox: o ? 'view-box' : 'fill-box', transformOrigin: o ? `${o[0]}px ${o[1]}px` : 'center' }}>{children}</g>;
}

const ART: Record<string, (g: string) => ReactNode> = {
  'anatomy-and-physiology': g => (
    <>
      <Live a="eaBeat 1.1s ease-in-out infinite" o={[100, 82]}>
      <path d="M92 46C90 30 94 18 104 8M112 40C112 26 118 16 130 12M84 52C72 44 66 34 66 22" stroke="#ffc2cb" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M104 118C70 98 56 76 60 56C63 39 82 34 97 48C105 30 134 31 140 54C145 78 128 102 104 118Z" fill={`url(#${g})`} />
      <path d="M97 48C99 66 92 88 104 118C70 98 56 76 60 56C63 39 82 34 97 48Z" fill="#ff5d78" opacity="0.42" />
      </Live>
      <Live a="eaDraw 2.2s linear infinite"><path pathLength="100" strokeDasharray="100" d="M44 80H78L87 60L99 98L108 76H156" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></Live>
    </>
  ),
  botany: g => (
    <Live a="eaSway 3.4s ease-in-out infinite" o={[97, 134]}>
      <path d="M96 128C98 96 96 74 104 44" stroke="#d8ffb0" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M100 66C74 68 54 52 52 24C82 20 102 38 100 66Z" fill={`url(#${g})`} />
      <Live a="eaSway 1.9s ease-in-out infinite" o={[102, 50]}><path d="M102 50C102 24 122 6 152 8C154 36 134 54 102 50Z" fill="#c9f58f" /></Live>
      <path d="M98 98C118 82 144 86 156 106C138 122 112 120 98 98Z" fill="#fff" opacity="0.42" />
      <path d="M97 102C80 92 58 96 48 112C64 124 86 120 97 102Z" fill="#a6e86a" />
      <path d="M58 30C74 38 88 50 98 64M146 14C130 22 114 34 104 48" stroke="#2f7d38" strokeWidth="2.5" opacity="0.45" fill="none" />
    </Live>
  ),
  'designer-genes': () => (
    <g transform="translate(104 64) rotate(24)" fill="none" strokeLinecap="round">
      <Live a="eaTurn 3.2s linear infinite">
        <g opacity="0.95">{HELIX.rungs}</g>
        <path d={HELIX.a} stroke="#fff" strokeWidth="8" />
        <path d={HELIX.b} stroke="#dcc9ff" strokeWidth="8" />
      </Live>
    </g>
  ),
  'disease-detectives': g => (
    <>
      <g transform="translate(100 60)"><Live a="eaSpin 11s linear infinite" o={[0, 0]}>
        {Array.from({ length: 11 }, (_, i) => {
          const a = (i / 11) * Math.PI * 2;
          return <g key={i}><path d={`M${Math.cos(a) * 30} ${Math.sin(a) * 30}L${Math.cos(a) * 46} ${Math.sin(a) * 46}`} stroke="#d5ffe2" strokeWidth="5" /><circle cx={Math.cos(a) * 48} cy={Math.sin(a) * 48} r="6" fill="#ffd45e" /></g>;
        })}
        <circle r="34" fill={`url(#${g})`} />
        <circle cx="-10" cy="-8" r="8" fill="#1d7a55" opacity="0.28" /><circle cx="12" cy="6" r="10" fill="#1d7a55" opacity="0.22" /><circle cx="-6" cy="16" r="5" fill="#1d7a55" opacity="0.28" />
      </Live></g>
      <Live a="eaBob 2.4s ease-in-out infinite"><circle cx="152" cy="106" r="13" fill="#fff" opacity="0.5" /></Live><Live a="eaBob 1.8s ease-in-out infinite"><circle cx="48" cy="112" r="9" fill="#fff" opacity="0.35" /></Live>
    </>
  ),
  'water-quality': g => (
    <>
      <path d="M104 6C126 38 142 56 142 80A38 38 0 0 1 66 80C66 56 82 38 104 6Z" fill={`url(#${g})`} />
      <path d="M66 82C78 74 90 90 104 82C118 74 130 90 142 82A38 38 0 0 1 66 82Z" fill="#48c5f2" />
      <Live a="eaRiseLow 1.7s ease-in infinite"><circle cx="94" cy="98" r="5" fill="#fff" opacity="0.8" /></Live><Live a="eaRiseLow 1.2s ease-in infinite"><circle cx="114" cy="94" r="3.500" fill="#fff" opacity="0.7" /></Live><Live a="eaRiseLow 2.1s ease-in infinite"><circle cx="108" cy="107" r="3" fill="#fff" opacity="0.7" /></Live>
      <path d="M80 62C82 52 88 44 93 37" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.9" />
      <Live a="eaDrift 2.6s ease-in-out infinite"><path d="M10 118C28 108 44 128 62 118S94 128 112 118S140 128 158 118S186 126 204 118V140H10Z" fill="#fff" opacity="0.32" /></Live>
    </>
  ),
  astronomy: g => (
    <>
      <Live a="eaSway 4s ease-in-out infinite" o={[104, 62]}>
      <path d="M48 88C60 106 116 92 146 62C166 42 162 30 144 33" stroke="#ffd98a" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="104" cy="62" r="37" fill={`url(#${g})`} />
      <path d="M68 54C84 60 118 54 137 44M68 72C88 78 122 70 141 58" stroke="#7a86ff" strokeWidth="6" opacity="0.35" fill="none" />
      <path d="M48 88C38 72 62 50 82 42" stroke="#ffd98a" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M48 88C60 106 116 92 146 62" stroke="#ffc558" strokeWidth="9" fill="none" strokeLinecap="round" />
      </Live>
      <Live a="eaTwinkle 1.4s ease-in-out infinite"><path d="M52 18l2.600 6.400L61 27l-6.400 2.600L52 36l-2.600-6.400L43 27l6.400-2.600z" fill="#fff" /></Live><Live a="eaTwinkle 1.1s ease-in-out infinite"><path d="M150 92l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" /></Live>
      <Live a="eaOrbit 3.6s ease-in-out infinite"><circle cx="66" cy="112" r="8" fill="#c5ccff" /></Live>
    </>
  ),
  'dynamic-planet': g => (
    <>
      <circle cx="106" cy="68" r="52" fill={`url(#${g})`} />
      <path d="M70 32C80 24 96 20 104 28C110 34 96 42 86 46C78 50 66 46 70 32ZM60 76C70 70 84 76 82 88C80 98 72 102 66 100C60 92 56 82 60 76Z" fill="#6fd08a" />
      <path d="M106 68V16A52 52 0 0 1 158 68Z" fill="#c1552f" />
      <Live a="eaPulse 1.5s ease-in-out 0.24s infinite" o={[106, 68]}><path d="M106 68V28A40 40 0 0 1 146 68Z" fill="#ec7a35" /></Live>
      <Live a="eaPulse 1.5s ease-in-out 0.12s infinite" o={[106, 68]}><path d="M106 68V41A27 27 0 0 1 133 68Z" fill="#ffae3d" /></Live>
      <Live a="eaPulse 1.5s ease-in-out 0s infinite" o={[106, 68]}><path d="M106 68V54A14 14 0 0 1 120 68Z" fill="#fff2b8" /></Live>
    </>
  ),
  'remote-sensing': g => (
    <>
      <Live a="eaSway 2.8s ease-in-out infinite" o={[100, 74]}><path d="M100 74L58 134H150Z" fill="#fff" opacity="0.22" /><path d="M100 74L80 134H124Z" fill="#b9ffe9" opacity="0.4" /></Live>
      <Live a="eaBob 2.8s ease-in-out infinite"><g transform="translate(102 50) rotate(-18)">
        <rect x="-66" y="-14" width="42" height="28" rx="4" fill="#8fb4ff" /><rect x="24" y="-14" width="42" height="28" rx="4" fill="#8fb4ff" />
        <path d="M-52 -14V14M-38 -14V14M-66 0H-24M38 -14V14M52 -14V14M24 0H66" stroke="#fff" strokeWidth="2" opacity="0.7" />
        <rect x="-19" y="-20" width="38" height="40" rx="8" fill={`url(#${g})`} />
        <path d="M-14 22C-10 34 10 34 14 22Z" fill="#ffd45e" /><path d="M0 -20V-32" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><Live a="eaBlink 0.9s linear infinite"><circle cy="-35" r="5" fill="#ff8f8f" /></Live>
      </g></Live>
    </>
  ),
  'rocks-and-minerals': g => (
    <>
      <path d="M52 120L42 82L56 58L72 80L74 120Z" fill="#ffc7f1" /><path d="M56 58L60 120H74L72 80Z" fill="#d06cc8" opacity="0.6" />
      <path d="M126 120L130 74L148 54L162 78L156 120Z" fill="#c9b6ff" /><path d="M148 54L144 120H156L162 78Z" fill="#7b5fd6" opacity="0.6" />
      <path d="M68 124L74 40L102 8L128 38L134 124Z" fill={`url(#${g})`} />
      <path d="M102 8L98 124H134L128 38Z" fill="#a95bc4" opacity="0.45" /><Live a="eaFlicker 1.6s ease-in-out infinite"><path d="M74 40L100 50L128 38L102 8Z" fill="#fff" opacity="0.65" /></Live>
      <Live a="eaTwinkle 1.2s ease-in-out infinite"><path d="M148 24l3.400 8.600 8.600 3.400-8.600 3.400-3.400 8.600-3.400-8.600-8.600-3.400 8.600-3.400z" fill="#fff" /></Live><Live a="eaTwinkle 1.7s ease-in-out infinite"><path d="M50 32l2.400 6 6 2.400-6 2.400-2.400 6-2.400-6-6-2.400 6-2.400z" fill="#fff" /></Live>
    </>
  ),
  'chemistry-lab': g => (
    <>
      <path d="M88 10V44L56 100C50 112 56 124 70 124H132C146 124 152 112 146 100L114 44V10Z" fill={`url(#${g})`} opacity="0.92" />
      <path d="M72 74C84 66 94 82 106 74C116 68 124 74 130 73L146 100C152 112 146 124 132 124H70C56 124 50 112 56 100Z" fill="#59e0c4" />
      <rect x="80" y="4" width="42" height="12" rx="6" fill="#fff" />
      <Live a="eaRiseLow 1.5s ease-in infinite"><circle cx="88" cy="100" r="6" fill="#fff" opacity="0.8" /></Live><Live a="eaRiseLow 1.1s ease-in infinite"><circle cx="108" cy="92" r="4" fill="#fff" opacity="0.8" /></Live><Live a="eaRiseLow 1.9s ease-in infinite"><circle cx="116" cy="108" r="7" fill="#fff" opacity="0.6" /></Live>
      <Live a="eaRise 1.6s ease-in infinite"><circle cx="104" cy="40" r="4" fill="#ffd45e" /></Live><Live a="eaRise 2.3s ease-in infinite"><circle cx="140" cy="28" r="9" fill="#fff" opacity="0.55" /></Live><Live a="eaRise 1.8s ease-in infinite"><circle cx="154" cy="12" r="5" fill="#fff" opacity="0.4" /></Live>
    </>
  ),
  'circuit-lab': g => (
    <>
      <Live a="eaGlow 1.4s ease-in-out infinite" o={[108, 56]}><circle cx="108" cy="56" r="50" fill="#fff" opacity="0.18" /></Live>
      <path d="M108 14A38 38 0 0 0 84 82C90 88 92 92 92 98H124C124 92 126 88 132 82A38 38 0 0 0 108 14Z" fill={`url(#${g})`} />
      <Live a="eaFlicker 1.1s linear infinite"><path d="M94 62L102 50L108 64L114 50L122 62M102 96V66M114 96V66" stroke="#e58a00" strokeWidth="4.500" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Live>
      <rect x="91" y="98" width="34" height="8" rx="4" fill="#8a5b13" /><rect x="94" y="109" width="28" height="8" rx="4" fill="#8a5b13" />
      <Live a="eaDraw 1.8s linear infinite"><path pathLength="100" strokeDasharray="100" d="M20 113H44L52 104L60 122L68 104L74 113H94" stroke="#fff" strokeWidth="4.500" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Live>
    </>
  ),
  forensics: g => (
    <Live a="eaScan 3.2s ease-in-out infinite">
      <path d="M126 88L158 122" stroke="#5e1d2c" strokeWidth="15" strokeLinecap="round" />
      <circle cx="98" cy="58" r="45" fill={`url(#${g})`} />
      <g stroke="#c2415c" strokeWidth="4.600" fill="none" strokeLinecap="round">
        <path d="M98 50C104 50 108 55 108 62C108 72 106 78 103 86" /><path d="M88 62C88 55 92 40 104 41C114 42 119 52 118 64C118 72 116 78 114 82" /><path d="M96 62C96 72 94 80 88 88" /><path d="M78 74C80 66 76 58 80 48C84 38 92 31 102 31C114 31 124 40 127 52" /><path d="M84 82C87 76 88 72 88 68" /><path d="M68 60C68 52 70 44 74 38" />
      </g>
      <circle cx="98" cy="58" r="45" fill="none" stroke="#5e1d2c" strokeWidth="8" />
    </Live>
  ),
  hovercraft: g => (
    <>
      <Live a="eaDrift 1.6s ease-in-out infinite"><path d="M34 108C54 100 60 116 82 108S116 116 140 108S160 112 172 106" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.5" fill="none" /></Live>
      <Live a="eaHover 0.9s ease-in-out infinite">
      <path d="M36 80H158C164 80 166 88 160 94L154 100H42L34 94C28 88 30 80 36 80Z" fill="#1c5963" />
      <path d="M52 80L62 54C64 48 68 46 74 46H112C120 46 126 50 130 56L146 80Z" fill={`url(#${g})`} />
      <path d="M76 54H92V72H68Z" fill="#8be3ee" /><path d="M100 54H112C118 54 120 58 124 64L128 72H100Z" fill="#8be3ee" />
      <circle cx="146" cy="42" r="25" fill="#fff" opacity="0.28" /><circle cx="146" cy="42" r="25" fill="none" stroke="#fff" strokeWidth="5" />
      <Live a="eaSpin 0.7s linear infinite" o={[146, 42]}><path d="M146 42C140 30 144 22 150 20C154 28 152 36 146 42ZM146 42C158 38 166 42 168 48C160 52 152 50 146 42ZM146 42C140 54 132 56 126 52C130 44 138 40 146 42Z" fill="#ffd45e" /></Live>
      </Live>
    </>
  ),
  'protein-modeling': g => (
    <Live a="eaSway 3.6s ease-in-out infinite" o={[96, 68]}>
      <path d="M34 108C52 122 72 108 64 88C56 70 78 56 94 70C112 86 134 74 124 52C116 32 138 16 160 26" stroke="#ffd1ea" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M34 108C52 122 72 108 64 88C56 70 78 56 94 70C112 86 134 74 124 52C116 32 138 16 160 26" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
      <Live a="eaPulse 1.5s ease-in-out 0.2s infinite"><circle cx="64" cy="88" r="15" fill={`url(#${g})`} /><circle cx="60" cy="83" r="4" fill="#fff" /></Live><Live a="eaPulse 1.5s ease-in-out 0.4s infinite"><circle cx="94" cy="70" r="12" fill="#ffd45e" /></Live><Live a="eaPulse 1.5s ease-in-out 0.6s infinite"><circle cx="124" cy="52" r="17" fill="#8fd8ff" /><circle cx="119" cy="46" r="5" fill="#fff" opacity="0.8" /></Live><Live a="eaPulse 1.5s ease-in-out 0.8s infinite"><circle cx="160" cy="26" r="12" fill="#b9f59a" /></Live><Live a="eaPulse 1.5s ease-in-out infinite"><circle cx="34" cy="108" r="11" fill="#c8b3ff" /></Live>
    </Live>
  ),
  thermodynamics: g => (
    <>
      <Live a="eaFlame 0.8s ease-in-out infinite" o={[118, 122]}><path d="M118 122C92 122 78 104 80 84C82 66 98 58 98 36C98 28 96 20 92 14C118 20 130 38 130 54C136 50 138 44 138 38C152 52 158 68 156 86C154 108 140 122 118 122Z" fill="#ffb52e" /></Live>
      <Live a="eaFlame 0.55s ease-in-out infinite" o={[118, 122]}><path d="M118 122C102 122 94 110 96 98C98 86 110 82 112 66C126 76 130 86 130 92C134 90 136 88 137 84C142 92 143 98 141 104C138 116 130 122 118 122Z" fill="#fff0b3" /></Live>
      <rect x="50" y="8" width="22" height="86" rx="11" fill={`url(#${g})`} /><circle cx="61" cy="104" r="18" fill="#fff" /><circle cx="61" cy="104" r="11" fill="#e5472c" /><Live a="eaMercury 2.4s ease-in-out infinite" o={[61, 100]}><path d="M61 100V44" stroke="#e5472c" strokeWidth="7" strokeLinecap="round" /></Live>
    </>
  ),
  boomilever: g => (
    <>
      <rect x="36" y="4" width="13" height="126" rx="4" fill="#5e3a18" />
      <g stroke="#ffe3bb" strokeWidth="7" strokeLinecap="round" fill="none"><path d="M46 26L156 60" /><path d="M46 92L156 60" /><path d="M74 35V84M100 43V76M126 51V69" strokeWidth="5" /><path d="M74 84L100 43M100 76L126 51M46 92L74 35" strokeWidth="5" /></g>
      <Live a="eaSwing 2.2s ease-in-out infinite" o={[152, 60]}><path d="M152 60V84" stroke="#fff" strokeWidth="3" /><path d="M136 84H168L163 116C162 120 160 122 156 122H148C144 122 142 120 141 116Z" fill={`url(#${g})`} /><path d="M138 94H166L164 108H140Z" fill="#e8b26a" /></Live>
      <circle cx="46" cy="26" r="6" fill="#ffd45e" /><circle cx="46" cy="92" r="6" fill="#ffd45e" /><circle cx="154" cy="60" r="6" fill="#ffd45e" />
    </>
  ),
  'electric-vehicle': g => (
    <>
      <Live a="eaRoad 0.4s linear infinite"><path d="M22 108H176" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.4" strokeDasharray="18 12" /></Live>
      <Live a="eaHover 0.36s ease-in-out infinite">
      <path d="M36 88C36 74 44 68 56 66L74 46C78 42 84 40 90 40H122C130 40 136 43 141 49L154 65C166 67 170 74 170 86V92H36Z" fill={`url(#${g})`} />
      <path d="M84 48H102V66H68ZM110 48H122C128 48 131 50 134 54L143 66H110Z" fill="#1b5f49" opacity="0.75" />
      <circle cx="66" cy="94" r="17" fill="#123f31" /><circle cx="66" cy="94" r="7" fill="#d5ffe9" /><circle cx="140" cy="94" r="17" fill="#123f31" /><circle cx="140" cy="94" r="7" fill="#d5ffe9" />
      </Live>
      <Live a="eaFlicker 0.9s linear infinite"><path d="M112 4L94 30H106L100 50L122 22H109Z" fill="#ffd45e" /></Live>
    </>
  ),
  'mission-possible': g => (
    <>
      <g transform="translate(88 78)"><Live a="eaSpin 9s linear infinite" o={[0, 0]}><path d={gear(33, 10, 10)} fill={`url(#${g})`} strokeLinejoin="round" /></Live><circle r="14" fill="var(--ev)" /></g>
      <g transform="translate(140 42) rotate(16)"><Live a="eaSpin 7.2s linear infinite reverse" o={[0, 0]}><path d={gear(22, 8, 8)} fill="#ffd45e" /></Live><circle r="9" fill="var(--ev)" /></g>
      <g transform="translate(146 104) rotate(8)"><Live a="eaSpin 6.3s linear infinite reverse" o={[0, 0]}><path d={gear(14, 7, 6)} fill="#ffc0a6" /></Live><circle r="6" fill="var(--ev)" /></g>
      <path d="M36 14C56 6 70 24 88 20" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" /><Live a="eaRoll 2.4s cubic-bezier(.5, 0, .7, 1) infinite"><circle cx="34" cy="8" r="9" fill="#8fe7ff" /></Live>
    </>
  ),
  'wright-stuff': g => (
    <>
      <Live a="eaTrail 0.7s linear infinite"><path d="M22 106C50 104 70 98 92 84" stroke="#fff" strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round" fill="none" opacity="0.8" /></Live>
      <Live a="eaBob 2.2s ease-in-out infinite"><g transform="translate(108 58) rotate(-20)">
        <path d="M-52 4H56" stroke="#ffe3bb" strokeWidth="7" strokeLinecap="round" />
        <path d="M-6 -46C6 -50 18 -48 22 -42L24 44C18 50 6 50 -4 46Z" fill={`url(#${g})`} /><path d="M9 -46V47M-5 -20H23M-5 20H24" stroke="#6bb6ea" strokeWidth="2.500" opacity="0.8" />
        <path d="M-52 -20C-46 -23 -40 -22 -38 -18V22C-42 26 -48 26 -52 22Z" fill="#ffd45e" /><path d="M-44 4L-54 -14" stroke="#ff9a6b" strokeWidth="5" strokeLinecap="round" />
        <Live a="eaFlip 0.28s linear infinite" o={[58, 4]}><path d="M58 4C54 -14 60 -28 66 -30C70 -18 66 -4 58 4ZM58 4C64 20 60 34 52 38C46 28 50 12 58 4Z" fill="#ff8f6b" /></Live><circle cx="58" cy="4" r="5" fill="#fff" />
        <path d="M-42 10C-10 20 30 18 54 8" stroke="#8f3c2a" strokeWidth="2.500" fill="none" />
      </g></Live>
    </>
  ),
  codebusters: g => (
    <>
      <circle cx="114" cy="62" r="54" fill="#fff" opacity="0.2" /><circle cx="114" cy="62" r="54" fill="none" stroke="#fff" strokeWidth="4" opacity="0.8" />
      <Live a="eaDial 5s cubic-bezier(.7, 0, .2, 1) infinite" o={[114, 62]}>{'ENIGMACIPHER'.split('').map((c, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return <text key={i} x={114 + Math.cos(a) * 43} y={62 + Math.sin(a) * 43 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">{c}</text>; })}</Live>
      <circle cx="114" cy="62" r="31" fill={`url(#${g})`} />
      <g transform="translate(114 62) rotate(-45)" fill="none" stroke="#e8a21c" strokeWidth="7" strokeLinecap="round"><circle cx="-9" r="9" /><path d="M0 0H20M12 0V8M20 0V7" /></g>
    </>
  ),
  'engineering-cad': g => (
    <>
      <path d="M20 118H176M20 92H176M20 66H176M20 40H176M46 6V134M72 6V134M98 6V134M124 6V134M150 6V134" stroke="#fff" strokeWidth="1.500" opacity="0.22" />
      <Live a="eaBob 2.4s ease-in-out infinite"><path d="M104 14L150 38V88L104 114L58 88V38Z" fill="#6f97ee" /><path d="M104 14L150 38L104 64L58 38Z" fill={`url(#${g})`} /><path d="M104 64V114L58 88V38Z" fill="#fff" opacity="0.5" />
      <ellipse cx="104" cy="39" rx="17" ry="9" fill="#3f63b8" /></Live>
      <Live a="eaDraw 2.4s ease-out infinite"><path pathLength="100" strokeDasharray="100" d="M46 88V42" stroke="#ffd45e" strokeWidth="4" strokeLinecap="round" /><path pathLength="100" strokeDasharray="100" d="M58 112L96 132" stroke="#ffd45e" strokeWidth="4" strokeLinecap="round" /></Live><path d="M41 42H51M41 88H51" stroke="#ffd45e" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  'experimental-design': g => (
    <>
      <g transform="rotate(6 104 64)"><rect x="54" y="12" width="102" height="112" rx="13" fill={`url(#${g})`} /><rect x="84" y="4" width="42" height="17" rx="8" fill="#ffd45e" />
        <path d="M72 36V104H142" stroke="#1f756a" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
        <Live a="eaDraw 2.2s ease-out infinite"><path pathLength="100" strokeDasharray="100" d="M78 96C96 94 108 78 114 62C118 50 126 42 140 40" stroke="#ff8a5c" strokeWidth="5.500" fill="none" strokeLinecap="round" /></Live>
        <circle cx="86" cy="88" r="5" fill="#2aa896" /><circle cx="100" cy="90" r="5" fill="#2aa896" /><circle cx="108" cy="68" r="5" fill="#2aa896" /><circle cx="124" cy="56" r="5" fill="#2aa896" /><circle cx="134" cy="36" r="5" fill="#2aa896" /></g>
    </>
  ),
  'ping-pong-parachute': g => (
    <Live a="eaSwing 3s ease-in-out infinite" o={[104, 0]}>
      <path d="M50 56A54 48 0 0 1 158 56C150 48 140 48 131 56C122 48 113 48 104 56C95 48 86 48 77 56C68 48 58 48 50 56Z" fill={`url(#${g})`} />
      <path d="M77 56C80 34 90 16 104 8C94 8 60 18 50 56C58 48 68 48 77 56ZM131 56C128 34 118 16 104 8C114 14 96 34 104 56C113 48 122 48 131 56Z" fill="#ffd45e" opacity="0.85" />
      <path d="M50 56L100 104M77 56L102 102M131 56L106 102M158 56L108 104" stroke="#fff" strokeWidth="2.500" /><circle cx="104" cy="112" r="15" fill="#fff" /><path d="M93 106A15 15 0 0 0 112 124" stroke="#ffd9c2" strokeWidth="5" fill="none" strokeLinecap="round" />
    </Live>
  ),
  'code-craze': g => (
    <>
      <rect x="42" y="18" width="126" height="94" rx="14" fill={`url(#${g})`} /><path d="M42 32A14 14 0 0 1 56 18H154A14 14 0 0 1 168 32V40H42Z" fill="#2b318f" opacity="0.8" />
      <circle cx="57" cy="29" r="4" fill="#ff8f8f" /><circle cx="70" cy="29" r="4" fill="#ffd45e" /><circle cx="83" cy="29" r="4" fill="#8df0a9" />
      <g stroke="#4d56d8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"><Live a="eaOpenL 1.2s ease-in-out infinite"><path d="M84 60L66 76L84 92" /></Live><Live a="eaOpenR 1.2s ease-in-out infinite"><path d="M126 60L144 76L126 92" /></Live></g>
      <Live a="eaBlink 1.2s linear infinite"><path d="M112 54L98 98" stroke="#ff8a5c" strokeWidth="8" strokeLinecap="round" /></Live>
    </>
  ),
  heredity: g => (
    <>
      <path d="M72 34H132M102 34V66M62 66H146M62 66V84M104 66V84M146 66V84" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85" />
      <rect x="42" y="16" width="36" height="36" rx="5" fill={`url(#${g})`} />
      <Live a="eaPulse 1.8s ease-in-out infinite"><circle cx="146" cy="34" r="19" fill="#ffd45e" /></Live>
      <Live a="eaPulse 1.8s ease-in-out 0.3s infinite"><circle cx="62" cy="102" r="18" fill="#ffb3dd" /></Live>
      <rect x="86" y="84" width="36" height="36" rx="5" fill="#fff" /><path d="M86 89a5 5 0 0 1 5-5H104V120H91a5 5 0 0 1-5-5Z" fill="#ffd45e" />
      <Live a="eaPulse 1.8s ease-in-out 0.6s infinite"><circle cx="146" cy="102" r="18" fill={`url(#${g})`} /></Live>
      <path d="M54 34H66M60 28V40" stroke="#8a3aa2" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    </>
  ),
  meteorology: g => (
    <>
      <Live a="eaGlow 2.8s ease-in-out infinite" o={[136, 34]}><circle cx="136" cy="34" r="24" fill="#ffd45e" /></Live>
      <Live a="eaDrift 4s ease-in-out infinite">
        <path d="M58 86C42 86 32 76 32 63C32 50 43 41 55 42C59 24 74 14 92 16C108 18 119 29 121 43C137 42 150 51 150 65C150 78 140 86 127 86Z" fill={`url(#${g})`} />
        <path d="M58 86C42 86 32 76 32 63C46 72 70 74 96 70C120 66 138 60 146 54C149 58 150 61 150 65C150 78 140 86 127 86Z" fill="#8fb6de" opacity="0.6" />
      </Live>
      <Live a="eaFlicker 1.1s linear infinite"><path d="M96 72L74 104H92L84 130L118 92H99L108 72Z" fill="#ffd45e" /></Live>
      <Live a="eaRiseLow 1.2s ease-in infinite reverse"><path d="M54 98L48 112M136 98L130 112" stroke="#c9e8ff" strokeWidth="6" strokeLinecap="round" /></Live>
      <Live a="eaRiseLow 1.6s ease-in infinite reverse"><path d="M62 118L57 129M144 116L139 127" stroke="#c9e8ff" strokeWidth="6" strokeLinecap="round" /></Live>
    </>
  ),
  'solar-system': g => (
    <>
      <g fill="none" stroke="#fff" strokeWidth="2.500" opacity="0.4"><ellipse cx="54" cy="70" rx="50" ry="30" /><ellipse cx="54" cy="70" rx="86" ry="50" /><ellipse cx="54" cy="70" rx="122" ry="70" /></g>
      <Live a="eaGlow 3s ease-in-out infinite" o={[54, 70]}><circle cx="54" cy="70" r="27" fill="#ffb52e" opacity="0.4" /></Live>
      <circle cx="54" cy="70" r="22" fill="#ffd45e" />
      <Live a="eaBob 2.2s ease-in-out infinite"><circle cx="100" cy="56" r="8" fill="#ff9a6b" /></Live>
      <Live a="eaBob 2.9s ease-in-out infinite"><circle cx="126" cy="96" r="12" fill="#7fd6ff" /><path d="M116 92C122 88 128 96 137 92" stroke="#6fd08a" strokeWidth="5" fill="none" strokeLinecap="round" /></Live>
      <Live a="eaSway 4s ease-in-out infinite" o={[146, 40]}><circle cx="146" cy="40" r="18" fill={`url(#${g})`} /><path d="M129 36C139 40 153 39 163 34M130 47C140 50 153 49 162 45" stroke="#6b5bd0" strokeWidth="4" opacity="0.4" fill="none" /><ellipse cx="146" cy="40" rx="31" ry="8" transform="rotate(-18 146 40)" fill="none" stroke="#ffd98a" strokeWidth="5" /></Live>
      <Live a="eaTwinkle 1.4s ease-in-out infinite"><path d="M108 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" /></Live>
    </>
  ),
  'crime-busters': g => (
    <>
      <path d="M44 118L62 74H98L116 118C118 124 114 128 108 128H52C46 128 42 124 44 118Z" fill="#fff" opacity="0.3" />
      <path d="M52 104L62 82H98L108 104C110 110 106 114 100 114H60C54 114 50 110 52 104Z" fill={`url(#${g})`} />
      <Live a="eaRise 1.9s ease-in infinite"><circle cx="74" cy="66" r="6" fill="#ffd45e" /></Live><Live a="eaRise 2.5s ease-in infinite"><circle cx="90" cy="58" r="9" fill="#fff" opacity="0.65" /></Live>
      <Live a="eaRiseLow 1.4s ease-in infinite"><circle cx="78" cy="100" r="4" fill="#a34a2c" opacity="0.45" /></Live>
      <g transform="translate(138 42) rotate(14)"><ellipse cy="-8" rx="13" ry="19" fill="#ffd45e" /><path d="M-9 17C-9 11 9 11 9 17C9 28 5 32 0 32C-5 32 -9 28 -9 17Z" fill="#ffd45e" /></g>
      <Live a="eaPulse 1.6s ease-in-out infinite"><g transform="translate(152 104) rotate(14) scale(0.8)"><ellipse cy="-8" rx="13" ry="19" fill="#ffe7a8" /><path d="M-9 17C-9 11 9 11 9 17C9 28 5 32 0 32C-5 32 -9 28 -9 17Z" fill="#ffe7a8" /></g></Live>
      <path d="M30 30L52 52M52 30L30 52" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
    </>
  ),
  'food-science': g => (
    <>
      <Live a="eaSway 3.2s ease-in-out infinite" o={[80, 122]}>
        <path d="M80 44C66 32 38 36 34 66C30 98 54 126 68 124C74 123 76 120 80 120C84 120 86 123 92 124C106 126 130 98 126 66C122 36 94 32 80 44Z" fill="#ff6b5a" />
        <path d="M80 44C66 32 38 36 34 66C30 98 54 126 68 124C58 104 54 70 80 44Z" fill="#fff" opacity="0.3" />
        <path d="M80 44C79 32 82 22 90 14" stroke="#5c3a10" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M88 28C96 14 112 12 122 18C116 32 102 36 88 28Z" fill="#a6e86a" />
      </Live>
      <path d="M128 60V84L112 116C109 122 113 128 119 128H157C163 128 167 122 164 116L148 84V60Z" fill={`url(#${g})`} opacity="0.95" /><path d="M121 98H155L164 116C167 122 163 128 157 128H119C113 128 109 122 112 116Z" fill="#6a8cff" /><rect x="123" y="54" width="30" height="9" rx="4.500" fill="#fff" />
      <Live a="eaRiseLow 1.4s ease-in infinite"><circle cx="132" cy="116" r="4" fill="#fff" opacity="0.8" /></Live><Live a="eaRiseLow 1.9s ease-in infinite"><circle cx="146" cy="110" r="5" fill="#fff" opacity="0.7" /></Live>
    </>
  ),
  'elastic-launch-glider': g => (
    <>
      <Live a="eaTrail 0.7s linear infinite"><path d="M16 118C44 122 66 116 84 98" stroke="#fff" strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round" fill="none" opacity="0.8" /></Live>
      <Live a="eaBob 2.4s ease-in-out infinite"><g transform="translate(108 62) rotate(-26)">
        <path d="M-62 0H58" stroke="#ffe3bb" strokeWidth="7" strokeLinecap="round" /><circle cx="58" cy="0" r="7" fill="#ffd45e" />
        <path d="M-2 -2L-14 -60C-8 -66 6 -64 10 -58L26 -2Z" fill={`url(#${g})`} /><path d="M-2 2L-10 48C-4 54 8 52 12 46L26 2Z" fill="#fff" opacity="0.6" />
        <path d="M-60 -2L-66 -24C-62 -28 -54 -27 -52 -23L-44 -2ZM-60 2L-64 20C-60 24 -53 23 -51 19L-44 2Z" fill="#ffd45e" />
        <path d="M-62 0L-70 -16L-52 -3Z" fill="#ff9a6b" />
      </g></Live>
      <Live a="eaDraw 1.8s ease-out infinite"><path pathLength="100" strokeDasharray="100" d="M146 126C132 112 132 98 142 84" stroke="#ff9a6b" strokeWidth="5" strokeLinecap="round" fill="none" /></Live>
    </>
  ),
  'roller-coaster': g => (
    <>
      <path d="M30 128V40M58 128V26M150 128V92M172 128V104" stroke="#fff" strokeWidth="5" opacity="0.35" strokeLinecap="round" />
      <path d="M18 60C26 26 48 16 60 30C76 50 74 112 104 114C134 116 142 70 116 64C92 60 90 104 118 112C138 118 156 98 178 100" stroke={`url(#${g})`} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M18 60C26 26 48 16 60 30C76 50 74 112 104 114C134 116 142 70 116 64C92 60 90 104 118 112C138 118 156 98 178 100" stroke="#c23a4a" strokeWidth="2.500" fill="none" strokeDasharray="1 9" strokeLinecap="round" opacity="0.7" />
      <Live a="eaRoll 2.2s cubic-bezier(.5, 0, .7, 1) infinite"><circle cx="46" cy="14" r="11" fill="#ffd45e" /><circle cx="42" cy="10" r="3.500" fill="#fff" opacity="0.8" /></Live>
      <Live a="eaTwinkle 1.5s ease-in-out infinite"><path d="M150 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" /></Live>
    </>
  ),
  scrambler: g => (
    <>
      <path d="M170 24V126" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
      <Live a="eaRoad 0.5s linear infinite"><path d="M14 118H160" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.4" strokeDasharray="18 12" /></Live>
      <Live a="eaHover 0.4s ease-in-out infinite">
        <path d="M28 84H112L132 76V96H28Z" fill={`url(#${g})`} /><rect x="24" y="80" width="112" height="14" rx="6" fill="#ffe3bb" />
        <circle cx="52" cy="100" r="16" fill="#4a3708" /><circle cx="52" cy="100" r="6" fill="#ffe3bb" /><circle cx="110" cy="100" r="16" fill="#4a3708" /><circle cx="110" cy="100" r="6" fill="#ffe3bb" />
        <path d="M34 80V44" stroke="#ffd45e" strokeWidth="6" strokeLinecap="round" /><rect x="24" y="30" width="20" height="20" rx="5" fill="#ffd45e" />
        <Live a="eaSway 1.2s ease-in-out infinite" o={[132, 78]}><path d="M132 40C142 40 149 54 149 64C149 74 142 80 132 80C122 80 115 74 115 64C115 54 122 40 132 40Z" fill="#fff" /><path d="M124 58C126 52 129 48 133 47" stroke="#e6d9b8" strokeWidth="4" strokeLinecap="round" fill="none" /></Live>
      </Live>
    </>
  ),
  'write-it-do-it': g => (
    <>
      <g transform="rotate(-7 62 70)"><rect x="26" y="22" width="70" height="94" rx="9" fill={`url(#${g})`} /><Live a="eaDraw 2.4s ease-out infinite"><path pathLength="100" strokeDasharray="100" d="M38 42H84M38 56H78M38 70H84M38 84H68" stroke="#3f7a4a" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.6" /></Live></g>
      <Live a="eaSway 1.4s ease-in-out infinite" o={[72, 98]}><path d="M72 98L78 82L106 42L118 50L90 90Z" fill="#ffd45e" /><path d="M72 98L78 82L90 90Z" fill="#ffe9c4" /><path d="M106 42L111 35C114 32 122 37 121 42L118 50Z" fill="#ff9a8a" /></Live>
      <rect x="112" y="96" width="50" height="26" rx="5" fill="#8fd8ff" /><rect x="122" y="90" width="12" height="7" rx="2" fill="#8fd8ff" /><rect x="142" y="90" width="12" height="7" rx="2" fill="#8fd8ff" />
      <Live a="eaBob 1.8s ease-in-out infinite"><rect x="124" y="62" width="34" height="24" rx="5" fill="#ff9a6b" /><rect x="134" y="56" width="12" height="7" rx="2" fill="#ff9a6b" /></Live>
    </>
  ),
  hydraulics: g => (
    <>
      <path d="M20 122H164" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
      <path d="M52 112C40 78 46 60 74 58" stroke="#8fe3ff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
      <rect x="66" y="96" width="60" height="24" rx="8" fill={`url(#${g})`} />
      <Live a="eaSway 2.4s ease-in-out infinite" o={[96, 98]}>
        <path d="M90 100L104 44" stroke="#fff" strokeWidth="13" strokeLinecap="round" /><path d="M104 44L152 34" stroke="#ffe3a6" strokeWidth="11" strokeLinecap="round" />
        <circle cx="104" cy="44" r="8" fill="#ffd45e" /><path d="M152 34L164 24M152 34L166 42" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </Live>
      <circle cx="96" cy="98" r="9" fill="#ffd45e" />
      <g transform="rotate(-28 36 104)"><rect x="12" y="92" width="50" height="22" rx="6" fill="#fff" opacity="0.92" /><Live a="eaDrift 2.4s ease-in-out infinite"><rect x="4" y="96" width="34" height="14" rx="3" fill="#59c6ef" /><path d="M4 88V118" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></Live></g>
    </>
  ),
  'junkyard-challenge': g => (
    <>
      <path d="M150 14V40" stroke="#fff" strokeWidth="5" opacity="0.55" />
      <Live a="eaBob 2s ease-in-out infinite">
        <path d="M78 84V46A28 28 0 0 1 134 46V84H114V48A8 8 0 0 0 98 48V84Z" fill="#ff7b6b" /><path d="M78 68H98V84H78ZM114 68H134V84H114Z" fill="#fff" />
      </Live>
      <Live a="eaHover 1s ease-in-out infinite"><circle cx="88" cy="103" r="11" fill={`url(#${g})`} stroke="#fff" strokeWidth="3" /><circle cx="88" cy="103" r="4" fill="var(--ev)" /></Live>
      <Live a="eaHover 1.300s ease-in-out infinite"><path d="M116 96l12-5 8 9-4 12-13 1-7-9z" fill="#ffd45e" /><circle cx="123" cy="103" r="4" fill="var(--ev)" /></Live>
      <circle cx="44" cy="112" r="17" fill="#fff" opacity="0.9" /><circle cx="44" cy="112" r="6" fill="var(--ev)" /><path d="M44 90v8M44 126v8M22 112h8M58 112h8" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.9" />
      <rect x="140" y="112" width="30" height="16" rx="4" fill="#ffe3bb" />
    </>
  ),
  'protein-builders': g => (
    <>
      <path d="M24 108C38 70 60 118 74 82C88 46 104 96 120 62C132 36 148 50 162 26" stroke={`url(#${g})`} strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M24 108C38 70 60 118 74 82C88 46 104 96 120 62C132 36 148 50 162 26" stroke="#ffd45e" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="1 11" />
      <Live a="eaPulse 1.8s ease-in-out infinite" o={[74, 82]}><circle cx="74" cy="82" r="14" fill="#8fe3ff" /><circle cx="70" cy="78" r="4" fill="#fff" opacity="0.8" /></Live>
      <circle cx="24" cy="108" r="12" fill="#ff9ac6" /><circle cx="120" cy="62" r="13" fill="#b9f27c" /><circle cx="162" cy="26" r="11" fill="#fff" />
      <Live a="eaBob 2s ease-in-out infinite"><path d="M128 98l14-8 14 8v16l-14 8-14-8z" fill="#fff" opacity="0.92" /><path d="M136 102l6-3.500 6 3.500v8l-6 3.500-6-3.500z" fill="var(--ev)" opacity="0.65" /></Live>
    </>
  ),
};

/** Illustration for one event, drawn to sit on that event's colour. */
export default function EventArt({ slug, className = 'ev-art' }: { slug: string; className?: string }) {
  const id = `ea-${useId().replace(/:/g, '')}`;
  const draw = ART[slug];
  if (!draw) return null;
  return (
    <svg className={className} viewBox="0 0 180 134" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset="1" style={{ stopColor: 'color-mix(in srgb, var(--ev) 34%, #fff)' }} />
        </linearGradient>
      </defs>
      <circle cx="112" cy="66" r="74" fill="#fff" opacity="0.09" />
      <circle cx="128" cy="78" r="50" fill="#fff" opacity="0.08" />
      {draw(id)}
    </svg>
  );
}
