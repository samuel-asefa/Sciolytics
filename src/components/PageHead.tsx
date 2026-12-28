import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import Bunsen from './Bunsen';

/** Standard page heading: grey glyph, title, one line of context, actions on the right. */
export function PageHead({ icon: Icon, title, children, actions }: { icon?: LucideIcon; title: ReactNode; children?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="ui-page-head">
      <div>
        <h1>{Icon && <Icon size={26} strokeWidth={2.25} aria-hidden="true" />}{title}</h1>
        {children && <p>{children}</p>}
      </div>
      {actions && <div className="ui-page-actions">{actions}</div>}
    </header>
  );
}

/** Pale-ringed explainer with Bunsen on the left. */
export function Callout({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <aside className="ui-callout">
      <Bunsen size={34} shadow={false} />
      <div className="ui-callout-body">
        <h2>{title}</h2>
        {children}
      </div>
      {action}
    </aside>
  );
}
