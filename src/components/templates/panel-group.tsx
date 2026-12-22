import type { ReactNode } from 'react';

type PanelGroupProps = {
  children: ReactNode;
};

/**
 * A warm, rounded panel that sits on the navy field. Consecutive sections go
 * inside one group so only its top and bottom corners are rounded.
 */
export function PanelGroup({ children }: PanelGroupProps) {
  return (
    <div
      data-surface="panel"
      className="relative rounded-panel bg-panel text-ink"
    >
      {children}
    </div>
  );
}
