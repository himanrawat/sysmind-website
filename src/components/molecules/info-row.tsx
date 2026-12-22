import { Icon, type IconName } from '../atoms/icon';
import { IconBadge } from '../atoms/icon-badge';

export type InfoRowItem = {
  icon: IconName;
  label: string;
  /** Show the icon in a brand badge to mark a completed step. */
  badge?: boolean;
};

/** One icon and one short line of text. */
export function InfoRow({ icon, label, badge = false }: InfoRowItem) {
  return (
    <span className="flex items-center gap-3 text-[15px] whitespace-nowrap">
      {badge ? <IconBadge name={icon} /> : <Icon name={icon} />}
      <span>{label}</span>
    </span>
  );
}
