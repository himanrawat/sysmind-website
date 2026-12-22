import type { ComponentProps, ReactNode } from 'react';
import { ScrollReveal } from '../atoms/scroll-reveal';
import { SkipLink } from '../atoms/skip-link';
import type { NavItem } from '../molecules/nav-links';
import { SiteFooter } from '../organisms/site-footer';
import { SiteHeader } from '../organisms/site-header';

type MarketingShellProps = {
  navItems: readonly NavItem[];
  action: NavItem;
  footer: ComponentProps<typeof SiteFooter>;
  children: ReactNode;
};

/** Page frame for public marketing pages: the navy field holding header, content and footer. */
export function MarketingShell({
  navItems,
  action,
  footer,
  children,
}: MarketingShellProps) {
  return (
    // Padding, not a footer margin: a child's bottom margin would collapse out
    // of this box and show the white page beneath the footer.
    <div
      data-surface="field"
      className="min-h-dvh bg-brand pb-6 text-on-brand md:pb-10"
    >
      <ScrollReveal />
      <SkipLink targetId="main" />
      <SiteHeader navItems={navItems} action={action} />
      <main id="main">{children}</main>
      <SiteFooter {...footer} />
    </div>
  );
}
