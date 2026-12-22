import { Fragment } from 'react';
import { AccentText } from '../atoms/accent-text';
import { FeatureCard, type FeatureCardContent } from './feature-card';
import { SegmentedTabs } from './segmented-tabs';

export type HeadlinePart = {
  text: string;
  accent?: boolean;
};

export type HeroAudience = {
  id: string;
  label: string;
  /** Exactly two cards: the first wide, the second narrow. */
  cards: readonly [FeatureCardContent, FeatureCardContent];
};

type HomeHeroProps = {
  headline: readonly HeadlinePart[];
  lead: string;
  switcherLabel: string;
  audiences: readonly HeroAudience[];
};

export function HomeHero({
  headline,
  lead,
  switcherLabel,
  audiences,
}: HomeHeroProps) {
  const tabs = audiences.map((audience, index) => {
    const [first, second] = audience.cards;
    // Alternate which side the wide card sits on so the two tabs feel different.
    const isMirrored = index % 2 === 1;
    return {
      id: audience.id,
      label: audience.label,
      content: (
        <div className="flex flex-wrap gap-6">
          <FeatureCard
            {...first}
            tone={isMirrored ? 'brand' : 'neutral'}
            width={isMirrored ? 'narrow' : 'wide'}
          />
          <FeatureCard
            {...second}
            tone={isMirrored ? 'neutral' : 'brand'}
            width={isMirrored ? 'wide' : 'narrow'}
          />
        </div>
      ),
    };
  });

  return (
    <section className="mx-auto max-w-310 px-6 pt-14 pb-24 md:pt-28">
      <div className="flex flex-col items-center text-center">
        <h1 className="max-w-215 font-display text-[clamp(2.375rem,5vw,4.125rem)] leading-[1.1] font-normal tracking-[-0.035em] text-balance">
          {headline.map((part, index) => (
            <Fragment key={index}>
              {part.accent ? <AccentText>{part.text}</AccentText> : part.text}
            </Fragment>
          ))}
        </h1>
        <p className="mt-6 max-w-[31em] font-display text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-normal font-light text-balance text-muted">
          {lead}
        </p>
      </div>
      <div className="mt-11">
        <SegmentedTabs label={switcherLabel} idBase="audience" tabs={tabs} />
      </div>
    </section>
  );
}
