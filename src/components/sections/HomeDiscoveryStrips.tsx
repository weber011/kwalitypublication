import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';
import { useSiteData } from '../../context/SiteDataContext';

/* Section 2: Dark Pink (#BE185D) + Dark Blue (#1E3A8A) on Pure White */
export function HomeDiscoveryStrips() {
  const { englishSeries, hindiSeries } = useSiteData();

  return (
    <section
      id="publications"
      aria-labelledby="featured-series-heading"
      className="relative z-20 scroll-mt-20 border-b border-[#E5E7EB] bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          {/* Left Intro & View All Pill */}
          <div className="shrink-0 lg:w-56">
            <div className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#BE185D] text-white shadow-xs">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2
                id="featured-series-heading"
                className="font-display text-xl font-bold text-[#1E3A8A]"
              >
                Featured Series
              </h2>
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#374151]">
              Most loved English &amp; Hindi Medium school book series and stage-wise ranges for
              young learners.
            </p>
            <Link
              to="/publications"
              className="cta-shine mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A] px-4 py-1.5 text-xs font-extrabold text-white shadow-[0_0_18px_rgba(37,99,235,0.42)] transition-all hover:bg-[#BE185D] hover:shadow-[0_0_22px_rgba(236,72,153,0.55)]"
            >
              <span>View All Books</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Cards Strip */}
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATALOGUE_CATEGORIES.map((category, idx) => {
              const isPink = idx % 2 === 0;
              return (
                <Link
                  key={category.slug}
                  to={`/publications/${category.slug}`}
                  className={`group flex flex-col items-stretch gap-2.5 rounded-2xl border-2 bg-white p-2.5 shadow-xs transition-all duration-200 hover:-translate-y-1 ${
                    isPink
                      ? 'border-[#BE185D] hover:border-[#EC4899] hover:shadow-[0_0_24px_rgba(236,72,153,0.42)]'
                      : 'border-[#1E3A8A] hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.42)]'
                  }`}
                >
                  <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white sm:h-28">
                    <img
                      src={category.coverImage}
                      alt={`${category.title} cover`}
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        category.slug === 'middle-school' ? 'object-top' : 'object-center'
                      }`}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[13px] font-bold leading-tight text-[#111827] sm:text-sm">
                        {category.title}
                      </h3>
                      <p
                        className={`mt-0.5 text-[11px] font-bold leading-snug ${
                          isPink ? 'text-[#BE185D]' : 'text-[#1E3A8A]'
                        }`}
                      >
                        {category.classesCovered}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white ${
                          isPink ? 'bg-[#BE185D]' : 'bg-[#1E3A8A]'
                        }`}
                      >
                        {category.mediums.length > 1 ? 'Eng & Hin' : category.mediums[0]}
                      </span>
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-white shadow-2xs transition-colors ${
                          isPink
                            ? 'bg-[#1E3A8A] group-hover:bg-[#BE185D]'
                            : 'bg-[#BE185D] group-hover:bg-[#1E3A8A]'
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Separated English Medium & Hindi Medium Book Series (Page-by-Page Portals) */}
        <div className="mt-7 border-t border-[#E5E7EB] pt-6 sm:mt-9 sm:pt-7">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
                Our Book Series — <span className="text-[#1E3A8A]">English Medium</span> &amp;{' '}
                <span className="text-[#BE185D]">Hindi Medium</span>
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-[#4B5563]">
                Select a medium below to open its dedicated page with all series &amp; PDF downloads.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <Link
              to="/publications/english-medium"
              className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-[#1E3A8A] bg-[#F8FAFF] p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-8px_rgba(30,58,138,0.28)] sm:rounded-3xl sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white shadow-2xs">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#1E3A8A] sm:text-lg">
                      English Medium Series
                    </span>
                    <span className="rounded-full bg-[#1E3A8A] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {englishSeries.length} Series
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#374151]">
                    Complete English Medium series, catalogues &amp; order forms
                  </p>
                </div>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-white transition-colors group-hover:bg-[#BE185D]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/publications/hindi-medium"
              className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-[#BE185D] bg-[#FFF8FB] p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-8px_rgba(190,24,93,0.28)] sm:rounded-3xl sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#BE185D] text-white shadow-2xs">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#BE185D] sm:text-lg">
                      Hindi Medium Series
                    </span>
                    <span className="rounded-full bg-[#BE185D] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {hindiSeries.length} Series
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#374151]">
                    Complete Hindi Medium series, catalogues &amp; order forms
                  </p>
                </div>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#BE185D] text-white transition-colors group-hover:bg-[#1E3A8A]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
