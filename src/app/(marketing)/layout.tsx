import { MarketingShell } from '@/components/templates/marketing-shell';
import { CONTACT_ACTION, FOOTER, MAIN_NAV_ITEMS } from '@/content/navigation';

export default function MarketingLayout({ children }: LayoutProps<'/'>) {
  return (
    <MarketingShell
      navItems={MAIN_NAV_ITEMS}
      action={CONTACT_ACTION}
      footer={FOOTER}
    >
      {children}
    </MarketingShell>
  );
}
