import type { ReactNode } from 'react';

export type SectionHeaderAccent =
  | 'sky'
  | 'lime'
  | 'sunny'
  | 'coral'
  | 'fresh'
  | 'purple'
  | 'pink'
  | 'maroon';

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  accent?: SectionHeaderAccent;
}

const ACCENT_MAP: Record<
  SectionHeaderAccent,
  { badge: string; dot: string; title: string }
> = {
  sky: {
    badge: 'bg-white text-[#5B21B6] border-2 border-[#C4B5FD]',
    dot: 'bg-[#7C3AED]',
    title: 'text-[#1E1B4B]',
  },
  lime: {
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border-2 border-[#C4B5FD]',
    dot: 'bg-[#7C3AED]',
    title: 'text-[#1E1B4B]',
  },
  sunny: {
    badge: 'bg-[#F5F0FF] text-[#4C1D95] border-2 border-[#DDD6FE]',
    dot: 'bg-[#8B5CF6]',
    title: 'text-[#1E1B4B]',
  },
  coral: {
    badge: 'bg-[#FDF2F8] text-[#BE185D] border-2 border-[#FBCFE8]',
    dot: 'bg-[#EC4899]',
    title: 'text-[#1E1B4B]',
  },
  fresh: {
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border-2 border-[#C4B5FD]',
    dot: 'bg-[#8B5CF6]',
    title: 'text-[#1E1B4B]',
  },
  purple: {
    badge: 'bg-white text-[#5B21B6] border-2 border-[#C4B5FD]',
    dot: 'bg-[#7C3AED]',
    title: 'text-[#1E1B4B]',
  },
  pink: {
    badge: 'bg-[#FDF2F8] text-[#BE185D] border-2 border-[#FBCFE8]',
    dot: 'bg-[#EC4899]',
    title: 'text-[#1E1B4B]',
  },
  maroon: {
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border-2 border-[#C4B5FD]',
    dot: 'bg-[#7C3AED]',
    title: 'text-[#1E1B4B]',
  },
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  accent = 'purple',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';
  const palette = ACCENT_MAP[accent];

  return (
    <div className={`${isCentered ? 'mx-auto text-center' : 'text-left'} max-w-3xl`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-[0.15em] shadow-2xs ${
            isDark ? 'border-2 border-[#C4B5FD] bg-white text-[#5B21B6]' : palette.badge
          }`}
        >
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${isDark ? 'bg-[#7C3AED]' : palette.dot}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isDark ? 'text-[#1E1B4B]' : palette.title
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5B527A] sm:mt-4 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
