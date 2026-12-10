import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronDown, Download, MessageCircle } from 'lucide-react';
import {
  ENGLISH_MEDIUM_SERIES,
  HINDI_MEDIUM_SERIES,
  type BookProduct,
} from '../../data/catalogue';
import { buildBookEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { SeriesDownloadModal } from './SeriesDownloadModal';

interface MediumSeriesSectionProps {
  mode?: 'both' | 'english' | 'hindi';
  compact?: boolean;
  showEnquiryCta?: boolean;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

interface MediumGroupConfig {
  key: 'english' | 'hindi';
  title: string;
  subtitle: string;
  items: BookProduct[];
  accentHex: string;
  borderClass: string;
  badgeClass: string;
  pillClass: string;
  arrowClass: string;
  wrapperClass: string;
}

const MEDIUM_GROUPS: MediumGroupConfig[] = [
  {
    key: 'english',
    title: 'English Medium Series',
    subtitle: 'Complete English Medium school book series from Nursery to Class 8',
    items: ENGLISH_MEDIUM_SERIES,
    accentHex: '#1E3A8A',
    borderClass:
      'border-[#1E3A8A]/25 hover:border-[#1E3A8A] hover:shadow-[0_10px_26px_-8px_rgba(30,58,138,0.28)]',
    badgeClass: 'bg-[#1E3A8A] text-white',
    pillClass: 'border-[#93C5FD] bg-[#EFF6FF] text-[#1E3A8A]',
    arrowClass: 'bg-[#1E3A8A] text-white group-hover:bg-[#BE185D]',
    wrapperClass: 'border-[#BFDBFE] bg-[#F8FAFF]',
  },
  {
    key: 'hindi',
    title: 'Hindi Medium Series',
    subtitle: 'Thoughtfully crafted Hindi Medium school book series from Nursery to Class 8',
    items: HINDI_MEDIUM_SERIES,
    accentHex: '#BE185D',
    borderClass:
      'border-[#BE185D]/25 hover:border-[#BE185D] hover:shadow-[0_10px_26px_-8px_rgba(190,24,93,0.28)]',
    badgeClass: 'bg-[#BE185D] text-white',
    pillClass: 'border-[#F9A8D4] bg-[#FDF2F8] text-[#BE185D]',
    arrowClass: 'bg-[#BE185D] text-white group-hover:bg-[#1E3A8A]',
    wrapperClass: 'border-[#FBCFE8] bg-[#FFF8FB]',
  },
];

function SeriesCard({
  series,
  group,
  compact,
  showEnquiryCta,
  onOpenDownload,
}: {
  series: BookProduct;
  group: MediumGroupConfig;
  compact: boolean;
  showEnquiryCta: boolean;
  onOpenDownload: (series: BookProduct) => void;
}) {
  const whatsappUrl = buildWhatsAppUrl(
    buildBookEnquiryMessage(`${series.title} Series`, series.medium)
  );

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 ${group.borderClass}`}
    >
      <Link
        to={`/publications/${series.slug}`}
        className="block p-2 pb-0 sm:p-2.5 sm:pb-0"
        aria-label={`View ${series.title} (${series.medium}) details`}
      >
        <div
          className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-black/10 p-2 sm:p-2.5"
          style={{ backgroundColor: series.coverBg }}
        >
          <img
            src={series.coverImage}
            alt={`${series.title} — ${series.medium} cover`}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5">
        <div>
          <div className="flex items-start justify-between gap-1.5">
            <Link to={`/publications/${series.slug}`} className="min-w-0 flex-1">
              <h4 className="truncate font-display text-sm font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#1E3A8A] sm:text-base">
                {series.title}
              </h4>
            </Link>
          </div>
          {series.tagline ? (
            <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-[#4B5563]">
              {series.tagline}
            </p>
          ) : (
            <p className="mt-0.5 text-[11px] font-semibold text-[#4B5563]">{series.classGrade}</p>
          )}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1.5">
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${group.pillClass}`}
          >
            {series.medium}
          </span>
        </div>

        {showEnquiryCta && !compact ? (
          <div className="mt-3 flex flex-col gap-1.5 border-t border-[#E5E7EB] pt-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenDownload(series)}
              className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-extrabold text-white shadow-2xs transition-colors ${group.arrowClass}`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Download</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[#15803D] px-3 py-1.5 text-[11px] font-extrabold text-white transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Enquire</span>
            </a>
          </div>
        ) : (
          <div className="mt-2.5 border-t border-[#E5E7EB] pt-2.5">
            <button
              type="button"
              onClick={() => onOpenDownload(series)}
              className={`inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-extrabold text-white shadow-2xs transition-colors ${group.arrowClass}`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Download</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export function MediumSeriesSection({
  mode = 'both',
  compact = false,
  showEnquiryCta = false,
  collapsible = false,
  defaultOpen = true,
}: MediumSeriesSectionProps) {
  const [downloadSeries, setDownloadSeries] = useState<BookProduct | null>(null);
  const [openMap, setOpenMap] = useState<Record<'english' | 'hindi', boolean>>({
    english: mode === 'english' ? true : defaultOpen,
    hindi: mode === 'hindi' ? true : defaultOpen,
  });

  useEffect(() => {
    if (!collapsible) return;
    if (mode === 'english') {
      setOpenMap((prev) => ({ ...prev, english: true }));
    } else if (mode === 'hindi') {
      setOpenMap((prev) => ({ ...prev, hindi: true }));
    }
  }, [mode, collapsible]);

  const toggleGroup = (key: 'english' | 'hindi') => {
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const visibleGroups = MEDIUM_GROUPS.filter((g) => mode === 'both' || g.key === mode);

  return (
    <>
      <div className="space-y-4 sm:space-y-6">
        {visibleGroups.map((group) => {
          const isOpen = collapsible ? openMap[group.key] : true;

          return (
            <div
              key={group.key}
              className={`rounded-3xl border-2 p-3.5 transition-all sm:p-5 lg:p-6 ${group.wrapperClass}`}
            >
              {collapsible ? (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between gap-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    isOpen ? 'border-b border-black/10 pb-3 sm:pb-4' : ''
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-2xs sm:h-10 sm:w-10 ${group.badgeClass}`}
                    >
                      <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className="font-display text-base font-bold leading-tight sm:text-lg lg:text-xl"
                          style={{ color: group.accentHex }}
                        >
                          {group.title}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shadow-2xs sm:text-[11px] ${group.badgeClass}`}
                        >
                          {group.items.length} Book Series
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#4B5563] sm:text-xs">
                        {isOpen ? 'Tap to collapse series list' : group.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${group.badgeClass} ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-black/10 pb-3 sm:pb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-2xs ${group.badgeClass}`}
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3
                        className="font-display text-base font-bold leading-tight sm:text-lg lg:text-xl"
                        style={{ color: group.accentHex }}
                      >
                        {group.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-[#4B5563] sm:text-xs">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-extrabold shadow-2xs ${group.badgeClass}`}
                  >
                    {group.items.length} Book Series
                  </span>
                </div>
              )}

              {isOpen && (
                <div
                  className={`mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 ${
                    compact ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
                  }`}
                >
                  {group.items.map((series) => (
                    <SeriesCard
                      key={series.slug}
                      series={series}
                      group={group}
                      compact={compact}
                      showEnquiryCta={showEnquiryCta}
                      onOpenDownload={setDownloadSeries}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <SeriesDownloadModal series={downloadSeries} onClose={() => setDownloadSeries(null)} />
    </>
  );
}
