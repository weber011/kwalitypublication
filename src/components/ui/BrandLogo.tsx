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
      className="group inline-flex min-w-0 max-w-full items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] sm:gap-3.5"
      aria-label={`${BUSINESS_CONFIG.companyName} — Home`}
    >
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0D0709] p-1 transition-transform duration-200 group-hover:scale-[1.03] ${
          isDarkBg
            ? 'ring-2 ring-white/80 shadow-md'
            : 'ring-2 ring-[#B91C1C] shadow-sm'
        } ${compact ? 'h-10 w-12 sm:h-11 sm:w-13' : 'h-11 w-13 sm:h-13 sm:w-16'}`}
      >
        <img
          src={BUSINESS_CONFIG.assets.logo}
          alt={`${BUSINESS_CONFIG.companyName} official logo`}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          style={{ fontFamily: '"Fredoka", "Outfit", sans-serif' }}
          className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[15px] font-bold tracking-[0.03em] sm:gap-2 sm:text-[1.4rem] sm:tracking-[0.04em]"
        >
          <span className={isDarkBg ? 'text-white' : 'text-[#B91C1C]'}>
            Kwality
          </span>
          <span
            className={`relative pb-0.5 font-extrabold ${
              isDarkBg ? 'text-[#FCA5A5]' : 'text-[#1E3A8A]'
            }`}
          >
            Publications
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full sm:h-[2.5px] ${
                isDarkBg ? 'bg-[#FCA5A5]/70' : 'bg-[#B91C1C]'
              }`}
            />
          </span>
        </span>
        <span
          className={`mt-1 truncate text-[9px] font-bold uppercase tracking-[0.14em] sm:mt-1.5 sm:text-[11px] sm:tracking-[0.22em] ${
            isDarkBg ? 'text-white/75' : 'text-[#475569]'
          }`}
        >
          Est. {BUSINESS_CONFIG.establishedYear} • Meerut
        </span>
      </span>
    </Link>
  );
}
