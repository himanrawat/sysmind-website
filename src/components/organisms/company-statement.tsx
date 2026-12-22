import Image from 'next/image';
import {
  AccentHeadline,
  type HeadlinePart,
} from '../molecules/accent-headline';
import { FloatingCard } from '../molecules/floating-card';
import type { InfoRowItem } from '../molecules/info-row';

type CompanyStatementProps = {
  headline: readonly HeadlinePart[];
  industriesLabel: string;
  industries: readonly string[];
  image: { src: string; alt: string };
  /** Short facts shown as chips over the photo. */
  highlights: readonly InfoRowItem[];
};

/** One large sentence about the company, its industries and a team photo. */
export function CompanyStatement({
  headline,
  industriesLabel,
  industries,
  image,
  highlights,
}: CompanyStatementProps) {
  return (
    <section
      aria-labelledby="company-statement"
      className="border-t border-line"
    >
      <div className="mx-auto max-w-310 px-6 pt-24 pb-8 md:pt-32 md:pb-12">
        <div className="flex flex-col items-center text-center">
          <h2
            id="company-statement"
            className="max-w-230 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.2] font-normal tracking-[-0.03em] text-balance"
          >
            <AccentHeadline parts={headline} />
          </h2>
          <ul
            aria-label={industriesLabel}
            className="mt-10 flex max-w-200 flex-wrap justify-center gap-2"
          >
            {industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full bg-pill px-4.5 py-2.5 text-[15px]"
              >
                {industry}
              </li>
            ))}
          </ul>
        </div>
        <div
          data-reveal="photo"
          className="relative mt-16 aspect-[4/5] overflow-hidden rounded-card sm:aspect-[3/2] md:aspect-[21/9]"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1240px) 1192px, 100vw"
            className="object-cover"
          />
          <ul className="absolute bottom-5 left-5 flex flex-col items-start gap-2.5 md:bottom-10 md:left-10 md:flex-row">
            {highlights.map((highlight) => (
              <li key={highlight.label}>
                <FloatingCard items={[highlight]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
