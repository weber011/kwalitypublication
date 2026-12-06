import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';

/* Combo 2: Coral Pink (#FF8FAB) + Lavender (#B8A1FF) — Cute & playful on Pure White */
export function HomeDiscoveryStrips() {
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
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#FF8FAB] text-[#111827] shadow-2xs">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2
                id="featured-series-heading"
                className="font-display text-xl font-bold text-[#111827]"
              >
                Featured Series
              </h2>
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#374151]">
              Most loved school books and recommended series for young learners.
            </p>
            <Link
              to="/publications"
              className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#B8A1FF] px-4 py-1.5 text-xs font-extrabold text-[#111827] shadow-2xs transition-all hover:bg-[#FF8FAB]"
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
                  className={`group flex flex-col items-stretch gap-2.5 rounded-2xl border-2 bg-white p-2.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isPink
                      ? 'border-[#FF8FAB] hover:border-[#111827]'
                      : 'border-[#B8A1FF] hover:border-[#111827]'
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
                      <h3 className="truncate font-display text-sm font-bold text-[#111827]">
                        {category.title}
                      </h3>
                      <p className="truncate text-[11px] font-bold text-[#6D28D9]">
                        {category.classesCovered}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold text-[#111827] ${
                          isPink ? 'bg-[#FF8FAB]' : 'bg-[#B8A1FF]'
                        }`}
                      >
                        {category.mediums.length > 1 ? 'Eng & Hin' : category.mediums[0]}
                      </span>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white shadow-2xs transition-colors group-hover:bg-[#FF8FAB] group-hover:text-[#111827]">
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
