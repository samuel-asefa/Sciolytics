import { Arrow, Box, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const drawings: DiagramSet = {
  flow: () => (
    <Svg h={290} label="Three flow charts: steps in a row, a yes or no choice, and a loop that repeats">
      {['Sequence', 'Selection', 'Repetition'].map((t, i) => <text key={t} className="t-b" x={76 + i * 164} y="22" textAnchor="middle">{t}</text>)}
      {[0, 1, 2].map(i => <g key={i}><Box x={28} y={46 + i * 72} w={96} h={42} t={[`step ${i + 1}`]} />{i < 2 && <Arrow x1={76} y1={90 + i * 72} x2={76} y2={115 + i * 72} size={7} />}</g>)}
      <path d="M240 44L288 78L240 112L192 78Z" className="f-mid l" /><text className="t-s" x="240" y="82" textAnchor="middle">true?</text>
      <path className="l" d="M192 78H184V130" /><Arrow x1={184} y1={130} x2={184} y2={152} size={7} /><path className="l" d="M288 78H296V130" /><Arrow x1={296} y1={130} x2={296} y2={152} size={7} />
      <text className="t-s" x="178" y="128" textAnchor="end">yes</text><text className="t-s" x="302" y="128">no</text>
      <Box x={150} y={154} w={82} h={42} t={['do this']} /><Box x={248} y={154} w={82} h={42} t={['do that']} />
      <path d="M404 44L452 78L404 112L356 78Z" className="f-mid l" /><text className="t-s" x="404" y="82" textAnchor="middle">again?</text>
      <Arrow x1={404} y1={114} x2={404} y2={152} size={7} /><text className="t-s" x="412" y="136">yes</text>
      <Box x={362} y={154} w={84} h={42} t={['do it']} />
      <path className="l" d="M404 196V214H346V78H352" /><Arrow x1={347} y1={78} x2={356} y2={78} size={7} />
      <path className="l" d="M452 78H466V226" /><Arrow x1={466} y1={226} x2={466} y2={240} size={7} /><text className="t-s" x="462" y="256" textAnchor="end">no: go on</text>
      <text className="t-s t-m" x="240" y="282" textAnchor="middle">Loops and choices go inside each other to make longer programs.</text>
    </Svg>
  ),
  keys: () => (
    <Svg h={222} label="A message is locked with the public key, sent, and unlocked with the private key">
      <Box x={14} y={68} w={92} h={52} t={['Meet at 4']} />
      <Box x={194} y={68} w={92} h={52} t={['x7#qL9!']} c="f-gray" />
      <Box x={374} y={68} w={92} h={52} t={['Meet at 4']} />
      <Arrow x1={110} y1={94} x2={188} y2={94} c="l-ev" /><Arrow x1={290} y1={94} x2={368} y2={94} c="l-ev" />
      <text className="t-b" x="149" y="40" textAnchor="middle">public key</text><text className="t-s t-m" x="149" y="58" textAnchor="middle">anyone has it</text>
      <text className="t-b" x="329" y="40" textAnchor="middle">private key</text><text className="t-s t-m" x="329" y="58" textAnchor="middle">only you have it</text>
      <text className="t-s" x="149" y="116" textAnchor="middle">lock</text><text className="t-s" x="329" y="116" textAnchor="middle">unlock</text>
      <text className="t-s" x="60" y="140" textAnchor="middle">sender</text><text className="t-s" x="240" y="140" textAnchor="middle">on the internet</text><text className="t-s" x="420" y="140" textAnchor="middle">you</text>
      <Lines x={240} y={176} t={['Signing works the other way round: your private key signs,', 'and anyone can check it with your public key.']} c="t-s t-m" anchor="middle" gap={18} />
    </Svg>
  ),
  ml: () => (
    <Svg h={236} label="Data is split into a training set that teaches the model and a test set that checks it">
      <Box x={14} y={78} w={92} h={62} t={['All data', '1,000 photos']} c="f-gray" />
      <Box x={158} y={28} w={114} h={58} t={['Training set', '800 photos']} /><Box x={158} y={132} w={114} h={58} t={['Test set', '200 photos']} />
      <Arrow x1={110} y1={100} x2={154} y2={64} /><Arrow x1={110} y1={118} x2={154} y2={154} />
      <Box x={330} y={28} w={128} h={58} t={['Model learns', 'patterns']} c="f-mid" /><Box x={330} y={132} w={128} h={58} t={['Score on photos', 'it never saw']} c="f-mid" />
      <Arrow x1={276} y1={57} x2={326} y2={57} c="l-ev" /><Arrow x1={276} y1={161} x2={326} y2={161} c="l-ev" /><Arrow x1={394} y1={90} x2={394} y2={128} />
      <text className="t-s t-m" x="240" y="222" textAnchor="middle">High score in training but low in the test means overfitting.</text>
    </Svg>
  ),
};

export default drawings;
