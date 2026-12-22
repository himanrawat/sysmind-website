import { ButtonLink } from '../atoms/button-link';
import {
  AccentHeadline,
  type HeadlinePart,
} from '../molecules/accent-headline';
import type { NavItem } from '../molecules/nav-links';
import { RolePill, type RolePillContent } from '../molecules/role-pill';

type ClosingCtaProps = {
  title: readonly HeadlinePart[];
  lead: string;
  primaryAction: NavItem;
  secondaryAction: NavItem;
  /** Two pills shown tilted beside the text. */
  pills: readonly [RolePillContent, RolePillContent];
};

/** Closing call to action on the navy field, with two floating pills. */
export function ClosingCta({
  title,
  lead,
  primaryAction,
  secondaryAction,
  pills,
}: ClosingCtaProps) {
  return (
    <section aria-labelledby="closing-heading">
      <div className="mx-auto grid max-w-310 gap-14 px-6 py-24 md:grid-cols-[7fr_5fr] md:items-center md:py-32">
        <div>
          <h2
            id="closing-heading"
            data-words
            className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.04] font-normal tracking-[-0.04em] text-balance"
          >
            <AccentHeadline parts={title} />
          </h2>
          <p className="mt-6 max-w-[28em] font-display text-[clamp(1.125rem,1.4vw,1.3125rem)] leading-normal font-light text-on-brand-muted">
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
        <div
          data-stagger="spring"
          className="flex flex-col items-start gap-6 md:items-end"
        >
          <RolePill {...pills[0]} tilt={-3} index={0} />
          <RolePill {...pills[1]} tilt={4} index={1} />
        </div>
      </div>
    </section>
  );
}
