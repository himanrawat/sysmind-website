import Link from 'next/link';

export type NavItem = {
  href: string;
  label: string;
};

type NavLinksProps = {
  items: readonly NavItem[];
  /** Row for the desktop header, column for the mobile menu. */
  direction?: 'row' | 'column';
  onNavigate?: () => void;
};

export function NavLinks({
  items,
  direction = 'row',
  onNavigate,
}: NavLinksProps) {
  const listClassName =
    direction === 'row' ? 'flex gap-8' : 'flex flex-col gap-1';
  const linkClassName =
    direction === 'row'
      ? 'text-muted hover:text-ink active:text-brand motion-safe:transition-colors'
      : 'block py-3 text-2xl font-display text-ink active:text-brand';

  return (
    <ul className={listClassName}>
      {items.map((item) => (
        <li key={item.href}>
          {/* Hash links use a plain anchor: Next's client navigation does not
              fire `hashchange`, which in-page widgets listen for. */}
          {item.href.includes('#') ? (
            <a href={item.href} onClick={onNavigate} className={linkClassName}>
              {item.label}
            </a>
          ) : (
            <Link
              href={item.href}
              onClick={onNavigate}
              className={linkClassName}
            >
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
