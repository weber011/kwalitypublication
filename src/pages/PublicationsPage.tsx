import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Layers, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_FILTERS,
  type CatalogueFilterKey,
} from '../data/catalogue';
import { useSiteData } from '../context/SiteDataContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { buildBookEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { KidsBookStackIcon, KidsOpenBookBadge } from '../components/ui/KidsAccents';
import { MediumSeriesSection } from '../components/ui/MediumSeriesSection';

type PublicationsTab = 'categories' | 'english' | 'hindi';

export function PublicationsPage() {
  const { englishSeries, hindiSeries } = useSiteData();
  const [activeTab, setActiveTab] = useState<PublicationsTab>('categories');
  const [filter, setFilter] = useState<CatalogueFilterKey>('all');

  useDocumentMeta({
    title: `Publications Catalogue | ${BUSINESS_CONFIG.companyName}`,
    description:
      'Explore Kwality Publications school book categories and all 17 English Medium & Hindi Medium series from Nursery to Class 8 (plus Classes 9–10 Surbhi), with downloadable PDF catalogues and 2027 order forms.',
    canonicalPath: '/publications',
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Publications', path: '/publications' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Kwality Publications School Book Catalogue',
        url: `${BUSINESS_CONFIG.siteUrl}/publications`,
        description:
          'NEP 2020 and NCF 2023 aligned English Medium and Hindi Medium school textbook series.',
      },
    ],
  });

  const visibleCategories = CATALOGUE_CATEGORIES.filter((cat) => cat.filterTags.includes(filter));

  return (
    <main className="pt-22">
      {/* Consistent Top Bar */}
      <div className="border-b border-[#E2E8F0] bg-white py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
          <Breadcrumb theme="light" items={[{ label: 'Publications' }]} />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Compact Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-7 text-[#1E1B4B] sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-[#5B21B6]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Nursery to Class 8 • English &amp; Hindi Medium</span>
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl">
              Explore Our Publications
            </h1>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A] sm:text-base">
              Switch smoothly between stage categories, English Medium series, and Hindi Medium
              series—or open any item on its own dedicated page.
            </p>
          </div>

          {/* Main Page Tabs (Prevents long vertical stacking & dropdowns) */}
          <div
            role="tablist"
            aria-label="Browse publications by view"
            className="mt-5 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'categories'}
              onClick={() => setActiveTab('categories')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'categories'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Categories ({CATALOGUE_CATEGORIES.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'english'}
              onClick={() => setActiveTab('english')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'english'
                  ? 'bg-[#1E3A8A] text-white shadow-xs'
                  : 'border-2 border-[#93C5FD] bg-[#EFF6FF] text-[#1E3A8A] hover:bg-[#DBEAFE]'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>English Medium ({englishSeries.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hindi'}
              onClick={() => setActiveTab('hindi')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                activeTab === 'hindi'
                  ? 'bg-[#BE185D] text-white shadow-xs'
                  : 'border-2 border-[#F9A8D4] bg-[#FDF2F8] text-[#BE185D] hover:bg-[#FCE7F3]'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Hindi Medium ({hindiSeries.length})</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeTab === 'categories' && (
            <>
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {CATALOGUE_FILTERS.map((item) => {
                  const active = filter === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setFilter(item.key)}
                      className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors sm:text-sm ${
                        active
                          ? 'bg-[#111827] text-white shadow-2xs'
                          : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/publications/${cat.slug}`}
                              className="font-display text-xl font-bold text-[#1E1B4B] transition-colors hover:text-[#7C3AED] sm:text-2xl"
                            >
                              {cat.title}
                            </Link>
                            <p className="text-xs font-bold text-[#7C3AED]">{cat.stageLabel}</p>
                          </div>
                          <KidsBookStackIcon className="h-7 w-7 shrink-0" />
                        </div>

                        <p className="mt-2.5 flex-1 text-sm font-medium leading-relaxed text-[#5B527A]">
                          {cat.shortDescription}
                        </p>

                        <ul className="mt-3.5 space-y-1.5 border-t-2 border-dashed border-[#DDD6FE] pt-3.5">
                          {cat.pedagogicalHighlights.slice(0, 2).map((pt) => (
                            <li key={pt} className="flex items-start gap-2 text-xs font-medium text-[#1E1B4B]">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                          <Link
                            to={`/publications/${cat.slug}`}
                            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2 text-xs font-extrabold text-white shadow-2xs"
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
                            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-4 py-2 text-xs font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                            <span>Enquire</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'english' && <MediumSeriesSection mode="english" />}
          {activeTab === 'hindi' && <MediumSeriesSection mode="hindi" />}
        </div>
      </section>
    </main>
  );
}
