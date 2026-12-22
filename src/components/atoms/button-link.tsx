import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from './icon';

type ButtonVariant = 'outline' | 'dark' | 'light' | 'outline-light' | 'quiet';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  /**
   * outline and dark sit on light surfaces; light and outline-light on the navy
   * field; quiet is the plain bordered pill of the classic home page.
   */
  variant?: ButtonVariant;
};

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-white',
  dark: 'bg-ink text-white hover:bg-brand',
  light: 'bg-white text-ink hover:bg-card-brand',
  'outline-light':
    'border border-white/70 text-on-brand hover:bg-white hover:text-ink',
  quiet:
    'h-11 border border-line bg-white text-ink hover:border-ink active:bg-pill',
};

const ARROW_CLASS: Record<ButtonVariant, string> = {
  outline: 'bg-card-brand text-brand',
  dark: 'bg-white text-ink',
  light: 'bg-ink text-white',
  'outline-light': '',
  quiet: '',
};

/** Pill-shaped link styled as a button; filled variants carry an arrow disc. */
export function ButtonLink({
  href,
  children,
  variant = 'outline',
}: ButtonLinkProps) {
  const hasArrow = variant !== 'outline-light' && variant !== 'quiet';
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full font-medium whitespace-nowrap motion-safe:transition-colors ${hasArrow ? 'h-12 pr-1.5 pl-6' : variant === 'quiet' ? 'px-5.5' : 'h-12 px-6'} ${VARIANT_CLASS[variant]}`}
    >
      {children}
      {hasArrow && (
        <span
          className={`inline-flex size-9 items-center justify-center rounded-full group-hover:translate-x-0.5 motion-safe:transition-transform ${ARROW_CLASS[variant]}`}
        >
          <Icon name="arrow-right" size={16} strokeWidth={2} />
        </span>
      )}
    </Link>
  );
}
