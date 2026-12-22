import type { ComponentProps, ReactNode } from 'react';
import { SkipLink } from '../atoms/skip-link';
import type { NavItem } from '../molecules/nav-links';
import { ClassicHeader } from '../organisms/classic-header';
import { SiteFooter } from '../organisms/site-footer';

type ClassicShellProps = {
  navItems: readonly NavItem[];
  action: NavItem;
  footer: ComponentProps<typeof SiteFooter>;
  children: ReactNode;
};

/** Page frame for the classic home page: white page, hairline header and footer. */
export function ClassicShell({
  navItems,
  action,
  footer,
  children,
}: ClassicShellProps) {
  return (
    <>
      <SkipLink targetId="main" />
      <ClassicHeader navItems={navItems} action={action} />
      <main id="main">{children}</main>
      <SiteFooter {...footer} />
    </>
  );
}
