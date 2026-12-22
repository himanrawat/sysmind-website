import type { CSSProperties } from 'react';
import Image from 'next/image';

export type RolePillContent = {
  title: string;
  meta?: string;
  /** Decorative face crop; the text carries the meaning. */
  avatar?: string;
  tone?: 'white' | 'tint';
};

type RolePillProps = RolePillContent & {
  /** Tilt in degrees. */
  tilt: number;
  /** Position in the group, used to put the float animation out of step. */
  index: number;
};

/** A tilted, floating pill showing a role and where it is, as on a job board. */
export function RolePill({
  title,
  meta,
  avatar,
  tone = 'white',
  tilt,
  index,
}: RolePillProps) {
  return (
    <div style={{ rotate: `${tilt}deg` }}>
      <div
        data-float
        style={{ '--i': index } as CSSProperties}
        className={`inline-flex items-center gap-3.5 rounded-full py-2.5 pr-7 pl-2.5 text-ink shadow-pill ${tone === 'white' ? 'bg-white' : 'bg-card-brand pl-7'}`}
      >
        {avatar && (
          <Image
            src={avatar}
            alt=""
            width={56}
            height={56}
            className="size-12 rounded-full object-cover md:size-14"
          />
        )}
        <span className="flex flex-col">
          <span className="font-display text-lg leading-tight tracking-[-0.02em] md:text-[22px]">
            {title}
          </span>
          {meta && <span className="text-sm text-muted">{meta}</span>}
        </span>
      </div>
    </div>
  );
}
