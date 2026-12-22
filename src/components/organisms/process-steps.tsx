import type { CSSProperties } from 'react';
import type { HeadlinePart } from '../molecules/accent-headline';
import { SectionIntro } from '../molecules/section-intro';

export type ProcessStep = {
  title: string;
  description: string;
};

type ProcessStepsProps = {
  title: readonly HeadlinePart[] | string;
  lead: string;
  steps: readonly ProcessStep[];
};

/** Numbered steps on the navy field; the order is the information. */
export function ProcessSteps({ title, lead, steps }: ProcessStepsProps) {
  return (
    <section aria-labelledby="process-heading">
      <div className="mx-auto max-w-310 px-6 py-24 md:py-32">
        <SectionIntro
          id="process-heading"
          title={title}
          lead={lead}
          layout="stacked"
          tone="dark"
        />
        <div data-steps className="relative mt-16">
          {/* Runs from the first disc to the last; drawn as the section scrolls in. */}
          <span
            data-steps-line
            aria-hidden="true"
            className="absolute top-5 left-5 hidden h-0.5 origin-left bg-white/35 lg:block"
            style={{ right: 'calc((100% - 6rem) / 4 - 1.25rem)' }}
          />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-step
                style={{ '--i': index } as CSSProperties}
                className="border-t border-white/25 pt-6 lg:border-t-0 lg:pt-0"
              >
                <span
                  data-step-disc
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white font-display text-lg text-brand"
                >
                  {index + 1}
                </span>
                <div data-step-text>
                  <h3 className="mt-6 font-display text-2xl tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-on-brand-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
