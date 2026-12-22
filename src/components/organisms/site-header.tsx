import { ButtonLink } from '../atoms/button-link';
import { Logo } from '../atoms/logo';
import { MobileMenu } from '../molecules/mobile-menu';
import { NavLinks, type NavItem } from '../molecules/nav-links';

type SiteHeaderProps = {
  navItems: readonly NavItem[];
  action: NavItem;
};

/** Floating white pills over the navy field: logo and links left, main action right. */
export function SiteHeader({ navItems, action }: SiteHeaderProps) {
  return (
    <header className="relative z-40 px-3 pt-3 md:px-6 md:pt-5">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-310 items-center gap-3"
      >
        <div className="flex h-14 items-center gap-7 rounded-full bg-white pr-3 pl-5 text-ink md:pr-7">
          <Logo />
          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-line md:block"
          />
          <div className="hidden md:block">
            <NavLinks items={navItems} />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ButtonLink href={action.href} variant="light">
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
