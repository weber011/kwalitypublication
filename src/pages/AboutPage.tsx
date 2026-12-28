import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Handshake,
  Languages,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { KidsBookStackIcon, KidsOpenBookBadge } from '../components/ui/KidsAccents';

type AboutTab = 'story' | 'journey' | 'pillars';

const CORE_VALUES = [
  {
    icon: BookOpen,
    title: 'Strong Academic Foundations',
    description:
      'Structured progression from Nursery to Class 8 designed to build genuine conceptual clarity rather than rote learning.',
  },
  {
    icon: Award,
    title: 'NEP 2020 & NCF 2023 Commitment',
    description:
      'Thoughtfully aligned with modern Indian curriculum principles, activity-based pedagogy, and holistic child development.',
  },
  {
    icon: Languages,
    title: 'English & Hindi Medium Excellence',
    description:
      'Equal editorial care across both English Medium and Hindi Medium publications to serve diverse classrooms nationwide.',
  },
  {
    icon: Layers,
    title: 'Print + Digital + AI Ecosystem',
    description:
      "Books seamlessly supported by Video Lectures, E-Books, AI Genie Chatbot, Test Paper Generator, Worksheets, and Teacher's Manuals.",
  },
];

const JOURNEY_PILLARS = [
  {
    badge: '2009 — The Beginning',
    title: 'A Vision for Accessible Quality Education',
    description:
      'Founded in 2009 with a clear mission to make well-crafted, trustworthy school educational books accessible to every learner.',
    icon: Compass,
    badgeClass: 'bg-[#1D4ED8] text-white',
    cardBorder: 'border-[#1D4ED8]',
  },
  {
    badge: 'Portfolio Growth',
    title: 'Nursery to Class 8 Across Both Mediums',
    description:
      'Expanded our publishing portfolio across Nursery, Kindergarten, Primary, and Middle school stages in both English and Hindi medium.',
    icon: BookMarked,
    badgeClass: 'bg-[#B91C1C] text-white',
    cardBorder: 'border-[#B91C1C]',
  },
  {
    badge: 'Network Expansion',
    title: 'Strengthening Pan-India Distribution',
    description:
      'Built enduring partnerships with schools, booksellers, dealers, and distributors across India grounded in reliability and timely supply.',
    icon: Layers,
    badgeClass: 'bg-[#1D4ED8] text-white',
    cardBorder: 'border-[#1D4ED8]',
  },
  {
    badge: 'Modern Innovation',
    title: 'Integrating Books with Digital & AI Tools',
    description:
      'Embraced educational technology—integrating Video Lectures, E-Books, Test Paper Generator, and AI Genie alongside print textbooks.',
    icon: Cpu,
    badgeClass: 'bg-[#B91C1C] text-white',
    cardBorder: 'border-[#B91C1C]',
  },
];

export function AboutPage() {
  const [activeTab, setActiveTab] = useState<AboutTab>('story');

  useDocumentMeta({
    title: `About ${BUSINESS_CONFIG.companyName} | Trusted Educational Publisher Since 2009`,
    description:
      'Learn about Kwality Publications, established in 2009 in Meerut, our journey, and our Nursery to Class 8 English and Hindi medium books aligned with NEP 2020 and NCF 2023.',
    canonicalPath: '/about',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: `About ${BUSINESS_CONFIG.companyName}`,
        url: `${BUSINESS_CONFIG.siteUrl}/about`,
        mainEntity: { '@id': `${BUSINESS_CONFIG.siteUrl}/#organization` },
      },
    ],
  });

  return (
    <main className="pt-20">
      {/* Consistent Top Bar */}
      <div className="border-b border-[#E2E8F0] bg-white py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
          <Breadcrumb theme="light" items={[{ label: 'About Us' }]} />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Compact Page Hero Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-7 text-[#1E1B4B] sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Established {BUSINESS_CONFIG.establishedYear} • Meerut, India</span>
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl">
              Shaping Future-Ready Classrooms Since 2009.
            </h1>
            <p className="mt-2 text-sm font-semibold text-[#5B527A] sm:text-base">
              Our story, educational journey, and commitment to schools, teachers, and booksellers across India.
            </p>
          </div>

          {/* Merged Tabs: Story, Journey Since 2009, 4 Pillars */}
          <div role="tablist" aria-label="About Us sections" className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'story'}
              onClick={() => setActiveTab('story')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'story'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              Our Story &amp; Legacy
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'journey'}
              onClick={() => setActiveTab('journey')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'journey'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              Our Journey (2009–Present)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pillars'}
              onClick={() => setActiveTab('pillars')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'pillars'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              How We Empower Schools
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeTab === 'story' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                  Our Story &amp; <span className="text-[#7C3AED]">Educational Purpose</span>
                </h2>
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-5 text-sm font-medium leading-relaxed text-[#1E1B4B] sm:text-base">
                  Kwality Publications is a trusted name in school educational publishing, dedicated
                  to shaping young minds through quality education, innovative learning solutions,
                  and meaningful academic content.
                </div>
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 text-sm font-medium leading-relaxed text-[#1E1B4B] sm:text-base">
                  Established in 2009, we publish a comprehensive range of Nursery to Class 8 books
                  in both English and Hindi medium—combining strong academic foundations, engaging
                  illustrations, activity-based learning, and NEP 2020 &amp; NCF 2023 alignment.
                </div>
                <p className="rounded-2xl border-l-4 border-[#7C3AED] bg-[#F5F0FF] p-4 text-sm font-bold text-[#4C1D95] sm:text-base">
                  We believe education is not merely about acquiring knowledge, but about nurturing
                  curiosity, creativity, confidence, and lifelong learning.
                </p>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-5 shadow-sm sm:p-6">
                  <div className="flex items-center gap-3.5 border-b-2 border-dashed border-[#C4B5FD] pb-4">
                    <div className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0D0709] p-1.5 ring-2 ring-[#8B5CF6]">
                      <img
                        src={BUSINESS_CONFIG.assets.logo}
                        alt="Kwality Publications logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold text-[#1E1B4B]">
                        {BUSINESS_CONFIG.companyName}
                      </p>
                      <p className="text-xs font-bold text-[#7C3AED]">{BUSINESS_CONFIG.tagline}</p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {[
                      'Established in 2009',
                      'Complete Range from Nursery to Class 8',
                      'English & Hindi Medium Publications',
                      'Aligned with NEP 2020 & NCF 2023',
                      'Integrated Digital & AI Learning Ecosystem',
                      'Pan-India Distribution Network',
                    ].map((fact) => (
                      <li key={fact} className="flex items-start gap-2.5 text-xs text-[#1E1B4B] sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                        <span className="font-bold">{fact}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      to="/publications"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2 text-xs font-extrabold text-white shadow-sm sm:text-sm"
                    >
                      <span>Explore Our Publications</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/dealership"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-2 text-xs font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF] sm:text-sm"
                    >
                      <Handshake className="h-4 w-4" />
                      <span>Become a Dealer</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(buildGeneralWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border-2 border-[#DDD6FE] bg-white px-4 py-2 text-xs font-extrabold text-[#5B21B6] hover:bg-[#EFE7FF] sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {activeTab === 'journey' && (
            <div className="space-y-6">
              <div className="max-w-3xl">
                <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                  Growing with Education <span className="text-[#B91C1C]">Since 2009</span>
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A] sm:text-base">
                  Over the years, we have expanded our portfolio, strengthened our Pan-India
                  distribution network, and embraced AI and digital education tools.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {JOURNEY_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className={`rounded-3xl border-2 bg-white p-5 shadow-xs ${item.cardBorder}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.badgeClass}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold ${item.badgeClass}`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#374151] sm:text-sm">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'pillars' && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val, idx) => {
                const Icon = val.icon;
                const badgeColors = [
                  'bg-[#FCE7F3] text-[#BE185D]',
                  'bg-[#F5F0FF] text-[#6D28D9]',
                  'bg-[#EFE7FF] text-[#4C1D95]',
                  'bg-[#FAF7FF] text-[#5B21B6]',
                ];
                return (
                  <div key={val.title} className="editorial-card rounded-3xl p-5">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${badgeColors[idx % badgeColors.length]}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <KidsOpenBookBadge className="h-6 w-6" />
                    </div>
                    <h3 className="mt-3.5 font-display text-lg font-bold text-[#1E1B4B]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#5B527A] sm:text-sm">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
