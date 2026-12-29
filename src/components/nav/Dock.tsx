import { NavLink, useLocation } from 'react-router-dom';
import Sticker from '../Sticker';
import LiquidTube from './LiquidTube';
import { TABS, tabOf } from './links';
import { ChatBadge } from './menus';
import { useHoverMenu } from './useHoverMenu';

/** The same tube on phones, resting along the bottom edge under your thumb. */
export default function Dock() {
  const { pathname } = useLocation();
  const { open, toggle, close } = useHoverMenu(pathname);
  const active = open ?? tabOf(pathname);
  const sheet = TABS.find(t => t.id === open);
  return (
    <div className="dock" data-menu>
      {sheet?.items && (
        <div className="dock-sheet">
          {sheet.items.map(i => (
            <NavLink key={i.to} to={i.to} onClick={close} className={({ isActive }) => `pn-item${isActive ? ' is-here' : ''}`}>
              <Sticker name={i.sticker} size={44} />
              <span><span className="pn-item-title">{i.label}{i.isNew && <span className="ui-new">New</span>}{i.to === '/teams' && <ChatBadge />}</span><span className="pn-item-text">{i.text}</span></span>
            </NavLink>
          ))}
        </div>
      )}
      <LiquidTube active={active} label="Primary" className="dock-tube" cork={false}>
        {TABS.map(t => {
          const cls = `dock-tab${active === t.id ? ' is-active' : ''}`;
          const inner = <><t.icon size={20} strokeWidth={2.1} /><span>{t.label}</span>{t.id === 'team' && <ChatBadge dot />}</>;
          return t.to
            ? <NavLink key={t.id} to={t.to} data-tab={t.id} className={cls} onClick={close}>{inner}</NavLink>
            : <button key={t.id} data-tab={t.id} className={cls} aria-expanded={open === t.id} onClick={toggle(t.id)}>{inner}</button>;
        })}
      </LiquidTube>
    </div>
  );
}
