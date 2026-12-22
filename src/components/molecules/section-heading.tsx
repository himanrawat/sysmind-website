type SectionHeadingProps = {
  /** Id for the heading, so the section can point aria-labelledby at it. */
  id: string;
  title: string;
  lead?: string;
};

/** The classic home page's quieter section heading, with an optional line beneath. */
export function SectionHeading({ id, title, lead }: SectionHeadingProps) {
  return (
    <div>
      <h2
        id={id}
        className="font-display text-[34px] leading-tight font-normal tracking-[-0.025em] text-balance"
      >
        {title}
      </h2>
      {lead && (
        <p className="mt-3 max-w-[32em] font-display text-xl leading-normal font-light text-balance text-muted">
          {lead}
        </p>
      )}
    </div>
  );
}
