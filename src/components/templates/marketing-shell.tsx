import type { ReactNode } from 'react';
import { SkipLink } from '../atoms/skip-link';
import type { NavItem } from '../molecules/nav-links';
import { SiteHeader } from '../organisms/site-header';

type MarketingShellProps = {
  navItems: readonly NavItem[];
  action: NavItem;
  children: ReactNode;
};

/** Page frame for public marketing pages: skip link, header, main region. */
export function MarketingShell({
  navItems,
  action,
  children,
}: MarketingShellProps) {
  return (
    <>
      <SkipLink targetId="main" />
      <SiteHeader navItems={navItems} action={action} />
      <main id="main">{children}</main>
    </>
  );
}
