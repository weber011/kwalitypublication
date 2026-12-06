import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, PlayCircle, Sparkles, Star, Wand2, Award } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';
import { scrollToSectionAndOpen } from '../../utils/sectionNavigation';
import { CuteKidsGenieIcon, SparkleStar } from '../ui/KidsAccents';

const HERO_STATIC_BOOKS = [
  {
    category: CATALOGUE_CATEGORIES[0], // Nursery
    jacketBg: 'bg-[#B91C1C]',
    borderClass: 'border-[#991B1B]',
    pillBg: 'bg-white text-[#B91C1C]',
    badgeText: 'Nursery',
    titleColor: 'text-white',
  },
  {
    category: CATALOGUE_CATEGORIES[2], // Primary Classes
    jacketBg: 'bg-[#DC2626]',
    borderClass: 'border-[#B91C1C]',
    pillBg: 'bg-[#D97706] text-white',
    badgeText: 'Class 1–5',
    titleColor: 'text-white',
  },
  {
    category: CATALOGUE_CATEGORIES[1], // Kindergarten
    jacketBg: 'bg-[#991B1B]',
    borderClass: 'border-[#7F1D1D]',
    pillBg: 'bg-white text-[#991B1B]',
    badgeText: 'LKG & UKG',
    titleColor: 'text-white',
  },
];

export function HeroSection() {
  const scrollToSection = (id: string) => {
    scrollToSectionAndOpen(id);
  };

  return (
    <section
      id="hero"
      className="hero-canvas relative flex min-h-[580px] items-center overflow-hidden border-b border-[#E5E7EB] bg-white pt-24 pb-14 sm:min-h-[620px] sm:pt-28 sm:pb-16 md:min-h-[590px] md:py-24 lg:min-h-[630px] lg:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Hero Column — Section 1: More Crimson Red (#B91C1C / #DC2626) + subtle warm amber touch on Pure White */}
          <div className="text-center md:col-span-6 md:text-left lg:col-span-6">
            <div className="cta-shine inline-flex items-center gap-2 rounded-full border-2 border-[#B91C1C] bg-[#B91C1C] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white shadow-[0_0_16px_rgba(239,68,68,0.45)] sm:text-xs">
              <Sparkles className="fluoro-spark h-3.5 w-3.5 text-[#FDE047]" aria-hidden="true" />
              <span>Established {BUSINESS_CONFIG.establishedYear}</span>
            </div>

            <h1 className="mt-4 font-display text-[2.25rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              <span className="block text-[#111827]">Empowering</span>
              <span className="block text-[#DC2626] drop-shadow-[0_2px_10px_rgba(239,68,68,0.22)]">
                Young Learners
              </span>
              <span className="block text-[#111827]">Through Books.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm font-semibold leading-relaxed text-[#374151] sm:text-base md:mx-0 lg:text-[17px]">
              A trusted name in children&apos;s educational books, activity series and innovative
              learning solutions for holistic growth from Nursery to Class 8.
            </p>

            {/* Primary Glowing Red & Secondary Fluorescent Crimson Pills */}
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('publications')}
                className="cta-shine inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#991B1B] bg-[#DC2626] px-6 py-3 text-sm font-extrabold text-white shadow-[0_0_22px_rgba(239,68,68,0.48)] transition-all hover:bg-[#EF4444] hover:shadow-[0_0_28px_rgba(244,63,94,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Our Books</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                to="/gallery"
                className="cta-shine inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#B91C1C] bg-[#B91C1C] px-6 py-3 text-sm font-extrabold text-white shadow-[0_0_18px_rgba(225,29,72,0.4)] transition-all hover:bg-[#E11D48] hover:shadow-[0_0_26px_rgba(244,63,94,0.62)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] sm:w-auto"
              >
                <PlayCircle className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Watch Our Story</span>
              </Link>
            </div>

            {/* 3 Mini Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-[#E5E7EB] pt-5 md:justify-start sm:gap-6">
              <div className="flex items-center gap-2 text-left">
                <span className="fluoro-spark flex h-9 w-9 items-center justify-center rounded-xl bg-[#B91C1C] text-white shadow-[0_0_14px_rgba(239,68,68,0.42)]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold leading-tight text-[#111827]">
                  Quality
                  <br />
                  Content
                </span>
              </div>

              <div className="flex items-center gap-2 text-left">
                <span className="fluoro-spark flex h-9 w-9 items-center justify-center rounded-xl bg-[#DC2626] text-white shadow-[0_0_14px_rgba(239,68,68,0.45)]">
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold leading-tight text-[#111827]">
                  Child Friendly
                  <br />
                  Design
                </span>
              </div>

              <div className="flex items-center gap-2 text-left">
                <span className="fluoro-spark flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#F59E0B] bg-[#991B1B] text-white shadow-[0_0_14px_rgba(245,158,11,0.45)]">
                  <Award className="h-4 w-4 text-[#FDE047]" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold leading-tight text-[#111827]">
                  Holistic
                  <br />
                  Learning
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Column — Clickable AI Genie Details Card + Static Book Jackets Showcase */}
          <div className="relative md:col-span-6 lg:col-span-6">
            <div className="mx-auto flex w-full max-w-[440px] flex-col gap-3.5 sm:gap-4 md:ml-auto md:mr-0">
              {/* Clickable Cute Kiddish AI Genie Showcase -> /digital-learning/ai-genie */}
              <Link
                to="/digital-learning/ai-genie"
                className="group relative flex items-center gap-3.5 rounded-3xl border-2 border-[#DC2626] bg-white px-4 py-3 shadow-[0_6px_26px_-4px_rgba(239,68,68,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E11D48] hover:shadow-[0_0_28px_rgba(244,63,94,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
              >
                <SparkleStar className="fluoro-spark pointer-events-none absolute -right-2 -top-2 h-5 w-5 text-[#F59E0B]" />
                <CuteKidsGenieIcon className="h-12 w-12 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="cta-shine inline-flex items-center gap-1 rounded-full bg-[#B91C1C] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-[0_0_12px_rgba(239,68,68,0.45)]">
                        <Wand2 className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>AI Genie</span>
                      </span>
                      <span className="rounded-full bg-[#D97706] px-2 py-0.5 text-[10px] font-extrabold text-white">
                        Kids Study Buddy
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold text-white transition-colors group-hover:bg-[#E11D48]">
                      <span>Details</span>
                      <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold leading-tight text-[#111827] sm:text-base">
                    Hi Kids! Ask AI Genie Anything ✨
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#374151]">
                    Tap to see what AI Genie &amp; Kwality Publications do →
                  </p>
                </div>
              </Link>

              {/* 3 Static Evenly Spaced Book Jacket Showcase Cards (Non-Clickable) */}
              <div className="pointer-events-none grid select-none grid-cols-3 items-stretch gap-2 sm:gap-3.5">
                {HERO_STATIC_BOOKS.map((item) => (
                  <div
                    key={item.category.slug}
                    className={`flex min-w-0 flex-col rounded-2xl border-2 p-1.5 shadow-[0_10px_24px_-4px_rgba(220,38,38,0.42)] sm:rounded-3xl sm:p-2.5 ${item.jacketBg} ${item.borderClass}`}
                  >
                    <span
                      className={`block px-0.5 text-center font-display text-[9px] font-bold leading-tight min-[360px]:text-[10px] sm:text-xs ${item.titleColor}`}
                    >
                      {item.category.title.replace(' / Pre-Primary', '')}
                    </span>

                    <div className="mt-1.5 aspect-[3/4] overflow-hidden rounded-xl border-2 border-white bg-white shadow-inner">
                      <img
                        src={item.category.coverImage}
                        alt={`${item.category.title} book cover showcase`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <span
                      className={`mx-auto mt-1.5 inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wide shadow-2xs sm:mt-2 sm:px-2.5 sm:text-[11px] ${item.pillBg}`}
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
