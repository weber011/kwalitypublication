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
    badge: 'bg-[#FFD93D] text-[#111827] border-2 border-[#4D96FF]',
    dot: 'bg-[#4D96FF]',
    title: 'text-[#111827]',
  },
  combo2: {
    badge: 'bg-[#FF8FAB] text-[#111827] border-2 border-[#B8A1FF]',
    dot: 'bg-[#111827]',
    title: 'text-[#111827]',
  },
  combo3: {
    badge: 'bg-[#FF914D] text-[#111827] border-2 border-[#40C9C6]',
    dot: 'bg-[#40C9C6]',
    title: 'text-[#111827]',
  },
  combo4: {
    badge: 'bg-[#8B5CF6] text-white border-2 border-[#FFE45E]',
    dot: 'bg-[#FFE45E]',
    title: 'text-[#111827]',
  },
  combo5: {
    badge: 'bg-[#FF4D4D] text-white border-2 border-[#3987E8]',
    dot: 'bg-[#FFD93D]',
    title: 'text-[#111827]',
  },
  combo6: {
    badge: 'bg-[#FFC6A8] text-[#111827] border-2 border-[#9BE7C4]',
    dot: 'bg-[#111827]',
    title: 'text-[#111827]',
  },
  combo7: {
    badge: 'bg-[#38B2AC] text-white border-2 border-[#FF6B6B]',
    dot: 'bg-[#FFF4D6]',
    title: 'text-[#111827]',
  },
  combo8: {
    badge: 'bg-[#A8DADC] text-[#111827] border-2 border-[#FFB5A7]',
    dot: 'bg-[#111827]',
    title: 'text-[#111827]',
  },
  combo9: {
    badge: 'bg-[#9B5DE5] text-white border-2 border-[#B7E778]',
    dot: 'bg-[#FF914D]',
    title: 'text-[#111827]',
  },
  combo10: {
    badge: 'bg-[#FFE8A3] text-[#111827] border-2 border-[#FFB5C8]',
    dot: 'bg-[#111827]',
    title: 'text-[#111827]',
  },
  sky: {
    badge: 'bg-[#4D96FF] text-white border-2 border-[#FFD93D]',
    dot: 'bg-[#FFD93D]',
    title: 'text-[#111827]',
  },
  lime: {
    badge: 'bg-[#B7E778] text-[#111827] border-2 border-[#9B5DE5]',
    dot: 'bg-[#FF914D]',
    title: 'text-[#111827]',
  },
  sunny: {
    badge: 'bg-[#FFD93D] text-[#111827] border-2 border-[#4D96FF]',
    dot: 'bg-[#4D96FF]',
    title: 'text-[#111827]',
  },
  coral: {
    badge: 'bg-[#FF6B6B] text-white border-2 border-[#38B2AC]',
    dot: 'bg-[#FFF4D6]',
    title: 'text-[#111827]',
  },
  fresh: {
    badge: 'bg-[#9BE7C4] text-[#111827] border-2 border-[#FFC6A8]',
    dot: 'bg-[#111827]',
    title: 'text-[#111827]',
  },
  purple: {
    badge: 'bg-[#8B5CF6] text-white border-2 border-[#FFE45E]',
    dot: 'bg-[#FFE45E]',
    title: 'text-[#111827]',
  },
  pink: {
    badge: 'bg-[#FF8FAB] text-[#111827] border-2 border-[#B8A1FF]',
    dot: 'bg-[#111827]',
    title: 'text-[#111827]',
  },
  maroon: {
    badge: 'bg-[#FF4D4D] text-white border-2 border-[#FFD93D]',
    dot: 'bg-[#3987E8]',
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
          className={`mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-[0.15em] shadow-2xs ${
            isDark ? 'border-2 border-[#4D96FF] bg-[#FFD93D] text-[#111827]' : palette.badge
          }`}
        >
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${isDark ? 'bg-[#4D96FF]' : palette.dot}`}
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
