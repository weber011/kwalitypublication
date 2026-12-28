import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BUSINESS_CONFIG } from './config/business';
import { HOMEPAGE_FAQS, buildFaqPageSchema } from './data/faq';
import { buildBreadcrumbSchema } from './utils/seoSchema';
import { SiteDataProvider } from './context/SiteDataContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { JourneySection } from './components/sections/JourneySection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { DigitalLearningSection } from './components/sections/DigitalLearningSection';
import { CompleteSolutionSection } from './components/sections/CompleteSolutionSection';
import { GallerySection } from './components/sections/GallerySection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { FaqSection } from './components/sections/FaqSection';
import { DealerEnquiryForm } from './components/sections/DealerEnquiryForm';
import { ContactSection } from './components/sections/ContactSection';
import { SocialMediaSection } from './components/sections/SocialMediaSection';
import { SectionHeader } from './components/ui/SectionHeader';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { PublicationDetailPage } from './pages/PublicationDetailPage';
import { DigitalFeatureDetailPage } from './pages/DigitalFeatureDetailPage';
import { DealershipPage } from './pages/DealershipPage';
import { SectionDetailPage } from './pages/SectionDetailPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppShell() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  const isHomePage = pathname === '/';

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1E1B4B]">
      <Header />
      <div className="flex-1">
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/journey"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Our Journey"
                  pageTitle="Our Establishment & Journey"
                  metaDescription="Explore Kwality Publications milestones since 2009—serving schools, booksellers, and learners across India."
                  canonicalPath="/journey"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Our Journey', path: '/journey' },
                  ])}
                >
                  <JourneySection standalone />
                </SectionDetailPage>
              }
            />
            <Route
              path="/achievements"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Our Achievements"
                  pageTitle="Achievements & Excellence Milestones"
                  metaDescription="Discover all 9 key milestones of Kwality Publications across print books, bilingual reach, Pan-India distribution, and digital learning."
                  canonicalPath="/achievements"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Our Achievements', path: '/achievements' },
                  ])}
                >
                  <AchievementsSection standalone />
                </SectionDetailPage>
              }
            />
            <Route path="/publications" element={<PublicationsPage />} />
            <Route path="/publications/:slug" element={<PublicationDetailPage />} />
            <Route
              path="/digital-learning"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Digital Learning"
                  pageTitle="Digital & AI Learning Solutions"
                  metaDescription="Explore Video Lectures, E-Books, Test Paper Generator, AI Genie Chatbot, Language Translator, Worksheets, Teacher's Manuals & Animation."
                  canonicalPath="/digital-learning"
                  jsonLd={[
                    buildBreadcrumbSchema([
                      { name: 'Home', path: '/' },
                      { name: 'Digital Learning', path: '/digital-learning' },
                    ]),
                    {
                      '@context': 'https://schema.org',
                      '@type': 'CollectionPage',
                      name: 'Digital & AI Learning Solutions',
                      url: `${BUSINESS_CONFIG.siteUrl}/digital-learning`,
                      provider: { '@id': `${BUSINESS_CONFIG.siteUrl}/#organization` },
                    },
                  ]}
                >
                  <DigitalLearningSection standalone />
                </SectionDetailPage>
              }
            />
            <Route path="/digital-learning/:slug" element={<DigitalFeatureDetailPage />} />
            <Route
              path="/complete-solution"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Complete School Solution"
                  pageTitle="One Publisher. Complete School Solution."
                  metaDescription="Books + Digital + AI learning ecosystem supporting schools from Nursery to Class 8."
                  canonicalPath="/complete-solution"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Complete School Solution', path: '/complete-solution' },
                  ])}
                >
                  <CompleteSolutionSection standalone />
                </SectionDetailPage>
              }
            />
            <Route
              path="/gallery"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Video Gallery"
                  pageTitle="Video Gallery"
                  metaDescription="Watch Kwality Publications showcase reels, classroom highlights, and learning solutions in motion."
                  canonicalPath="/gallery"
                  jsonLd={[
                    buildBreadcrumbSchema([
                      { name: 'Home', path: '/' },
                      { name: 'Video Gallery', path: '/gallery' },
                    ]),
                    {
                      '@context': 'https://schema.org',
                      '@type': 'CollectionPage',
                      name: 'Kwality Publications Video & Media Gallery',
                      url: `${BUSINESS_CONFIG.siteUrl}/gallery`,
                    },
                  ]}
                >
                  <GallerySection standalone />
                </SectionDetailPage>
              }
            />
            <Route
              path="/reviews"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Customer Reviews"
                  pageTitle="Customer Reviews & Testimonials"
                  metaDescription="Read verified Google and Justdial reviews from schools, booksellers, and educational partners across India."
                  canonicalPath="/reviews"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Customer Reviews', path: '/reviews' },
                  ])}
                >
                  <ReviewsSection standalone />
                </SectionDetailPage>
              }
            />
            <Route path="/dealership" element={<DealershipPage />} />
            <Route
              path="/enquiry"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Enquiry Form"
                  pageTitle="Dealer & School Book Enquiry Form"
                  metaDescription="Submit your bookstore, wholesaler, distributor, or school book enquiry and upload your visiting card or banner via WhatsApp."
                  canonicalPath="/enquiry"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Enquiry Form', path: '/enquiry' },
                  ])}
                >
                  <section className="bg-white py-10 sm:py-14 lg:py-18">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                      <SectionHeader
                        eyebrow="Partner With Us"
                        accent="lime"
                        title={
                          <>
                            Become a Dealer / <span className="text-[#0088C7]">Enquiry Form</span>
                          </>
                        }
                        subtitle="Complete the details below to prepare your dealership or school book enquiry and connect directly with our team on WhatsApp."
                      />
                      <div className="mt-8">
                        <DealerEnquiryForm embeddedOnDetailPage />
                      </div>
                    </div>
                  </section>
                </SectionDetailPage>
              }
            />
            <Route
              path="/contact"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Contact Details"
                  pageTitle="Contact Us & Location Map"
                  metaDescription="Reach Kwality Publications in Meerut by phone, email, WhatsApp, or visit our office via Google Maps."
                  canonicalPath="/contact"
                  jsonLd={[
                    buildBreadcrumbSchema([
                      { name: 'Home', path: '/' },
                      { name: 'Contact Details', path: '/contact' },
                    ]),
                    {
                      '@context': 'https://schema.org',
                      '@type': 'ContactPage',
                      name: 'Contact Kwality Publications',
                      url: `${BUSINESS_CONFIG.siteUrl}/contact`,
                      mainEntity: { '@id': `${BUSINESS_CONFIG.siteUrl}/#organization` },
                    },
                  ]}
                >
                  <ContactSection standalone />
                </SectionDetailPage>
              }
            />
            <Route
              path="/location-map"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Location Map"
                  pageTitle="Office Location Map — Meerut"
                  metaDescription="Find Kwality Publications at Baghpat Road, Meerut on Google Maps and get driving directions."
                  canonicalPath="/location-map"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Location Map', path: '/location-map' },
                  ])}
                >
                  <ContactSection standalone focusMap />
                </SectionDetailPage>
              }
            />
            <Route
              path="/social-channels"
              element={
                <SectionDetailPage
                  breadcrumbLabel="Official Social Channels"
                  pageTitle="Official Social Media Channels"
                  metaDescription="Follow Kwality Publications on Facebook, Instagram, YouTube, and Justdial."
                  canonicalPath="/social-channels"
                  jsonLd={buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Official Social Channels', path: '/social-channels' },
                  ])}
                >
                  <SocialMediaSection standalone />
                </SectionDetailPage>
              }
            />
            <Route
              path="/faq"
              element={
                <SectionDetailPage
                  breadcrumbLabel="FAQs"
                  pageTitle="Frequently Asked Questions"
                  metaDescription="Answers about Kwality Publications English and Hindi Medium school books, PDF catalogues, AI Genie digital learning tools, and dealership partnerships."
                  canonicalPath="/faq"
                  jsonLd={[
                    buildBreadcrumbSchema([
                      { name: 'Home', path: '/' },
                      { name: 'FAQs', path: '/faq' },
                    ]),
                    buildFaqPageSchema(HOMEPAGE_FAQS, `${BUSINESS_CONFIG.siteUrl}/faq`),
                  ]}
                >
                  <FaqSection standalone />
                </SectionDetailPage>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      {isHomePage ? (
        <Footer />
      ) : (
        <footer className="border-t border-[#E5E7EB] bg-white py-5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#C4B5FD] bg-[#FAF7FF] px-4 py-2 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <p className="text-xs font-semibold text-[#4B5563]">
              © {new Date().getFullYear()} {BUSINESS_CONFIG.companyName}
            </p>
          </div>
        </footer>
      )}
      <FloatingWhatsApp />
    </div>
  );
}

export function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </SiteDataProvider>
  );
}

export default App;
