import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ButtonLink } from '../atoms/button-link';
import {
  AccentHeadline,
  type HeadlinePart,
} from '../molecules/accent-headline';
import type { NavItem } from '../molecules/nav-links';
import { SectionIntro } from '../molecules/section-intro';

export type CompanyFact = {
  title: string;
  description: string;
};

type WhySysmindProps = {
  title: readonly HeadlinePart[] | string;
  lead: string;
  statement: readonly HeadlinePart[];
  signature: string;
  action: NavItem;
  image: { src: string; alt: string };
  /** Exactly two facts, shown as a white card and a tinted card. */
  facts: readonly [CompanyFact, CompanyFact];
};

/** A large statement card with a photo, followed by two company facts. */
export function WhySysmind({
  title,
  lead,
  statement,
  signature,
  action,
  image,
  facts,
}: WhySysmindProps) {
  return (
    <section aria-labelledby="why-heading">
      <div className="mx-auto max-w-310 px-6 pt-24 md:pt-32">
        <SectionIntro id="why-heading" title={title} lead={lead} />
        <div
          data-rise
          className="mt-14 grid gap-8 rounded-card bg-card p-3 md:grid-cols-[5fr_7fr] md:p-4"
        >
          <div
            data-reveal="photo"
            className="relative aspect-[4/3] overflow-hidden rounded-photo md:aspect-auto md:min-h-110"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between gap-10 px-4 pb-6 md:py-8 md:pr-10 md:pl-2">
            <p
              data-words
              className="font-display text-[clamp(1.625rem,2.6vw,2.5rem)] leading-[1.18] tracking-[-0.03em] text-balance"
            >
              <AccentHeadline parts={statement} />
            </p>
            <div className="flex flex-wrap items-center justify-between gap-5">
              <p className="text-muted">{signature}</p>
              <ButtonLink href={action.href}>{action.label}</ButtonLink>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {facts.map((fact, index) => (
            <div
              key={fact.title}
              data-rise
              style={{ '--i': index + 1 } as CSSProperties}
              className={`rounded-card p-8 md:p-10 ${index === 0 ? 'bg-card' : 'bg-card-brand'}`}
            >
              <h3 className="font-display text-[clamp(1.75rem,2.4vw,2.25rem)] leading-tight tracking-[-0.03em]">
                {fact.title}
              </h3>
              <p className="mt-3 max-w-[30em] leading-relaxed text-muted">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
