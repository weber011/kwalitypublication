import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  Star,
  X,
  Info,
} from 'lucide-react';
import { BUSINESS_CONFIG, isGoogleReviewConfigured } from '../../config/business';
import { REVIEW_SCREENSHOTS, type ReviewScreenshot } from '../../data/reviews';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const TRUST_STATEMENTS = [
  'Building Long-Term Relationships.',
  'Trusted Educational Partnerships.',
  'Growing Together Since 2009.',
  'Committed to Quality and Customer Satisfaction.',
  'Supporting Schools and Booksellers Across India.',
];

export function ReviewsSection({ standalone = false }: { standalone?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sourceFilter, setSourceFilter] = useState<'all' | 'Google Reviews' | 'Justdial Reviews'>(
    'all'
  );
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<ReviewScreenshot | null>(null);
  const [showGooglePendingNote, setShowGooglePendingNote] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const googleReviewReady = isGoogleReviewConfigured();

  const filteredReviews =
    sourceFilter === 'all'
      ? REVIEW_SCREENSHOTS
      : REVIEW_SCREENSHOTS.filter((r) => r.source === sourceFilter);

  const safeIndex = activeIndex >= filteredReviews.length ? 0 : activeIndex;
  const currentReview = filteredReviews[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  // Subtle autoplay pausing on hover or lightbox open
  useEffect(() => {
    if (isPaused || lightboxItem || filteredReviews.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, lightboxItem, filteredReviews.length]);

  // Keyboard support inside Lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = REVIEW_SCREENSHOTS.findIndex((r) => r.id === lightboxItem.id);
        const prev =
          REVIEW_SCREENSHOTS[(idx - 1 + REVIEW_SCREENSHOTS.length) % REVIEW_SCREENSHOTS.length];
        setLightboxItem(prev);
      } else if (e.key === 'ArrowRight') {
        const idx = REVIEW_SCREENSHOTS.findIndex((r) => r.id === lightboxItem.id);
        const next = REVIEW_SCREENSHOTS[(idx + 1) % REVIEW_SCREENSHOTS.length];
        setLightboxItem(next);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  const stepLightbox = (direction: -1 | 1) => {
    if (!lightboxItem) return;
    const idx = REVIEW_SCREENSHOTS.findIndex((r) => r.id === lightboxItem.id);
    const nextIdx = (idx + direction + REVIEW_SCREENSHOTS.length) % REVIEW_SCREENSHOTS.length;
    setLightboxItem(REVIEW_SCREENSHOTS[nextIdx]);
  };

  return (
    <section
      id="reviews"
      className={
        standalone
          ? 'bg-white py-8 sm:py-12 lg:py-16'
          : 'border-b border-[#E2E8F0] bg-white py-6 sm:py-9'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Customer Reviews"
            accent="combo9"
            title={
              <>
                Selected <span className="text-[#15803D]">Customer</span>{' '}
                <span className="text-[#6D28D9]">Reviews</span>
              </>
            }
            subtitle="Verified Google and Justdial testimonials from schools, booksellers, and educational partners."
          />
        </Reveal>

        <MobileDropdown
          sectionId="reviews"
          to="/reviews"
          standalone={standalone}
          label="View Selected Reviews"
          sublabel="Verified Google & Justdial customer screenshots"
          badge={`${REVIEW_SCREENSHOTS.length} Reviews`}
          icon={<Star className="h-5 w-5" aria-hidden="true" />}
          variant="combo9"
        >
          {/* Combo 9: Dark Green (#15803D) + Deep Purple (#6D28D9) on Pure White */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8">
            {(['all', 'Google Reviews', 'Justdial Reviews'] as const).map((source) => {
              const active = sourceFilter === source;
              return (
                <button
                  key={source}
                  type="button"
                  onClick={() => {
                    setSourceFilter(source);
                    setActiveIndex(0);
                  }}
                  className={`min-h-[40px] rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                    active
                      ? 'border-[#15803D] bg-[#15803D] text-white shadow-2xs'
                      : 'border-[#6D28D9] bg-white text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white'
                  }`}
                >
                  {source === 'all' ? 'All Verified Screenshots (5)' : source}
                </button>
              );
            })}
          </div>

          {/* Authentic Screenshot Carousel */}
          <Reveal delayMs={80}>
            <div
              className="mx-auto mt-8 max-w-4xl rounded-3xl border-2 border-[#15803D] bg-white p-4 shadow-lg sm:p-8"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {currentReview && (
                <>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold text-white ${
                        currentReview.source === 'Google Reviews'
                          ? 'bg-[#15803D]'
                          : 'bg-[#6D28D9]'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Source: {currentReview.source}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setLightboxItem(currentReview)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#6D28D9] px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#15803D]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Full Screenshot</span>
                    </button>
                  </div>

                  {/* Uncropped Aspect-Preserved Screenshot Stage */}
                  <button
                    type="button"
                    onClick={() => setLightboxItem(currentReview)}
                    className="group relative flex w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[#6D28D9] bg-white p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] sm:p-6"
                    aria-label={`Open full view of ${currentReview.alt}`}
                  >
                    <img
                      src={currentReview.image}
                      alt={currentReview.alt}
                      className="max-h-[380px] w-auto max-w-full rounded-lg object-contain shadow-xs transition-transform duration-300 group-hover:scale-[1.01]"
                      loading="lazy"
                    />
                  </button>

                  <p className="mt-3 text-center text-xs font-semibold text-[#374151]">
                    {currentReview.caption} — Click screenshot to enlarge
                  </p>

                  {/* Carousel Controls */}
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous review screenshot"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#15803D] bg-white text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
                      {filteredReviews.map((rev, idx) => (
                        <button
                          key={rev.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === safeIndex}
                          aria-label={`View screenshot ${idx + 1} (${rev.source})`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2.5 rounded-full transition-all ${
                            idx === safeIndex
                              ? 'w-8 bg-[#15803D]'
                              : 'w-2.5 bg-[#CBD5E1] hover:bg-[#6D28D9]'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next review screenshot"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#6D28D9] bg-white text-[#6D28D9] transition-colors hover:bg-[#6D28D9] hover:text-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </Reveal>

          {/* Thumbnail Strip for Quick Inspection */}
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-5">
            {REVIEW_SCREENSHOTS.map((item) => {
              const isCurrent = currentReview?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSourceFilter('all');
                    const targetIdx = REVIEW_SCREENSHOTS.findIndex((r) => r.id === item.id);
                    setActiveIndex(targetIdx >= 0 ? targetIdx : 0);
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white p-2 text-left transition-all ${
                    isCurrent
                      ? 'border-[#15803D] ring-2 ring-[#15803D]/30'
                      : 'border-[#E5E7EB] hover:border-[#6D28D9]'
                  }`}
                >
                  <div className="flex h-16 w-full items-center justify-center overflow-hidden rounded-lg bg-white">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-1.5 truncate text-[10px] font-extrabold text-[#111827]">
                    {item.source === 'Google Reviews' ? 'Google' : 'Justdial'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Trust Content & Review Us CTAs */}
          <Reveal delayMs={120}>
            <div className="mt-12 rounded-3xl border-2 border-[#6D28D9] bg-white p-6 shadow-md sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
                    Built on Authentic Educational Partnerships
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TRUST_STATEMENTS.map((stmt) => (
                      <li
                        key={stmt}
                        className="flex items-start gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-semibold text-[#111827]"
                      >
                        <span
                          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{stmt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
                    Share Your Experience With Us
                  </p>
                  <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:justify-end">
                    {googleReviewReady ? (
                      <a
                        href={BUSINESS_CONFIG.reviews.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-extrabold text-white shadow-2xs transition-colors hover:bg-[#166534]"
                      >
                        <Star className="h-4 w-4" />
                        <span>Review Us on Google</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowGooglePendingNote((prev) => !prev)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-[#166534]"
                      >
                        <Star className="h-4 w-4" />
                        <span>Review Us on Google</span>
                      </button>
                    )}

                    <a
                      href={BUSINESS_CONFIG.reviews.justdialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#6D28D9] px-5 py-2.5 text-sm font-extrabold text-white shadow-2xs transition-colors hover:bg-[#5B21B6]"
                    >
                      <span>Review Us on Justdial</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {!googleReviewReady && showGooglePendingNote && (
                    <div className="flex items-start gap-2 rounded-xl border-2 border-[#6D28D9] bg-white p-3 text-left text-xs text-[#111827]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                      <span>
                        The direct Google Review submission link is awaiting final business profile
                        URL configuration in <code>src/config/business.ts</code>. Meanwhile, you can
                        submit a review directly via our verified Justdial listing.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </MobileDropdown>
      </div>

      {/* Lightbox Modal for Uncropped Screenshot Inspection */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Review screenshot viewer (${lightboxItem.source})`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-[#15803D] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 45) {
                stepLightbox(delta > 0 ? -1 : 1);
              }
              touchStartX.current = null;
            }}
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-4 py-3 sm:px-6">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#15803D] sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-[#15803D]" />
                <span>{lightboxItem.source}</span>
              </span>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close review image viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#6D28D9] bg-white text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-white p-4 sm:p-6">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-white px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#15803D] bg-white px-4 py-2 text-xs font-extrabold text-[#15803D] hover:bg-[#15803D] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <span className="text-xs font-bold text-[#374151]">
                {REVIEW_SCREENSHOTS.findIndex((r) => r.id === lightboxItem.id) + 1} of{' '}
                {REVIEW_SCREENSHOTS.length}
              </span>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#6D28D9] bg-white px-4 py-2 text-xs font-extrabold text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
