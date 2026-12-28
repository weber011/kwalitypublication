import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Info,
  Lightbulb,
  MessageCircle,
  Phone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { getDigitalSolutionBySlug } from '../data/digitalLearning';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildDigitalFeatureEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { DigitalSolutionVisual } from '../components/ui/DigitalVisuals';

type FeatureTab = 'overview' | 'how-it-works' | 'features-benefits';

export function DigitalFeatureDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const solution = getDigitalSolutionBySlug(slug);
  const [activeTab, setActiveTab] = useState<FeatureTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [slug]);

  useDocumentMeta({
    title: solution
      ? `${solution.name} — Digital Learning | ${BUSINESS_CONFIG.companyName}`
      : `Digital Learning | ${BUSINESS_CONFIG.companyName}`,
    description:
      solution?.introduction ||
      'Explore Kwality Publications digital learning solutions including AI Genie, Video Lectures, E-Books, and Test Paper Generator.',
    canonicalPath: `/digital-learning/${slug}`,
    imagePath:
      solution?.slug === 'ai-genie'
        ? '/assets/ai-genie-learning-partner.jpeg'
        : '/assets/hero-desktop-kids.png',
    jsonLd: solution
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Digital Learning', path: '/digital-learning' },
            { name: solution.name, path: `/digital-learning/${slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: solution.name,
            description: solution.whatItIs,
            educationalUse: 'Classroom Instruction and Self-Paced Study',
            provider: { '@id': `${BUSINESS_CONFIG.siteUrl}/#organization` },
            url: `${BUSINESS_CONFIG.siteUrl}/digital-learning/${slug}`,
          },
        ]
      : undefined,
  });

  if (!solution) {
    return (
      <main className="mx-auto max-w-4xl px-4 pt-28 pb-16 text-center">
        <h1 className="font-display text-3xl font-bold text-[#1E1B4B]">
          Digital Learning Solution Not Found
        </h1>
        <p className="mt-3 text-sm text-[#5B527A]">
          Explore all eight solutions in our Digital Learning Ecosystem below.
        </p>
        <Link
          to="/digital-learning"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-5 py-3 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Explore Digital Learning</span>
        </Link>
      </main>
    );
  }

  const whatsappHref = buildWhatsAppUrl(buildDigitalFeatureEnquiryMessage(solution.name));

  return (
    <main className="pt-20">
      {/* Consistent Top Bar */}
      <div className="border-b border-[#E2E8F0] bg-white py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            theme="light"
            items={[
              { label: 'Digital Learning', to: '/digital-learning' },
              { label: solution.name },
            ]}
          />
          <Link
            to="/digital-learning"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Digital Learning</span>
          </Link>
        </div>
      </div>

      {/* Compact Feature Hero Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-6 text-[#1E1B4B] sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
                <span>Solution {solution.number}</span>
                <span>•</span>
                <span>{solution.name}</span>
              </span>
              <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl">
                {solution.title}
              </h1>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#5B527A] sm:text-base">
                {solution.introduction}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire About {solution.name}</span>
                </a>
                <a
                  href={`tel:${BUSINESS_CONFIG.generalPhones[0].e164}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-5 py-2.5 text-xs font-extrabold text-[#4C1D95] hover:bg-[#F5F0FF] sm:text-sm"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS_CONFIG.generalPhones[0].display}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              {solution.slug === 'ai-genie' ? (
                <div className="overflow-hidden rounded-3xl border-2 border-[#DDD6FE] bg-white p-3.5 shadow-sm sm:p-4">
                  <div className="flex items-center justify-center rounded-2xl bg-white p-2">
                    <img
                      src="/assets/ai-genie-learning-partner.jpeg"
                      alt="AI Genie — Your Learning Partner"
                      className="max-h-52 w-full object-contain sm:max-h-64"
                    />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-2.5">
                    <span className="text-xs font-extrabold text-[#4C1D95]">
                      AI Genie • Your Learning Partner
                    </span>
                    <span className="rounded-full bg-[#F5F0FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7C3AED]">
                      Books + AI Ecosystem
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-3 shadow-sm">
                  <DigitalSolutionVisual slug={solution.slug} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Detail Body (Compact & Mobile-Friendly) */}
      <section className="bg-white py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Solution details tabs"
            className="mb-6 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'overview'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'how-it-works'}
              onClick={() => setActiveTab('how-it-works')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'how-it-works'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              How It Works
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'features-benefits'}
              onClick={() => setActiveTab('features-benefits')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'features-benefits'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              Features &amp; Benefits
            </button>
          </div>

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-xs sm:p-7 lg:col-span-8">
                <h2 className="font-display text-xl font-bold text-[#1E1B4B] sm:text-2xl">
                  What Is {solution.name}?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1E1B4B] sm:text-base">
                  {solution.whatItIs}
                </p>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5B527A]">
                  {solution.shortDescription}
                </p>

                {solution.slug === 'ai-genie' && (
                  <div className="mt-5">
                    <DigitalSolutionVisual slug="ai-genie" />
                  </div>
                )}

                {solution.capabilities && (
                  <div className="mt-6 rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-4 sm:p-5">
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#4C1D95]">
                      <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                      <span>Complete Academic Capabilities of AI Genie</span>
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {solution.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2 text-xs font-medium text-[#1E1B4B] sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                    {solution.closingStatement && (
                      <p className="mt-3.5 border-l-4 border-[#7C3AED] pl-3 text-xs font-bold italic text-[#4C1D95] sm:text-sm">
                        {solution.closingStatement}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <aside className="lg:col-span-4">
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-5 sm:p-6">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED]" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                        Access &amp; Ecosystem Availability
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#5B527A] sm:text-sm">
                        {solution.availabilityNote}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-[#DDD6FE] pt-4">
                    <Link
                      to="/enquiry"
                      className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#7C3AED] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#6D28D9] sm:text-sm"
                    >
                      <span>Open Enquiry Form</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {activeTab === 'how-it-works' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {solution.howItWorks.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-5 shadow-2xs"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE7FF] font-display text-sm font-bold text-[#5B21B6]">
                    {item.step}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-bold text-[#1E1B4B] sm:text-xl">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-[#5B527A] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'features-benefits' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 sm:p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                  <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                  <span>Key Features</span>
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {solution.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs font-medium text-[#1E1B4B] sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-[#C4B5FD] bg-[#F5F0FF] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#4C1D95]">
                  <Lightbulb className="h-5 w-5 text-[#7C3AED]" />
                  <span>Practical Use Cases</span>
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {solution.practicalUseCases.map((useCase) => (
                    <li key={useCase} className="flex items-start gap-2.5 text-xs font-medium text-[#1E1B4B] sm:text-sm">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EC4899]" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 sm:p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                  <GraduationCap className="h-5 w-5 text-[#7C3AED]" />
                  <span>Benefits for Students</span>
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {solution.studentBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-xs font-medium text-[#1E1B4B] sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-[#FBCFE8] bg-[#FDF2F8]/50 p-5 sm:p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                  <UserCheck className="h-5 w-5 text-[#BE185D]" />
                  <span>Benefits for Teachers</span>
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {solution.teacherBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-xs font-medium text-[#1E1B4B] sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BE185D]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
