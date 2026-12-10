import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  PlayCircle,
  Tablet,
  FileCheck2,
  Bot,
  Languages,
  ClipboardList,
  BookOpenCheck,
  Film,
} from 'lucide-react';
import { DIGITAL_SOLUTIONS } from '../../data/digitalLearning';
import { DigitalSolutionVisual } from '../ui/DigitalVisuals';
import { KidsOpenBookBadge } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const ICON_MAP: Record<string, typeof PlayCircle> = {
  'video-lectures': PlayCircle,
  'e-books': Tablet,
  'test-paper-generator': FileCheck2,
  'ai-genie': Bot,
  'language-translator': Languages,
  worksheets: ClipboardList,
  'teachers-manuals': BookOpenCheck,
  animation: Film,
};

/* Section 6: Dark Green (#15803D) + Dark Pink (#BE185D) mix — vivid bright on Pure White */
const FEATURE_THEME: Record<
  string,
  { border: string; badge: string; icon: string; cta: string; cardBg: string }
> = {
  'video-lectures': {
    border: 'border-[#15803D] hover:border-[#BE185D]',
    badge: 'bg-[#15803D] text-white',
    icon: 'text-[#15803D]',
    cta: 'text-[#15803D] hover:text-[#BE185D]',
    cardBg: 'bg-white',
  },
  'e-books': {
    border: 'border-[#BE185D] hover:border-[#15803D]',
    badge: 'bg-[#BE185D] text-white',
    icon: 'text-[#BE185D]',
    cta: 'text-[#BE185D] hover:text-[#15803D]',
    cardBg: 'bg-white',
  },
  'test-paper-generator': {
    border: 'border-[#15803D] hover:border-[#BE185D]',
    badge: 'bg-[#15803D] text-white',
    icon: 'text-[#15803D]',
    cta: 'text-[#15803D] hover:text-[#BE185D]',
    cardBg: 'bg-white',
  },
  'language-translator': {
    border: 'border-[#BE185D] hover:border-[#15803D]',
    badge: 'bg-[#BE185D] text-white',
    icon: 'text-[#BE185D]',
    cta: 'text-[#BE185D] hover:text-[#15803D]',
    cardBg: 'bg-white',
  },
  worksheets: {
    border: 'border-[#15803D] hover:border-[#BE185D]',
    badge: 'bg-[#15803D] text-white',
    icon: 'text-[#15803D]',
    cta: 'text-[#15803D] hover:text-[#BE185D]',
    cardBg: 'bg-white',
  },
  'teachers-manuals': {
    border: 'border-[#BE185D] hover:border-[#15803D]',
    badge: 'bg-[#BE185D] text-white',
    icon: 'text-[#BE185D]',
    cta: 'text-[#BE185D] hover:text-[#15803D]',
    cardBg: 'bg-white',
  },
  animation: {
    border: 'border-[#15803D] hover:border-[#BE185D]',
    badge: 'bg-[#15803D] text-white',
    icon: 'text-[#15803D]',
    cta: 'text-[#15803D] hover:text-[#BE185D]',
    cardBg: 'bg-white',
  },
};

export function DigitalLearningSection({ standalone = false }: { standalone?: boolean }) {
  const aiGenie = DIGITAL_SOLUTIONS.find((s) => s.slug === 'ai-genie');
  const firstRow = DIGITAL_SOLUTIONS.slice(0, 3); // 01, 02, 03
  const remainingRow = DIGITAL_SOLUTIONS.slice(4); // 05, 06, 07, 08

  return (
    <section
      id="digital-learning"
      className={
        standalone
          ? 'bg-white py-10 sm:py-16 lg:py-20'
          : 'border-b border-[#E5E7EB] bg-white py-10 sm:py-14 lg:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Digital Learning Solutions"
            accent="combo6"
            title={
              <>
                Beyond Textbooks. Towards{' '}
                <span className="text-[#15803D]">Future-Ready</span>{' '}
                <span className="text-[#BE185D]">Education.</span>
              </>
            }
            subtitle="At Kwality Publications, we believe that education extends beyond the pages of a textbook. We combine quality academic content with artificial intelligence, advanced technology and innovative digital learning resources to enrich the teaching and learning experience."
          />
          {standalone && (
            <p className="mx-auto mt-4 max-w-3xl text-center text-sm font-semibold leading-relaxed text-[#374151] sm:text-base">
              Our digital learning ecosystem is designed to empower students, support educators and
              make education more interactive, accessible, engaging and effective.
            </p>
          )}
        </Reveal>

        <MobileDropdown
          sectionId="digital-learning"
          to="/digital-learning"
          standalone={standalone}
          label="Digital & AI Learning Solutions"
          sublabel="Video Lectures, E-Books, AI Genie Chatbot & more"
          badge="8 Solutions"
          icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}
          variant="combo6"
        >
          <p className="mt-4 text-center text-sm font-semibold leading-relaxed text-[#374151] md:hidden">
            Our digital learning ecosystem is designed to empower students, support educators and
            make education more interactive, accessible, engaging and effective.
          </p>

          {/* Cards 01 - 03 */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-3">
            {firstRow.map((solution, idx) => {
              const Icon = ICON_MAP[solution.slug] ?? Sparkles;
              const style = FEATURE_THEME[solution.slug] ?? FEATURE_THEME['e-books'];
              return (
                <Reveal key={solution.slug} delayMs={idx * 60}>
                  <article
                    className={`editorial-card flex h-full flex-col rounded-3xl border-2 p-6 ${style.cardBg} ${style.border}`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${style.badge}`}
                      >
                        <span>{solution.number}</span>
                        <span>•</span>
                        <span>{solution.name}</span>
                      </span>
                      <Icon className={`h-5 w-5 ${style.icon}`} aria-hidden="true" />
                    </div>

                    <DigitalSolutionVisual slug={solution.slug} compact />

                    <h3 className="mt-5 font-display text-xl font-bold text-[#111827]">
                      {solution.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm font-medium leading-relaxed text-[#374151]">
                      {solution.shortDescription}
                    </p>

                    <div className="mt-6 border-t-2 border-dashed border-[#E5E7EB] pt-4">
                      <Link
                        to={`/digital-learning/${solution.slug}`}
                        className={`inline-flex min-h-[42px] items-center gap-2 text-sm font-extrabold transition-colors ${style.cta}`}
                      >
                        <span>{solution.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Special Featured Card: 04. AI Genie Chatbot */}
          {aiGenie && (
            <Reveal delayMs={80}>
              <article className="mt-8 overflow-hidden rounded-3xl border-2 border-[#15803D] bg-white p-6 text-[#111827] shadow-md sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#BE185D] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                      <Bot className="h-4 w-4" aria-hidden="true" />
                      <span>04 • AI Genie Chatbot</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#111827] sm:text-3xl">
                      {aiGenie.title}
                    </h3>

                    <p className="mt-3 text-sm font-semibold leading-relaxed text-[#374151] sm:text-base">
                      {aiGenie.shortDescription}
                    </p>

                    {aiGenie.capabilities && (
                      <div className="mt-6">
                        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803D]">
                          Key Academic Capabilities
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {aiGenie.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2 rounded-xl border-2 border-[#15803D]/50 bg-white px-3 py-2 text-xs font-bold leading-relaxed text-[#111827] sm:text-[13px]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#BE185D]"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {aiGenie.closingStatement && (
                      <p className="mt-5 rounded-xl border-l-4 border-[#BE185D] bg-white px-4 py-2.5 text-sm font-bold italic text-[#111827]">
                        {aiGenie.closingStatement}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/digital-learning/${aiGenie.slug}`}
                        className="cta-shine inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(34,197,94,0.48)] transition-all hover:bg-[#16A34A] hover:shadow-[0_0_26px_rgba(236,72,153,0.5)]"
                      >
                        <span>{aiGenie.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <span className="text-xs font-bold text-[#374151]">
                        Available via Kwality Publications school &amp; book ecosystem
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <div className="overflow-hidden rounded-2xl border-2 border-[#15803D]/30 bg-white p-3 shadow-xs">
                      <img
                        src="/assets/ai-genie-learning-partner.jpeg"
                        alt="AI Genie — Your Learning Partner"
                        className="mx-auto max-h-48 w-full object-contain sm:max-h-56"
                        loading="lazy"
                      />
                    </div>
                    <DigitalSolutionVisual slug="ai-genie" />
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Cards 05 - 08 */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {remainingRow.map((solution, idx) => {
              const Icon = ICON_MAP[solution.slug] ?? Sparkles;
              const style = FEATURE_THEME[solution.slug] ?? FEATURE_THEME.worksheets;
              return (
                <Reveal key={solution.slug} delayMs={idx * 60}>
                  <article
                    className={`editorial-card flex h-full flex-col justify-between rounded-3xl border-2 p-6 ${style.cardBg} ${style.border}`}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${style.badge}`}
                        >
                          <span>{solution.number}</span>
                          <span>•</span>
                          <span>{solution.name}</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <KidsOpenBookBadge className="h-6 w-6" />
                          <Icon className={`h-5 w-5 ${style.icon}`} aria-hidden="true" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
                        <div className="sm:col-span-6">
                          <h3 className="font-display text-xl font-bold text-[#111827]">
                            {solution.title}
                          </h3>
                          <p className="mt-2 text-sm font-medium leading-relaxed text-[#374151]">
                            {solution.shortDescription}
                          </p>
                        </div>
                        <div className="sm:col-span-6">
                          <DigitalSolutionVisual slug={solution.slug} compact />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 border-t-2 border-dashed border-[#E5E7EB] pt-4">
                      <Link
                        to={`/digital-learning/${solution.slug}`}
                        className={`inline-flex min-h-[42px] items-center gap-2 text-sm font-extrabold transition-colors ${style.cta}`}
                      >
                        <span>{solution.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Section Closing Statement */}
          <Reveal delayMs={100}>
            <div className="mt-12 text-center">
              <p className="inline-block rounded-full border-2 border-[#15803D] bg-white px-7 py-4 font-display text-lg font-bold text-[#111827] shadow-sm sm:text-2xl">
                Empowering Students.{' '}
                <span className="text-[#15803D]">Supporting Teachers.</span>{' '}
                <span className="text-[#BE185D]">Transforming Education.</span>
              </p>
            </div>
          </Reveal>
        </MobileDropdown>
      </div>
    </section>
  );
}
