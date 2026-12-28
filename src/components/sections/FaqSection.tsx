import { HelpCircle } from 'lucide-react';
import { HOMEPAGE_FAQS } from '../../data/faq';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function FaqSection({ standalone = false }: { standalone?: boolean }) {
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

        <MobileDropdown
          sectionId="faq"
          to="/faq"
          standalone={standalone}
          label="View All Frequently Asked Questions"
          sublabel="Books, PDF catalogues, AI Genie & dealership answers"
          badge={`${HOMEPAGE_FAQS.length} FAQs`}
          icon={<HelpCircle className="h-5 w-5" aria-hidden="true" />}
          variant="combo4"
        >
          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2">
            {HOMEPAGE_FAQS.map((item) => (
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
            ))}
          </div>
        </MobileDropdown>
      </div>
    </section>
  );
}
