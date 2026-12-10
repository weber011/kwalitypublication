import { useState, type FormEvent } from 'react';
import { Film, Image as ImageIcon, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { type GalleryVideoItem } from '../../data/gallery';
import { useSiteData } from '../../context/SiteDataContext';
import { saveMediaBlob, useResolvedMediaUrl } from '../../utils/mediaDb';

function GalleryAdminCard({
  item,
  onDelete,
}: {
  item: GalleryVideoItem;
  onDelete: (item: GalleryVideoItem) => void;
}) {
  const mediaSrc = useResolvedMediaUrl(item.src);
  const isImage = item.mediaType === 'image';

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#E2E8F0] bg-white shadow-2xs">
      <div className="relative aspect-[9/12] w-full overflow-hidden bg-[#0F172A]">
        {isImage ? (
          <img
            src={mediaSrc || item.src}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            src={mediaSrc || item.src}
            muted
            playsInline
            preload="metadata"
            controls
            className="h-full w-full object-cover"
          />
        )}
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E3A8A] shadow-xs">
          {isImage ? <ImageIcon className="h-3 w-3" /> : <Film className="h-3 w-3" />}
          <span>
            {isImage ? `Photo ${item.number}` : `Reel ${item.number} • ${item.duration}`}
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <h4 className="font-display text-sm font-bold text-[#111827]">{item.title}</h4>
          <p className="mt-0.5 line-clamp-2 text-xs font-medium text-[#4B5563]">{item.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onDelete(item)}
          className="mt-3 inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-extrabold text-[#B91C1C] hover:bg-[#FEE2E2]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Remove from Gallery</span>
        </button>
      </div>
    </div>
  );
}

export function AdminGalleryManager() {
  const { galleryItems, saveGalleryItem, deleteGalleryItem, resetGalleryToDefault } =
    useSiteData();

  const [mediaType, setMediaType] = useState<'video' | 'image'>('image');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [duration, setDuration] = useState('00:45');
  const [src, setSrc] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const saved = await saveMediaBlob(file);
      setSrc(saved.idbUrl);
      if (!title.trim()) {
        setTitle(file.name.replace(/\.[^.]+$/, ''));
      }
      if (file.type.startsWith('video/')) setMediaType('video');
      else if (file.type.startsWith('image/')) setMediaType('image');
    } finally {
      setUploading(false);
    }
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Please enter a title.');
      return;
    }
    if (!src.trim()) {
      setError('Please upload a video/image file or paste a valid URL.');
      return;
    }

    saveGalleryItem({
      id: `gal-${Date.now()}`,
      number: String(galleryItems.length + 1).padStart(2, '0'),
      title: title.trim(),
      subtitle: subtitle.trim() || 'Kwality Publications • Gallery Showcase',
      duration: mediaType === 'video' ? duration.trim() || '00:45' : 'Photo',
      src: src.trim(),
      mediaType,
    });

    setTitle('');
    setSubtitle('');
    setSrc('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            Gallery Section (Videos &amp; Images)
          </h2>
          <p className="text-xs font-medium text-[#4B5563]">
            Add new videos or images, or remove existing ones. Changes update the live responsive
            Gallery reel immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Restore the default gallery items?')) {
              resetGalleryToDefault();
            }
          }}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-extrabold text-[#475569] hover:bg-[#F8FAFC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Add New Media Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border-2 border-[#BFDBFE] bg-[#F8FAFF] p-4 sm:p-5"
      >
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#1E3A8A]">
          <Plus className="h-4 w-4" />
          <span>Add New Video or Image</span>
        </h3>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Media Type
            </label>
            <select
              value={mediaType}
              onChange={(e) => setMediaType(e.target.value as 'video' | 'image')}
              className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-semibold text-[#0F172A]"
            >
              <option value="image">Image / Photo</option>
              <option value="video">Video Reel</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., School Exhibition Highlight"
              className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g., Kwality Publications • 2027"
              className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
          </div>

          {mediaType === 'video' && (
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="00:45"
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-semibold text-[#0F172A]"
              />
            </div>
          )}
        </div>

        <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E3A8A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]">
            <Upload className="h-4 w-4" />
            <span>{uploading ? 'Uploading...' : `Upload ${mediaType === 'image' ? 'Image' : 'Video'}`}</span>
            <input
              type="file"
              accept={mediaType === 'image' ? 'image/*' : 'video/*'}
              className="hidden"
              onChange={(e) => void handleFileUpload(e.target.files?.[0])}
            />
          </label>

          <input
            type="text"
            value={src}
            onChange={(e) => setSrc(e.target.value)}
            placeholder="Or paste direct media URL (/assets/... or https://...)"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#334155]"
          />

          <button
            type="submit"
            disabled={uploading}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#166534] disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            <span>Add to Gallery</span>
          </button>
        </div>

        {error && (
          <p className="mt-2.5 rounded-xl bg-[#FEF2F2] px-3 py-2 text-xs font-bold text-[#B91C1C]">
            {error}
          </p>
        )}
      </form>

      {/* Current Gallery Items */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <GalleryAdminCard
            key={item.id}
            item={item}
            onDelete={(g) => {
              if (window.confirm(`Remove "${g.title}" from the Gallery?`)) {
                deleteGalleryItem(g.id);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
