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
      className="group inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
      aria-label={`${BUSINESS_CONFIG.companyName} — Home`}
    >
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0D0709] p-1 transition-transform duration-200 group-hover:scale-[1.03] ${
          isDarkBg
            ? 'ring-2 ring-[#C4B5FD] shadow-md'
            : 'ring-2 ring-[#8B5CF6]/70 shadow-sm'
        } ${compact ? 'h-10 w-12' : 'h-11 w-14 sm:h-12 sm:w-16'}`}
      >
        <img
          src={BUSINESS_CONFIG.assets.logo}
          alt={`${BUSINESS_CONFIG.companyName} official logo`}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-base font-bold tracking-tight sm:text-lg ${
            isDarkBg ? 'text-white' : 'text-[#4C1D95]'
          }`}
        >
          {BUSINESS_CONFIG.companyName}
        </span>
        <span
          className={`text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px] ${
            isDarkBg ? 'text-[#DDD6FE]' : 'text-[#7C3AED]'
          }`}
        >
          Est. {BUSINESS_CONFIG.establishedYear} • Meerut
        </span>
      </span>
    </Link>
  );
}
