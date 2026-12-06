import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Pause,
  Play,
  Volume2,
  X,
} from 'lucide-react';
import { GALLERY_VIDEOS, type GalleryVideoItem } from '../../data/gallery';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

/* Combo 8: Baby Blue (#A8DADC) + Peach (#FFB5A7) — Children's books on Pure White */
const REEL_BADGES = [
  'border border-[#111827] bg-[#A8DADC] text-[#111827]',
  'border border-[#111827] bg-[#FFB5A7] text-[#111827]',
  'border border-[#A8DADC] bg-white text-[#111827]',
  'border border-[#FFB5A7] bg-white text-[#111827]',
];

export function GallerySection({ standalone = false }: { standalone?: boolean }) {
  const [isTrackPaused, setIsTrackPaused] = useState(false);
  const [activeVideo, setActiveVideo] = useState<GalleryVideoItem | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Keyboard navigation in Video Lightbox
  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = GALLERY_VIDEOS.findIndex((v) => v.id === activeVideo.id);
        setActiveVideo(GALLERY_VIDEOS[(idx - 1 + GALLERY_VIDEOS.length) % GALLERY_VIDEOS.length]);
      } else if (e.key === 'ArrowRight') {
        const idx = GALLERY_VIDEOS.findIndex((v) => v.id === activeVideo.id);
        setActiveVideo(GALLERY_VIDEOS[(idx + 1) % GALLERY_VIDEOS.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  const stepVideo = (dir: -1 | 1) => {
    if (!activeVideo) return;
    const idx = GALLERY_VIDEOS.findIndex((v) => v.id === activeVideo.id);
    const nextIdx = (idx + dir + GALLERY_VIDEOS.length) % GALLERY_VIDEOS.length;
    setActiveVideo(GALLERY_VIDEOS[nextIdx]);
  };

  // Render videos immediately on dedicated Gallery page or when expanded
  const shouldRenderVideos = standalone || isDesktop || isMobileOpen;
  const marqueeItems = [...GALLERY_VIDEOS, ...GALLERY_VIDEOS];

  return (
    <section
      id="gallery"
      className={
        standalone
          ? 'bg-white py-10 sm:py-16 lg:py-20'
          : 'border-b border-[#E2E8F0] bg-white py-10 sm:py-14 lg:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Video Gallery"
            accent="combo8"
            title={
              <>
                Inside <span className="text-[#1D4ED8]">Kwality Publications.</span>
              </>
            }
            subtitle="Experience our educational books, classroom highlights, and learning ecosystem in motion."
          />
        </Reveal>

        <MobileDropdown
          sectionId="gallery"
          to="/gallery"
          standalone={standalone}
          label="Open Video Gallery"
          sublabel="Watch our 4 running showcase videos"
          badge="4 Videos"
          icon={<Film className="h-5 w-5" aria-hidden="true" />}
          variant="combo8"
          onOpenChange={setIsMobileOpen}
        >
          {/* Running Reel Status & Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#A8DADC] bg-white px-4 py-3 shadow-2xs sm:mt-10 sm:px-5">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#111827] sm:text-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                {!isTrackPaused && !activeVideo && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFB5A7] opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#111827]" />
              </span>
              <span>
                Running Video Reel &bull; Tap any video to watch full screen with sound
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsTrackPaused((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB5A7] px-4 py-1.5 text-xs font-extrabold text-[#111827] transition-colors hover:bg-[#A8DADC]"
            >
              {isTrackPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Resume Reel</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Reel</span>
                </>
              )}
            </button>
          </div>

          {/* Continuous Running Horizontal Video Strip */}
          <div className="gallery-marquee-wrapper relative mt-5 overflow-hidden rounded-3xl border-2 border-[#DDD6FE] bg-white py-6 shadow-md sm:py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-white to-transparent sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-white to-transparent sm:block"
            />

            {shouldRenderVideos && (
              <div
                className={`gallery-marquee-track gap-4 px-4 sm:gap-6 sm:px-6 ${
                  isTrackPaused || activeVideo ? 'is-paused' : ''
                }`}
              >
                {marqueeItems.map((video, idx) => {
                  const badgeStyle = REEL_BADGES[idx % REEL_BADGES.length];
                  return (
                    <button
                      key={`${video.id}-${idx}`}
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      aria-label={`Play ${video.title} (${video.duration}) with sound`}
                      className="group relative w-[205px] shrink-0 overflow-hidden rounded-3xl border-2 border-white bg-[#F5F0FF] text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:w-[240px] lg:w-[260px]"
                    >
                      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#F5F0FF]">
                        <video
                          src={video.src}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />

                        {/* Top Badges */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-black/35 via-black/10 to-transparent p-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-2xs ${badgeStyle}`}
                          >
                            Reel {video.number}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#4C1D95] shadow-2xs">
                            <Clock className="h-3 w-3 text-[#7C3AED]" aria-hidden="true" />
                            <span>{video.duration}</span>
                          </span>
                        </div>

                        {/* Center Play Indicator */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C4B5FD] bg-white/95 text-[#6D28D9] shadow-md backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#7C3AED] group-hover:text-white">
                            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                          </span>
                        </div>

                        {/* Bottom Scrim & Metadata */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3.5 pt-10">
                          <p className="font-display text-base font-bold leading-snug text-white">
                            {video.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-[#EFE7FF]">
                            {video.subtitle}
                          </p>
                          <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#DDD6FE]">
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Tap to Watch</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick-Jump Pills for Instant Video Selection */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {GALLERY_VIDEOS.map((video, idx) => {
              const chipBadge = REEL_BADGES[idx % REEL_BADGES.length];
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#DDD6FE] bg-white px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#FAF7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#7C3AED]">
                      Video {video.number} &bull; {video.duration}
                    </span>
                    <span className="block truncate font-display text-sm font-bold text-[#1E1B4B]">
                      {video.title}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${chipBadge}`}
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </MobileDropdown>
      </div>

      {/* Interactive Video Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${activeVideo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/75 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border-2 border-[#C4B5FD] bg-white text-[#1E1B4B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#DDD6FE] bg-gradient-to-r from-[#F5F0FF] to-[#FDF2F8] px-4 py-3">
              <div className="min-w-0">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9]">
                  Reel {activeVideo.number} &bull; {activeVideo.duration}
                </span>
                <h3 className="truncate font-display text-base font-bold text-[#1E1B4B]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] text-[#BE185D] transition-colors hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Portrait Video Player */}
            <div className="flex flex-1 items-center justify-center bg-[#191624] p-2">
              <video
                key={activeVideo.id}
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-between gap-2 border-t border-[#C6B3FA]/45 bg-gradient-to-r from-[#F3EDFF] to-[#E6F6FF] px-4 py-3">
              <button
                type="button"
                onClick={() => stepVideo(-1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#9CD9FA] bg-white px-3.5 py-2 text-xs font-extrabold text-[#0E6499] hover:bg-[#D9F2FF]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-bold text-[#5F5864]">
                {GALLERY_VIDEOS.findIndex((v) => v.id === activeVideo.id) + 1} of{' '}
                {GALLERY_VIDEOS.length}
              </span>

              <button
                type="button"
                onClick={() => stepVideo(1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#9CD9FA] bg-white px-3.5 py-2 text-xs font-extrabold text-[#0E6499] hover:bg-[#D9F2FF]"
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
