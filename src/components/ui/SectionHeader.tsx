import type { ReactNode } from 'react';

export type SectionHeaderAccent =
  | 'sky'
  | 'lime'
  | 'sunny'
  | 'coral'
  | 'fresh'
  | 'purple'
  | 'pink'
  | 'maroon'
  | 'combo1'
  | 'combo2'
  | 'combo3'
  | 'combo4'
  | 'combo5'
  | 'combo6'
  | 'combo7'
  | 'combo8'
  | 'combo9'
  | 'combo10';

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
  combo1: {
    badge: 'bg-[#B91C1C] text-white border-2 border-[#991B1B]',
    dot: 'bg-[#D97706]',
    title: 'text-[#111827]',
  },
  combo2: {
    badge: 'bg-[#BE185D] text-white border-2 border-[#1E3A8A]',
    dot: 'bg-[#1E3A8A]',
    title: 'text-[#111827]',
  },
  combo3: {
    badge: 'bg-[#EA580C] text-white border-2 border-[#B91C1C]',
    dot: 'bg-[#B91C1C]',
    title: 'text-[#111827]',
  },
  combo4: {
    badge: 'bg-[#1D4ED8] text-white border-2 border-[#B91C1C]',
    dot: 'bg-[#DC2626]',
    title: 'text-[#111827]',
  },
  combo5: {
    badge: 'bg-[#BE185D] text-white border-2 border-[#78350F]',
    dot: 'bg-[#78350F]',
    title: 'text-[#111827]',
  },
  combo6: {
    badge: 'bg-[#15803D] text-white border-2 border-[#BE185D]',
    dot: 'bg-[#BE185D]',
    title: 'text-[#111827]',
  },
  combo7: {
    badge: 'bg-[#0F766E] text-white border-2 border-[#B91C1C]',
    dot: 'bg-[#DC2626]',
    title: 'text-[#111827]',
  },
  combo8: {
    badge: 'bg-[#1E3A8A] text-white border-2 border-[#C2410C]',
    dot: 'bg-[#EA580C]',
    title: 'text-[#111827]',
  },
  combo9: {
    badge: 'bg-[#15803D] text-white border-2 border-[#6D28D9]',
    dot: 'bg-[#6D28D9]',
    title: 'text-[#111827]',
  },
  combo10: {
    badge: 'bg-[#9D174D] text-white border-2 border-[#78350F]',
    dot: 'bg-[#78350F]',
    title: 'text-[#111827]',
  },
  sky: {
    badge: 'bg-[#1E3A8A] text-white border-2 border-[#BE185D]',
    dot: 'bg-[#BE185D]',
    title: 'text-[#111827]',
  },
  lime: {
    badge: 'bg-[#15803D] text-white border-2 border-[#BE185D]',
    dot: 'bg-[#BE185D]',
    title: 'text-[#111827]',
  },
  sunny: {
    badge: 'bg-[#B91C1C] text-white border-2 border-[#D97706]',
    dot: 'bg-[#D97706]',
    title: 'text-[#111827]',
  },
  coral: {
    badge: 'bg-[#EA580C] text-white border-2 border-[#B91C1C]',
    dot: 'bg-[#B91C1C]',
    title: 'text-[#111827]',
  },
  fresh: {
    badge: 'bg-[#15803D] text-white border-2 border-[#0F766E]',
    dot: 'bg-white',
    title: 'text-[#111827]',
  },
  purple: {
    badge: 'bg-[#1D4ED8] text-white border-2 border-[#B91C1C]',
    dot: 'bg-[#DC2626]',
    title: 'text-[#111827]',
  },
  pink: {
    badge: 'bg-[#BE185D] text-white border-2 border-[#78350F]',
    dot: 'bg-[#78350F]',
    title: 'text-[#111827]',
  },
  maroon: {
    badge: 'bg-[#B91C1C] text-white border-2 border-[#1E3A8A]',
    dot: 'bg-[#1E3A8A]',
    title: 'text-[#111827]',
  },
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  accent = 'combo1',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';
  const palette = ACCENT_MAP[accent];

  return (
    <div className={`${isCentered ? 'mx-auto text-center' : 'text-left'} max-w-3xl`}>
      {eyebrow && (
        <div
          className={`cta-shine mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-[0.15em] shadow-[0_0_16px_rgba(0,0,0,0.08)] ${
            isDark ? 'border-2 border-[#B91C1C] bg-[#B91C1C] text-white' : palette.badge
          }`}
        >
          <span
            className={`inline-block h-2.5 w-2.5 animate-pulse rounded-full ${isDark ? 'bg-[#FDE047]' : palette.dot}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isDark ? 'text-[#111827]' : palette.title
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#374151] sm:mt-4 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
