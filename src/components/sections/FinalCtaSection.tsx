import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Handshake, PhoneCall } from 'lucide-react';
import { KidsBookStackIcon } from '../ui/KidsAccents';
import { Reveal } from '../ui/Reveal';

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#E5E7EB] bg-white py-16 text-[#111827] sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border-2 border-[#4D96FF] bg-white p-8 shadow-md sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111827] bg-[#FFD93D] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#111827]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Kwality Publications • Since 2009</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-5xl">
              Let&apos;s Shape the <span className="text-[#4D96FF]">Future of Education</span>{' '}
              Together.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base font-semibold leading-relaxed text-[#374151] sm:text-lg">
              Whether you are a school, bookseller, distributor or educational partner, Kwality
              Publications is here to support your journey with quality publications and innovative
              learning solutions.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/dealership"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#111827] bg-[#4D96FF] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3A84EE] sm:w-auto"
              >
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Become a Dealer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/publications"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#111827] bg-[#FFD93D] px-6 py-3 text-sm font-extrabold text-[#111827] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#F5CB1B] sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Publications</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#111827] bg-[#38B2AC] px-6 py-3 text-sm font-extrabold text-white shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#2C9A94] sm:w-auto"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
