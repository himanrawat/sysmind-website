type SkipLinkProps = {
  targetId: string;
};

/** Hidden until focused; lets keyboard users jump past the header. */
export function SkipLink({ targetId }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:px-5 focus:py-3 focus:top-4 focus:left-4 focus:z-50"
    >
      Skip to content
    </a>
  );
}
