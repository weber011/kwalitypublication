import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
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

export function AboutPage() {
  useDocumentMeta({
    title: `About ${BUSINESS_CONFIG.companyName} | Trusted Educational Publisher Since 2009`,
    description:
      'Learn about Kwality Publications, established in 2009 in Meerut, publishing Nursery to Class 8 English and Hindi medium books aligned with NEP 2020 and NCF 2023.',
    canonicalPath: '/about',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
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

      {/* Page Hero Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-8 text-[#1E1B4B] sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Established {BUSINESS_CONFIG.establishedYear} • Meerut, India</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              Education That Builds Tomorrow.
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-[#7C3AED] sm:text-xl">
              A Trusted Name in Educational Publishing.
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Story */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
                Our Story &amp; <span className="text-[#7C3AED]">Educational Purpose</span>
              </h2>
              <div className="mt-5 space-y-4 text-base font-medium leading-relaxed text-[#5B527A]">
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-5 shadow-2xs">
                  <p className="text-[#1E1B4B]">
                    Kwality Publications is a trusted name in school educational publishing,
                    dedicated to shaping young minds through quality education, innovative learning
                    solutions and meaningful academic content.
                  </p>
                </div>
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-2xs">
                  <p className="text-[#1E1B4B]">
                    Established in 2009, we specialise in publishing a comprehensive range of
                    educational books from Nursery to Class 8 in both English and Hindi medium.
                  </p>
                </div>
                <div className="rounded-3xl border-2 border-[#C4B5FD] bg-white p-5 shadow-2xs">
                  <p className="text-[#1E1B4B]">
                    Our publications combine strong academic foundations with engaging
                    illustrations, activity-based learning and advanced digital resources. With a
                    commitment to the principles of NEP 2020 and NCF 2023, we strive to make
                    learning interactive, enjoyable and future-ready.
                  </p>
                </div>
                <p className="rounded-2xl border-l-4 border-[#7C3AED] bg-[#F5F0FF] p-4 font-bold text-[#4C1D95]">
                  At Kwality Publications, we believe that education is not merely about acquiring
                  knowledge but about nurturing curiosity, creativity, confidence and lifelong
                  learning.
                </p>
              </div>

              <h3 className="mt-10 font-display text-2xl font-bold text-[#1E1B4B]">
                Growing with Education Since 2009
              </h3>
              <div className="mt-4 space-y-4 text-base font-medium leading-relaxed text-[#1E1B4B]">
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-2xs">
                  <p>
                    Established in 2009, Kwality Publications began its journey with a vision to
                    make quality educational resources accessible to every learner. Over the years,
                    we have expanded our portfolio, strengthened our distribution network and
                    embraced technological advancements in education.
                  </p>
                </div>
                <div className="rounded-3xl border-2 border-[#FBCFE8] bg-[#FDF2F8]/60 p-5 shadow-2xs">
                  <p>
                    Our journey reflects our unwavering commitment to academic excellence,
                    innovation, quality and customer satisfaction—building long-term relationships
                    with schools, booksellers, dealers and distributors across India.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-6 shadow-md sm:p-8">
                <div className="flex items-center gap-4 border-b-2 border-dashed border-[#C4B5FD] pb-5">
                  <div className="flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0D0709] p-1.5 ring-2 ring-[#8B5CF6]">
                    <img
                      src={BUSINESS_CONFIG.assets.logo}
                      alt="Kwality Publications logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-[#1E1B4B]">
                      {BUSINESS_CONFIG.companyName}
                    </p>
                    <p className="text-xs font-bold text-[#7C3AED]">
                      {BUSINESS_CONFIG.tagline}
                    </p>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-[#1E1B4B]">
                  Verified Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    'Established in 2009',
                    'Complete Range from Nursery to Class 8',
                    'English & Hindi Medium Publications',
                    'Aligned with NEP 2020 & NCF 2023',
                    'Integrated Digital & AI Learning Ecosystem',
                    'Pan-India Distribution Network',
                    'One Publisher. Complete School Solution.',
                  ].map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5 text-sm text-[#1E1B4B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span className="font-bold">{fact}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3">
                  <Link
                    to="/publications"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm"
                  >
                    <span>Explore Our Publications</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/dealership"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-2.5 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                  >
                    <Handshake className="h-4 w-4" />
                    <span>Become a Dealer</span>
                  </Link>
                  <a
                    href={buildWhatsAppUrl(buildGeneralWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#DDD6FE] bg-[#F5F0FF] px-4 py-2.5 text-sm font-extrabold text-[#5B21B6] hover:bg-[#EFE7FF]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
            How We Empower Schools &amp; Learners
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              const badgeColors = [
                'bg-[#FCE7F3] text-[#BE185D]',
                'bg-[#F5F0FF] text-[#6D28D9]',
                'bg-[#EFE7FF] text-[#4C1D95]',
                'bg-[#FAF7FF] text-[#5B21B6]',
              ];
              return (
                <div key={val.title} className="editorial-card rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${badgeColors[idx % badgeColors.length]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <KidsOpenBookBadge className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#1E1B4B]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#C4B5FD] pt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#5B21B6] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Main Website</span>
            </Link>
            <Link
              to="/digital-learning"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#6D28D9] hover:text-[#4C1D95]"
            >
              <Compass className="h-4 w-4 text-[#7C3AED]" />
              <span>Explore Digital Learning Ecosystem</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
