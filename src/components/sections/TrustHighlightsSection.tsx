import { Award, BookOpen, Globe2, Languages, Layers } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

/* Combo 2 complementary badges on Pure White */
const BRAND_HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Established in 2009',
    subtitle: 'Trusted Educational Legacy',
    cardClass: 'border-[#FF8FAB] bg-white hover:border-[#111827]',
    iconClass: 'bg-[#FF8FAB] text-[#111827]',
  },
  {
    icon: BookOpen,
    title: 'Nursery to Class 8',
    subtitle: 'Complete Academic Range',
    cardClass: 'border-[#B8A1FF] bg-white hover:border-[#111827]',
    iconClass: 'bg-[#B8A1FF] text-[#111827]',
  },
  {
    icon: Languages,
    title: 'English & Hindi Medium',
    subtitle: 'Bilingual Curriculum Reach',
    cardClass: 'border-[#FF8FAB] bg-white hover:border-[#111827]',
    iconClass: 'bg-[#FF8FAB] text-[#111827]',
  },
  {
    icon: Globe2,
    title: 'Pan-India Distribution',
    subtitle: 'Serving Schools & Booksellers',
    cardClass: 'border-[#B8A1FF] bg-white hover:border-[#111827]',
    iconClass: 'bg-[#B8A1FF] text-[#111827]',
  },
  {
    icon: Layers,
    title: 'Complete School Solution',
    subtitle: 'Books + Digital + AI Ecosystem',
    cardClass: 'border-[#FF8FAB] bg-white hover:border-[#111827]',
    iconClass: 'bg-[#111827] text-white',
  },
];

export function TrustHighlightsSection() {
  return (
    <section
      aria-label="Brand Highlights"
      className="relative z-20 border-b border-[#E5E7EB] bg-white py-5 text-[#111827] sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
