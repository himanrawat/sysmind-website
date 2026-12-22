import Image from 'next/image';
import { FloatingCard } from '../molecules/floating-card';
import type { InfoRowItem } from '../molecules/info-row';

export type FeatureCardContent = {
  title: string;
  description: string;
  image: { src: string; alt: string };
  details: readonly InfoRowItem[];
};

type FeatureCardProps = FeatureCardContent & {
  tone: 'neutral' | 'brand';
  width: 'wide' | 'narrow';
  /** Load the photo at once; set for cards visible on first paint (LCP). */
  eager?: boolean;
};

const TONE_CLASS = {
  neutral: 'bg-card-muted',
  brand: 'bg-card-brand',
} as const;

const WIDTH_CLASS = {
  wide: { card: 'flex-[7_1_520px]', photo: 'md:w-[58%]' },
  narrow: { card: 'flex-[5_1_380px]', photo: 'md:w-[76%]' },
} as const;

/** Large rounded card: title, one line, a photo and a floating detail card. */
export function FeatureCard({
  title,
  description,
  image,
  details,
  tone,
  width,
  eager = false,
}: FeatureCardProps) {
  return (
    <article
      className={`relative h-100 overflow-hidden rounded-card md:h-125 ${TONE_CLASS[tone]} ${WIDTH_CLASS[width].card}`}
    >
      <div className="p-7 md:px-13 md:py-12">
        <h2 className="font-display text-[34px] leading-tight font-normal tracking-[-0.025em]">
          {title}
        </h2>
        <p className="mt-2.5 font-display text-xl font-light text-balance text-muted">
          {description}
        </p>
      </div>
      <div
        className={`absolute right-5 -bottom-9 h-70 w-[80%] overflow-hidden rounded-photo md:right-11 md:h-90 ${WIDTH_CLASS[width].photo}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={eager ? 'eager' : 'lazy'}
          sizes="(min-width: 768px) 40vw, 80vw"
          className="object-cover"
        />
      </div>
      <div className="absolute bottom-6 left-5 max-w-[calc(100%-2.5rem)] md:bottom-11 md:left-12">
        <FloatingCard items={details} />
      </div>
    </article>
  );
}
