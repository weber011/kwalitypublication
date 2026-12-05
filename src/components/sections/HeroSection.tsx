import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, PlayCircle, Sparkles, Star, Wand2, Award } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';
import { scrollToSectionAndOpen } from '../../utils/sectionNavigation';
import { CuteKidsGenieIcon, SparkleStar } from '../ui/KidsAccents';

const HERO_STATIC_BOOKS = [
  {
    category: CATALOGUE_CATEGORIES[0], // Nursery
    jacketBg: 'bg-gradient-to-b from-[#FAF7FF] to-[#DDD6FE]',
    borderClass: 'border-[#A78BFA]',
    pillBg: 'bg-[#7C3AED] text-white',
    badgeText: 'Nursery',
  },
  {
    category: CATALOGUE_CATEGORIES[2], // Primary Classes
    jacketBg: 'bg-gradient-to-b from-white to-[#EDE9FE]',
    borderClass: 'border-[#8B5CF6]',
    pillBg: 'bg-[#4C1D95] text-white',
    badgeText: 'Class 1–5',
  },
  {
    category: CATALOGUE_CATEGORIES[1], // Kindergarten
    jacketBg: 'bg-gradient-to-b from-[#FDF2F8] to-[#FCE7F3]',
    borderClass: 'border-[#F472B6]',
    pillBg: 'bg-[#DB2777] text-white',
    badgeText: 'LKG & UKG',
  },
];

export function HeroSection() {
  const scrollToSection = (id: string) => {
    scrollToSectionAndOpen(id);
  };

  return (
    <section
      id="hero"
      className="hero-canvas relative flex min-h-[730px] items-center overflow-hidden pt-28 pb-56 sm:min-h-[760px] sm:pt-32 sm:pb-64 md:min-h-[640px] md:py-24 lg:min-h-[680px] lg:py-28"
    >
      {/* Crisp white-violet center legibility scrim preserving illustrated corners cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.82)_0%,rgba(245,240,255,0.34)_54%,transparent_82%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Hero Column */}
          <div className="text-center md:col-span-6 md:pb-16 md:text-left lg:col-span-6 lg:pb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C4B5FD] bg-[#F5F0FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#5B21B6] shadow-2xs sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" aria-hidden="true" />
              <span>Established {BUSINESS_CONFIG.establishedYear}</span>
            </div>

            <h1 className="mt-4 font-display text-[2.25rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              <span className="block text-[#1E1B4B]">Empowering</span>
              <span className="block bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#EC4899] bg-clip-text text-transparent">
                Young Learners
              </span>
              <span className="block text-[#1E1B4B]">Through Books.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm font-semibold leading-relaxed text-[#4C446B] sm:text-base md:mx-0 lg:text-[17px]">
              A trusted name in children&apos;s educational books, activity series and innovative
              learning solutions for holistic growth from Nursery to Class 8.
            </p>

            {/* Primary Violet & White Outline CTA Pills */}
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('publications')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6D28D9] px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-[#7C3AED]/25 transition-all hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Our Books</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                to="/gallery"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white/95 px-6 py-3 text-sm font-extrabold text-[#4C1D95] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#F5F0FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:w-auto"
              >
                <PlayCircle className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
                <span>Watch Our Story</span>
              </Link>
            </div>

            {/* 3 Mini Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-[#7C3AED]/15 pt-5 md:justify-start sm:gap-6">
              <div className="flex items-center gap-2 text-left">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F0FF] text-[#6D28D9] shadow-2xs">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-tight text-[#1E1B4B]">
                  Quality
                  <br />
                  Content
                </span>
              </div>

              <div className="flex items-center gap-2 text-left">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDF2F8] text-[#DB2777] shadow-2xs">
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-tight text-[#1E1B4B]">
                  Child Friendly
                  <br />
                  Design
                </span>
              </div>

              <div className="flex items-center gap-2 text-left">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] shadow-2xs">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-tight text-[#1E1B4B]">
                  Holistic
                  <br />
                  Learning
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Column — Clickable AI Genie Details Card + Static Non-Clickable Books Showcase */}
          <div className="relative md:col-span-6 md:pt-8 md:pr-8 md:pb-20 lg:col-span-6 lg:pt-10 lg:pr-14 lg:pb-24">
            <div className="mx-auto flex w-full max-w-[430px] flex-col gap-3.5 sm:gap-4 md:ml-auto md:mr-2">
              {/* Clickable Cute Kiddish AI Genie Showcase -> /digital-learning/ai-genie */}
              <Link
                to="/digital-learning/ai-genie"
                className="group relative flex items-center gap-3.5 rounded-3xl border-2 border-[#C4B5FD] bg-gradient-to-r from-[#F5F0FF] via-white to-[#FDF2F8] px-4 py-3 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                <SparkleStar className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 text-[#EC4899]" />
                <CuteKidsGenieIcon className="h-12 w-12 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        <Wand2 className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>AI Genie</span>
                      </span>
                      <span className="rounded-full bg-[#EFE7FF] px-2 py-0.5 text-[10px] font-extrabold text-[#4C1D95]">
                        Kids Study Buddy
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#DDD6FE] bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#6D28D9] shadow-2xs transition-colors group-hover:bg-[#7C3AED] group-hover:text-white">
                      <span>Details</span>
                      <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold leading-tight text-[#1E1B4B] sm:text-base">
                    Hi Kids! Ask AI Genie Anything ✨
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#5B527A]">
                    Tap to see what AI Genie &amp; Kwality Publications do →
                  </p>
                </div>
              </Link>

              {/* 3 Static Evenly Spaced Book Jacket Showcase Cards (Non-Clickable) */}
              <div className="pointer-events-none grid select-none grid-cols-3 items-stretch gap-2.5 sm:gap-3.5">
                {HERO_STATIC_BOOKS.map((item) => (
                  <div
                    key={item.category.slug}
                    className={`flex flex-col rounded-2xl border-2 p-2 shadow-md sm:rounded-3xl sm:p-2.5 ${item.jacketBg} ${item.borderClass}`}
                  >
                    <span className="block truncate px-0.5 text-center font-display text-[10px] font-bold text-[#1E1B4B] sm:text-xs">
                      {item.category.title.replace(' / Pre-Primary', '')}
                    </span>

                    <div className="mt-1.5 aspect-[3/4] overflow-hidden rounded-xl border border-white/90 bg-white shadow-inner">
                      <img
                        src={item.category.coverImage}
                        alt={`${item.category.title} book cover showcase`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <span
                      className={`mx-auto mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide shadow-2xs sm:text-[11px] ${item.pillBg}`}
                    >
                      {item.badgeText}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
