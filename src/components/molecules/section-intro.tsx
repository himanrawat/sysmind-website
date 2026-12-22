import { AccentHeadline, type HeadlinePart } from './accent-headline';

type SectionIntroProps = {
  /** Id for the heading, so the section can point aria-labelledby at it. */
  id: string;
  title: readonly HeadlinePart[] | string;
  lead?: string;
  /** split puts the lead in a right-hand column on wide screens. */
  layout?: 'split' | 'stacked';
  /** light for panels, dark for the navy field. */
  tone?: 'light' | 'dark';
};

/** Section heading whose words reveal in turn, with an optional supporting line. */
export function SectionIntro({
  id,
  title,
  lead,
  layout = 'split',
  tone = 'light',
}: SectionIntroProps) {
  return (
    <div
      className={
        layout === 'split'
          ? 'grid gap-5 md:grid-cols-2 md:items-end md:gap-12'
          : 'flex flex-col gap-5'
      }
    >
      <h2
        id={id}
        data-words
        className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.05] font-normal tracking-[-0.035em] text-balance"
      >
        <AccentHeadline parts={title} />
      </h2>
      {lead && (
        <p
          className={`max-w-[30em] font-display text-[clamp(1.125rem,1.4vw,1.3125rem)] leading-normal font-light text-balance ${tone === 'light' ? 'text-muted' : 'text-on-brand-muted'}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
