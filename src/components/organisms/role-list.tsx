import Image from 'next/image';
import Link from 'next/link';
import { ButtonLink } from '../atoms/button-link';
import { Icon } from '../atoms/icon';
import { FloatingCard } from '../molecules/floating-card';
import type { InfoRowItem } from '../molecules/info-row';
import type { NavItem } from '../molecules/nav-links';
import { SectionHeading } from '../molecules/section-heading';

export type ListedRole = {
  title: string;
  location: string;
  workMode: 'Hybrid' | 'Remote' | 'In office';
};

type RoleListProps = {
  id: string;
  title: string;
  lead: string;
  /** Where each row and the closing button lead. */
  action: NavItem;
  image: { src: string; alt: string };
  highlight: InfoRowItem;
  roles: readonly ListedRole[];
};

/** A photo beside a short list of open roles, each row linking to the listings. */
export function RoleList({
  id,
  title,
  lead,
  action,
  image,
  highlight,
  roles,
}: RoleListProps) {
  const headingId = `${id}-heading`;
  return (
    <section aria-labelledby={headingId} className="bg-card-muted">
      <div className="mx-auto max-w-310 px-6 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id={headingId} title={title} lead={lead} />
          <ButtonLink href={action.href} variant="quiet">
            {action.label}
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
          <div
            data-reveal="photo"
            className="relative aspect-[4/3] overflow-hidden rounded-card md:aspect-auto md:min-h-120"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5">
              <FloatingCard items={[highlight]} />
            </div>
          </div>
          <ul className="border-t border-line">
            {roles.map((role) => (
              <li key={`${role.title}-${role.location}`}>
                <Link
                  href={action.href}
                  className="group flex items-center gap-4 border-b border-line py-6"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[22px] leading-snug tracking-[-0.02em]">
                      {role.title}
                    </span>
                    <span className="mt-1 block text-muted">
                      {role.location} · {role.workMode}
                    </span>
                  </span>
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-muted group-hover:bg-ink group-hover:text-white motion-safe:transition-colors">
                    <Icon name="arrow-right" size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
