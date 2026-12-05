import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';

export function HomeDiscoveryStrips() {
  return (
    <section
      id="publications"
      aria-labelledby="featured-series-heading"
      className="relative z-20 scroll-mt-20 border-y border-[#DDD6FE] bg-gradient-to-r from-[#F5F0FF] via-white to-[#EFE7FF] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          {/* Left Intro & View All Pill */}
          <div className="shrink-0 lg:w-56">
            <div className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-2xs">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2
                id="featured-series-heading"
                className="font-display text-xl font-bold text-[#1E1B4B]"
              >
                Featured Series
              </h2>
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#5B527A]">
              Most loved school books and recommended series for young learners.
            </p>
            <Link
              to="/publications"
              className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] shadow-2xs transition-all hover:border-[#7C3AED] hover:bg-[#F5F0FF]"
            >
              <span>View All Books</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Cards Strip */}
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {CATALOGUE_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/publications/${category.slug}`}
                className="group flex items-center gap-3 rounded-2xl border-2 border-[#E5DCFF] bg-white p-2.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED] hover:shadow-md xl:flex-col xl:items-stretch"
              >
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#EFE7FF] bg-[#FAF7FF] xl:h-28 xl:w-full">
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
                    <h3 className="truncate font-display text-sm font-bold text-[#1E1B4B]">
                      {category.title}
                    </h3>
                    <p className="truncate text-[11px] font-bold text-[#7C3AED]">
                      {category.classesCovered}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F5F0FF] px-2 py-0.5 text-[10px] font-extrabold text-[#5B21B6]">
                      {category.mediums.length > 1 ? 'Eng & Hin' : category.mediums[0]}
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-2xs transition-colors group-hover:bg-[#5B21B6]">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
