import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { HOMEPAGE_FAQS } from '../../data/faq';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function FaqSection({ standalone = false }: { standalone?: boolean }) {
  const visibleFaqs = standalone ? HOMEPAGE_FAQS : HOMEPAGE_FAQS.slice(0, 4);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={
        standalone
          ? 'bg-white py-8 sm:py-12 lg:py-16'
          : 'border-b border-[#E5E7EB] bg-white py-6 sm:py-9'
      }
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Quick Answers & FAQs"
            accent="combo4"
            title={
              <span id="faq-heading">
                Frequently Asked <span className="text-[#1D4ED8]">Questions</span>
              </span>
            }
            subtitle="Clear answers about our English & Hindi Medium school book series, PDF catalogues, AI Genie digital learning tools, and Pan-India dealership partnerships."
          />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 md:grid-cols-2">
          {visibleFaqs.map((item) =>
            standalone ? (
              <article
                key={item.question}
                className="flex flex-col rounded-2xl border-2 border-[#E2E8F0] bg-white p-4 shadow-2xs transition-colors hover:border-[#93C5FD] sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm font-bold leading-snug text-[#111827] sm:text-base">
                    {item.question}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
                  {item.answer}
                </p>
              </article>
            ) : (
              <details
                key={item.question}
                open
                className="group rounded-2xl border-2 border-[#E2E8F0] bg-white p-4 shadow-2xs transition-colors hover:border-[#93C5FD]"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-display text-sm font-bold leading-snug text-[#111827] sm:text-base">
                  <span className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                      <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className="mt-1 h-4 w-4 shrink-0 text-[#1D4ED8] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2.5 pl-9 text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
                  {item.answer}
                </p>
              </details>
            )
          )}
        </div>

        {!standalone && (
          <div className="mt-5 flex justify-center">
            <Link
              to="/faq"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border-2 border-[#1D4ED8] bg-[#EFF6FF] px-5 py-2 text-xs font-extrabold text-[#1E3A8A] transition-colors hover:bg-[#1D4ED8] hover:text-white sm:text-sm"
            >
              <span>View All {HOMEPAGE_FAQS.length} Frequently Asked Questions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
