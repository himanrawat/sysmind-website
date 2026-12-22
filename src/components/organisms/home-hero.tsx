import type { CSSProperties } from 'react';
import { ButtonLink } from '../atoms/button-link';
import {
  AccentHeadline,
  type HeadlinePart,
} from '../molecules/accent-headline';
import type { NavItem } from '../molecules/nav-links';
import { RolePill, type RolePillContent } from '../molecules/role-pill';

export type { HeadlinePart };

type HomeHeroProps = {
  headline: readonly HeadlinePart[];
  lead: string;
  primaryAction: NavItem;
  secondaryAction: NavItem;
  /** Up to four pills, scattered at fixed spots on wide screens. */
  pills: readonly RolePillContent[];
};

// Where each pill sits on wide screens, and how far it tilts.
const PILL_LAYOUT = [
  { position: 'md:top-2 md:left-4', tilt: -4 },
  { position: 'md:top-30 md:right-0', tilt: 3 },
  { position: 'md:top-60 md:left-10', tilt: -2 },
  { position: 'md:top-88 md:right-12', tilt: 4 },
] as const;

/** Navy opening field: headline, two audience actions and floating role pills. */
export function HomeHero({
  headline,
  lead,
  primaryAction,
  secondaryAction,
  pills,
}: HomeHeroProps) {
  return (
    <section className="mx-auto grid max-w-310 gap-14 px-6 pt-14 pb-24 md:grid-cols-[7fr_5fr] md:items-center md:pt-20 md:pb-32">
      <div>
        <h1
          data-words
          className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] font-normal tracking-[-0.04em] text-balance"
        >
          <AccentHeadline parts={headline} />
        </h1>
        <p className="mt-7 max-w-[28em] font-display text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-normal font-light text-on-brand-muted">
          {lead}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={primaryAction.href} variant="light">
            {primaryAction.label}
          </ButtonLink>
          <ButtonLink href={secondaryAction.href} variant="outline-light">
            {secondaryAction.label}
          </ButtonLink>
        </div>
      </div>
      <ul
        aria-label="A few of our open roles"
        className="flex flex-col items-start gap-5 md:relative md:block md:h-112"
      >
        {pills.slice(0, PILL_LAYOUT.length).map((pill, index) => {
          const layout = PILL_LAYOUT[index] ?? PILL_LAYOUT[0];
          return (
            <li
              key={pill.title}
              data-drift
              style={{ '--i': index } as CSSProperties}
              className={`md:absolute ${layout.position} ${index % 2 === 1 ? 'self-end' : ''}`}
            >
              <RolePill {...pill} tilt={layout.tilt} index={index} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
