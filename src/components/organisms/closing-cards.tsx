import Image from 'next/image';
import { ButtonLink } from '../atoms/button-link';
import type { NavItem } from '../molecules/nav-links';

export type ClosingCardPath = {
  title: string;
  description: string;
  action: NavItem;
  image: { src: string; alt: string };
};

type ClosingCardsProps = {
  label: string;
  /** Exactly two paths: employers first, job seekers second. */
  paths: readonly [ClosingCardPath, ClosingCardPath];
};

/** Two side-by-side photo cards that send each audience to its next step. */
export function ClosingCards({ label, paths }: ClosingCardsProps) {
  return (
    <section aria-label={label}>
      <div className="mx-auto grid max-w-310 gap-6 px-6 py-24 md:grid-cols-2 md:py-32">
        {paths.map((path, index) => (
          <div
            key={path.action.href}
            className={`flex flex-col rounded-card p-5 md:p-6 ${index === 0 ? 'bg-card-muted' : 'bg-card-brand'}`}
          >
            <div className="flex flex-col items-start px-3 pt-3 pb-8 md:px-7 md:pt-7 md:pb-10">
              <h2 className="font-display text-[34px] leading-tight font-normal tracking-[-0.025em] text-balance">
                {path.title}
              </h2>
              <p className="mt-2.5 mb-8 font-display text-xl font-light text-balance text-muted">
                {path.description}
              </p>
              <ButtonLink href={path.action.href} variant="quiet">
                {path.action.label}
              </ButtonLink>
            </div>
            <div
              data-reveal="photo"
              className="relative mt-auto aspect-[4/3] overflow-hidden rounded-photo"
            >
              <Image
                src={path.image.src}
                alt={path.image.alt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
