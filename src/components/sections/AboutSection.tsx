import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  Sparkles,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import {
  KidsBookStackIcon,
  KidsOpenBookBadge,
  PlayfulCloud,
  SparkleStar,
} from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white py-10 sm:py-14 lg:py-16"
    >
      <PlayfulCloud className="kids-float pointer-events-none absolute -top-3 right-8 hidden h-16 w-28 text-[#E5E7EB] md:block" />
      <SparkleStar className="kids-float-delayed pointer-events-none absolute bottom-10 left-8 hidden h-7 w-7 text-[#FF914D] lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Combo 3: Orange (#FF914D) + Turquoise (#40C9C6) — Energetic designs */}
        {!standalone && (
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#40C9C6] bg-[#FF914D] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#111827]">
              <span className="h-2 w-2 rounded-full bg-[#111827]" aria-hidden="true" />
              <span>About Kwality Publications</span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight text-[#111827] sm:text-4xl">
              Education That <span className="text-[#FF914D]">Builds</span>{' '}
              <span className="text-[#0F9D9A]">Tomorrow.</span>
            </h2>
            <p className="mt-1.5 font-display text-base font-bold text-[#374151] sm:text-lg">
              A Trusted Name in Educational Publishing Since 2009.
            </p>
          </div>
        )}

        <MobileDropdown
          sectionId="about"
          to="/about"
          standalone={standalone}
          label="Read About Us"
          sublabel="Our mission, NEP 2020 alignment & story"
          badge="Since 2009"
          icon={<BookOpenCheck className="h-5 w-5" aria-hidden="true" />}
          variant="combo3"
        >
          <div className="mt-6 grid grid-cols-1 items-start gap-8 md:mt-0 lg:grid-cols-12 lg:gap-10">
            {/* Card-Based Editorial Copy Column */}
            <Reveal className="lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#5B21B6] shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-[#7C3AED]" aria-hidden="true" />
                  <span>About Kwality Publications</span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-[2.7rem]">
                  Education That <span className="text-[#7C3AED]">Builds Tomorrow.</span>
                </h2>

                <p className="mt-2 font-display text-lg font-bold text-[#BE185D] sm:text-xl">
                  A Trusted Name in Educational Publishing.
                </p>
              </div>

              {/* Organized Story Cards */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <KidsOpenBookBadge className="h-8 w-8 shrink-0" />
                    <h3 className="font-display text-base font-bold text-[#1E1B4B]">
                      Trusted School Publishing
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5B527A]">
                    Kwality Publications is a trusted name in school educational publishing,
                    dedicated to shaping young minds through quality education, innovative learning
                    solutions and meaningful academic content.
                  </p>
                </div>

                <div className="rounded-3xl border-2 border-[#C4B5FD] bg-[#FAF7FF] p-5 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <KidsBookStackIcon className="h-8 w-8 shrink-0" />
                    <h3 className="font-display text-base font-bold text-[#4C1D95]">
                      Nursery to Class 8
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5B527A]">
                    We specialise in publishing a comprehensive range of educational books from
                    Nursery to Class 8 in both English and Hindi medium.
                  </p>
                </div>

                <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-xs sm:col-span-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFE7FF] text-[#6D28D9]">
                      <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-bold text-[#4C1D95]">
                      NEP 2020 &amp; NCF 2023 Future-Ready Pedagogy
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5B527A]">
                    Our publications combine strong academic foundations with engaging
                    illustrations, activity-based learning and advanced digital resources. With a
                    commitment to the principles of NEP 2020 and NCF 2023, we strive to make
                    learning interactive, enjoyable and future-ready.
                  </p>
                </div>

                <div className="rounded-3xl border-2 border-[#FBCFE8] bg-[#FDF2F8] p-5 shadow-xs sm:col-span-2">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#BE185D]">
                      <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-bold leading-relaxed text-[#4C1D95]">
                      At Kwality Publications, we believe that education is not merely about
                      acquiring knowledge but about nurturing curiosity, creativity, confidence and
                      lifelong learning.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#5B21B6]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#7C3AED]" />
                  <span>NEP 2020 &amp; NCF 2023 Aligned</span>
                </div>
              </div>
            </Reveal>

            {/* Playful Storybook Visual Card Column */}
            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="relative rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-md sm:p-8">
                {/* Established 2009 Badge */}
                <div className="mb-6 flex items-center justify-between gap-4 border-b-2 border-dashed border-[#DDD6FE] pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0D0709] p-1.5 ring-2 ring-[#8B5CF6] shadow-xs">
                      <img
                        src={BUSINESS_CONFIG.assets.logo}
                        alt="Kwality Publications Crest"
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#7C3AED]">
                        Established Since
                      </p>
                      <p className="font-display text-2xl font-bold text-[#1E1B4B]">
                        {BUSINESS_CONFIG.establishedYear}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#C4B5FD] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-extrabold text-[#5B21B6]">
                    Nursery – Class 8
                  </span>
                </div>

                {/* Kids Book & Digital Feature Cards */}
                <div className="space-y-3.5">
                  <div className="rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#BE185D]">
                        <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#1E1B4B]">
                          Print Excellence &amp; Illustrations
                        </h3>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-[#5B527A]">
                          Age-appropriate pedagogy paired with engaging illustrations and
                          activity-based exercises across English &amp; Hindi medium.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F0FF] p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9]">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#4C1D95]">
                          Future-Ready Digital Learning
                        </h3>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-[#5B527A]">
                          Integrated Video Lectures, E-Books, AI Genie Chatbot, Test Paper
                          Generator, Worksheets, and Teacher’s Manuals.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#C4B5FD] bg-gradient-to-r from-[#EFE7FF] to-[#F5F0FF] p-4 text-[#4C1D95]">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#1E1B4B]">
                          {BUSINESS_CONFIG.secondaryPositioning}
                        </h3>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-[#5B527A]">
                          Supporting learners, educators, schools, and distribution partners across
                          India.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </MobileDropdown>
      </div>
    </section>
  );
}
