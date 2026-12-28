import {
  CalendarCheck,
  BookCopy,
  Languages,
  Award,
  Cpu,
  Truck,
  Handshake,
  ShieldCheck,
  Layers,
} from 'lucide-react';
import { KidsOpenBookBadge } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

/* Section 5: Pink (#BE185D) + Brown (#78350F) on Pure White */
const CARD_PALETTES = [
  { border: 'border-[#BE185D] hover:border-[#78350F]', icon: 'bg-[#BE185D] text-white', num: 'text-[#BE185D]' },
  { border: 'border-[#78350F] hover:border-[#BE185D]', icon: 'bg-[#78350F] text-white', num: 'text-[#78350F]' },
  { border: 'border-[#9D174D] hover:border-[#92400E]', icon: 'bg-[#9D174D] text-white', num: 'text-[#92400E]' },
];

const ACHIEVEMENTS = [
  {
    icon: CalendarCheck,
    title: 'Since 2009',
    description: 'A remarkable journey of dedication to educational publishing.',
  },
  {
    icon: BookCopy,
    title: 'Comprehensive Academic Portfolio',
    description: 'Educational books covering all major subjects from Nursery to Class 8.',
  },
  {
    icon: Languages,
    title: 'Bilingual Educational Reach',
    description: 'A wide range of publications for English and Hindi medium schools.',
  },
  {
    icon: Award,
    title: 'Curriculum-Focused Content',
    description: 'Publications designed in accordance with modern educational frameworks.',
  },
  {
    icon: Cpu,
    title: 'Digital Learning Innovation',
    description:
      "Integration of AI Genie Chatbot, Video Lectures, E-Books, Test Paper Generator, Language Translator, Worksheets, Teacher's Manuals and Animation.",
  },
  {
    icon: Truck,
    title: 'Pan-India Distribution',
    description:
      'A distribution network serving schools, booksellers, dealers and distributors across India.',
  },
  {
    icon: Handshake,
    title: 'Trusted Business Relationships',
    description:
      'Long-term partnerships built on reliability, transparency and mutual growth.',
  },
  {
    icon: ShieldCheck,
    title: 'Commitment to Quality',
    description:
      'Continuous improvement in academic content, illustrations, book designing, production and customer service.',
  },
  {
    icon: Layers,
    title: 'Complete School Solution',
    description: 'Comprehensive educational resources under one trusted publishing brand.',
  },
];

export function AchievementsSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="achievements"
      className={
        standalone
          ? 'bg-white py-8 sm:py-12 lg:py-16'
          : 'border-y border-[#E2E8F0] bg-white py-6 sm:py-9'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Achievements"
            accent="combo5"
            title={
              <>
                Key <span className="text-[#BE185D]">Milestones</span> &amp;{' '}
                <span className="text-[#78350F]">Reach</span>
              </>
            }
            subtitle={
              standalone
                ? 'Every publication and partnership reflects years of academic integrity, thoughtful design, and dependable service.'
                : '16+ years of educational publishing, Nursery–Class 8 bilingual coverage, and Pan-India school distribution.'
            }
          />
        </Reveal>

        {!standalone && (
          <div className="mx-auto mt-4 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: 'Established', value: 'Since 2009' },
              { label: 'Book Range', value: 'Nursery – Class 8' },
              { label: 'Mediums', value: 'English & Hindi' },
              { label: 'Network', value: 'Pan-India' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-3 py-2.5 text-center"
              >
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#BE185D] sm:text-base">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        )}

        <MobileDropdown
          sectionId="achievements"
          to="/achievements"
          standalone={standalone}
          label="View All Achievements"
          sublabel="Explore all 9 academic & distribution milestones"
          badge={`${ACHIEVEMENTS.length} Milestones`}
          icon={<Award className="h-5 w-5" aria-hidden="true" />}
          variant="combo5"
        >
          <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = item.icon;
              const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
              return (
                <Reveal key={item.title} delayMs={idx * 45}>
                  <article
                    className={`editorial-card flex h-full flex-col rounded-3xl border-2 bg-white p-6 ${palette.border}`}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-2xs ${palette.icon}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-2">
                        <KidsOpenBookBadge className="h-6 w-6 opacity-85" />
                        <span className={`font-display text-lg font-extrabold ${palette.num}`}>
                          0{idx + 1}
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#374151]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </MobileDropdown>
      </div>
    </section>
  );
}
