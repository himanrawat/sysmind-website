import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
};

/** Pill-shaped link styled as a secondary button. */
export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex h-11 items-center rounded-full border border-line bg-white px-5.5 font-medium whitespace-nowrap text-ink hover:border-ink active:bg-pill motion-safe:transition-colors"
    >
      {children}
    </Link>
  );
}
