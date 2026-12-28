import { Award, BookOpen, Globe2, Languages, Layers } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

/* Section 2 matching cards: Why Kwality (Merged Our Commitment & Core Pillars) */
const BRAND_HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Trusted Legacy (2009)',
    subtitle: '16+ Years of Academic Integrity',
    cardClass: 'border-[#BE185D] bg-white hover:border-[#EC4899] hover:shadow-[0_0_22px_rgba(236,72,153,0.42)]',
    iconClass: 'fluoro-spark bg-[#BE185D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
  },
  {
    icon: BookOpen,
    title: 'Nursery to Class 8',
    subtitle: 'NEP 2020 & NCF 2023 Aligned',
    cardClass: 'border-[#1E3A8A] bg-white hover:border-[#3B82F6] hover:shadow-[0_0_22px_rgba(59,130,246,0.42)]',
    iconClass: 'fluoro-spark bg-[#1E3A8A] text-white shadow-[0_0_14px_rgba(59,130,246,0.45)]',
  },
  {
    icon: Languages,
    title: 'English & Hindi Medium',
    subtitle: 'Bilingual Curriculum Reach',
    cardClass: 'border-[#BE185D] bg-white hover:border-[#EC4899] hover:shadow-[0_0_22px_rgba(236,72,153,0.42)]',
    iconClass: 'fluoro-spark bg-[#BE185D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
  },
  {
    icon: Globe2,
    title: 'Pan-India Distribution',
    subtitle: 'Reliable Supply & Support',
    cardClass: 'border-[#1E3A8A] bg-white hover:border-[#3B82F6] hover:shadow-[0_0_22px_rgba(59,130,246,0.42)]',
    iconClass: 'fluoro-spark bg-[#1E3A8A] text-white shadow-[0_0_14px_rgba(59,130,246,0.45)]',
  },
  {
    icon: Layers,
    title: 'Complete School Solution',
    subtitle: 'Print Books + Digital + AI Genie',
    cardClass: 'border-[#BE185D] bg-white hover:border-[#EC4899] hover:shadow-[0_0_22px_rgba(236,72,153,0.42)]',
    iconClass: 'fluoro-spark bg-[#9D174D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
  },
];

export function TrustHighlightsSection() {
  return (
    <section
      aria-label="Why Kwality Publications"
      className="relative z-20 border-b border-[#E5E7EB] bg-white py-6 text-[#111827] sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 text-center sm:mb-5">
          <span className="inline-block rounded-full border border-[#BE185D]/40 bg-[#FDF2F8] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#BE185D]">
            Why Kwality
          </span>
          <h2 className="mt-1.5 font-display text-xl font-bold text-[#111827] sm:text-2xl">
            Our Commitment to <span className="text-[#BE185D]">Quality</span> &amp;{' '}
            <span className="text-[#1E3A8A]">Schools</span>
          </h2>
        </div>
        <Reveal>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-5 lg:gap-5">
            {BRAND_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-2.5 rounded-2xl border-2 px-3 py-2.5 shadow-2xs transition-all hover:-translate-y-0.5 sm:gap-3.5 sm:px-4 sm:py-3.5 ${item.cardClass} ${
                    idx === BRAND_HIGHLIGHTS.length - 1 ? 'col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-2xs sm:h-11 sm:w-11 ${item.iconClass}`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold leading-snug text-[#111827] sm:text-base">
                      {item.title}
                    </p>
                    <p className="text-[11px] font-semibold text-[#374151] sm:text-xs">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
