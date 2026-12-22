import type { CSSProperties } from 'react';
import { ButtonLink } from '../atoms/button-link';
import { Icon } from '../atoms/icon';
import type { HeadlinePart } from '../molecules/accent-headline';
import type { NavItem } from '../molecules/nav-links';
import { SectionIntro } from '../molecules/section-intro';

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  title: readonly HeadlinePart[] | string;
  lead: string;
  action: NavItem;
  items: readonly FaqItem[];
};

/** Questions as native disclosure widgets, so they work by keyboard and without scripts. */
export function FaqList({ title, lead, action, items }: FaqListProps) {
  return (
    <section aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-310 gap-12 px-6 py-24 md:grid-cols-[5fr_7fr] md:gap-16 md:py-32">
        <div className="flex flex-col items-start gap-8">
          <SectionIntro
            id="faq-heading"
            title={title}
            lead={lead}
            layout="stacked"
          />
          <ButtonLink href={action.href}>{action.label}</ButtonLink>
        </div>
        <div data-stagger className="flex flex-col gap-3">
          {items.map((item, index) => (
            <details
              key={item.question}
              style={{ '--i': index } as CSSProperties}
              className="group rounded-[1.75rem] bg-card open:pb-2"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[1.75rem] py-4 pr-4 pl-7 font-display text-xl tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-card-brand text-brand group-open:rotate-45 motion-safe:transition-transform">
                  <Icon name="plus" size={18} strokeWidth={2} />
                </span>
              </summary>
              <p className="max-w-[40em] px-7 pb-5 leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
