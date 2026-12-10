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
import { DIGITAL_SOLUTIONS, getDigitalSolutionBySlug } from '../data/digitalLearning';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildDigitalFeatureEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { DigitalSolutionVisual } from '../components/ui/DigitalVisuals';

export function DigitalFeatureDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const solution = getDigitalSolutionBySlug(slug);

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
      <main className="mx-auto max-w-4xl px-4 pt-32 pb-20 text-center">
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

  const relatedSolutions = solution.relatedSlugs
    .map((relSlug) => DIGITAL_SOLUTIONS.find((d) => d.slug === relSlug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const whatsappHref = buildWhatsAppUrl(buildDigitalFeatureEnquiryMessage(solution.name));

  return (
    <main className="pt-20">
      {/* 1. Feature Introduction Hero Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 text-[#1E1B4B] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            theme="light"
            items={[
              { label: 'Digital Learning', to: '/digital-learning' },
              { label: solution.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
                <span>Solution {solution.number}</span>
                <span>•</span>
                <span>{solution.name}</span>
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
                {solution.title}
              </h1>
              <p className="mt-4 text-base font-medium leading-relaxed text-[#5B527A] sm:text-lg">
                {solution.introduction}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire About {solution.name}</span>
                </a>
                <Link
                  to="/publications"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-6 py-3 text-sm font-extrabold text-[#4C1D95] hover:bg-[#F5F0FF]"
                >
                  <span>Explore Publications</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              {solution.slug === 'ai-genie' ? (
                <div className="overflow-hidden rounded-3xl border-2 border-[#DDD6FE] bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex items-center justify-center rounded-2xl bg-white p-2 sm:p-3">
                    <img
                      src="/assets/ai-genie-learning-partner.jpeg"
                      alt="AI Genie — Your Learning Partner"
                      className="max-h-64 w-full object-contain sm:max-h-72"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3">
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

      {/* Main Educational Detail Body */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
              <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                What Is {solution.name}?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1E1B4B]">{solution.whatItIs}</p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#5B527A]">
                {solution.shortDescription}
              </p>

              {solution.slug === 'ai-genie' && (
                <div className="mt-6">
                  <DigitalSolutionVisual slug="ai-genie" />
                </div>
              )}

              {solution.capabilities && (
                <div className="mt-7 rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#4C1D95]">
                    <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                    <span>Complete Academic Capabilities of AI Genie</span>
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {solution.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm font-medium text-[#1E1B4B]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  {solution.closingStatement && (
                    <p className="mt-4 border-l-4 border-[#7C3AED] pl-3 text-sm font-bold italic text-[#4C1D95]">
                      {solution.closingStatement}
                    </p>
                  )}
                </div>
              )}

              {solution.slug === 'ai-genie' && (
                <div className="mt-7 rounded-2xl border-2 border-[#C4B5FD] bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                    <GraduationCap className="h-5 w-5 text-[#7C3AED]" />
                    <span>What Kwality Publications Does</span>
                  </h3>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#1E1B4B]">
                    Established in <strong>{BUSINESS_CONFIG.establishedYear}</strong> in Meerut,{' '}
                    <strong>{BUSINESS_CONFIG.companyName}</strong> is an educational school book
                    publisher offering comprehensive English &amp; Hindi Medium textbooks from{' '}
                    <strong>Nursery to Class 8</strong> aligned with NEP 2020 and NCF 2023. Alongside
                    print books for schools, booksellers, and distributors across India, we equip
                    adopting schools with a Complete Digital Ecosystem—including Animated Stories,
                    Video Lectures, E-Books, Printable Worksheets, Teacher&apos;s Manuals, Test Paper
                    Generator, Language Translator, and AI Genie.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Link
                      to="/publications"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-2 text-xs font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                    >
                      <span>View All Book Categories</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/dealership"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#6D28D9]"
                    >
                      <span>School &amp; Dealer Partnership</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Availability & Quick Enquiry Sidebar */}
            <aside className="lg:col-span-4">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-6">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED]" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                      Access &amp; Ecosystem Availability
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B527A]">
                      {solution.availabilityNote}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#DDD6FE] pt-5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp About {solution.name}</span>
                  </a>
                  <a
                    href={`tel:${BUSINESS_CONFIG.generalPhones[0].e164}`}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-2.5 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BUSINESS_CONFIG.generalPhones[0].display}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* How It Works */}
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
              How It Works
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {solution.howItWorks.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-6 shadow-2xs"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE7FF] font-display text-sm font-bold text-[#5B21B6]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1E1B4B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features & Practical Use Cases */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#1E1B4B]">
                <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                <span>Key Features</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm font-medium text-[#1E1B4B]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-[#C4B5FD] bg-[#F5F0FF] p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#4C1D95]">
                <Lightbulb className="h-5 w-5 text-[#7C3AED]" />
                <span>Practical Use Cases</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.practicalUseCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-2.5 text-sm font-medium text-[#1E1B4B]">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EC4899]" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Benefits for Students & Teachers */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#1E1B4B]">
                <GraduationCap className="h-6 w-6 text-[#7C3AED]" />
                <span>Benefits for Students</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.studentBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm font-medium text-[#1E1B4B]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-[#FBCFE8] bg-[#FDF2F8]/50 p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#1E1B4B]">
                <UserCheck className="h-6 w-6 text-[#BE185D]" />
                <span>Benefits for Teachers</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.teacherBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm font-medium text-[#1E1B4B]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BE185D]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Band */}
          <div className="mt-12 rounded-3xl border-2 border-[#C4B5FD] bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] p-6 text-[#1E1B4B] shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#6D28D9]">
                  One Publisher. Complete School Solution.
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
                  Bring {solution.name} to Your School or Distribution Network
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A]">
                  Connect with Kwality Publications to enquire about textbook adoption, digital
                  learning resources, or dealership opportunities in your city.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-3 text-sm font-extrabold text-white shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/enquiry"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-5 py-3 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                >
                  <span>Open Enquiry Form</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Digital Learning Features */}
          <div className="mt-14 border-t border-[#DDD6FE] pt-10">
            <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
              Related Digital Learning Solutions
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedSolutions.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/digital-learning/${rel.slug}`}
                  className="editorial-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                      {rel.number} • {rel.name}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#1E1B4B]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5B527A]">
                      {rel.introduction}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9]">
                    <span>{rel.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7C3AED]" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/digital-learning"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#5B21B6] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Digital Learning Solutions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
