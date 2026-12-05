import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { OPEN_SECTION_EVENT } from '../../utils/sectionNavigation';

export type MobileDropdownVariant =
  | 'ivory'
  | 'cream'
  | 'dark'
  | 'sky'
  | 'lime'
  | 'sunny'
  | 'coral'
  | 'fresh'
  | 'purple'
  | 'pink'
  | 'orange';

interface MobileDropdownProps {
  sectionId?: string;
  label: string;
  sublabel?: string;
  badge?: string;
  icon?: ReactNode;
  variant?: MobileDropdownVariant;
  className?: string;
  onOpenChange?: (open: boolean) => void;
  /** When set (homepage portal mode), clicking opens this dedicated route instead of an inline dropdown. */
  to?: string;
  /** When true (rendered inside a dedicated route page), displays children directly in full. */
  standalone?: boolean;
  children?: ReactNode;
}

const VARIANT_STYLES: Record<
  MobileDropdownVariant,
  { button: string; iconBox: string; badge: string; sublabel: string; chevronBox: string }
> = {
  ivory: {
    button:
      'border-[#DDD6FE] bg-white text-[#4C1D95] shadow-xs hover:border-[#8B5CF6] hover:bg-[#FAF7FF]',
    iconBox: 'bg-[#F5F0FF] text-[#6D28D9]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#DDD6FE]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#EFE7FF] text-[#5B21B6]',
  },
  cream: {
    button:
      'border-[#DDD6FE] bg-white text-[#4C1D95] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-white text-[#5B21B6] border border-[#C4B5FD]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#F5F0FF] text-[#6D28D9]',
  },
  sky: {
    button:
      'border-[#DDD6FE] bg-white text-[#1E1B4B] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#DDD6FE]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#EFE7FF] text-[#5B21B6]',
  },
  lime: {
    button:
      'border-[#C4B5FD] bg-white text-[#4C1D95] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-[#FDF2F8] text-[#BE185D] border border-[#FBCFE8]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#7C3AED] text-white',
  },
  sunny: {
    button:
      'border-[#DDD6FE] bg-white text-[#4C1D95] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#C4B5FD]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#EFE7FF] text-[#5B21B6]',
  },
  coral: {
    button:
      'border-[#FBCFE8] bg-white text-[#4C1D95] shadow-xs hover:border-[#EC4899] hover:bg-[#FDF2F8]',
    iconBox: 'bg-[#FCE7F3] text-[#BE185D]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#DDD6FE]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#FCE7F3] text-[#BE185D]',
  },
  fresh: {
    button:
      'border-[#C4B5FD] bg-white text-[#4C1D95] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-white text-[#5B21B6] border border-[#DDD6FE]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#EFE7FF] text-[#5B21B6]',
  },
  purple: {
    button:
      'border-[#C4B5FD] bg-white text-[#4C1D95] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-[#FDF2F8] text-[#BE185D] border border-[#FBCFE8]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#7C3AED] text-white',
  },
  pink: {
    button:
      'border-[#FBCFE8] bg-white text-[#4C1D95] shadow-xs hover:border-[#EC4899] hover:bg-[#FDF2F8]',
    iconBox: 'bg-[#FCE7F3] text-[#BE185D]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#DDD6FE]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#FCE7F3] text-[#BE185D]',
  },
  orange: {
    button:
      'border-[#DDD6FE] bg-white text-[#4C1D95] shadow-xs hover:border-[#8B5CF6] hover:bg-[#FAF7FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#DDD6FE]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#EFE7FF] text-[#5B21B6]',
  },
  dark: {
    button:
      'border-[#C4B5FD] bg-white text-[#4C1D95] shadow-xs hover:border-[#7C3AED] hover:bg-[#F5F0FF]',
    iconBox: 'bg-[#EFE7FF] text-[#6D28D9]',
    badge: 'bg-[#F5F0FF] text-[#5B21B6] border border-[#C4B5FD]',
    sublabel: 'text-[#5B527A]',
    chevronBox: 'bg-[#7C3AED] text-white',
  },
};

export function MobileDropdown({
  sectionId,
  label,
  sublabel,
  badge,
  icon,
  variant = 'sky',
  className = '',
  onOpenChange,
  to,
  standalone = false,
  children,
}: MobileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const setOpenState = (next: boolean) => {
    setIsOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!sectionId || to || standalone) return;

    const hashId = window.location.hash.replace('#', '');
    if (hashId === sectionId) {
      setOpenState(true);
    }

    const handleOpenEvent = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail === sectionId) {
        setOpenState(true);
      }
    };

    window.addEventListener(OPEN_SECTION_EVENT, handleOpenEvent);
    return () => window.removeEventListener(OPEN_SECTION_EVENT, handleOpenEvent);
  }, [sectionId, to, standalone]);

  const styles = VARIANT_STYLES[variant];

  // Standalone full-page view: render all detailed material directly without any dropdown/wrapper
  if (standalone) {
    return <div className={className}>{children}</div>;
  }

  // Portal Link Card mode: opens a new page instead of dropdown toggle
  if (to) {
    return (
      <div className={`mx-auto mt-6 max-w-3xl ${className}`}>
        <Link
          to={to}
          className={`group flex w-full items-center justify-between gap-4 rounded-3xl border-2 px-5 py-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7FF] sm:px-6 sm:py-5 ${styles.button}`}
        >
          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
            {icon && (
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-2xs transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12 ${styles.iconBox}`}
              >
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base font-extrabold leading-snug sm:text-lg">
                  {label}
                </span>
                {badge && (
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${styles.badge}`}
                  >
                    {badge}
                  </span>
                )}
              </div>
              {sublabel && (
                <p className={`mt-0.5 text-xs font-semibold sm:text-sm ${styles.sublabel}`}>
                  {sublabel}
                </p>
              )}
            </div>
          </div>

          <span
            className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold transition-transform duration-200 group-hover:translate-x-0.5 sm:px-4 ${styles.chevronBox}`}
            aria-hidden="true"
          >
            <span className="hidden sm:inline">View Details</span>
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Legacy mobile-only dropdown trigger (only if no `to` route provided) */}
      <div className="mt-5 md:hidden">
        <button
          type="button"
          onClick={() => setOpenState(!isOpen)}
          aria-expanded={isOpen}
          className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-all active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7FF] ${styles.button}`}
        >
          <div className="flex min-w-0 items-center gap-3">
            {icon && (
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles.iconBox}`}
              >
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base font-extrabold leading-snug">{label}</span>
                {badge && (
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${styles.badge}`}
                  >
                    {badge}
                  </span>
                )}
              </div>
              {sublabel && (
                <p className={`mt-0.5 truncate text-xs font-semibold ${styles.sublabel}`}>
                  {isOpen ? 'Tap to collapse' : sublabel}
                </p>
              )}
            </div>
          </div>

          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${styles.chevronBox} ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
            aria-hidden="true"
          >
            <ChevronDown className="h-5 w-5" />
          </span>
        </button>
      </div>

      <div className={isOpen ? 'mobile-dropdown-open block' : 'hidden md:block'}>{children}</div>
    </div>
  );
}
