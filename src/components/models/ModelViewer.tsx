import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { ACESFilmicToneMapping, DirectionalLight, HemisphereLight, PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, Scene, Spherical, Vector3, WebGLRenderer } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Maximize2, Minimize2, Minus, Play, Plus, RotateCcw, Ruler, Square } from 'lucide-react';
import type { Division } from '../../lib/events';
import { ruleEvent } from '../../lib/ruleEvents';
import { pageOf, refFor, type RuleSheet } from '../../lib/rulesFormat';
import { loadRules } from '../../data/rules';
import { RuleRef } from '../rules/RuleText';
import { loadModel } from './index';
import { Kit } from './kit';
import type { Built, ModelSpec, State, V3, View } from './types';
import './models.css';

interface Stage {
  renderer: WebGLRenderer; scene: Scene; camera: PerspectiveCamera; controls: OrbitControls; kit: Kit;
  draw: () => void; fly: (v: Pick<View, 'from' | 'to'>, instant?: boolean) => void; stop: () => void;
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

const start = (spec: ModelSpec): State => Object.fromEntries(spec.controls.map(c => [c.id, c.value]));

export default function ModelViewer({ name, title, division }: { name: string; title: string; division: Division }) {
  const [spec, setSpec] = useState<ModelSpec | null>(null);
  const [failed, setFailed] = useState(false);
  const [sheet, setSheet] = useState<RuleSheet | null>(null);
  const [webgl] = useState(hasWebGL);

  useEffect(() => {
    let alive = true;
    loadModel(name).then(build => { if (alive) setSpec(build({ division })); }).catch(err => { console.error(err); if (alive) setFailed(true); });
    loadRules(name).then(s => { if (alive) setSheet(s); }).catch(console.error);
    return () => { alive = false; };
  }, [name, division]);

  if (failed) return <p className="ui-muted">The 3D model didn’t load. Reload the page to try again.</p>;
  if (!spec) return <div className="mv mv-wait"><span className="ui-skeleton" /></div>;
  return <Viewer spec={spec} name={name} title={title} division={division} sheet={sheet} webgl={webgl} />;
}

function Viewer({ spec, name, title, division, sheet, webgl }: { spec: ModelSpec; name: string; title: string; division: Division; sheet: RuleSheet | null; webgl: boolean }) {
  const [state, setState] = useState<State>(() => start(spec));
  const [built, setBuilt] = useState<Built | null>(null);
  const [sizes, setSizes] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);
  const [view, setView] = useState<string | null>(spec.views[0].id);
  const [playing, setPlaying] = useState(false);
  const [full, setFull] = useState(false);
  const [scenes, setScenes] = useState(0);
  const [restored, setRestored] = useState(0);

  const shell = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const stage = useRef<Stage | null>(null);
  const live = useRef<Built | null>(null);
  const showSizes = useRef(sizes);
  showSizes.current = sizes;

  // ── Labels: plain HTML and SVG, moved to follow the model ──
  const place = useCallback((camera: PerspectiveCamera, w: number, h: number) => {
    const b = live.current, html = layer.current, svg = lines.current;
    if (!b || !html || !svg) return;
    const p = new Vector3();
    const at = (v: V3, off: V3 = [0, 0, 0]) => {
      p.set(v[0] + off[0], v[1] + off[1], v[2] + off[2]).project(camera);
      return { x: (p.x * 0.5 + 0.5) * w, y: (0.5 - p.y * 0.5) * h, ok: p.z > -1 && p.z < 1 };
    };
    const taken: [number, number, number, number][] = [];
    const free = (x: number, y: number, bw: number, bh: number) => {
      if (x - bw / 2 < 2 || x + bw / 2 > w - 2 || y - bh / 2 < 2 || y + bh / 2 > h - 2) return false;
      return !taken.some(([tx, ty, tw, th]) => Math.abs(tx - x) < (tw + bw) / 2 + 3 && Math.abs(ty - y) < (th + bh) / 2 + 2);
    };

    b.parts.forEach((part, i) => {
      const el = html.querySelector<HTMLElement>(`[data-part="${i}"]`);
      if (!el) return;
      const s = at(part.at);
      // From far away several dots can land on the same spot; the first one stays
      const visible = s.ok && s.x > 8 && s.x < w - 8 && s.y > 8 && s.y < h - 8 && (el.classList.contains('is-on') || !taken.some(([x, y]) => Math.hypot(x - s.x, y - s.y) < 19));
      el.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) return;
      el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%)`;
      taken.push([s.x, s.y, 24, 24]);
    });

    b.dims.forEach((dim, i) => {
      const g = svg.querySelector<SVGGElement>(`[data-dim="${i}"]`);
      const el = html.querySelector<HTMLElement>(`[data-dim="${i}"]`);
      if (!g || !el) return;
      const a0 = at(dim.a), b0 = at(dim.b), a1 = at(dim.a, dim.push), b1 = at(dim.b, dim.push);
      const len = Math.hypot(b1.x - a1.x, b1.y - a1.y);
      const visible = showSizes.current && a1.ok && b1.ok && len > 16;
      g.style.display = visible ? '' : 'none';
      el.style.visibility = 'hidden';
      if (!visible) return;
      const nx = -(b1.y - a1.y) / len * 5, ny = (b1.x - a1.x) / len * 5;
      const [ea, eb, main, ta, tb] = Array.from(g.children) as SVGLineElement[];
      const set = (l: SVGLineElement, x1: number, y1: number, x2: number, y2: number) => { l.setAttribute('x1', `${x1}`); l.setAttribute('y1', `${y1}`); l.setAttribute('x2', `${x2}`); l.setAttribute('y2', `${y2}`); };
      set(ea, a0.x, a0.y, a1.x, a1.y); set(eb, b0.x, b0.y, b1.x, b1.y); set(main, a1.x, a1.y, b1.x, b1.y);
      set(ta, a1.x - nx, a1.y - ny, a1.x + nx, a1.y + ny); set(tb, b1.x - nx, b1.y - ny, b1.x + nx, b1.y + ny);
      const bw = el.offsetWidth, bh = el.offsetHeight;
      for (const t of [0.5, 0.36, 0.64, 0.2, 0.8]) {
        const x = a1.x + (b1.x - a1.x) * t, y = a1.y + (b1.y - a1.y) * t;
        // Short lines carry their label beside them so it doesn't cover the line
        const beside = len < bw + 14 ? [[(bw / 2 + 12) * Math.sign(nx || 1), 0], [-(bw / 2 + 12) * Math.sign(nx || 1), 0], [0, -bh], [0, bh]] : [[0, 0]];
        const spot = beside.find(([dx, dy]) => free(x + dx, y + dy, bw, bh));
        if (!spot) continue;
        el.style.visibility = 'visible';
        el.style.transform = `translate(${x + spot[0]}px, ${y + spot[1]}px) translate(-50%, -50%)`;
        taken.push([x + spot[0], y + spot[1], bw, bh]);
        break;
      }
    });
  }, []);

  // ── The scene ──
  useEffect(() => {
    const el = holder.current;
    if (!el || !webgl) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    el.prepend(renderer.domElement);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.55;
    scene.add(new HemisphereLight('#ffffff', '#c9b79a', 0.75));
    const r = spec.reach;
    const sun = new DirectionalLight('#fff6e8', 2.3);
    sun.position.set(r * 0.9, r * 2.2, r * 1.3);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -r * 1.3, right: r * 1.3, top: r * 1.3, bottom: -r * 1.3, near: r * 0.1, far: r * 6 });
    sun.shadow.normalBias = r * 0.0016;
    sun.shadow.radius = 4;
    scene.add(sun);

    const kit = new Kit(ruleEvent(name)?.color ?? '#1f78c8');
    scene.add(kit.root);
    const camera = new PerspectiveCamera(32, 1, r * 0.01, r * 40);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !calm();
    controls.dampingFactor = 0.09;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.minDistance = r * 0.12;
    controls.maxDistance = r * 9;
    controls.enablePan = true;
    // Leave up and down swipes to the page; sideways ones turn the model
    renderer.domElement.style.touchAction = 'pan-y';

    let raf = 0;
    let flight: { from: Vector3; to: Vector3; aim: Vector3; aimTo: Vector3; t0: number } | null = null;
    const size = { w: 1, h: 1 };
    const render = () => { renderer.render(scene, camera); place(camera, size.w, size.h); };
    const tick = (now: number) => {
      raf = 0;
      let more = false;
      if (flight) {
        const t = Math.min(1, (now - flight.t0) / 700);
        const e = 1 - (1 - t) ** 3;
        camera.position.lerpVectors(flight.from, flight.to, e);
        controls.target.lerpVectors(flight.aim, flight.aimTo, e);
        if (t < 1) more = true; else flight = null;
      }
      if (controls.update()) more = true;
      render();
      if (more) draw();
    };
    const draw = () => { if (!raf) raf = requestAnimationFrame(tick); };
    controls.addEventListener('change', draw);
    controls.addEventListener('start', () => { flight = null; setView(null); });

    /** Narrow screens need the camera further back to fit the same width. */
    const fit = (from: V3, to: V3) => {
      const aim = new Vector3(...to);
      const k = Math.max(1, 1.42 / camera.aspect);
      return { aim, eye: new Vector3(...from).sub(aim).multiplyScalar(k).add(aim) };
    };
    const fly: Stage['fly'] = (v, instant) => {
      const { aim, eye } = fit(v.from, v.to);
      if (instant || calm()) { camera.position.copy(eye); controls.target.copy(aim); controls.update(); draw(); return; }
      flight = { from: camera.position.clone(), to: eye, aim: controls.target.clone(), aimTo: aim, t0: performance.now() };
      draw();
    };

    const measure = () => {
      size.w = el.clientWidth; size.h = el.clientHeight;
      if (!size.w || !size.h) return;
      renderer.setSize(size.w, size.h, false);
      camera.aspect = size.w / size.h;
      camera.updateProjectionMatrix();
      lines.current?.setAttribute('viewBox', `0 0 ${size.w} ${size.h}`);
      render();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    fly(spec.views[0], true);

    // The wheel scrolls the page unless it's a pinch, a held key or full screen
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey && !e.metaKey && !document.fullscreenElement) e.stopImmediatePropagation(); };
    el.addEventListener('wheel', wheel, { capture: true });

    // A phone can take the graphics memory back while the tab is hidden; start over once it's returned
    renderer.domElement.addEventListener('webglcontextrestored', () => setRestored(n => n + 1));

    stage.current = { renderer, scene, camera, controls, kit, draw, fly, stop: () => {} };
    setScenes(n => n + 1);
    return () => {
      stage.current?.stop();
      stage.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('wheel', wheel, { capture: true });
      controls.dispose();
      kit.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [spec, name, webgl, place, restored]);

  // ── Build the model again whenever a control moves ──
  useEffect(() => {
    const s = stage.current;
    s?.stop();
    setPlaying(false);
    const kit = s?.kit ?? new Kit('#1f78c8');
    kit.clear();
    const next = spec.build(kit, state, kit.root);
    live.current = next;
    setBuilt(next);
    if (!s) kit.dispose();
  }, [spec, state, scenes]);
  useEffect(() => { stage.current?.draw(); }, [built, sizes, picked, full]);

  const play = () => {
    const s = stage.current, b = live.current;
    if (!s || !b?.play) return;
    if (playing) { s.stop(); b.play.frame(0); s.draw(); setPlaying(false); return; }
    const { seconds, frame } = b.play;
    const from = spec.views.find(v => v.id === b.play!.view);
    if (from) { setView(from.id); setPicked(null); s.fly(from); }
    const t0 = performance.now();
    let id = 0;
    const step = (now: number) => {
      const t = Math.min(seconds, (now - t0) / 1000);
      frame(t);
      s.draw();
      if (t < seconds) id = requestAnimationFrame(step); else setPlaying(false);
    };
    s.stop = () => { cancelAnimationFrame(id); s.stop = () => {}; };
    setPlaying(true);
    id = requestAnimationFrame(step);
  };

  const turn = (dx: number, dy: number, zoom = 1) => {
    const s = stage.current;
    if (!s) return;
    const off = s.camera.position.clone().sub(s.controls.target);
    const ball = new Spherical().setFromVector3(off);
    ball.theta += dx;
    ball.phi = Math.max(0.05, Math.min(s.controls.maxPolarAngle, ball.phi + dy));
    ball.radius = Math.max(s.controls.minDistance, Math.min(s.controls.maxDistance, ball.radius * zoom));
    s.camera.position.copy(s.controls.target).add(off.setFromSpherical(ball));
    s.controls.update();
    s.draw();
    setView(null);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    const keys: Record<string, () => void> = {
      ArrowLeft: () => turn(-0.16, 0), ArrowRight: () => turn(0.16, 0), ArrowUp: () => turn(0, -0.1), ArrowDown: () => turn(0, 0.1),
      '+': () => turn(0, 0, 0.86), '=': () => turn(0, 0, 0.86), '-': () => turn(0, 0, 1.16),
    };
    if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
  };

  const goTo = (v: View) => { setView(v.id); setPicked(null); stage.current?.fly(v); };
  const pick = (id: string) => {
    const part = built?.parts.find(p => p.id === id);
    const next = picked === id ? null : id;
    setPicked(next);
    if (next && part?.look) { setView(null); stage.current?.fly({ from: part.look[0], to: part.look[1] }); }
  };

  useEffect(() => {
    const on = () => {
      const now = document.fullscreenElement === shell.current;
      setFull(now);
      const c = stage.current?.renderer.domElement;
      if (c) c.style.touchAction = now ? 'none' : 'pan-y';
    };
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggleFull = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void shell.current?.requestFullscreen?.(); };

  const changed = useMemo(() => spec.controls.some(c => state[c.id] !== c.value), [spec, state]);
  const chosen = built?.parts.find(p => p.id === picked);

  return (
    <div className="mv">
      <div className={`mv-shell${full ? ' is-full' : ''}`} ref={shell}>
        {webgl ? (
          <div className="mv-stage" ref={holder} tabIndex={0} role="application" aria-label={`3D model for ${title}. Arrow keys turn it, plus and minus zoom.`} onKeyDown={onKey}>
            <svg className="mv-lines" ref={lines} aria-hidden="true">
              {built?.dims.map((_, i) => <g key={i} data-dim={i}><line className="is-lead" /><line className="is-lead" /><line /><line /><line /></g>)}
            </svg>
            <div className="mv-labels" ref={layer}>
              {built?.dims.map((d, i) => <span key={i} className="mv-dim" data-dim={i}>{d.text}</span>)}
              {built?.parts.map((p, i) => <button key={p.id} data-part={i} className={`mv-dot${picked === p.id ? ' is-on' : ''}`} onClick={() => pick(p.id)} aria-label={p.name} title={p.name}>{i + 1}</button>)}
            </div>
            {chosen && <div className="mv-card"><b>{chosen.name}</b><p>{chosen.text}</p></div>}
          </div>
        ) : <p className="mv-none">Your browser can’t show 3D here. The measurements are listed below.</p>}

        {webgl && (
          <div className="mv-tools">
            <div className="mv-views" role="group" aria-label="View from">
              {spec.views.filter(v => !v.playOnly).map(v => <button key={v.id} className={view === v.id ? 'is-on' : ''} aria-pressed={view === v.id} onClick={() => goTo(v)}>{v.label}</button>)}
            </div>
            <span className="mv-tools-end">
              {built?.play && <button className="ui-btn ui-btn-ink ui-btn-sm" onClick={play}>{playing ? <Square size={14} /> : <Play size={14} />} {playing ? 'Stop' : built.play.label}</button>}
              <button className={`mv-icon${sizes ? ' is-on' : ''}`} onClick={() => setSizes(s => !s)} aria-pressed={sizes} aria-label="Show measurements" title="Measurements"><Ruler size={17} /></button>
              <button className="mv-icon" onClick={() => turn(0, 0, 1.2)} aria-label="Zoom out" title="Zoom out"><Minus size={17} /></button>
              <button className="mv-icon" onClick={() => turn(0, 0, 0.82)} aria-label="Zoom in" title="Zoom in"><Plus size={17} /></button>
              {'requestFullscreen' in Element.prototype && <button className="mv-icon" onClick={toggleFull} aria-label={full ? 'Leave full screen' : 'Full screen'} title="Full screen">{full ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button>}
            </span>
          </div>
        )}

        {(spec.controls.length > 0 || built?.readout) && (
          <div className="mv-controls">
            {spec.controls.map(c => c.kind === 'slide' ? (
              <label key={c.id} className="mv-slide">
                <span>{c.label}<output>{c.show(Number(state[c.id]))}</output></span>
                <input
                  type="range" min={c.min} max={c.max} step={c.step} value={Number(state[c.id])}
                  style={{ '--at': `${((Number(state[c.id]) - c.min) / (c.max - c.min)) * 100}%` } as CSSProperties}
                  onChange={e => setState(s => ({ ...s, [c.id]: Number(e.target.value) }))}
                />
              </label>
            ) : (
              <div key={c.id} className="mv-pick" role="group" aria-label={c.label}>
                <span>{c.label}</span>
                <div className="ui-segment">{c.options.map(o => <button key={o.id} className={state[c.id] === o.id ? 'is-active' : ''} aria-pressed={state[c.id] === o.id} onClick={() => setState(s => ({ ...s, [c.id]: o.id }))}>{o.label}</button>)}</div>
              </div>
            ))}
            {built?.readout && <div className="mv-reads">{built.readout.map(r => <div key={r.label} className="mv-read"><span>{r.label}</span><b className="ui-tnum">{r.value}</b></div>)}</div>}
            {changed && <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => setState(start(spec))}><RotateCcw size={14} /> Reset</button>}
          </div>
        )}
      </div>

      <ol className="mv-parts">
        {built?.parts.map((p, i) => {
          const ref = refFor(p.ref, division);
          return (
            <li key={p.id} className={picked === p.id ? 'is-on' : ''}>
              <button onClick={() => pick(p.id)} disabled={!webgl}><span className="mv-n">{i + 1}</span><span><b>{p.name}</b>{p.text}</span></button>
              {ref && sheet && <RuleRef value={ref} division={division} page={pageOf(sheet, division, ref)} />}
            </li>
          );
        })}
      </ol>
      <p className="mv-about">{spec.about}</p>
    </div>
  );
}
