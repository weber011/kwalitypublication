import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Image as ImageIcon,
  Pause,
  Play,
  Volume2,
  X,
} from 'lucide-react';
import { type GalleryVideoItem } from '../../data/gallery';
import { useSiteData } from '../../context/SiteDataContext';
import { useResolvedMediaUrl } from '../../utils/mediaDb';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

/* Combo 8: Dark Blue (#1E3A8A) + Deep Orange (#C2410C) on Pure White */
const REEL_BADGES = [
  'bg-[#1E3A8A] text-white',
  'bg-[#C2410C] text-white',
  'bg-[#1E3A8A] text-white',
  'bg-[#C2410C] text-white',
];

function GalleryMarqueeCard({
  item,
  badgeStyle,
  onSelect,
}: {
  item: GalleryVideoItem;
  badgeStyle: string;
  onSelect: (item: GalleryVideoItem) => void;
}) {
  const mediaSrc = useResolvedMediaUrl(item.src);
  const isImage = item.mediaType === 'image';

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={
        isImage
          ? `View ${item.title} image in full screen`
          : `Play ${item.title} (${item.duration}) with sound`
      }
      className="group relative w-[205px] shrink-0 overflow-hidden rounded-3xl border-2 border-[#1E3A8A] bg-white text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C2410C] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] sm:w-[240px] lg:w-[260px]"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#111827]">
        {isImage ? (
          <img
            src={mediaSrc || item.src}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <video
            src={mediaSrc || item.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-black/45 via-black/15 to-transparent p-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-2xs ${badgeStyle}`}
          >
            {isImage ? `Photo ${item.number}` : `Reel ${item.number}`}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E3A8A] shadow-2xs">
            {isImage ? (
              <>
                <ImageIcon className="h-3 w-3 text-[#C2410C]" aria-hidden="true" />
                <span>Photo</span>
              </>
            ) : (
              <>
                <Clock className="h-3 w-3 text-[#C2410C]" aria-hidden="true" />
                <span>{item.duration}</span>
              </>
            )}
          </span>
        </div>

        {/* Center Play / View Indicator */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1E3A8A] bg-white/95 text-[#1E3A8A] shadow-md backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:border-[#C2410C] group-hover:bg-[#C2410C] group-hover:text-white">
            {isImage ? (
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            )}
          </span>
        </div>

        {/* Bottom Scrim & Metadata */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3.5 pt-10">
          <p className="font-display text-base font-bold leading-snug text-white">{item.title}</p>
          <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-white/90">
            {item.subtitle}
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-white">
            {isImage ? (
              <>
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tap to View</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tap to Watch</span>
              </>
            )}
          </span>
        </div>
      </div>
    </button>
  );
}

function GalleryLightboxMedia({ item }: { item: GalleryVideoItem }) {
  const mediaSrc = useResolvedMediaUrl(item.src);
  if (item.mediaType === 'image') {
    return (
      <img
        src={mediaSrc || item.src}
        alt={item.title}
        className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
      />
    );
  }
  return (
    <video
      key={item.id}
      src={mediaSrc || item.src}
      controls
      autoPlay
      playsInline
      className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
    />
  );
}

export function GallerySection({ standalone = false }: { standalone?: boolean }) {
  const { galleryItems } = useSiteData();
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

  // Keyboard navigation in Lightbox
  useEffect(() => {
    if (!activeVideo || galleryItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = galleryItems.findIndex((v) => v.id === activeVideo.id);
        setActiveVideo(galleryItems[(idx - 1 + galleryItems.length) % galleryItems.length]);
      } else if (e.key === 'ArrowRight') {
        const idx = galleryItems.findIndex((v) => v.id === activeVideo.id);
        setActiveVideo(galleryItems[(idx + 1) % galleryItems.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, galleryItems]);

  const stepVideo = (dir: -1 | 1) => {
    if (!activeVideo || galleryItems.length === 0) return;
    const idx = galleryItems.findIndex((v) => v.id === activeVideo.id);
    const nextIdx = (idx + dir + galleryItems.length) % galleryItems.length;
    setActiveVideo(galleryItems[nextIdx]);
  };

  // Render media immediately on dedicated Gallery page or when expanded
  const shouldRenderVideos = standalone || isDesktop || isMobileOpen;
  const marqueeItems = galleryItems.length > 0 ? [...galleryItems, ...galleryItems] : [];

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
                Inside <span className="text-[#1E3A8A]">Kwality</span>{' '}
                <span className="text-[#C2410C]">Publications.</span>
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
          sublabel={`Watch our ${galleryItems.length} showcase videos & photos`}
          badge={`${galleryItems.length} Items`}
          icon={<Film className="h-5 w-5" aria-hidden="true" />}
          variant="combo8"
          onOpenChange={setIsMobileOpen}
        >
          {/* Running Reel Status & Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#1E3A8A] bg-white px-4 py-3 shadow-2xs sm:mt-10 sm:px-5">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#111827] sm:text-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                {!isTrackPaused && !activeVideo && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C2410C] opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#1E3A8A]" />
              </span>
              <span>
                Running Video Reel &bull; Tap any video to watch full screen with sound
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsTrackPaused((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#C2410C] px-4 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#1E3A8A]"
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
          <div className="gallery-marquee-wrapper relative mt-5 overflow-hidden rounded-3xl border-2 border-[#1E3A8A] bg-white py-6 shadow-md sm:py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-white to-transparent sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-white to-transparent sm:block"
            />

            {shouldRenderVideos && marqueeItems.length > 0 ? (
              <div
                className={`gallery-marquee-track gap-4 px-4 sm:gap-6 sm:px-6 ${
                  isTrackPaused || activeVideo ? 'is-paused' : ''
                }`}
              >
                {marqueeItems.map((video, idx) => {
                  const badgeStyle = REEL_BADGES[idx % REEL_BADGES.length];
                  return (
                    <GalleryMarqueeCard
                      key={`${video.id}-${idx}`}
                      item={video}
                      badgeStyle={badgeStyle}
                      onSelect={setActiveVideo}
                    />
                  );
                })}
              </div>
            ) : (
              shouldRenderVideos && (
                <p className="px-4 text-center text-sm font-semibold text-[#4B5563]">
                  No gallery items available yet.
                </p>
              )
            )}
          </div>

          {/* Quick-Jump Pills for Instant Media Selection */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {galleryItems.map((video, idx) => {
              const chipBadge = REEL_BADGES[idx % REEL_BADGES.length];
              const isImage = video.mediaType === 'image';
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#1E3A8A] bg-white px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                      {isImage ? `Photo ${video.number}` : `Video ${video.number} • ${video.duration}`}
                    </span>
                    <span className="block truncate font-display text-sm font-bold text-[#111827]">
                      {video.title}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${chipBadge}`}
                  >
                    {isImage ? (
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    )}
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/75 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border-2 border-[#1E3A8A] bg-white text-[#111827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E5E7EB] bg-white px-4 py-3">
              <div className="min-w-0">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                  {activeVideo.mediaType === 'image'
                    ? `Photo ${activeVideo.number}`
                    : `Reel ${activeVideo.number} • ${activeVideo.duration}`}
                </span>
                <h3 className="truncate font-display text-base font-bold text-[#111827]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#C2410C] bg-white text-[#C2410C] transition-colors hover:bg-[#C2410C] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Portrait Media Viewer */}
            <div className="flex flex-1 items-center justify-center bg-[#111827] p-2">
              <GalleryLightboxMedia item={activeVideo} />
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] bg-white px-4 py-3">
              <button
                type="button"
                onClick={() => stepVideo(-1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#1E3A8A] bg-white px-3.5 py-2 text-xs font-extrabold text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-bold text-[#374151]">
                {galleryItems.findIndex((v) => v.id === activeVideo.id) + 1} of{' '}
                {galleryItems.length}
              </span>

              <button
                type="button"
                onClick={() => stepVideo(1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#C2410C] bg-white px-3.5 py-2 text-xs font-extrabold text-[#C2410C] hover:bg-[#C2410C] hover:text-white"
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
