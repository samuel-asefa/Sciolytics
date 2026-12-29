import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Settings as SettingsIcon } from 'lucide-react';
import { useTheme, type BackgroundStyle, type BrightnessMode, type ColorTheme, type NavStyle } from '../contexts/ThemeContext';
import BackgroundRenderer, { BackgroundThumb } from '../components/BackgroundRenderer';
import { PageHead } from '../components/PageHead';
import Bunsen from '../components/Bunsen';
import { useToast } from '../components/Toast';
import { inLeague, leaveLeague, setQuiet, setTeamSharing, useLevel } from '../lib/level/store';
import { shownName } from '../lib/level/names';
import './Settings.css';

const THEMES: { id: ColorTheme; name: string; primary: string; bright: string; deep: string }[] = [
  { id: 'blue', name: 'Sky', primary: '#1f78c8', bright: '#4facf3', deep: '#135073' },
  { id: 'teal', name: 'Lagoon', primary: '#0d817a', bright: '#3dcabf', deep: '#0f4e4c' },
  { id: 'green', name: 'Fern', primary: '#12855a', bright: '#41c98c', deep: '#12513b' },
  { id: 'yellow', name: 'Honey', primary: '#966706', bright: '#f6c236', deep: '#594110' },
  { id: 'orange', name: 'Ember', primary: '#c7560b', bright: '#ff9a4a', deep: '#6d3412' },
  { id: 'red', name: 'Coral', primary: '#cf3535', bright: '#f77f7c', deep: '#6d2027' },
  { id: 'pink', name: 'Peony', primary: '#c92f7c', bright: '#f583b6', deep: '#6b1f49' },
  { id: 'purple', name: 'Iris', primary: '#8a3ad9', bright: '#b887f7', deep: '#45256e' },
  { id: 'indigo', name: 'Dusk', primary: '#5054de', bright: '#8b91fb', deep: '#2b2f73' },
];

const MODES: { id: BrightnessMode; name: string; canvas: string; card: string; line: string; text: string }[] = [
  { id: 'default', name: 'White', canvas: '#ffffff', card: '#f5f5f5', line: '#d4d4d4', text: '#171717' },
  { id: 'light', name: 'High contrast', canvas: '#ffffff', card: '#f0f0f0', line: '#7a7a7a', text: '#000000' },
  { id: 'paper', name: 'Paper', canvas: '#faf6ed', card: '#f1ebde', line: '#cdc1a8', text: '#241f17' },
  { id: 'slightly-dark', name: 'Dim', canvas: '#1d1f22', card: '#2f3338', line: '#5a616a', text: '#f3f4f5' },
  { id: 'dark', name: 'Dark', canvas: '#101113', card: '#212429', line: '#4a5059', text: '#f1f2f3' },
  { id: 'darker', name: 'Black', canvas: '#000000', card: '#17191b', line: '#3c4046', text: '#ececed' },
];

const BACKGROUNDS: { id: BackgroundStyle; name: string; desc: string }[] = [
  { id: 'dynamic-gradient', name: 'Open sky', desc: 'Drifting clouds and soft light' },
  { id: 'valley', name: 'Valley', desc: 'Ridges fading into haze' },
  { id: 'stars', name: 'Star atlas', desc: 'Real constellations' },
  { id: 'particles', name: 'Molecules', desc: 'Ball-and-stick models, slowly turning' },
  { id: 'wind', name: 'Wind map', desc: 'Streamlines following a flow field' },
  { id: 'contours', name: 'Topographic', desc: 'Contour lines from generated terrain' },
  { id: 'circuits', name: 'Circuit board', desc: 'Routed traces with live signals' },
  { id: 'city', name: 'Skyline', desc: 'Buildings, windows and a passing sky' },
  { id: 'static-gradient', name: 'None', desc: 'Just the page' },
];

const MENUS: { id: NavStyle; name: string; desc: string }[] = [
  { id: 'top', name: 'Test tube', desc: 'Tabs across the top, so the page gets the full width' },
  { id: 'side', name: 'Sidebar', desc: 'Every page listed down the left' },
];

/** Pop-ups and who can see your XP. These follow the account, unlike the look of the site. */
function LevelSettings() {
  const { ready, me } = useLevel();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const [busy, setBusy] = useState('');
  useEffect(() => { if (ready && hash === '#levels') document.getElementById('levels')?.scrollIntoView({ block: 'start' }); }, [ready, hash]);
  const change = async (id: string, act: () => Promise<void>, done: string) => {
    setBusy(id);
    try { await act(); if (done) toast(done); } catch { toast('Could not change that. Check your connection and try again.', 'error'); } finally { setBusy(''); }
  };
  const league = inLeague(me);
  const rows = [
    { id: 'pop', on: !me.quiet, name: 'Celebrations', desc: 'Pop-ups for XP, new levels, badges and high fives', set: async () => setQuiet(!me.quiet), done: me.quiet ? 'Celebrations are on' : 'Celebrations are off' },
    { id: 'team', on: !!me.team, name: 'Team leaderboard', desc: 'Shows your name, weekly XP, level and streak to people on your teams', set: () => setTeamSharing(!me.team), done: me.team ? 'You’re off your team’s board' : 'You’re on your team’s board' },
    { id: 'league', on: league, name: 'Public league', desc: league && me.board ? `Everyone signed in sees you as ${shownName({ name: me.board.name!, short: !!me.board.short })}${me.board.school ? `, ${me.board.school}` : ''}` : 'Ranks you by weekly XP under your name and school. You see how it looks before you join', set: league ? leaveLeague : async () => { navigate('/leaderboard?tab=leagues'); }, done: league ? 'You left the public league' : '' },
  ];
  return (
    <section id="levels" className="set-levels">
      <div className="section-head"><h2>Levels and leaderboards</h2><p>These are saved to your account. See what’s shared in the <Link to="/privacy">privacy policy</Link>.</p></div>
      <div className="set-rows">
        {rows.map(r => (
          <label key={r.id}>
            <span><b>{r.name}</b><span>{r.desc}</span></span>
            <input type="checkbox" role="switch" className="set-switch" checked={r.on} disabled={!ready || busy === r.id} onChange={() => void change(r.id, r.set, r.done)} />
          </label>
        ))}
      </div>
    </section>
  );
}

/** The tube in miniature. */
const MiniTube = () => <span className="set-tube"><i /><i /><i /><i /></span>;

export default function Settings() {
  const { theme, brightness, bgStyle, navStyle, setTheme, setBrightness, setBgStyle, setNavStyle } = useTheme();
  const t = THEMES.find(x => x.id === theme) ?? THEMES[0];
  const Tick = () => <span className="set-tick"><Check size={14} strokeWidth={3.4} /></span>;

  return (
    <div className="ui-page set">
      <PageHead icon={SettingsIcon} title="Settings">Colors, brightness, background and menu stay on this device.</PageHead>

      <section className="set-stage" aria-label="Preview">
        <BackgroundRenderer hero />
        <div className={`set-window is-${navStyle}`}>
          {navStyle === 'side' ? <div className="set-window-side"><i /><i /><i /><i /></div> : <div className="set-window-top"><MiniTube /></div>}
          <div className="set-window-main">
            <b>{t.name} on {MODES.find(m => m.id === brightness)?.name.toLowerCase()}</b>
            <p>Which bond holds the two strands of DNA together?</p>
            <span className="is-on"><em>A</em>Hydrogen bonds</span>
            <span><em>B</em>Ionic bonds</span>
          </div>
        </div>
        <Bunsen size={112} mood="happy" className="set-bunsen" />
      </section>

      <section>
        <div className="section-head"><h2>Color</h2></div>
        <div className="set-themes" role="radiogroup" aria-label="Color theme">
          {THEMES.map(x => (
            <button key={x.id} role="radio" aria-checked={theme === x.id} className={theme === x.id ? 'is-on' : ''} onClick={() => setTheme(x.id)}>
              <span className="set-swatch" style={{ background: x.deep }}><i style={{ background: x.primary }} /><i style={{ background: x.bright }} />{theme === x.id && <Tick />}</span>
              {x.name}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head"><h2>Brightness</h2></div>
        <div className="set-modes" role="radiogroup" aria-label="Brightness">
          {MODES.map(m => (
            <button key={m.id} role="radio" aria-checked={brightness === m.id} className={brightness === m.id ? 'is-on' : ''} onClick={() => setBrightness(m.id)}>
              <span className="set-mode" style={{ background: m.canvas }}>
                <i className="set-mode-tube" style={{ background: `linear-gradient(90deg, ${t.primary} 34%, ${t.bright} 34% 37%, ${m.card} 37%)` }} />
                <span><i style={{ background: m.text, width: '52%' }} /><i style={{ background: m.line, width: '84%' }} /><i style={{ background: m.card, height: 16, width: '100%' }} /><i style={{ background: t.bright, width: '34%', height: 9 }} /></span>
                {brightness === m.id && <Tick />}
              </span>
              {m.name}
            </button>
          ))}
        </div>
      </section>

      <section className="set-menu">
        <div className="section-head"><h2>Menu</h2></div>
        <div className="set-menus" role="radiogroup" aria-label="Menu">
          {MENUS.map(m => (
            <button key={m.id} role="radio" aria-checked={navStyle === m.id} className={navStyle === m.id ? 'is-on' : ''} onClick={() => setNavStyle(m.id)}>
              <span className={`set-nav is-${m.id}`}>
                {m.id === 'top' ? <MiniTube /> : <span className="set-nav-side"><i /><i /><i /><i /></span>}
                <span className="set-nav-page"><i /><i /><i /></span>
                {navStyle === m.id && <Tick />}
              </span>
              <b>{m.name}</b><span>{m.desc}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head"><h2>Background</h2></div>
        <div className="set-bgs" role="radiogroup" aria-label="Background">
          {BACKGROUNDS.map(b => (
            <button key={b.id} role="radio" aria-checked={bgStyle === b.id} className={bgStyle === b.id ? 'is-on' : ''} onClick={() => setBgStyle(b.id)}>
              <span className="set-bg"><BackgroundThumb name={b.id} />{bgStyle === b.id && <Tick />}</span>
              <b>{b.name}</b><span>{b.desc}</span>
            </button>
          ))}
        </div>
      </section>

      <LevelSettings />
    </div>
  );
}
