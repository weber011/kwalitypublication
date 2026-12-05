import { Link } from 'react-router-dom';
import {
  BookOpen,
  Globe,
  Video,
  FileSpreadsheet,
  UserCheck,
  Bot,
  Languages,
  Truck,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { KidsBookStackIcon } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';

const ECOSYSTEM_ITEMS = [
  {
    icon: BookOpen,
    text: 'Nursery से Class 8 तक Complete Book Range',
    iconBg: 'bg-[#F5F0FF] text-[#6D28D9]',
    cardBorder: 'border-[#DDD6FE]',
  },
  {
    icon: Globe,
    text: 'English & Hindi Medium',
    iconBg: 'bg-[#FDF2F8] text-[#BE185D]',
    cardBorder: 'border-[#FBCFE8]',
  },
  {
    icon: Video,
    text: 'Video Lectures & Interactive Flipbooks',
    iconBg: 'bg-[#EFE7FF] text-[#5B21B6]',
    cardBorder: 'border-[#C4B5FD]',
  },
  {
    icon: FileSpreadsheet,
    text: 'Test Paper Generator & Worksheet Creator',
    iconBg: 'bg-[#F5F0FF] text-[#6D28D9]',
    cardBorder: 'border-[#DDD6FE]',
  },
  {
    icon: UserCheck,
    text: "Teacher's Help Book",
    iconBg: 'bg-[#FDF2F8] text-[#BE185D]',
    cardBorder: 'border-[#FBCFE8]',
  },
  {
    icon: Bot,
    text: 'AI Genie Chatbot',
    iconBg: 'bg-[#EFE7FF] text-[#5B21B6]',
    cardBorder: 'border-[#C4B5FD]',
  },
  {
    icon: Languages,
    text: 'Language Translator',
    iconBg: 'bg-[#F5F0FF] text-[#6D28D9]',
    cardBorder: 'border-[#DDD6FE]',
  },
  {
    icon: Truck,
    text: 'Fast Dispatch & Pan-India Support',
    iconBg: 'bg-[#FDF2F8] text-[#BE185D]',
    cardBorder: 'border-[#FBCFE8]',
  },
];

export function CompleteSolutionSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="complete-solution"
      aria-label="One Publisher Complete School Solution"
      className={
        standalone
          ? 'relative overflow-hidden bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] py-10 text-[#1E1B4B] sm:py-16 lg:py-20'
          : 'relative overflow-hidden bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] py-10 text-[#1E1B4B] sm:py-14 lg:py-16'
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#8B5CF6]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#EC4899]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#5B21B6]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Unified Academic Ecosystem</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              One Publisher.{' '}
              <span className="text-[#7C3AED]">Complete School Solution.</span>
            </h2>
          </div>
        </Reveal>

        <MobileDropdown
          sectionId="complete-solution"
          to="/complete-solution"
          standalone={standalone}
          label="Complete School Solution"
          sublabel="View all 8 books, digital & support pillars"
          badge="8 Pillars"
          icon={<Layers className="h-5 w-5" aria-hidden="true" />}
          variant="purple"
        >
          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.text} delayMs={idx * 45}>
                  <div
                    className={`flex h-full items-center gap-3.5 rounded-2xl border-2 bg-white p-4 shadow-2xs transition-all hover:-translate-y-0.5 ${item.cardBorder}`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-bold leading-snug text-[#1E1B4B]">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={120}>
            <div className="mx-auto mt-10 max-w-4xl rounded-3xl border-2 border-[#C4B5FD] bg-white px-6 py-6 text-center shadow-md sm:px-10 sm:py-8">
              <p className="font-display text-xl font-bold leading-relaxed text-[#4C1D95] sm:text-2xl lg:text-[1.7rem]">
                &ldquo;अब सिर्फ books नहीं—Books + Digital + AI का complete learning ecosystem.&rdquo;
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/publications"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-6 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Publications</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/dealership"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-6 py-2.5 text-sm font-extrabold text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:bg-[#EFE7FF]"
                >
                  <span>Partner as a Dealer</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </MobileDropdown>
      </div>
    </section>
  );
}
