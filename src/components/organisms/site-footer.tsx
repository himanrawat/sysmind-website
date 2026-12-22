import Link from 'next/link';
import { Logo } from '../atoms/logo';
import type { NavItem } from '../molecules/nav-links';

export type FooterLinkGroup = {
  title: string;
  links: readonly NavItem[];
};

type SiteFooterProps = {
  tagline: string;
  linkGroups: readonly FooterLinkGroup[];
  legal: string;
  /** A white rounded card on the navy field; off for the classic home page's plain white page. */
  framed?: boolean;
};

export function SiteFooter({
  tagline,
  linkGroups,
  legal,
  framed = true,
}: SiteFooterProps) {
  return (
    <footer
      data-surface="panel"
      className={
        framed
          ? 'mx-3 rounded-panel bg-white text-ink md:mx-6'
          : 'border-t border-line'
      }
    >
      <div className="mx-auto max-w-310 px-6 pt-16 pb-14 md:pt-20 md:pb-16">
        <div className="grid gap-12 md:grid-cols-[4fr_8fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[24em] text-muted">{tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {linkGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-medium">{group.title}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-muted hover:text-ink motion-safe:transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-16 border-t border-line pt-8 text-sm text-muted">
          {legal}
        </p>
      </div>
    </footer>
  );
}
