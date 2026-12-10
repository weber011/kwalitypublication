import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Info,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  CATALOGUE_CATEGORIES,
  getCategoryBySlug,
  type BookProduct,
} from '../data/catalogue';
import { useSiteData } from '../context/SiteDataContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useResolvedMediaUrl } from '../utils/mediaDb';
import { buildBreadcrumbSchema } from '../utils/seoSchema';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { MediumSeriesSection } from '../components/ui/MediumSeriesSection';
import {
  SeriesDownloadModal,
  SeriesDownloadOptions,
} from '../components/ui/SeriesDownloadModal';

function RelatedSeriesCard({
  rel,
  onDownload,
}: {
  rel: BookProduct;
  onDownload: (series: BookProduct) => void;
}) {
  const coverSrc = useResolvedMediaUrl(rel.coverImage);
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#DDD6FE] bg-white p-2.5 transition-all hover:-translate-y-1 hover:border-[#7C3AED]">
      <div>
        <Link
          to={`/publications/${rel.slug}`}
          className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-black/10 p-2"
          style={{ backgroundColor: rel.coverBg }}
        >
          <img
            src={coverSrc || rel.coverImage}
            alt={`${rel.title} cover`}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        <Link to={`/publications/${rel.slug}`} className="mt-2.5 block px-1">
          <h3 className="truncate font-display text-sm font-bold text-[#1E1B4B] sm:text-base">
            {rel.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-[11px] font-medium leading-snug text-[#5B527A]">
            {rel.shortDescription}
          </p>
        </Link>
      </div>
      <button
        type="button"
        onClick={() => onDownload(rel)}
        className="mt-2.5 inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-full bg-[#7C3AED] px-3 py-1.5 text-[11px] font-extrabold text-white transition-colors hover:bg-[#5B21B6]"
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Download</span>
      </button>
    </article>
  );
}

export function PublicationDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { seriesList, englishSeries, hindiSeries } = useSiteData();
  const book = seriesList.find((b) => b.slug === slug);
  const category = getCategoryBySlug(slug);
  const resolvedBookCover = useResolvedMediaUrl(book?.coverImage);

  const [downloadSeries, setDownloadSeries] = useState<BookProduct | null>(null);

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

  if (!book && !category) {
    return (
      <main className="mx-auto max-w-4xl px-4 pt-32 pb-20 text-center">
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

  const relatedCategories = CATALOGUE_CATEGORIES.filter((c) => c.slug !== slug).slice(0, 3);
  const categorySeriesMode =
    category?.slug === 'english-medium'
      ? 'english'
      : category?.slug === 'hindi-medium'
        ? 'hindi'
        : 'both';
  const sameMediumSeries = book
    ? (book.medium === 'English Medium' ? englishSeries : hindiSeries).filter(
        (s) => s.slug !== book.slug
      )
    : [];

  return (
    <main className="pt-20">
      {/* Header Banner */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 text-[#1E1B4B] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            theme="light"
            items={[{ label: 'Publications', to: '/publications' }, { label: itemTitle }]}
          />
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border-2 border-[#C4B5FD] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
              {book ? book.classGrade : category!.classesCovered}
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              {itemTitle}
            </h1>
            <p className="mt-3 text-base font-bold text-[#7C3AED] sm:text-lg">
              {book ? `${book.medium} Book Series${book.tagline ? ` — ${book.tagline}` : ''}` : category!.stageLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Visual / Cover Column */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-6 shadow-sm sm:p-8">
                {book ? (
                  <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md">
                    <div
                      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden p-4 sm:p-6"
                      style={{ backgroundColor: book.coverBg }}
                    >
                      <img
                        src={resolvedBookCover || book.coverImage}
                        alt={`${book.title} (${book.medium}) cover`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C3AED]">
                        Kwality Publications Series
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-[#1E1B4B]">
                        {book.title}
                      </h2>
                      {book.tagline && (
                        <p className="mt-1 text-sm font-semibold text-[#5B527A]">{book.tagline}</p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-extrabold ${
                            book.medium === 'English Medium'
                              ? 'border-[#93C5FD] bg-[#EFF6FF] text-[#1E3A8A]'
                              : 'border-[#F9A8D4] bg-[#FDF2F8] text-[#BE185D]'
                          }`}
                        >
                          {book.medium}
                        </span>
                        <span className="rounded-full border border-[#DDD6FE] bg-[#F5F0FF] px-3 py-1 text-xs font-extrabold text-[#5B21B6]">
                          {book.classGrade}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={category!.coverImage}
                        alt={`${category!.title} cover`}
                        className={`h-full w-full object-cover ${
                          category!.slug === 'middle-school' ? 'object-top' : 'object-center'
                        }`}
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full border border-[#C4B5FD] bg-white/95 px-3 py-1 text-xs font-extrabold text-[#5B21B6] shadow-sm">
                        {category!.classesCovered}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C3AED]">
                        Kwality Publications Series
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-[#1E1B4B]">
                        {category!.title}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#5B527A]">
                        {category!.stageLabel}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {category!.mediums.map((m) => (
                          <span
                            key={m}
                            className="rounded-full border border-[#DDD6FE] bg-[#F5F0FF] px-3 py-1 text-xs font-extrabold text-[#5B21B6]"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed Overview Column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                  Academic Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#1E1B4B]">
                  {book ? book.description : category!.detailedOverview}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border-2 border-[#DDD6FE] bg-[#F5F0FF] p-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                      Class / Stage
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#4C1D95]">
                      {book ? book.classGrade : category!.classesCovered}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                      Medium Available
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E1B4B]">
                      {book ? book.medium : category!.mediums.join(' & ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                      Curriculum Alignment
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E1B4B]">NEP 2020 &amp; NCF 2023</dd>
                  </div>
                </dl>

                {book && (
                  <>
                    <h3 className="mt-8 flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                      <Download className="h-5 w-5 text-[#7C3AED]" />
                      <span>Download Catalogue &amp; Order Form</span>
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#5B527A]">
                      Download the official {book.title} series PDF documents below:
                    </p>
                    <div className="mt-4">
                      <SeriesDownloadOptions series={book} />
                    </div>

                    {book.subjectsCovered.length > 0 && (
                      <>
                        <h3 className="mt-8 font-display text-xl font-bold text-[#1E1B4B]">
                          What This Series Covers
                        </h3>
                        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                      </>
                    )}

                    <h3 className="mt-8 flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                      <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                      <span>Available Supporting Digital &amp; Educator Resources</span>
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#5B527A]">
                      Click any supporting solution below to explore how it enriches classroom
                      teaching and student learning:
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {book.supportingResources.map((res) => (
                        <Link
                          key={res.slug}
                          to={`/digital-learning/${res.slug}`}
                          className="flex items-center justify-between rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-4 py-3 text-sm font-extrabold text-[#4C1D95] transition-colors hover:border-[#7C3AED] hover:bg-[#EFE7FF]"
                        >
                          <span>{res.name}</span>
                          <ArrowRight className="h-4 w-4 text-[#7C3AED]" />
                        </Link>
                      ))}
                    </div>
                  </>
                )}

                {category && (
                  <>
                    <h3 className="mt-8 font-display text-xl font-bold text-[#1E1B4B]">
                      Key Pedagogical Highlights
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {category.pedagogicalHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1E1B4B]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-8 flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                      <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                      <span>Available Supporting Digital &amp; Educator Resources</span>
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#5B527A]">
                      Click any supporting solution below to explore how it enriches classroom
                      teaching and student learning:
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {category.supportingResources.map((res) => (
                        <Link
                          key={res.slug}
                          to={`/digital-learning/${res.slug}`}
                          className="flex items-center justify-between rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-4 py-3 text-sm font-extrabold text-[#4C1D95] transition-colors hover:border-[#7C3AED] hover:bg-[#EFE7FF]"
                        >
                          <span>{res.name}</span>
                          <ArrowRight className="h-4 w-4 text-[#7C3AED]" />
                        </Link>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-8 flex items-start gap-3 rounded-2xl border-2 border-[#DDD6FE] bg-[#F5F0FF] p-4 text-xs font-medium leading-relaxed text-[#1E1B4B]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span>
                    Subject-wise book titles, specimen inspection copies, and school/dealer order
                    details are provided directly by our publishing team upon WhatsApp or phone
                    enquiry.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Separated Medium Series Showcase inside Category Pages */}
          {category && (
            <div className="mt-14 border-t border-[#DDD6FE] pt-10">
              <div className="mb-6">
                <span className="inline-block rounded-full border border-[#DDD6FE] bg-[#F5F0FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#5B21B6]">
                  {category.slug === 'english-medium'
                    ? 'English Medium Books'
                    : category.slug === 'hindi-medium'
                      ? 'Hindi Medium Books'
                      : 'Separated by Medium'}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#1E1B4B] sm:text-3xl">
                  {category.slug === 'english-medium'
                    ? 'English Medium Book Series'
                    : category.slug === 'hindi-medium'
                      ? 'Hindi Medium Book Series'
                      : `Book Series in ${category.title}`}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#5B527A]">
                  {category.slug === 'english-medium'
                    ? `Browse all ${englishSeries.length} English Medium series included in our English Medium Range.`
                    : category.slug === 'hindi-medium'
                      ? `Browse all ${hindiSeries.length} Hindi Medium series included in our Hindi Medium Range.`
                      : 'Explore English Medium and Hindi Medium series separated clearly for easy selection.'}
                </p>
              </div>
              <MediumSeriesSection mode={categorySeriesMode} />
            </div>
          )}

          {/* Other Series in Same Medium (when viewing an individual series) */}
          {book && sameMediumSeries.length > 0 && (
            <div className="mt-14 border-t border-[#DDD6FE] pt-10">
              <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                More {book.medium} Series
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {sameMediumSeries.map((rel) => (
                  <RelatedSeriesCard key={rel.slug} rel={rel} onDownload={setDownloadSeries} />
                ))}
              </div>
              <SeriesDownloadModal
                series={downloadSeries}
                onClose={() => setDownloadSeries(null)}
              />
            </div>
          )}

          {/* Related Categories */}
          <div className="mt-14 border-t border-[#DDD6FE] pt-10">
            <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
              Explore Other Publication Categories
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedCategories.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/publications/${rel.slug}`}
                  className="editorial-card rounded-2xl p-5"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                    {rel.classesCovered}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#1E1B4B]">{rel.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B527A]">
                    {rel.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9]">
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/#publications"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#5B21B6] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Publications on Homepage</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
