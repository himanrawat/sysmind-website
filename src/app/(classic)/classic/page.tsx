import type { Metadata } from 'next';
import { AudienceHero } from '@/components/organisms/audience-hero';
import { ClosingCards } from '@/components/organisms/closing-cards';
import { CompanyStatement } from '@/components/organisms/company-statement';
import { RoleList } from '@/components/organisms/role-list';
import { ServiceList } from '@/components/organisms/service-list';
import {
  CLASSIC_CLOSING,
  CLASSIC_HERO,
  CLASSIC_ROLES,
  CLASSIC_SERVICES,
  CLASSIC_STATEMENT,
} from '@/content/home-classic';

export const metadata: Metadata = {
  title: 'Classic home',
};

/** The earlier white home page design, kept as a second home page at /classic. */
export default function ClassicHomePage() {
  return (
    <>
      <AudienceHero {...CLASSIC_HERO} />
      <CompanyStatement {...CLASSIC_STATEMENT} />
      <ServiceList {...CLASSIC_SERVICES} />
      <RoleList {...CLASSIC_ROLES} />
      <ClosingCards {...CLASSIC_CLOSING} />
    </>
  );
}
