import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MessageCircle, Sparkles, Info } from 'lucide-react';
import {
  BOOK_PRODUCTS,
  CATALOGUE_CATEGORIES,
  CATALOGUE_FILTERS,
  type CatalogueFilterKey,
} from '../../data/catalogue';
import { buildBookEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { KidsBookStackIcon, KidsOpenBookBadge } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const CATEGORY_THEMES: Record<
  string,
  { badge: string; border: string; tagBg: string; mediumBg: string }
> = {
  nursery: {
    badge: 'border-2 border-[#FF5484]/70 bg-[#FFE6EE] text-[#B81D4D]',
    border: 'border-[#FF5484]/55 hover:border-[#FF5484]',
    tagBg: 'bg-[#FFE6EE] text-[#B81D4D] hover:bg-[#D4F4FF]',
    mediumBg: 'bg-[#FFE6EE] text-[#B81D4D] border-[#FF5484]/45',
  },
  'kindergarten-pre-primary': {
    badge: 'border-2 border-[#FF8B3D]/70 bg-[#FFF0E3] text-[#A84700]',
    border: 'border-[#FF8B3D]/55 hover:border-[#FF8B3D]',
    tagBg: 'bg-[#FFF0E3] text-[#A84700] hover:bg-[#E8FFE0]',
    mediumBg: 'bg-[#FFF0E3] text-[#A84700] border-[#FF8B3D]/45',
  },
  'primary-classes': {
    badge: 'border-2 border-[#29C7FF]/75 bg-[#E4F8FF] text-[#006FA6]',
    border: 'border-[#29C7FF]/60 hover:border-[#29C7FF]',
    tagBg: 'bg-[#E4F8FF] text-[#006FA6] hover:bg-[#E8FFE0]',
    mediumBg: 'bg-[#E4F8FF] text-[#006FA6] border-[#29C7FF]/50',
  },
  'middle-school': {
    badge: 'border-2 border-[#5CE62E]/75 bg-[#E8FFE0] text-[#15752A]',
    border: 'border-[#5CE62E]/65 hover:border-[#5CE62E]',
    tagBg: 'bg-[#E8FFE0] text-[#15752A] hover:bg-[#D4F4FF]',
    mediumBg: 'bg-[#E8FFE0] text-[#15752A] border-[#5CE62E]/55',
  },
  'english-medium': {
    badge: 'border-2 border-[#9B5CFF]/70 bg-[#F2E8FF] text-[#5220B8]',
    border: 'border-[#9B5CFF]/55 hover:border-[#9B5CFF]',
    tagBg: 'bg-[#F2E8FF] text-[#5220B8] hover:bg-[#D4F4FF]',
    mediumBg: 'bg-[#F2E8FF] text-[#5220B8] border-[#9B5CFF]/45',
  },
  'hindi-medium': {
    badge: 'border-2 border-[#1CD4A7]/70 bg-[#E2FFF7] text-[#0A6E59]',
    border: 'border-[#1CD4A7]/60 hover:border-[#1CD4A7]',
    tagBg: 'bg-[#E2FFF7] text-[#0A6E59] hover:bg-[#E8FFE0]',
    mediumBg: 'bg-[#E2FFF7] text-[#0A6E59] border-[#1CD4A7]/50',
  },
};

export function PublicationsSection() {
  const [activeFilter, setActiveFilter] = useState<CatalogueFilterKey>('all');

  const filteredCategories = CATALOGUE_CATEGORIES.filter((cat) =>
    cat.filterTags.includes(activeFilter)
  );

  return (
    <section
      id="publications"
      className="bg-gradient-to-b from-[#E4F8FF] via-[#EEFFEA] to-[#F7FFF6] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Book Catalogue"
            accent="sky"
            title={
              <>
                Explore Our <span className="text-[#0088C7]">Publications</span>
              </>
            }
            subtitle="Thoughtfully designed educational resources for every stage of early learning and school education."
          />
        </Reveal>

        <MobileDropdown
          sectionId="publications"
          label="All Categories"
          sublabel="Nursery to Class 8 • English & Hindi Medium"
          badge={`${CATALOGUE_CATEGORIES.length} Categories`}
          icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
          variant="sky"
        >
          {/* Category & Medium Filter Bar */}
          <Reveal delayMs={80}>
            <div
              role="tablist"
              aria-label="Filter publications by stage or medium"
              className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
            >
              {CATALOGUE_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                      isSelected
                        ? 'border-2 border-[#5CE62E] bg-[#DCFFD0] text-[#15752A] shadow-2xs'
                        : 'border-2 border-[#29C7FF]/60 bg-white text-[#006FA6] hover:bg-[#E4F8FF]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Individual Books Grid (renders automatically if verified book assets are added) */}
          {BOOK_PRODUCTS.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BOOK_PRODUCTS.map((book) => (
                <article key={book.slug} className="editorial-card flex flex-col rounded-3xl p-5">
                  <Link
                    to={`/publications/${book.slug}`}
                    className="block overflow-hidden rounded-2xl bg-[#E4F8FF]/50 p-3"
                  >
                    <img
                      src={book.coverImage}
                      alt={`${book.title} cover`}
                      className="h-60 w-full object-contain transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                  <div className="mt-4 flex-1">
                    <span className="inline-block rounded-full bg-[#E4F8FF] px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-[#006FA6]">
                      {book.classGrade} • {book.medium}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#11643B]">
                      {book.title}
                    </h3>
                    {book.description && (
                      <p className="mt-2 text-sm text-[#4E5E58]">{book.description}</p>
                    )}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      to={`/publications/${book.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#29C7FF] bg-[#D4F4FF] px-3.5 py-2.5 text-xs font-extrabold text-[#006FA6] hover:bg-[#BBEBFF]"
                    >
                      <span>View Book Details</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(buildBookEnquiryMessage(book.title, book.medium))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#5CE62E] bg-[#DCFFD0] px-3.5 py-2.5 text-xs font-extrabold text-[#15752A] hover:bg-[#C6FFBA]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Enquire About Books</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Children's Bookstore Category Cards with Kids Book Icons & Cover Artwork */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category, index) => {
              const whatsappHref = buildWhatsAppUrl(
                buildBookEnquiryMessage(category.whatsappSubject, category.mediums.join(' & '))
              );
              const theme = CATEGORY_THEMES[category.slug] ?? CATEGORY_THEMES.nursery;

              return (
                <Reveal key={category.slug} delayMs={index * 60}>
                  <article
                    className={`editorial-card flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-white ${theme.border}`}
                  >
                    {/* Illustrated Category Cover Artwork */}
                    <Link
                      to={`/publications/${category.slug}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#ECFFE8]"
                    >
                      <img
                        src={category.coverImage}
                        alt={`${category.title} — ${category.classesCovered}`}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          category.slug === 'middle-school' ? 'object-top' : 'object-center'
                        }`}
                        loading="lazy"
                      />
                      <span
                        className={`absolute left-3.5 top-3.5 inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${theme.badge}`}
                      >
                        {category.classesCovered}
                      </span>
                      <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm">
                        <KidsOpenBookBadge className="h-6 w-6" />
                      </span>
                    </Link>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/publications/${category.slug}`}
                            className="font-display text-2xl font-extrabold text-[#11643B] transition-colors hover:text-[#0088C7]"
                          >
                            {category.title}
                          </Link>
                          <p className="mt-0.5 text-xs font-extrabold text-[#0088C7]">
                            {category.stageLabel}
                          </p>
                        </div>
                        <KidsBookStackIcon className="h-8 w-8 shrink-0" />
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {category.mediums.map((med) => (
                          <span
                            key={med}
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${theme.mediumBg}`}
                          >
                            {med}
                          </span>
                        ))}
                      </div>

                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#222B28]">
                        {category.shortDescription}
                      </p>

                      <div className="mt-4 border-t-2 border-dashed border-[#5CE62E]/35 pt-4">
                        <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#4E5E58]">
                          <Sparkles className="h-3.5 w-3.5 text-[#5CE62E]" aria-hidden="true" />
                          <span>Included Digital &amp; Educator Support</span>
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {category.supportingResources.slice(0, 4).map((res) => (
                            <Link
                              key={res.slug}
                              to={`/digital-learning/${res.slug}`}
                              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${theme.tagBg}`}
                            >
                              {res.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row">
                        <Link
                          to={`/publications/${category.slug}`}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#29C7FF]/70 bg-[#D4F4FF] px-3.5 py-2.5 text-xs font-extrabold text-[#006FA6] transition-colors hover:bg-[#BBEBFF]"
                        >
                          <span>View Book Details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#5CE62E] bg-[#DCFFD0] px-3.5 py-2.5 text-xs font-extrabold text-[#15752A] transition-colors hover:bg-[#C6FFBA]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#15752A]" aria-hidden="true" />
                          <span>Enquire About Books</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Authentic Catalogue Note */}
          <Reveal delayMs={120}>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-[#5CE62E]/70 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E8FFE0] text-[#15752A]">
                  <Info className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-[#11643B]">
                    Request Complete Title List &amp; Specimen Copies
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#4E5E58]">
                    Subject-wise title lists, academic samples, and institutional pricing are shared
                    directly with schools, booksellers, and distributors upon enquiry.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/publications"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#29C7FF]/70 bg-[#D4F4FF] px-4 py-2.5 text-xs font-extrabold text-[#006FA6] transition-colors hover:bg-[#BBEBFF]"
                >
                  <span>Full Catalogue Overview</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    buildBookEnquiryMessage('Complete School Book Catalogue (Nursery to Class 8)')
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#5CE62E] bg-[#DCFFD0] px-4 py-2.5 text-xs font-extrabold text-[#15752A] transition-colors hover:bg-[#C6FFBA]"
                >
                  <MessageCircle className="h-4 w-4 text-[#15752A]" />
                  <span>Enquire About Books</span>
                </a>
              </div>
            </div>
          </Reveal>
        </MobileDropdown>
      </div>
    </section>
  );
}
