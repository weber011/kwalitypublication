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

/* Combo 7: Coral (#FF6B6B) + Teal (#38B2AC) + Cream (#FFF4D6) — Kids' branding on Pure White */
const ECOSYSTEM_ITEMS = [
  {
    icon: BookOpen,
    text: 'Nursery से Class 8 तक Complete Book Range',
    iconBg: 'bg-[#FF6B6B] text-white',
    cardBorder: 'border-[#FF6B6B]',
  },
  {
    icon: Globe,
    text: 'English & Hindi Medium',
    iconBg: 'bg-[#38B2AC] text-white',
    cardBorder: 'border-[#38B2AC]',
  },
  {
    icon: Video,
    text: 'Video Lectures & Interactive Flipbooks',
    iconBg: 'bg-[#FFF4D6] text-[#111827] border border-[#38B2AC]',
    cardBorder: 'border-[#38B2AC]',
  },
  {
    icon: FileSpreadsheet,
    text: 'Test Paper Generator & Worksheet Creator',
    iconBg: 'bg-[#FF6B6B] text-white',
    cardBorder: 'border-[#FF6B6B]',
  },
  {
    icon: UserCheck,
    text: "Teacher's Help Book",
    iconBg: 'bg-[#38B2AC] text-white',
    cardBorder: 'border-[#38B2AC]',
  },
  {
    icon: Bot,
    text: 'AI Genie Chatbot',
    iconBg: 'bg-[#FFF4D6] text-[#111827] border border-[#FF6B6B]',
    cardBorder: 'border-[#FF6B6B]',
  },
  {
    icon: Languages,
    text: 'Language Translator',
    iconBg: 'bg-[#38B2AC] text-white',
    cardBorder: 'border-[#38B2AC]',
  },
  {
    icon: Truck,
    text: 'Fast Dispatch & Pan-India Support',
    iconBg: 'bg-[#FF6B6B] text-white',
    cardBorder: 'border-[#FF6B6B]',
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
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#FF6B6B] bg-[#FFF4D6] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#111827]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Unified Academic Ecosystem</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-5xl">
              One Publisher.{' '}
              <span className="text-[#38B2AC]">Complete School Solution.</span>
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
            <div className="mx-auto mt-10 max-w-4xl rounded-3xl border-2 border-[#38B2AC] bg-white px-6 py-6 text-center shadow-md sm:px-10 sm:py-8">
              <p className="inline-block rounded-xl bg-[#FFF4D6] px-4 py-2 font-display text-xl font-bold leading-relaxed text-[#111827] sm:text-2xl lg:text-[1.7rem]">
                &ldquo;अब सिर्फ books नहीं—Books + Digital + AI का complete learning ecosystem.&rdquo;
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/publications"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#111827] bg-[#FF6B6B] px-6 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Publications</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/dealership"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#111827] bg-[#38B2AC] px-6 py-2.5 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5"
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
