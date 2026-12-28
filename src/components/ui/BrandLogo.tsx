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
      className="group inline-flex min-w-0 max-w-full items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C97] sm:gap-2.5"
      aria-label={`${BUSINESS_CONFIG.companyName} — Home`}
    >
      <img
        src={BUSINESS_CONFIG.assets.logo}
        alt={`${BUSINESS_CONFIG.companyName} official logo`}
        className={`block w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] ${
          compact
            ? 'h-11 sm:h-12 lg:h-10 xl:h-11'
            : 'h-12 sm:h-14'
        }`}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          style={{ fontFamily: '"Fredoka", "Outfit", sans-serif' }}
          className={`flex items-baseline leading-none tracking-[0.02em] ${
            compact
              ? 'flex-col sm:flex-row sm:gap-1.5 lg:flex-nowrap'
              : 'flex-row flex-wrap gap-x-1.5'
          }`}
        >
          <span
            className={`font-bold ${
              compact
                ? 'text-[21px] leading-[1] min-[380px]:text-[23px] sm:text-[24px] lg:text-[19px] xl:text-[22px]'
                : 'text-[22px] sm:text-[26px]'
            } ${isDarkBg ? 'text-white' : 'text-[#0B4EA2]'}`}
          >
            Kwality
          </span>
          <span
            className={`relative pb-0.5 font-extrabold ${
              compact
                ? 'text-[16px] leading-[1.08] min-[380px]:text-[17.5px] sm:text-[24px] sm:leading-none lg:text-[19px] xl:text-[22px]'
                : 'text-[20px] sm:text-[26px]'
            } ${isDarkBg ? 'text-[#86EFAC]' : 'text-[#15803D]'}`}
          >
            Publications
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full sm:h-[2.5px] ${
                isDarkBg
                  ? 'bg-[#86EFAC]/75'
                  : 'bg-gradient-to-r from-[#0B4EA2] via-[#DC2626] to-[#15803D]'
              }`}
            />
          </span>
        </span>
        <span
          className={`mt-1 truncate text-[9.5px] font-bold uppercase tracking-[0.14em] sm:mt-1.5 sm:text-[11px] sm:tracking-[0.2em] ${
            isDarkBg ? 'text-white/75' : 'text-[#475569]'
          }`}
        >
          Est. {BUSINESS_CONFIG.establishedYear} • Meerut
        </span>
      </span>
    </Link>
  );
}
