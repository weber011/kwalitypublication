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

/* Combo 7: Dark Teal (#0F766E) + Crimson Red (#B91C1C) on Pure White */
const ECOSYSTEM_ITEMS = [
  {
    icon: BookOpen,
    text: 'Nursery से Class 8 तक Complete Book Range',
    iconBg: 'bg-[#B91C1C] text-white',
    cardBorder: 'border-[#B91C1C]',
  },
  {
    icon: Globe,
    text: 'English & Hindi Medium',
    iconBg: 'bg-[#0F766E] text-white',
    cardBorder: 'border-[#0F766E]',
  },
  {
    icon: Video,
    text: 'Video Lectures & Interactive Flipbooks',
    iconBg: 'bg-[#0F766E] text-white',
    cardBorder: 'border-[#0F766E]',
  },
  {
    icon: FileSpreadsheet,
    text: 'Test Paper Generator & Worksheet Creator',
    iconBg: 'bg-[#B91C1C] text-white',
    cardBorder: 'border-[#B91C1C]',
  },
  {
    icon: UserCheck,
    text: "Teacher's Help Book",
    iconBg: 'bg-[#0F766E] text-white',
    cardBorder: 'border-[#0F766E]',
  },
  {
    icon: Bot,
    text: 'AI Genie Chatbot',
    iconBg: 'bg-[#B91C1C] text-white',
    cardBorder: 'border-[#B91C1C]',
  },
  {
    icon: Languages,
    text: 'Language Translator',
    iconBg: 'bg-[#0F766E] text-white',
    cardBorder: 'border-[#0F766E]',
  },
  {
    icon: Truck,
    text: 'Fast Dispatch & Pan-India Support',
    iconBg: 'bg-[#B91C1C] text-white',
    cardBorder: 'border-[#B91C1C]',
  },
];

export function CompleteSolutionSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="complete-solution"
      aria-label="One Publisher Complete School Solution"
      className={
        standalone
          ? 'relative overflow-hidden bg-white py-10 text-[#111827] sm:py-16 lg:py-20'
          : 'relative overflow-hidden border-b border-[#E5E7EB] bg-white py-10 text-[#111827] sm:py-14 lg:py-16'
      }
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#B91C1C] bg-[#0F766E] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Unified Academic Ecosystem</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-5xl">
              One Publisher.{' '}
              <span className="text-[#0F766E]">Complete School</span>{' '}
              <span className="text-[#B91C1C]">Solution.</span>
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
          variant="combo7"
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
                    <p className="text-sm font-bold leading-snug text-[#111827]">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={120}>
            <div className="mx-auto mt-10 max-w-4xl rounded-3xl border-2 border-[#0F766E] bg-white px-6 py-6 text-center shadow-[0_6px_26px_-6px_rgba(20,184,166,0.35)] sm:px-10 sm:py-8">
              <p className="font-display text-xl font-bold leading-relaxed text-[#111827] sm:text-2xl lg:text-[1.7rem]">
                &ldquo;अब सिर्फ books नहीं—<span className="text-[#0F766E]">Books + Digital + AI</span>{' '}
                <span className="text-[#B91C1C]">का complete learning ecosystem.</span>&rdquo;
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/publications"
                  className="cta-shine inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-2.5 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(239,68,68,0.45)] transition-all hover:bg-[#DC2626]"
                >
                  <span>Explore Publications</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/dealership"
                  className="cta-shine inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0F766E] px-6 py-2.5 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(20,184,166,0.45)] transition-all hover:bg-[#0D9488]"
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
