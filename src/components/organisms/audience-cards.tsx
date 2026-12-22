import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ButtonLink } from '../atoms/button-link';
import { Icon } from '../atoms/icon';
import type { HeadlinePart } from '../molecules/accent-headline';
import type { NavItem } from '../molecules/nav-links';
import { SectionIntro } from '../molecules/section-intro';

export type AudienceOffer = NavItem & {
  description: string;
};

export type Audience = {
  /** Anchor id, so header links can jump to this card. */
  id: string;
  title: string;
  image: { src: string; alt: string };
  offers: readonly AudienceOffer[];
  action: NavItem;
};

type AudienceCardsProps = {
  title: readonly HeadlinePart[] | string;
  lead: string;
  /** Exactly two: employers (white card) then job seekers (navy card). */
  audiences: readonly [Audience, Audience];
  industriesLabel: string;
  industries: readonly string[];
};

/** "Two ways we help": one card per audience, then the industries we hire for. */
export function AudienceCards({
  title,
  lead,
  audiences,
  industriesLabel,
  industries,
}: AudienceCardsProps) {
  return (
    <section aria-labelledby="audiences-heading">
      <div className="mx-auto max-w-310 px-6 pt-24 md:pt-32">
        <SectionIntro id="audiences-heading" title={title} lead={lead} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {audiences.map((audience, index) => {
            const isBrand = index === 1;
            return (
              <article
                key={audience.id}
                id={audience.id}
                data-rise="far"
                style={{ '--i': index } as CSSProperties}
                className={`flex scroll-mt-28 flex-col rounded-card p-3 md:p-4 ${isBrand ? 'bg-brand text-on-brand' : 'bg-card text-ink'}`}
              >
                <div
                  data-reveal="photo"
                  className="relative aspect-[16/10] overflow-hidden rounded-photo"
                >
                  <Image
                    src={audience.image.src}
                    alt={audience.image.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 pt-8 pb-5 md:px-6">
                  <h3 className="font-display text-[clamp(1.75rem,2.4vw,2.25rem)] leading-tight tracking-[-0.03em]">
                    {audience.title}
                  </h3>
                  <ul data-stagger="left" className="mt-6 mb-10">
                    {audience.offers.map((offer, offerIndex) => (
                      <li
                        key={offer.label}
                        style={{ '--i': offerIndex + 2 } as CSSProperties}
                        className={`border-t ${isBrand ? 'border-white/20' : 'border-line'}`}
                      >
                        <Link
                          href={offer.href}
                          className="group grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 py-4.5 sm:grid-cols-[11rem_1fr_auto]"
                        >
                          <span className="col-start-1 row-start-1 font-medium">
                            {offer.label}
                          </span>
                          <span
                            className={`col-span-2 col-start-1 row-start-2 text-[15px] leading-relaxed sm:col-span-1 sm:col-start-2 sm:row-start-1 ${isBrand ? 'text-on-brand-muted' : 'text-muted'}`}
                          >
                            {offer.description}
                          </span>
                          <span className="col-start-2 row-start-1 pt-0.5 group-hover:translate-x-1 sm:col-start-3 motion-safe:transition-transform">
                            <Icon name="arrow-right" size={18} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <ButtonLink
                      href={audience.action.href}
                      variant={isBrand ? 'light' : 'dark'}
                    >
                      {audience.action.label}
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div
          data-rise
          className="mt-20 grid gap-6 border-t border-line pt-10 md:grid-cols-[12rem_1fr] md:items-center"
        >
          <p className="text-muted">{industriesLabel}</p>
          {/* Faded edges hide where the loop starts again. */}
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
            <div
              data-marquee
              className="flex w-max font-display text-[22px] tracking-[-0.02em] text-ink/80"
            >
              {[false, true].map((copy) => (
                <ul
                  key={String(copy)}
                  aria-hidden={copy || undefined}
                  className="flex shrink-0 flex-wrap gap-x-9 gap-y-3 pr-9"
                >
                  {industries.map((industry) => (
                    <li key={industry}>{industry}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
