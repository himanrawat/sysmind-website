import { AudienceCards } from '@/components/organisms/audience-cards';
import { ClosingCta } from '@/components/organisms/closing-cta';
import { FaqList } from '@/components/organisms/faq-list';
import { HomeHero } from '@/components/organisms/home-hero';
import { ProcessSteps } from '@/components/organisms/process-steps';
import { RoleBoard } from '@/components/organisms/role-board';
import { WhySysmind } from '@/components/organisms/why-sysmind';
import { PanelGroup } from '@/components/templates/panel-group';
import {
  HOME_AUDIENCES,
  HOME_CLOSING,
  HOME_FAQ,
  HOME_HERO,
  HOME_PROCESS,
  HOME_ROLES,
  HOME_WHY,
} from '@/content/home';

export default function HomePage() {
  return (
    <>
      <HomeHero {...HOME_HERO} />
      <PanelGroup>
        <AudienceCards {...HOME_AUDIENCES} />
        <RoleBoard {...HOME_ROLES} />
      </PanelGroup>
      <ProcessSteps {...HOME_PROCESS} />
      <PanelGroup>
        <WhySysmind {...HOME_WHY} />
        <FaqList {...HOME_FAQ} />
      </PanelGroup>
      <ClosingCta {...HOME_CLOSING} />
    </>
  );
}
