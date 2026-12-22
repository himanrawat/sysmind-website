'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const SELECTOR = '[data-words], [data-rise], [data-stagger]';

/**
 * Marks elements with data-words, data-rise or data-stagger as shown when they scroll into
 * view. The hidden starting state lives in globals.css and only applies after
 * this runs, so the page reads fine without JavaScript.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.revealReady = '';
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = 'true';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    document
      .querySelectorAll<HTMLElement>(SELECTOR)
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
