import type { ReactNode } from 'react';

type AccentTextProps = {
  children: ReactNode;
};

/** A word set in the italic serif accent face inside a sans heading. */
export function AccentText({ children }: AccentTextProps) {
  return (
    <span className="font-accent tracking-[-0.01em] italic">{children}</span>
  );
}
