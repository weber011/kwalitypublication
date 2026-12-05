import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Handshake, PhoneCall } from 'lucide-react';
import { KidsBookStackIcon } from '../ui/KidsAccents';
import { Reveal } from '../ui/Reveal';

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] py-16 text-[#1E1B4B] sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border-2 border-[#C4B5FD] bg-white p-8 shadow-md sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F5F0FF] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#5B21B6]">
              <KidsBookStackIcon className="h-4 w-4" />
              <span>Kwality Publications • Since 2009</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              Let&apos;s Shape the <span className="text-[#7C3AED]">Future of Education</span>{' '}
              Together.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base font-medium leading-relaxed text-[#5B527A] sm:text-lg">
              Whether you are a school, bookseller, distributor or educational partner, Kwality
              Publications is here to support your journey with quality publications and innovative
              learning solutions.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/dealership"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:w-auto"
              >
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Become a Dealer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/publications"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#FBCFE8] bg-[#FDF2F8] px-6 py-3 text-sm font-extrabold text-[#BE185D] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#FCE7F3] sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Publications</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-6 py-3 text-sm font-extrabold text-[#4C1D95] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#EFE7FF] sm:w-auto"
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
