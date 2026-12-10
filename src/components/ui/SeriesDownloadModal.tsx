import { useEffect } from 'react';
import {
  BookOpen,
  ClipboardList,
  Clock,
  Download,
  X,
} from 'lucide-react';
import type { BookProduct, SeriesDocument } from '../../data/catalogue';
import { useResolvedMediaUrl } from '../../utils/mediaDb';

interface DocumentRowProps {
  title: string;
  subtitle: string;
  icon: 'catalogue' | 'order-form';
  doc?: SeriesDocument;
  seriesTitle: string;
  medium: string;
  isEnglish: boolean;
}

function DocumentOptionCard({
  title,
  subtitle,
  icon,
  doc,
  seriesTitle,
  medium,
  isEnglish,
}: DocumentRowProps) {
  const Icon = icon === 'catalogue' ? BookOpen : ClipboardList;
  const resolvedDocUrl = useResolvedMediaUrl(doc?.url);

  if (doc) {
    return (
      <div
        className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 transition-colors sm:flex-row sm:items-center ${
          isEnglish
            ? 'border-[#BFDBFE] bg-[#F8FAFF]'
            : 'border-[#FBCFE8] bg-[#FFF8FB]'
        }`}
      >
        <div className="flex items-start gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-2xs ${
              isEnglish ? 'bg-[#1E3A8A]' : 'bg-[#BE185D]'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-base font-bold text-[#111827]">{title}</p>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#374151] ring-1 ring-black/10">
                PDF • {doc.sizeLabel}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#4B5563]">{subtitle}</p>
          </div>
        </div>

        <a
          href={resolvedDocUrl || doc.url}
          download={doc.fileName}
          className={`inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-all ${
            isEnglish
              ? 'bg-[#1E3A8A] hover:bg-[#1D4ED8]'
              : 'bg-[#BE185D] hover:bg-[#9D174D]'
          }`}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download</span>
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E2E8F0] text-[#475569]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-display text-base font-bold text-[#334155]">{title}</p>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#FCD34D] bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#92400E]">
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span>Coming Soon</span>
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#64748B]">
            {seriesTitle} ({medium}) {title.toLowerCase()} is currently being prepared and will be
            available for download soon.
          </p>
        </div>
      </div>

      <span className="inline-flex min-h-[38px] shrink-0 cursor-not-allowed items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#64748B]">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Coming Soon</span>
      </span>
    </div>
  );
}

export function SeriesDownloadOptions({ series }: { series: BookProduct }) {
  const isEnglish = series.medium === 'English Medium';

  return (
    <div className="space-y-3">
      <DocumentOptionCard
        title="Download Catalogue"
        subtitle={`Complete ${series.title} series catalogue & subject overview`}
        icon="catalogue"
        doc={series.cataloguePdf}
        seriesTitle={series.title}
        medium={series.medium}
        isEnglish={isEnglish}
      />
      <DocumentOptionCard
        title="Download Order Form"
        subtitle={`Official 2027 order form for ${series.title} (${series.medium})`}
        icon="order-form"
        doc={series.orderFormPdf}
        seriesTitle={series.title}
        medium={series.medium}
        isEnglish={isEnglish}
      />
    </div>
  );
}

interface SeriesDownloadModalProps {
  series: BookProduct | null;
  onClose: () => void;
}

export function SeriesDownloadModal({ series, onClose }: SeriesDownloadModalProps) {
  const coverSrc = useResolvedMediaUrl(series?.coverImage);

  useEffect(() => {
    if (!series) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [series, onClose]);

  if (!series) return null;

  const isEnglish = series.medium === 'English Medium';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="series-download-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-popup-in relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border-2 border-[#E2E8F0] bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] pb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/10 p-1.5"
              style={{ backgroundColor: series.coverBg }}
            >
              <img
                src={coverSrc || series.coverImage}
                alt={`${series.title} cover`}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                    isEnglish
                      ? 'bg-[#EFF6FF] text-[#1E3A8A] ring-1 ring-[#93C5FD]'
                      : 'bg-[#FDF2F8] text-[#BE185D] ring-1 ring-[#F9A8D4]'
                  }`}
                >
                  {series.medium}
                </span>
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10px] font-extrabold text-[#334155]">
                  {series.classGrade}
                </span>
              </div>
              <h3
                id="series-download-modal-title"
                className="mt-1 font-display text-xl font-bold text-[#111827]"
              >
                {series.title} Series
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close download options"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:bg-[#E2E8F0] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Catalogue-Backed Series Description & Subjects */}
        <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5 sm:p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
            About This Series
          </p>
          <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#1E293B] sm:text-[13px]">
            {series.description || series.shortDescription}
          </p>
          {series.subjectsCovered.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {series.subjectsCovered.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-[#CBD5E1] bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#334155]"
                >
                  {subject}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Two Download Options */}
        <div className="mt-4">
          <SeriesDownloadOptions series={series} />
        </div>
      </div>
    </div>
  );
}
