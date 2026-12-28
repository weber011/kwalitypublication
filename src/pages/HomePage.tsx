import { BUSINESS_CONFIG } from '../config/business';
import { HOMEPAGE_FAQS, buildFaqPageSchema } from '../data/faq';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../components/sections/HeroSection';
import { HomeDiscoveryStrips } from '../components/sections/HomeDiscoveryStrips';
import { TrustHighlightsSection } from '../components/sections/TrustHighlightsSection';
import { AboutSection } from '../components/sections/AboutSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { DigitalLearningSection } from '../components/sections/DigitalLearningSection';
import { CompleteSolutionSection } from '../components/sections/CompleteSolutionSection';
import { GallerySection } from '../components/sections/GallerySection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { BecomeDealerSection } from '../components/sections/BecomeDealerSection';

export function HomePage() {
  useDocumentMeta({
    title: `${BUSINESS_CONFIG.companyName} | School Books, Educational Publishing & Digital Learning`,
    description:
      'Kwality Publications is an educational publishing company established in 2009 in Meerut, offering English and Hindi medium school books from Nursery to Class 8 (plus Class 9–10 Surbhi), along with AI Genie and digital learning solutions.',
    canonicalPath: '/',
    jsonLd: buildFaqPageSchema(HOMEPAGE_FAQS.slice(0, 4), `${BUSINESS_CONFIG.siteUrl}/`),
  });

  return (
    <main>
      <HeroSection />
      <HomeDiscoveryStrips />
      <TrustHighlightsSection />
      <AboutSection />
      <AchievementsSection />
      <DigitalLearningSection />
      <CompleteSolutionSection />
      <GallerySection />
      <ReviewsSection />
      <FaqSection />
      <BecomeDealerSection />
    </main>
  );
}
