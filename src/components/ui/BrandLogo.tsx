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
      className="group inline-flex shrink-0 items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C97] sm:gap-2.5"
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
      <span className="flex shrink-0 flex-col leading-none">
        <span
          style={{ fontFamily: '"Fredoka", "Outfit", sans-serif' }}
          className={`flex items-baseline leading-none tracking-[0.02em] ${
            compact
              ? 'flex-col sm:flex-row sm:gap-1.5 lg:flex-col lg:gap-0'
              : 'flex-row flex-wrap gap-x-1.5'
          }`}
        >
          <span
            className={`whitespace-nowrap font-bold ${
              compact
                ? 'text-[22px] leading-[0.98] min-[380px]:text-[24px] sm:text-[24px] lg:text-[18px] xl:text-[19px]'
                : 'text-[22px] sm:text-[26px]'
            } ${isDarkBg ? 'text-white' : 'text-[#0B4EA2]'}`}
          >
            Kwality
          </span>
          <span
            className={`relative whitespace-nowrap pb-0.5 font-extrabold ${
              compact
                ? 'text-[17px] leading-[1.08] min-[380px]:text-[18.5px] sm:text-[24px] sm:leading-none lg:text-[15.5px] lg:leading-[1.1] xl:text-[16.5px]'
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
          className={`mt-1 whitespace-nowrap text-[9.5px] font-bold uppercase tracking-[0.13em] sm:mt-1.5 sm:text-[10.5px] sm:tracking-[0.18em] lg:mt-0.5 lg:text-[9px] lg:tracking-[0.12em] ${
            isDarkBg ? 'text-white/75' : 'text-[#475569]'
          }`}
        >
          Est. {BUSINESS_CONFIG.establishedYear} • Meerut
        </span>
      </span>
    </Link>
  );
}
