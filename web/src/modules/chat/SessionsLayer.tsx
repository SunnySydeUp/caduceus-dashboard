// The sessions list behind the header's Sessions button: a bottom sheet on a phone, a drawer from the start edge on a foldable or a small tablet (no room for the column).
import type { ReactNode } from 'react';
import { Icon } from '../../icons.tsx';
import { Layer } from '../../overlays/Layer.tsx';
import { Sheet } from '../../overlays/Sheet.tsx';
import type { SessionsLayout } from './talk-sessions.ts';

export function SessionsLayer({ as, profile, onClose, children }: { as: Exclude<SessionsLayout, 'column'>; profile: string; onClose(): void; children: ReactNode }) {
  const title = `Sessions of ${profile}`;
  if (as === 'sheet') {
    return (
      <Sheet title={title} detents={['full']} className="talk-sessions" onClose={onClose}>
        {children}
      </Sheet>
    );
  }
  return (
    <Layer kind="drawer" className="talk-sessions talk-sessions--drawer" panelClassName="drawer drawer--start" label={title} initialFocus="[data-close]" onClose={onClose}>
      <header className="overlay__head">
        <h2>{title}</h2>
        <button type="button" className="btn btn--ghost btn--icon" aria-label="Close" onClick={onClose} data-close>
          <Icon name="x" />
        </button>
      </header>
      <div className="overlay__body drawer__body" data-body>
        {children}
      </div>
    </Layer>
  );
}
