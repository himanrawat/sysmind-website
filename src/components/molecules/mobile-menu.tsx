'use client';

import { useEffect, useId, useState } from 'react';
import { Icon } from '../atoms/icon';
import { NavLinks, type NavItem } from './nav-links';

type MobileMenuProps = {
  items: readonly NavItem[];
};

/** Menu button and full-width panel for small screens. The header keeps the
 * main action visible, so the panel holds only the navigation links. */
export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-white text-ink hover:bg-card-brand"
      >
        <Icon name={isOpen ? 'close' : 'menu'} size={18} />
      </button>
      <div
        id={panelId}
        hidden={!isOpen}
        data-surface="panel"
        className="absolute inset-x-0 top-full z-40 mt-2 rounded-card bg-white px-6 pt-4 pb-8 text-ink shadow-pill"
      >
        <NavLinks items={items} direction="column" onNavigate={close} />
      </div>
    </>
  );
}
