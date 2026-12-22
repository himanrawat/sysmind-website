import { ButtonLink } from '../atoms/button-link';
import { Logo } from '../atoms/logo';
import { MobileMenu } from '../molecules/mobile-menu';
import { NavLinks, type NavItem } from '../molecules/nav-links';

type ClassicHeaderProps = {
  navItems: readonly NavItem[];
  action: NavItem;
};

/** The classic home page header: a white bar with a hairline under it. */
export function ClassicHeader({ navItems, action }: ClassicHeaderProps) {
  return (
    <header className="relative border-b border-line">
      <nav
        aria-label="Main"
        className="mx-auto flex h-21 max-w-310 items-center gap-8 px-6"
      >
        <Logo />
        <span aria-hidden="true" className="hidden h-7 w-px bg-line md:block" />
        <div className="hidden md:block">
          <NavLinks items={navItems} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ButtonLink href={action.href} variant="quiet">
            {action.label}
          </ButtonLink>
          <div className="md:hidden">
            <MobileMenu items={navItems} />
          </div>
        </div>
      </nav>
    </header>
  );
}
