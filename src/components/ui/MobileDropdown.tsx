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
  | 'orange'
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
  combo1: {
    button: 'border-[#4D96FF] bg-white text-[#111827] shadow-sm hover:border-[#FFD93D]',
    iconBox: 'bg-[#FFD93D] text-[#111827]',
    badge: 'bg-[#4D96FF] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#4D96FF] text-white',
  },
  combo2: {
    button: 'border-[#B8A1FF] bg-white text-[#111827] shadow-sm hover:border-[#FF8FAB]',
    iconBox: 'bg-[#FF8FAB] text-[#111827]',
    badge: 'bg-[#B8A1FF] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#FF8FAB] text-[#111827]',
  },
  combo3: {
    button: 'border-[#FF914D] bg-white text-[#111827] shadow-sm hover:border-[#40C9C6]',
    iconBox: 'bg-[#FF914D] text-[#111827]',
    badge: 'bg-[#40C9C6] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#40C9C6] text-[#111827]',
  },
  combo4: {
    button: 'border-[#8B5CF6] bg-white text-[#111827] shadow-sm hover:border-[#FFE45E]',
    iconBox: 'bg-[#8B5CF6] text-white',
    badge: 'bg-[#FFE45E] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#8B5CF6] text-white',
  },
  combo5: {
    button: 'border-[#3987E8] bg-white text-[#111827] shadow-sm hover:border-[#FF4D4D]',
    iconBox: 'bg-[#FF4D4D] text-white',
    badge: 'bg-[#FFD93D] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#3987E8] text-white',
  },
  combo6: {
    button: 'border-[#9BE7C4] bg-white text-[#111827] shadow-sm hover:border-[#FFC6A8]',
    iconBox: 'bg-[#FFC6A8] text-[#111827]',
    badge: 'bg-[#9BE7C4] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#9BE7C4] text-[#111827]',
  },
  combo7: {
    button: 'border-[#38B2AC] bg-white text-[#111827] shadow-sm hover:border-[#FF6B6B]',
    iconBox: 'bg-[#FF6B6B] text-white',
    badge: 'bg-[#FFF4D6] text-[#111827] border border-[#38B2AC]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#38B2AC] text-white',
  },
  combo8: {
    button: 'border-[#A8DADC] bg-white text-[#111827] shadow-sm hover:border-[#FFB5A7]',
    iconBox: 'bg-[#FFB5A7] text-[#111827]',
    badge: 'bg-[#A8DADC] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#FFB5A7] text-[#111827]',
  },
  combo9: {
    button: 'border-[#9B5DE5] bg-white text-[#111827] shadow-sm hover:border-[#FF914D]',
    iconBox: 'bg-[#B7E778] text-[#111827]',
    badge: 'bg-[#FF914D] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#9B5DE5] text-white',
  },
  combo10: {
    button: 'border-[#FFB5C8] bg-white text-[#111827] shadow-sm hover:border-[#FFE8A3]',
    iconBox: 'bg-[#FFE8A3] text-[#111827]',
    badge: 'bg-[#FFB5C8] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#FFB5C8] text-[#111827]',
  },
  ivory: {
    button: 'border-[#4D96FF] bg-white text-[#111827] shadow-sm hover:border-[#FFD93D]',
    iconBox: 'bg-[#FFD93D] text-[#111827]',
    badge: 'bg-[#4D96FF] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#4D96FF] text-white',
  },
  cream: {
    button: 'border-[#38B2AC] bg-white text-[#111827] shadow-sm hover:border-[#FF6B6B]',
    iconBox: 'bg-[#FFF4D6] text-[#111827]',
    badge: 'bg-[#38B2AC] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#FF6B6B] text-white',
  },
  sky: {
    button: 'border-[#4D96FF] bg-white text-[#111827] shadow-sm hover:border-[#FFD93D]',
    iconBox: 'bg-[#4D96FF] text-white',
    badge: 'bg-[#FFD93D] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#4D96FF] text-white',
  },
  lime: {
    button: 'border-[#B7E778] bg-white text-[#111827] shadow-sm hover:border-[#9B5DE5]',
    iconBox: 'bg-[#B7E778] text-[#111827]',
    badge: 'bg-[#9B5DE5] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#9B5DE5] text-white',
  },
  sunny: {
    button: 'border-[#FFD93D] bg-white text-[#111827] shadow-sm hover:border-[#4D96FF]',
    iconBox: 'bg-[#FFD93D] text-[#111827]',
    badge: 'bg-[#4D96FF] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#4D96FF] text-white',
  },
  coral: {
    button: 'border-[#FF6B6B] bg-white text-[#111827] shadow-sm hover:border-[#38B2AC]',
    iconBox: 'bg-[#FF6B6B] text-white',
    badge: 'bg-[#38B2AC] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#38B2AC] text-white',
  },
  fresh: {
    button: 'border-[#9BE7C4] bg-white text-[#111827] shadow-sm hover:border-[#FFC6A8]',
    iconBox: 'bg-[#9BE7C4] text-[#111827]',
    badge: 'bg-[#FFC6A8] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#9BE7C4] text-[#111827]',
  },
  purple: {
    button: 'border-[#8B5CF6] bg-white text-[#111827] shadow-sm hover:border-[#FFE45E]',
    iconBox: 'bg-[#8B5CF6] text-white',
    badge: 'bg-[#FFE45E] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#8B5CF6] text-white',
  },
  pink: {
    button: 'border-[#FF8FAB] bg-white text-[#111827] shadow-sm hover:border-[#B8A1FF]',
    iconBox: 'bg-[#FF8FAB] text-[#111827]',
    badge: 'bg-[#B8A1FF] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#FF8FAB] text-[#111827]',
  },
  orange: {
    button: 'border-[#FF914D] bg-white text-[#111827] shadow-sm hover:border-[#40C9C6]',
    iconBox: 'bg-[#FF914D] text-[#111827]',
    badge: 'bg-[#40C9C6] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#40C9C6] text-[#111827]',
  },
  dark: {
    button: 'border-[#3987E8] bg-white text-[#111827] shadow-sm hover:border-[#FF4D4D]',
    iconBox: 'bg-[#3987E8] text-white',
    badge: 'bg-[#FFD93D] text-[#111827]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#FF4D4D] text-white',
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
