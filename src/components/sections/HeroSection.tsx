import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, PlayCircle, Sparkles, Star, Wand2, Award } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';
import { scrollToSectionAndOpen } from '../../utils/sectionNavigation';
import { CuteKidsGenieIcon, SparkleStar } from '../ui/KidsAccents';

const HERO_STATIC_BOOKS = [
  {
    category: CATALOGUE_CATEGORIES[0], // Nursery
    jacketBg: 'bg-[#FFD93D]',
    borderClass: 'border-[#111827]',
    pillBg: 'bg-[#111827] text-white',
    badgeText: 'Nursery',
  },
  {
    category: CATALOGUE_CATEGORIES[2], // Primary Classes
    jacketBg: 'bg-[#4D96FF]',
    borderClass: 'border-[#111827]',
    pillBg: 'bg-[#FFD93D] text-[#111827]',
    badgeText: 'Class 1–5',
    titleColor: 'text-white',
  },
  {
    category: CATALOGUE_CATEGORIES[1], // Kindergarten
    jacketBg: 'bg-[#FFD93D]',
    borderClass: 'border-[#4D96FF]',
    pillBg: 'bg-[#4D96FF] text-white',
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
      className="hero-canvas relative flex min-h-[580px] items-center overflow-hidden border-b border-[#E5E7EB] bg-white pt-24 pb-14 sm:min-h-[620px] sm:pt-28 sm:pb-16 md:min-h-[590px] md:py-24 lg:min-h-[630px] lg:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Hero Column — Combo 1: Sunshine Yellow (#FFD93D) + Sky Blue (#4D96FF) + Dark Ink */}
          <div className="text-center md:col-span-6 md:text-left lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#4D96FF] bg-[#FFD93D] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#111827] shadow-xs sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#111827]" aria-hidden="true" />
              <span>Established {BUSINESS_CONFIG.establishedYear}</span>
            </div>

            <h1 className="mt-4 font-display text-[2.25rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              <span className="block text-[#111827]">Empowering</span>
              <span className="block text-[#4D96FF]">Young Learners</span>
              <span className="block text-[#111827]">Through Books.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm font-semibold leading-relaxed text-[#374151] sm:text-base md:mx-0 lg:text-[17px]">
              A trusted name in children&apos;s educational books, activity series and innovative
              learning solutions for holistic growth from Nursery to Class 8.
            </p>

            {/* Primary Sky Blue & Sunshine Yellow Solid Pills */}
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('publications')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#111827] bg-[#4D96FF] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3A84EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D96FF] sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Our Books</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                to="/gallery"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#111827] bg-[#FFD93D] px-6 py-3 text-sm font-extrabold text-[#111827] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#F5CB1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD93D] sm:w-auto"
              >
                <PlayCircle className="h-4 w-4 text-[#111827]" aria-hidden="true" />
                <span>Watch Our Story</span>
              </Link>
            </div>

            {/* 3 Mini Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-[#E5E7EB] pt-5 md:justify-start sm:gap-6">
              <div className="flex items-center gap-2 text-left">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#FFD93D] text-[#111827]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold leading-tight text-[#111827]">
                  Quality
                  <br />
                  Content
                </span>
              </div>

              <div className="flex items-center gap-2 text-left">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#4D96FF] text-white">
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold leading-tight text-[#111827]">
                  Child Friendly
                  <br />
                  Design
                </span>
              </div>

              <div className="flex items-center gap-2 text-left">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#4D96FF] bg-[#FFD93D] text-[#111827]">
                  <Award className="h-4 w-4" aria-hidden="true" />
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
                className="group relative flex items-center gap-3.5 rounded-3xl border-2 border-[#4D96FF] bg-white px-4 py-3 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111827] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D96FF]"
              >
                <SparkleStar className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 text-[#FFD93D]" />
                <CuteKidsGenieIcon className="h-12 w-12 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#4D96FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        <Wand2 className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>AI Genie</span>
                      </span>
                      <span className="rounded-full bg-[#FFD93D] px-2 py-0.5 text-[10px] font-extrabold text-[#111827]">
                        Kids Study Buddy
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#111827] bg-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold text-white transition-colors group-hover:bg-[#4D96FF]">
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
              <div className="pointer-events-none grid select-none grid-cols-3 items-stretch gap-2.5 sm:gap-3.5">
                {HERO_STATIC_BOOKS.map((item) => (
                  <div
                    key={item.category.slug}
                    className={`flex flex-col rounded-2xl border-2 p-2 shadow-md sm:rounded-3xl sm:p-2.5 ${item.jacketBg} ${item.borderClass}`}
                  >
                    <span
                      className={`block truncate px-0.5 text-center font-display text-[10px] font-bold sm:text-xs ${
                        item.titleColor ?? 'text-[#111827]'
                      }`}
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
