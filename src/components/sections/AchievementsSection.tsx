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

const CARD_PALETTES = [
  { border: 'border-[#DDD6FE]', icon: 'bg-[#F5F0FF] text-[#6D28D9]', num: 'text-[#7C3AED]/45' },
  { border: 'border-[#FBCFE8]', icon: 'bg-[#FDF2F8] text-[#BE185D]', num: 'text-[#EC4899]/45' },
  { border: 'border-[#C4B5FD]', icon: 'bg-[#EFE7FF] text-[#5B21B6]', num: 'text-[#6D28D9]/45' },
  { border: 'border-[#DDD6FE]', icon: 'bg-[#FAF7FF] text-[#4C1D95]', num: 'text-[#8B5CF6]/45' },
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
          ? 'bg-gradient-to-b from-[#F5F0FF] via-[#FAF7FF] to-white py-10 sm:py-16 lg:py-20'
          : 'bg-gradient-to-b from-[#F5F0FF] via-[#FAF7FF] to-white py-10 sm:py-14 lg:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Our Achievements"
            accent="purple"
            title={
              <>
                Our Commitment to <span className="text-[#7C3AED]">Excellence</span>
              </>
            }
            subtitle="Every publication and partnership reflects years of academic integrity, thoughtful design, and dependable service."
          />
        </Reveal>

        <MobileDropdown
          sectionId="achievements"
          to="/achievements"
          standalone={standalone}
          label="All Achievements"
          sublabel="View all 9 commitment & excellence milestones"
          badge={`${ACHIEVEMENTS.length} Milestones`}
          icon={<Award className="h-5 w-5" aria-hidden="true" />}
          variant="purple"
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
                    <h3 className="mt-4 font-display text-xl font-bold text-[#1E1B4B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B527A]">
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
