import { ClassicShell } from '@/components/templates/classic-shell';
import {
  CLASSIC_FOOTER,
  CLASSIC_NAV_ITEMS,
  CONTACT_ACTION,
} from '@/content/navigation';

export default function ClassicLayout({ children }: LayoutProps<'/'>) {
  return (
    <ClassicShell
      navItems={CLASSIC_NAV_ITEMS}
      action={CONTACT_ACTION}
      footer={CLASSIC_FOOTER}
    >
      {children}
    </ClassicShell>
  );
}
