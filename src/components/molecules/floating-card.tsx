import type { InfoRowItem } from './info-row';
import { InfoRow } from './info-row';

type FloatingCardProps = {
  items: readonly InfoRowItem[];
};

/**
 * Small white card that floats over a photo. A single item renders as a chip;
 * several render as a divided list, and phones show only the first so the
 * photo stays visible.
 */
export function FloatingCard({ items }: FloatingCardProps) {
  const [onlyItem] = items;
  if (items.length === 1 && onlyItem) {
    return (
      <div className="rounded-float bg-white px-4.5 py-4 shadow-float">
        <InfoRow {...onlyItem} />
      </div>
    );
  }

  return (
    <ul className="rounded-float bg-white px-5 py-1.5 shadow-float">
      {items.map((item, index) => (
        <li
          key={item.label}
          className={
            index === 0
              ? 'py-3.5 md:border-b md:border-line'
              : 'hidden border-line py-3.5 not-last:border-b md:block'
          }
        >
          <InfoRow {...item} />
        </li>
      ))}
    </ul>
  );
}
