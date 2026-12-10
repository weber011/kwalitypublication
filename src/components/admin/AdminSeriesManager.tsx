import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  FileText,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { type BookProduct, type SeriesDocument } from '../../data/catalogue';
import { useSiteData } from '../../context/SiteDataContext';
import { saveMediaBlob, useResolvedMediaUrl } from '../../utils/mediaDb';

const DEFAULT_RESOURCES = [
  { name: 'Video Lectures', slug: 'video-lectures' },
  { name: 'E-Books', slug: 'e-books' },
  { name: 'Worksheets', slug: 'worksheets' },
  { name: "Teacher's Manuals / E-Guides", slug: 'teachers-manuals' },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function SeriesPreviewRow({
  series,
  onEdit,
  onDelete,
}: {
  series: BookProduct;
  onEdit: (s: BookProduct) => void;
  onDelete: (s: BookProduct) => void;
}) {
  const coverSrc = useResolvedMediaUrl(series.coverImage);
  const isEnglish = series.medium === 'English Medium';

  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#E2E8F0] bg-white p-3.5 shadow-2xs transition-colors hover:border-[#1E3A8A]/40 sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-3.5">
        <div
          className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/10 p-1.5"
          style={{ backgroundColor: series.coverBg }}
        >
          <img
            src={coverSrc || series.coverImage}
            alt={`${series.title} cover`}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <h4 className="font-display text-base font-bold text-[#111827]">{series.title}</h4>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                isEnglish
                  ? 'bg-[#EFF6FF] text-[#1E3A8A]'
                  : 'bg-[#FDF2F8] text-[#BE185D]'
              }`}
            >
              {series.medium}
            </span>
            <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-bold text-[#475569]">
              {series.classGrade}
            </span>
          </div>
          <p className="mt-1 line-clamp-1 text-xs font-medium text-[#4B5563]">
            {series.shortDescription}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-bold">
            <span
              className={`rounded-full px-2 py-0.5 ${
                series.cataloguePdf
                  ? 'bg-[#DCFCE7] text-[#166534]'
                  : 'bg-[#FEF3C7] text-[#92400E]'
              }`}
            >
              Catalogue: {series.cataloguePdf ? series.cataloguePdf.sizeLabel : 'Coming Soon'}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 ${
                series.orderFormPdf
                  ? 'bg-[#DCFCE7] text-[#166534]'
                  : 'bg-[#FEF3C7] text-[#92400E]'
              }`}
            >
              Order Form: {series.orderFormPdf ? series.orderFormPdf.sizeLabel : 'Coming Soon'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
        <button
          type="button"
          onClick={() => onEdit(series)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-extrabold text-[#1E293B] hover:border-[#1E3A8A] hover:bg-[#EFF6FF] hover:text-[#1E3A8A]"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>
        <button
          type="button"
          onClick={() => onDelete(series)}
          aria-label={`Delete ${series.title}`}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-extrabold text-[#B91C1C] hover:bg-[#FEE2E2]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}

function SeriesEditorModal({
  initial,
  isNew,
  existingSlugs,
  onSave,
  onClose,
}: {
  initial: BookProduct;
  isNew: boolean;
  existingSlugs: string[];
  onSave: (series: BookProduct) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(initial.title);
  const [medium, setMedium] = useState<'English Medium' | 'Hindi Medium'>(initial.medium);
  const [classGrade, setClassGrade] = useState(initial.classGrade);
  const [tagline, setTagline] = useState(initial.tagline ?? '');
  const [shortDescription, setShortDescription] = useState(initial.shortDescription);
  const [description, setDescription] = useState(initial.description ?? '');
  const [subjectsText, setSubjectsText] = useState(initial.subjectsCovered.join('\n'));
  const [coverImage, setCoverImage] = useState(initial.coverImage);
  const [coverBg, setCoverBg] = useState(initial.coverBg || '#FFFFFF');
  const [cataloguePdf, setCataloguePdf] = useState<SeriesDocument | undefined>(
    initial.cataloguePdf
  );
  const [orderFormPdf, setOrderFormPdf] = useState<SeriesDocument | undefined>(
    initial.orderFormPdf
  );
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [error, setError] = useState('');

  const resolvedCoverPreview = useResolvedMediaUrl(coverImage);

  const handleCoverUpload = async (file?: File) => {
    if (!file) return;
    setUploadingField('cover');
    try {
      const saved = await saveMediaBlob(file);
      setCoverImage(saved.idbUrl);
    } finally {
      setUploadingField(null);
    }
  };

  const handlePdfUpload = async (kind: 'catalogue' | 'orderForm', file?: File) => {
    if (!file) return;
    setUploadingField(kind);
    try {
      const saved = await saveMediaBlob(file);
      const doc: SeriesDocument = {
        url: saved.idbUrl,
        fileName: saved.fileName,
        sizeLabel: saved.sizeLabel,
      };
      if (kind === 'catalogue') setCataloguePdf(doc);
      else setOrderFormPdf(doc);
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Series title is required.');
      return;
    }

    let slug = initial.slug;
    if (isNew) {
      const base = slugify(cleanTitle) || `series-${Date.now()}`;
      slug = existingSlugs.includes(base) ? `${base}-${Date.now().toString().slice(-4)}` : base;
    }

    const subjects = subjectsText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...initial,
      slug,
      title: cleanTitle,
      medium,
      classGrade: classGrade.trim() || 'Nursery to Class 8',
      tagline: tagline.trim() || undefined,
      shortDescription:
        shortDescription.trim() ||
        `${cleanTitle} (${medium}) school book series from ${classGrade.trim() || 'Nursery to Class 8'}.`,
      description: description.trim() || shortDescription.trim(),
      subjectsCovered: subjects,
      coverImage: coverImage.trim() || '/assets/series/neera.svg',
      coverBg,
      cataloguePdf,
      orderFormPdf,
      supportingResources:
        initial.supportingResources.length > 0 ? initial.supportingResources : DEFAULT_RESOURCES,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border-2 border-[#CBD5E1] bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
          <h3 className="font-display text-xl font-bold text-[#111827]">
            {isNew ? 'Add New Book Series' : `Edit Series — ${initial.title}`}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close series editor"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-[#E2E8F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                Series Name *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Horizon, Jyoti, Blue Heavens"
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                Medium *
              </label>
              <select
                value={medium}
                onChange={(e) => setMedium(e.target.value as 'English Medium' | 'Hindi Medium')}
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
              >
                <option value="English Medium">English Medium</option>
                <option value="Hindi Medium">Hindi Medium</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                Classes Covered
              </label>
              <input
                type="text"
                value={classGrade}
                onChange={(e) => setClassGrade(e.target.value)}
                placeholder="e.g., Nursery to Class 8"
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                Tagline (Optional)
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g., Open a Book, Unlock a Universe"
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Short Description (Shown on Cards) *
            </label>
            <input
              type="text"
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Concise 1-2 line overview of what this series covers"
              className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Detailed Catalogue Description (Shown After Clicking)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Full overview of books, features, and syllabus alignment"
              className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Subjects Covered (One per line)
            </label>
            <textarea
              rows={3}
              value={subjectsText}
              onChange={(e) => setSubjectsText(e.target.value)}
              placeholder={'English Reader & Grammar\nHindi & Vyakaran\nMathematics\nScience & EVS'}
              className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Cover Image Upload */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Series Cover Image
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <div
                className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/15 p-1"
                style={{ backgroundColor: coverBg }}
              >
                {resolvedCoverPreview ? (
                  <img
                    src={resolvedCoverPreview}
                    alt="Cover preview"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <BookOpen className="h-6 w-6 text-[#94A3B8]" />
                )}
              </div>

              <div className="flex flex-1 flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E3A8A] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#1D4ED8]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingField === 'cover' ? 'Uploading...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleCoverUpload(e.target.files?.[0])}
                  />
                </label>

                <label className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-bold text-[#334155]">
                  <span>Frame BG:</span>
                  <input
                    type="color"
                    value={coverBg}
                    onChange={(e) => setCoverBg(e.target.value)}
                    className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
            </div>
            <input
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="Or paste cover image URL (e.g. /assets/series/...)"
              className="mt-2.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#334155]"
            />
          </div>

          {/* Catalogue & Order Form PDFs */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {/* Catalogue PDF */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                  <FileText className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  <span>Catalogue PDF</span>
                </span>
                {cataloguePdf && (
                  <button
                    type="button"
                    onClick={() => setCataloguePdf(undefined)}
                    className="text-[11px] font-bold text-[#B91C1C] hover:underline"
                  >
                    Set Coming Soon
                  </button>
                )}
              </div>
              <p className="mt-1 truncate text-xs font-semibold text-[#475569]">
                {cataloguePdf
                  ? `${cataloguePdf.fileName} (${cataloguePdf.sizeLabel})`
                  : 'Status: Coming Soon'}
              </p>
              <label className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E3A8A] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]">
                <Upload className="h-3.5 w-3.5" />
                <span>
                  {uploadingField === 'catalogue'
                    ? 'Uploading...'
                    : cataloguePdf
                      ? 'Replace Catalogue'
                      : 'Upload Catalogue PDF'}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => void handlePdfUpload('catalogue', e.target.files?.[0])}
                />
              </label>
            </div>

            {/* Order Form PDF */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                  <FileText className="h-3.5 w-3.5 text-[#BE185D]" />
                  <span>Order Form PDF</span>
                </span>
                {orderFormPdf && (
                  <button
                    type="button"
                    onClick={() => setOrderFormPdf(undefined)}
                    className="text-[11px] font-bold text-[#B91C1C] hover:underline"
                  >
                    Set Coming Soon
                  </button>
                )}
              </div>
              <p className="mt-1 truncate text-xs font-semibold text-[#475569]">
                {orderFormPdf
                  ? `${orderFormPdf.fileName} (${orderFormPdf.sizeLabel})`
                  : 'Status: Coming Soon'}
              </p>
              <label className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BE185D] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#9D174D]">
                <Upload className="h-3.5 w-3.5" />
                <span>
                  {uploadingField === 'orderForm'
                    ? 'Uploading...'
                    : orderFormPdf
                      ? 'Replace Order Form'
                      : 'Upload Order Form PDF'}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => void handlePdfUpload('orderForm', e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-[#FEF2F2] px-3 py-2 text-xs font-bold text-[#B91C1C]">
              {error}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-2.5 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-full border border-[#CBD5E1] bg-white px-5 py-2 text-xs font-extrabold text-[#334155] hover:bg-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploadingField !== null}
              className="min-h-[42px] rounded-full bg-[#15803D] px-6 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#166534] disabled:opacity-60"
            >
              {isNew ? 'Add Series' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AdminSeriesManager() {
  const { seriesList, saveSeries, deleteSeries, resetSeriesToDefault } = useSiteData();
  const [mediumFilter, setMediumFilter] = useState<'All' | 'English Medium' | 'Hindi Medium'>(
    'All'
  );
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<{ item: BookProduct; isNew: boolean } | null>(null);

  const filtered = seriesList.filter((s) => {
    const matchesMed = mediumFilter === 'All' || s.medium === mediumFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.shortDescription.toLowerCase().includes(q) ||
      s.classGrade.toLowerCase().includes(q);
    return matchesMed && matchesSearch;
  });

  const handleCreateNew = () => {
    setEditing({
      isNew: true,
      item: {
        slug: '',
        title: '',
        classGrade: 'Nursery to Class 8',
        medium: 'English Medium',
        coverImage: '/assets/series/neera.svg',
        coverBg: '#FFFFFF',
        shortDescription: '',
        subjectsCovered: [],
        description: '',
        supportingResources: DEFAULT_RESOURCES,
      },
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            Series, Catalogues &amp; Order Forms
          </h2>
          <p className="text-xs font-medium text-[#4B5563]">
            Add new series, edit descriptions &amp; covers, or upload/update Catalogue and Order
            Form PDFs.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all series back to built-in defaults?')) {
                resetSeriesToDefault();
              }
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-extrabold text-[#475569] hover:bg-[#F8FAFC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={handleCreateNew}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1E3A8A] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#BE185D]"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Series</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['All', 'English Medium', 'Hindi Medium'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMediumFilter(tab)}
              className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-extrabold transition-colors ${
                mediumFilter === tab
                  ? 'bg-[#111827] text-white'
                  : 'border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#111827]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search series..."
            className="w-full rounded-full border border-[#CBD5E1] bg-white py-2 pl-9 pr-3.5 text-xs font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none"
          />
        </div>
      </div>

      {/* Series List */}
      <div className="space-y-3">
        {filtered.map((series) => (
          <SeriesPreviewRow
            key={series.slug}
            series={series}
            onEdit={(s) => setEditing({ item: s, isNew: false })}
            onDelete={(s) => {
              if (window.confirm(`Remove "${s.title}" (${s.medium}) from the catalogue?`)) {
                deleteSeries(s.slug);
              }
            }}
          />
        ))}
        {filtered.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm font-semibold text-[#64748B]">
            No matching series found.
          </p>
        )}
      </div>

      {editing && (
        <SeriesEditorModal
          initial={editing.item}
          isNew={editing.isNew}
          existingSlugs={seriesList.map((s) => s.slug)}
          onSave={(saved) => {
            saveSeries(saved);
            setEditing(null);
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
