import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_FILTERS,
  type CatalogueFilterKey,
} from '../data/catalogue';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildBookEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { KidsBookStackIcon, KidsOpenBookBadge } from '../components/ui/KidsAccents';

export function PublicationsPage() {
  const [filter, setFilter] = useState<CatalogueFilterKey>('all');

  useDocumentMeta({
    title: `Publications Catalogue | ${BUSINESS_CONFIG.companyName}`,
    description:
      'Explore Kwality Publications school book categories from Nursery to Class 8 in English and Hindi Medium, backed by NEP 2020 & NCF 2023 aligned digital learning.',
    canonicalPath: '/publications',
  });

  const visibleCategories = CATALOGUE_CATEGORIES.filter((cat) => cat.filterTags.includes(filter));

  return (
    <main className="pt-20">
      <section className="border-b-4 border-[#8B5CF6] bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] py-14 text-[#1E1B4B] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb theme="light" items={[{ label: 'Publications' }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Nursery to Class 8 • English &amp; Hindi Medium</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              Explore Our Publications
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#5B527A] sm:text-lg">
              Thoughtfully designed educational resources for every stage of early learning and
              school education. Select any category below to view detailed academic coverage,
              supporting digital tools, and direct enquiry options.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {CATALOGUE_FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#7C3AED] text-white shadow-2xs'
                      : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((cat, idx) => {
              const badgeColors = [
                'border-2 border-[#FBCFE8] bg-[#FDF2F8] text-[#BE185D]',
                'border-2 border-[#C4B5FD] bg-[#F5F0FF] text-[#5B21B6]',
                'border-2 border-[#DDD6FE] bg-white text-[#4C1D95]',
                'border-2 border-[#C4B5FD] bg-[#EFE7FF] text-[#5B21B6]',
                'border-2 border-[#FBCFE8] bg-white text-[#BE185D]',
                'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#6D28D9]',
              ];
              return (
                <article
                  key={cat.slug}
                  className="editorial-card flex flex-col overflow-hidden rounded-3xl"
                >
                  <Link
                    to={`/publications/${cat.slug}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#F5F0FF]"
                  >
                    <img
                      src={cat.coverImage}
                      alt={`${cat.title} — ${cat.classesCovered}`}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        cat.slug === 'middle-school' ? 'object-top' : 'object-center'
                      }`}
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-3.5 top-3.5 inline-block rounded-full px-3 py-1 text-xs font-extrabold shadow-sm ${badgeColors[idx % badgeColors.length]}`}
                    >
                      {cat.classesCovered}
                    </span>
                    <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm">
                      <KidsOpenBookBadge className="h-6 w-6" />
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/publications/${cat.slug}`}
                          className="font-display text-2xl font-bold text-[#1E1B4B] transition-colors hover:text-[#7C3AED]"
                        >
                          {cat.title}
                        </Link>
                        <p className="text-xs font-bold text-[#7C3AED]">{cat.stageLabel}</p>
                      </div>
                      <KidsBookStackIcon className="h-7 w-7 shrink-0" />
                    </div>

                    <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-[#5B527A]">
                      {cat.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t-2 border-dashed border-[#DDD6FE] pt-4">
                      {cat.pedagogicalHighlights.slice(0, 2).map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs font-medium text-[#1E1B4B]">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <Link
                        to={`/publications/${cat.slug}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2 text-xs font-extrabold text-white shadow-2xs"
                      >
                        <span>View Book Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          buildBookEnquiryMessage(cat.whatsappSubject, cat.mediums.join(' & '))
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-4 py-2 text-xs font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                        <span>Enquire About Books</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#DDD6FE] pt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#5B21B6] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Main Website</span>
            </Link>
            <Link
              to="/dealership"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-5 py-2.5 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
            >
              <span>Become an Authorized Dealer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
