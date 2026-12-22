import { Fragment, type CSSProperties } from 'react';
import { AccentText } from '../atoms/accent-text';

export type HeadlinePart = {
  text: string;
  accent?: boolean;
};

type AccentHeadlineProps = {
  parts: readonly HeadlinePart[] | string;
};

/**
 * Heading text with some whole words set in the accent face. Every word is
 * wrapped in a `.word` span so a `[data-words]` ancestor can reveal them in turn.
 */
export function AccentHeadline({ parts }: AccentHeadlineProps) {
  const list = typeof parts === 'string' ? [{ text: parts }] : parts;
  let wordIndex = 0;
  return list.map((part, partIndex) => {
    const words = part.text.split(/(\s+)/).map((chunk, chunkIndex) => {
      if (!chunk.trim()) return <Fragment key={chunkIndex}>{chunk}</Fragment>;
      const index = wordIndex++;
      return (
        <span
          key={chunkIndex}
          className="word"
          style={{ '--i': index } as CSSProperties}
        >
          {chunk}
        </span>
      );
    });
    return (
      <Fragment key={partIndex}>
        {part.accent ? <AccentText>{words}</AccentText> : words}
      </Fragment>
    );
  });
}
