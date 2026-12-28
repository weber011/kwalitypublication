import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Handshake,
  Mail,
  MessageCircle,
  Phone,
  School,
  Store,
  Truck,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { CATALOGUE_CATEGORIES } from '../data/catalogue';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { DealerEnquiryForm } from '../components/sections/DealerEnquiryForm';

const PARTNERSHIP_TYPES = [
  {
    icon: Building2,
    title: 'Distributor Opportunities',
    description:
      'Serve regional book markets and school networks with Kwality Publications’ complete Nursery to Class 8 English and Hindi medium portfolio backed by reliable dispatch.',
  },
  {
    icon: Truck,
    title: 'Wholesaler Opportunities',
    description:
      'Supply educational booksellers and institutional buyers across districts with consistent availability, clean production quality, and direct publisher coordination.',
  },
  {
    icon: Store,
    title: 'Retailer / Bookstore Opportunities',
    description:
      'Stock curriculum-aligned school books requested by parents and schools, enhanced by value-added digital learning companions.',
  },
  {
    icon: School,
    title: 'School Partnerships',
    description:
      "Adopt a unified textbook and digital ecosystem—covering NEP 2020 & NCF 2023 books plus Video Lectures, E-Books, Worksheets, Test Paper Generator, Teacher's Manuals, and AI Genie.",
  },
];

const HOW_TO_ENQUIRE = [
  {
    step: '01',
    title: 'Submit Your Details or Call Us',
    detail:
      'Fill in the Dealer Enquiry Form below or reach our dealership desk directly at 9012324445 or 9927600607.',
  },
  {
    step: '02',
    title: 'Share Your City, Role & Medium Interest',
    detail:
      'Let us know whether you operate as a distributor, wholesaler, retailer, or school and whether you need English, Hindi, or both mediums.',
  },
  {
    step: '03',
    title: 'Connect With Our Dealership Team',
    detail:
      'Our team will respond directly with publication details, category information, and next steps tailored to your region.',
  },
];

export function DealershipPage() {
  useDocumentMeta({
    title: `Become an Authorized Dealer | ${BUSINESS_CONFIG.companyName}`,
    description:
      'Partner with Kwality Publications as a distributor, wholesaler, retailer, or school partner. Explore Nursery to Class 8 English & Hindi medium books and submit your dealership enquiry.',
    canonicalPath: '/dealership',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Become a Dealer', path: '/dealership' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `Become an Authorized Dealer | ${BUSINESS_CONFIG.companyName}`,
        url: `${BUSINESS_CONFIG.siteUrl}/dealership`,
        about: { '@id': `${BUSINESS_CONFIG.siteUrl}/#organization` },
      },
    ],
  });

  const dealerWhatsApp = buildWhatsAppUrl(
    'Hello Kwality Publications,\nI would like to enquire about becoming an Authorized Dealer / Business Partner.'
  );

  return (
    <main className="pt-22">
      {/* Consistent Top Bar */}
      <div className="border-b border-[#E2E8F0] bg-white py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
          <Breadcrumb theme="light" items={[{ label: 'Become a Dealer' }]} />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-8 text-[#1E1B4B] sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
              <Handshake className="h-4 w-4 text-[#7C3AED]" />
              <span>YOUR CITY. YOUR DEALERSHIP. YOUR GROWTH.</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              Become an Authorized Dealer
            </h1>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#5B527A] sm:text-lg">
              Partner with Kwality Publications and become part of a growing educational publishing
              network. Explore business opportunities as a distributor, wholesaler, retailer or
              school partner.
            </p>
            <p className="mt-4 font-display text-lg font-bold text-[#7C3AED]">
              {BUSINESS_CONFIG.secondaryPositioning}
            </p>
          </div>
        </div>
      </section>

      {/* Who Can Become a Dealer */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
              Who Can Become a Partner?
            </h2>
            <p className="mt-2.5 text-base font-medium text-[#5B527A]">
              Established in 2009, Kwality Publications builds long-term business relationships
              founded on reliability, transparency, and mutual growth across India.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PARTNERSHIP_TYPES.map((item, idx) => {
              const Icon = item.icon;
              const iconClasses = [
                'bg-[#FCE7F3] text-[#BE185D]',
                'bg-[#F5F0FF] text-[#6D28D9]',
                'bg-[#EFE7FF] text-[#4C1D95]',
                'bg-[#FAF7FF] text-[#5B21B6]',
              ];
              return (
                <article key={item.title} className="editorial-card rounded-3xl p-6 sm:p-7">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconClasses[idx % iconClasses.length]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1E1B4B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Available Categories & Mediums */}
      <section className="border-y border-[#E2E8F0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
                Available Book Categories &amp; Mediums
              </h2>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A] sm:text-base">
                Partners gain access to our complete educational portfolio from Nursery to Class 8
                in both English Medium and Hindi Medium, supported by digital learning solutions.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CATALOGUE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/publications/${cat.slug}`}
                    className="flex items-start gap-3 rounded-2xl border-2 border-[#DDD6FE] bg-white p-4 transition-colors hover:border-[#7C3AED]"
                  >
                    <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED]" />
                    <div>
                      <p className="font-display text-base font-bold text-[#1E1B4B]">
                        {cat.title}
                      </p>
                      <p className="text-xs font-semibold text-[#5B527A]">
                        {cat.classesCovered} • {cat.mediums.join(' & ')}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-display text-2xl font-bold text-[#1E1B4B]">
                  Dealership Enquiry Desk
                </h3>
                <p className="mt-2 text-sm font-medium text-[#5B527A]">
                  Speak directly with our dealership coordinators for availability and partnership
                  discussions.
                </p>

                <div className="mt-5 space-y-3">
                  {BUSINESS_CONFIG.dealershipPhones.map((phone) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="flex items-center justify-between rounded-2xl border border-[#DDD6FE] bg-[#FAF7FF] px-4 py-3 hover:border-[#7C3AED]"
                    >
                      <span className="flex items-center gap-3 font-extrabold text-[#1E1B4B]">
                        <Phone className="h-4 w-4 text-[#7C3AED]" />
                        <span>{phone.display}</span>
                      </span>
                      <span className="text-xs font-extrabold text-[#6D28D9]">Call Now</span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F5F0FF] px-4 py-3 text-sm font-bold text-[#1E1B4B] hover:border-[#7C3AED]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                    <span className="break-all">{BUSINESS_CONFIG.email}</span>
                  </a>
                </div>

                <a
                  href={dealerWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-3 text-sm font-extrabold text-white shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Direct WhatsApp Dealership Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Enquire & Registration Form */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
            How to Enquire for Dealership
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {HOW_TO_ENQUIRE.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-6 shadow-2xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE7FF] font-display text-sm font-bold text-[#5B21B6]">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#1E1B4B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#5B527A]">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="mb-6 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#7C3AED]" />
              <h2 className="font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
                Dealer / Partnership Enquiry Form
              </h2>
            </div>
            <DealerEnquiryForm embeddedOnDetailPage />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD6FE] pt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#5B21B6] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Main Website</span>
            </Link>
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#6D28D9] hover:text-[#4C1D95]"
            >
              <span>Browse Publications Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
