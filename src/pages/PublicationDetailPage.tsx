import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Info,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  getCategoryBySlug,
} from '../data/catalogue';
import { useSiteData } from '../context/SiteDataContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useResolvedMediaUrl } from '../utils/mediaDb';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { MediumSeriesSection } from '../components/ui/MediumSeriesSection';
import { SeriesDownloadOptions } from '../components/ui/SeriesDownloadModal';

type CategoryTab = 'series' | 'overview';

export function PublicationDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { seriesList, englishSeries, hindiSeries } = useSiteData();
  const book = seriesList.find((b) => b.slug === slug);
  const category = getCategoryBySlug(slug);
  const resolvedBookCover = useResolvedMediaUrl(book?.coverImage);
  const [categoryTab, setCategoryTab] = useState<CategoryTab>('series');

  useEffect(() => {
    setCategoryTab('series');
  }, [slug]);

  const itemTitle = book?.title || category?.title || 'Publication Category';
  const itemImagePath =
    book && !book.coverImage.startsWith('idb://')
      ? book.coverImage
      : category?.coverImage || '/assets/hero-desktop-kids.png';

  const pageJsonLd =
    book || category
      ? [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Publications', path: '/publications' },
            { name: itemTitle, path: `/publications/${slug}` },
          ]),
          book
            ? {
                '@context': 'https://schema.org',
                '@type': 'CreativeWorkSeries',
                name: `${book.title} (${book.medium})`,
                description: book.description || book.shortDescription,
                inLanguage: book.medium === 'Hindi Medium' ? 'hi-IN' : 'en-IN',
                educationalLevel: book.classGrade,
                publisher: { '@id': `${BUSINESS_CONFIG.siteUrl}/#organization` },
                url: `${BUSINESS_CONFIG.siteUrl}/publications/${slug}`,
              }
            : {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: category!.title,
                description: category!.shortDescription,
                url: `${BUSINESS_CONFIG.siteUrl}/publications/${slug}`,
              },
        ]
      : undefined;

  useDocumentMeta({
    title: `${itemTitle} | Publications — ${BUSINESS_CONFIG.companyName}`,
    description:
      book?.description ||
      category?.shortDescription ||
      'Explore Kwality Publications educational book series from Nursery to Class 8.',
    canonicalPath: `/publications/${slug}`,
    imagePath: itemImagePath,
    jsonLd: pageJsonLd,
  });

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/publications');
    }
  };

  if (!book && !category) {
    return (
      <main className="mx-auto max-w-4xl px-4 pt-28 pb-16 text-center">
        <h1 className="font-display text-3xl font-bold text-[#1E1B4B]">Publication Not Found</h1>
        <p className="mt-3 text-sm text-[#5B527A]">
          The requested book category could not be located. Browse our verified publications
          catalogue below.
        </p>
        <Link
          to="/publications"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-5 py-3 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>View All Publications</span>
        </Link>
      </main>
    );
  }

  const categorySeriesMode =
    category?.slug === 'english-medium'
      ? 'english'
      : category?.slug === 'hindi-medium'
        ? 'hindi'
        : 'both';

  const seriesCountForCategory =
    categorySeriesMode === 'english'
      ? englishSeries.length
      : categorySeriesMode === 'hindi'
        ? hindiSeries.length
        : englishSeries.length + hindiSeries.length;

  return (
    <main className="pt-22">
      {/* Compact Top Bar with Breadcrumb & Back */}
      <div className="border-b border-[#E2E8F0] bg-white py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            theme="light"
            items={[{ label: 'Publications', to: '/publications' }, { label: itemTitle }]}
          />
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
        </div>
      </div>

      {/* Compact Header Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-6 text-[#1E1B4B] sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#5B21B6]">
              {book ? book.classGrade : category!.classesCovered}
            </span>
            {book && (
              <span
                className={`inline-block rounded-full border px-3 py-0.5 text-xs font-extrabold ${
                  book.medium === 'English Medium'
                    ? 'border-[#93C5FD] bg-[#EFF6FF] text-[#1E3A8A]'
                    : 'border-[#F9A8D4] bg-[#FDF2F8] text-[#BE185D]'
                }`}
              >
                {book.medium}
              </span>
            )}
            <span className="inline-block rounded-full border border-[#E2E8F0] bg-white px-3 py-0.5 text-xs font-bold text-[#374151]">
              NEP 2020 &amp; NCF 2023
            </span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl">
            {itemTitle}
          </h1>
          <p className="mt-1.5 text-sm font-bold text-[#7C3AED] sm:text-base">
            {book
              ? `${book.medium} Book Series${book.tagline ? ` — ${book.tagline}` : ''}`
              : category!.stageLabel}
          </p>
        </div>
      </section>

      {/* Series Page: Priority Downloads & Subjects ABOVE Description */}
      {book && (
        <section className="bg-white py-6 sm:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Compact Visual / Quick Facts Column */}
              <div className="lg:col-span-4">
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-4 shadow-xs sm:p-5">
                  <div
                    className="flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-black/10 p-3 sm:h-56"
                    style={{ backgroundColor: book.coverBg }}
                  >
                    <img
                      src={resolvedBookCover || book.coverImage}
                      alt={`${book.title} (${book.medium}) cover`}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-[#DDD6FE] bg-white p-3.5">
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                        Class / Stage
                      </dt>
                      <dd className="mt-0.5 text-xs font-extrabold text-[#4C1D95] sm:text-sm">
                        {book.classGrade}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                        Medium
                      </dt>
                      <dd className="mt-0.5 text-xs font-extrabold text-[#1E1B4B] sm:text-sm">
                        {book.medium}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Priority Details Column: Downloads & Coverage FIRST, Description BELOW */}
              <div className="space-y-6 lg:col-span-8">
                {/* 1. Download Catalogue & Order Form (Priority) */}
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-xs sm:p-7">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B] sm:text-2xl">
                    <Download className="h-5 w-5 text-[#7C3AED]" aria-hidden="true" />
                    <span>Download Catalogue &amp; Order Form</span>
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#5B527A] sm:text-sm">
                    Download the official {book.title} series PDF documents below:
                  </p>
                  <div className="mt-4">
                    <SeriesDownloadOptions series={book} />
                  </div>

                  {/* 2. What This Series Covers (Priority above description) */}
                  {book.subjectsCovered.length > 0 && (
                    <div className="mt-7 border-t border-[#E5E7EB] pt-6">
                      <h2 className="font-display text-xl font-bold text-[#1E1B4B]">
                        What This Series Covers
                      </h2>
                      <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {book.subjectsCovered.map((subject) => (
                          <li
                            key={subject}
                            className="flex items-start gap-2 rounded-xl border border-[#DDD6FE] bg-[#FAF7FF] px-3 py-2 text-xs font-semibold text-[#1E1B4B]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                            <span>{subject}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 3. Academic Overview / Description (Below Priority Details) */}
                  <div className="mt-7 border-t border-[#E5E7EB] pt-6">
                    <h2 className="font-display text-xl font-bold text-[#1E1B4B]">
                      Academic Overview
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1E1B4B] sm:text-base">
                      {book.description}
                    </p>
                  </div>

                  {/* 4. Supporting Digital & Educator Resources */}
                  <div className="mt-7 border-t border-[#E5E7EB] pt-6">
                    <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#1E1B4B] sm:text-xl">
                      <Sparkles className="h-5 w-5 text-[#7C3AED]" aria-hidden="true" />
                      <span>Supporting Digital &amp; Educator Resources</span>
                    </h2>
                    <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {book.supportingResources.map((res) => (
                        <Link
                          key={res.slug}
                          to={`/digital-learning/${res.slug}`}
                          className="flex items-center justify-between rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-4 py-2.5 text-xs font-extrabold text-[#4C1D95] transition-colors hover:border-[#7C3AED] hover:bg-[#EFE7FF] sm:text-sm"
                        >
                          <span>{res.name}</span>
                          <ArrowRight className="h-4 w-4 text-[#7C3AED]" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#DDD6FE] bg-[#F5F0FF] p-3.5 text-xs font-medium leading-relaxed text-[#1E1B4B]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                    <span>
                      Subject-wise book titles, specimen inspection copies, and school/dealer order
                      details are provided directly by our publishing team upon enquiry.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Page: Page-by-Page Tabbed View (Book Series Priority, Compact & Mobile-Friendly) */}
      {category && (
        <section className="bg-white py-6 sm:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Switcher Tabs so mobile users don't scroll endlessly */}
            <div
              role="tablist"
              aria-label="Category page sections"
              className="mb-6 flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={categoryTab === 'series'}
                onClick={() => setCategoryTab('series')}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                  categoryTab === 'series'
                    ? 'bg-[#7C3AED] text-white shadow-xs'
                    : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
                }`}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Book Series ({seriesCountForCategory})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryTab === 'overview'}
                onClick={() => setCategoryTab('overview')}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                  categoryTab === 'overview'
                    ? 'bg-[#7C3AED] text-white shadow-xs'
                    : 'border-2 border-[#DDD6FE] bg-[#FAF7FF] text-[#5B21B6] hover:border-[#7C3AED]'
                }`}
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Stage Overview &amp; Highlights</span>
              </button>
            </div>

            {categoryTab === 'series' ? (
              <MediumSeriesSection mode={categorySeriesMode} />
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-4 shadow-xs">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                      <img
                        src={category.coverImage}
                        alt={`${category.title} cover`}
                        className={`h-full w-full object-cover ${
                          category.slug === 'middle-school' ? 'object-top' : 'object-center'
                        }`}
                      />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.mediums.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-[#DDD6FE] bg-white px-3 py-1 text-xs font-extrabold text-[#5B21B6]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-xs sm:p-7">
                    <h2 className="font-display text-xl font-bold text-[#1E1B4B] sm:text-2xl">
                      Academic Overview
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1E1B4B] sm:text-base">
                      {category.detailedOverview}
                    </p>

                    <h3 className="mt-6 font-display text-lg font-bold text-[#1E1B4B] sm:text-xl">
                      Key Pedagogical Highlights
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {category.pedagogicalHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-[#1E1B4B] sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-6 flex items-center gap-2 font-display text-lg font-bold text-[#1E1B4B] sm:text-xl">
                      <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                      <span>Supporting Digital &amp; Educator Resources</span>
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {category.supportingResources.map((res) => (
                        <Link
                          key={res.slug}
                          to={`/digital-learning/${res.slug}`}
                          className="flex items-center justify-between rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-4 py-2.5 text-xs font-extrabold text-[#4C1D95] transition-colors hover:border-[#7C3AED] hover:bg-[#EFE7FF] sm:text-sm"
                        >
                          <span>{res.name}</span>
                          <ArrowRight className="h-4 w-4 text-[#7C3AED]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
