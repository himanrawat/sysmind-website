'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { ButtonLink } from '../atoms/button-link';
import { Icon } from '../atoms/icon';
import type { NavItem } from '../molecules/nav-links';
import { SectionIntro } from '../molecules/section-intro';

export type Role = {
  title: string;
  category: string;
  location: string;
  workMode: 'Hybrid' | 'Remote' | 'In office';
};

type RoleBoardProps = {
  title: string;
  lead: string;
  allLabel: string;
  /** Where each row and the closing button lead. */
  action: NavItem;
  roles: readonly Role[];
  /** How many rows to show before "see all". */
  limit: number;
};

/** Open roles with category filter chips, shown as rounded rows. */
export function RoleBoard({
  title,
  lead,
  allLabel,
  action,
  roles,
  limit,
}: RoleBoardProps) {
  const [category, setCategory] = useState<string | null>(null);
  const categories = [...new Set(roles.map((role) => role.category))];
  const matching = category
    ? roles.filter((role) => role.category === category)
    : roles;
  const shown = matching.slice(0, limit);

  const chips = [
    { id: null, label: allLabel, count: roles.length },
    ...categories.map((name) => ({
      id: name,
      label: name,
      count: roles.filter((role) => role.category === name).length,
    })),
  ];

  return (
    <section aria-labelledby="roles-heading">
      <div className="mx-auto max-w-310 px-6 pt-24 md:pt-32">
        <SectionIntro id="roles-heading" title={title} lead={lead} />
        <div
          role="group"
          aria-label="Filter roles by field"
          data-stagger="pop"
          className="mt-12 flex flex-wrap gap-2"
        >
          {chips.map((chip, index) => {
            const isActive = chip.id === category;
            return (
              <button
                key={chip.label}
                type="button"
                aria-pressed={isActive}
                style={{ '--i': index } as CSSProperties}
                onClick={() => setCategory(chip.id)}
                className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 font-medium motion-safe:transition-colors ${isActive ? 'bg-ink text-white' : 'border border-ink/15 text-ink hover:border-ink'}`}
              >
                {chip.label}
                <span className={isActive ? 'text-white/60' : 'text-muted'}>
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
        <ul
          data-stagger
          className="mt-8 flex flex-col gap-3"
          aria-live="polite"
        >
          {shown.map((role, index) => (
            <li
              key={`${role.title}-${role.location}`}
              style={{ '--i': index } as CSSProperties}
            >
              <Link
                href={action.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-[1.75rem] bg-card py-4 pr-3 pl-6 hover:shadow-float md:grid-cols-[2.2fr_1fr_1.4fr_auto] md:rounded-full md:py-3 md:pl-8 motion-safe:transition-shadow"
              >
                <span className="font-display text-[22px] leading-snug tracking-[-0.02em]">
                  {role.title}
                </span>
                <span className="hidden text-muted md:block">
                  {role.category}
                </span>
                <span className="col-start-1 row-start-2 text-[15px] text-muted md:col-start-auto md:row-start-auto md:text-base">
                  {role.location} · {role.workMode}
                </span>
                <span className="col-start-2 row-span-2 row-start-1 inline-flex size-12 items-center justify-center rounded-full bg-card-brand text-brand group-hover:bg-brand group-hover:text-white md:col-start-auto md:row-span-1 md:row-start-auto motion-safe:transition-colors">
                  <Icon name="arrow-right" size={18} strokeWidth={2} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 pb-24 md:pb-32">
          <p className="text-muted">
            Showing {shown.length} of {matching.length} open roles
          </p>
          <ButtonLink href={action.href} variant="dark">
            {action.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
