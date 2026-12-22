import {
  AccentHeadline,
  type HeadlinePart,
} from '../molecules/accent-headline';
import { FeatureCard, type FeatureCardContent } from './feature-card';
import { SegmentedTabs } from './segmented-tabs';

export type HeroAudience = {
  id: string;
  label: string;
  /** Exactly two cards: the first wide, the second narrow. */
  cards: readonly [FeatureCardContent, FeatureCardContent];
};

type AudienceHeroProps = {
  headline: readonly HeadlinePart[];
  lead: string;
  switcherLabel: string;
  audiences: readonly HeroAudience[];
};

/** Classic home page hero: centred headline and a tab switch between audiences. */
export function AudienceHero({
  headline,
  lead,
  switcherLabel,
  audiences,
}: AudienceHeroProps) {
  const tabs = audiences.map((audience, index) => {
    const [first, second] = audience.cards;
    // Alternate which side the wide card sits on so the two tabs feel different.
    const isMirrored = index % 2 === 1;
    // Only the first tab is on screen at load, so only its photos skip lazy loading.
    const eager = index === 0;
    return {
      id: audience.id,
      label: audience.label,
      content: (
        <div className="flex flex-wrap gap-6">
          <FeatureCard
            {...first}
            tone={isMirrored ? 'brand' : 'neutral'}
            width={isMirrored ? 'narrow' : 'wide'}
            eager={eager}
          />
          <FeatureCard
            {...second}
            tone={isMirrored ? 'neutral' : 'brand'}
            width={isMirrored ? 'wide' : 'narrow'}
            eager={eager}
          />
        </div>
      ),
    };
  });

  return (
    <section className="mx-auto max-w-310 px-6 pt-14 pb-24 md:pt-28">
      <div className="flex flex-col items-center text-center">
        <h1 className="max-w-215 font-display text-[clamp(2.375rem,5vw,4.125rem)] leading-[1.1] font-normal tracking-[-0.035em] text-balance">
          <AccentHeadline parts={headline} />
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
