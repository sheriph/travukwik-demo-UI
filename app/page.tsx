import { HomeHero } from '@/components/home/Hero';
import {
  BlogHighlights,
  HomeDestinations,
  HomeServices,
  HowItWorks,
  StudyTeaser,
  TrustBar,
} from '@/components/home/HomeSections';
import { CtaBanner } from '@/components/home/CtaBanner';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustBar />
      <HomeServices />
      <HomeDestinations />
      <StudyTeaser />
      <HowItWorks />
      <BlogHighlights />
      <CtaBanner />
    </>
  );
}
