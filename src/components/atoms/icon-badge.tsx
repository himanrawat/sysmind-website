import { Icon, type IconName } from './icon';

type IconBadgeProps = {
  name: IconName;
};

/** A brand-coloured circle holding one icon, used to mark a completed step. */
export function IconBadge({ name }: IconBadgeProps) {
  return (
    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand">
      <Icon name={name} size={16} strokeWidth={2} />
    </span>
  );
}
