import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { HOMEPAGE_FAQS } from '../../data/faq';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#E5E7EB] bg-white py-10 sm:py-14 lg:py-16"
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

        <div className="mt-8 space-y-3">
          {HOMEPAGE_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={item.question}
                className={`overflow-hidden rounded-2xl border-2 bg-white transition-colors ${
                  isOpen ? 'border-[#1D4ED8] shadow-sm' : 'border-[#E2E8F0] hover:border-[#93C5FD]'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-6"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          isOpen ? 'bg-[#1D4ED8] text-white' : 'bg-[#EFF6FF] text-[#1D4ED8]'
                        }`}
                      >
                        <HelpCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold leading-snug text-[#111827] sm:text-base">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1D4ED8] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div className="border-t border-[#E2E8F0] bg-[#F8FAFF] px-4 py-3.5 text-xs font-medium leading-relaxed text-[#334155] sm:px-6 sm:text-sm">
                    {item.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
