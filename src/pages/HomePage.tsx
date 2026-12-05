import { BUSINESS_CONFIG } from '../config/business';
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
      'Kwality Publications is an educational publishing company established in 2009, offering English and Hindi medium school books from Nursery to Class 8, along with innovative digital learning solutions.',
    canonicalPath: '/',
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
      <BecomeDealerSection />
      <DealerEnquiryForm />
      <ContactSection />
      <SocialMediaSection />
      <FinalCtaSection />
      <WelcomeEnquiryModal />
    </main>
  );
}
