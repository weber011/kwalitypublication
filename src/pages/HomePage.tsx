import { BUSINESS_CONFIG } from '../config/business';
import { HOMEPAGE_FAQS, buildFaqPageSchema } from '../data/faq';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../components/sections/HeroSection';
import { HomeDiscoveryStrips } from '../components/sections/HomeDiscoveryStrips';
import { TrustHighlightsSection } from '../components/sections/TrustHighlightsSection';
import { AboutSection } from '../components/sections/AboutSection';
import { JourneySection } from '../components/sections/JourneySection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { DigitalLearningSection } from '../components/sections/DigitalLearningSection';
import { CompleteSolutionSection } from '../components/sections/CompleteSolutionSection';
import { GallerySection } from '../components/sections/GallerySection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { BecomeDealerSection } from '../components/sections/BecomeDealerSection';
import { DealerEnquiryForm } from '../components/sections/DealerEnquiryForm';
import { ContactSection } from '../components/sections/ContactSection';
import { SocialMediaSection } from '../components/sections/SocialMediaSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { WelcomeEnquiryModal } from '../components/ui/WelcomeEnquiryModal';

export function HomePage() {
  useDocumentMeta({
    title: `${BUSINESS_CONFIG.companyName} | School Books, Educational Publishing & Digital Learning`,
    description:
      'Kwality Publications is an educational publishing company established in 2009 in Meerut, offering English and Hindi medium school books from Nursery to Class 8 (plus Class 9–10 Surbhi), along with AI Genie and digital learning solutions.',
    canonicalPath: '/',
    jsonLd: buildFaqPageSchema(HOMEPAGE_FAQS, `${BUSINESS_CONFIG.siteUrl}/`),
  });

  return (
    <main>
      <HeroSection />
      <HomeDiscoveryStrips />
      <TrustHighlightsSection />
      <AboutSection />
      <JourneySection />
      <AchievementsSection />
      <DigitalLearningSection />
      <CompleteSolutionSection />
      <GallerySection />
      <ReviewsSection />
      <FaqSection />
      <BecomeDealerSection />
      <DealerEnquiryForm />
      <ContactSection />
      <SocialMediaSection />
      <FinalCtaSection />
      <WelcomeEnquiryModal />
    </main>
  );
}
