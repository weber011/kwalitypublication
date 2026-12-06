import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';

interface BrandLogoProps {
  variant?: 'light-bg' | 'dark-bg';
  compact?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ variant = 'light-bg', compact = false, onClick }: BrandLogoProps) {
  const isDarkBg = variant === 'dark-bg';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-3.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D96FF]"
      aria-label={`${BUSINESS_CONFIG.companyName} — Home`}
    >
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0D0709] p-1 transition-transform duration-200 group-hover:scale-[1.03] ${
          isDarkBg
            ? 'ring-2 ring-[#FFD93D] shadow-md'
            : 'ring-2 ring-[#4D96FF] shadow-sm'
        } ${compact ? 'h-11 w-13' : 'h-12 w-14 sm:h-13 sm:w-16'}`}
      >
        <img
          src={BUSINESS_CONFIG.assets.logo}
          alt={`${BUSINESS_CONFIG.companyName} official logo`}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          style={{ fontFamily: '"Outfit", "Fredoka", sans-serif' }}
          className={`flex flex-wrap items-center gap-1.5 text-base font-extrabold tracking-[0.03em] sm:text-xl ${
            isDarkBg ? 'text-white' : 'text-[#111827]'
          }`}
        >
          <span>Kwality</span>
          <span className="rounded-lg bg-[#FFD93D] px-2 py-0.5 text-[#111827] shadow-2xs">
            Publications
          </span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] sm:text-[11px] ${
            isDarkBg ? 'text-[#FFD93D]' : 'text-[#4D96FF]'
          }`}
        >
          Est. {BUSINESS_CONFIG.establishedYear} • Meerut
        </span>
      </span>
    </Link>
  );
}
