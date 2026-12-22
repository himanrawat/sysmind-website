import { HomeHero } from '@/components/organisms/home-hero';
import { HOME_HERO } from '@/content/home';

export default function HomePage() {
  return <HomeHero {...HOME_HERO} />;
}
