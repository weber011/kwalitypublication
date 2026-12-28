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
    button: 'border-[#DC2626] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(220,38,38,0.28)] hover:border-[#EF4444] hover:shadow-[0_0_24px_rgba(239,68,68,0.38)]',
    iconBox: 'bg-[#DC2626] text-white shadow-[0_0_14px_rgba(239,68,68,0.45)]',
    badge: 'bg-[#E11D48] text-white shadow-[0_0_10px_rgba(225,29,72,0.4)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#DC2626] text-white shadow-[0_0_14px_rgba(239,68,68,0.45)]',
  },
  combo2: {
    button: 'border-[#1D4ED8] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(29,78,216,0.28)] hover:border-[#DB2777] hover:shadow-[0_0_24px_rgba(219,39,119,0.38)]',
    iconBox: 'bg-[#BE185D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
    badge: 'bg-[#1D4ED8] text-white shadow-[0_0_10px_rgba(59,130,246,0.45)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#BE185D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
  },
  combo3: {
    button: 'border-[#EA580C] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(234,88,12,0.28)] hover:border-[#DC2626] hover:shadow-[0_0_24px_rgba(249,115,22,0.42)]',
    iconBox: 'bg-[#EA580C] text-white shadow-[0_0_14px_rgba(249,115,22,0.45)]',
    badge: 'bg-[#DC2626] text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#DC2626] text-white shadow-[0_0_14px_rgba(239,68,68,0.45)]',
  },
  combo4: {
    button: 'border-[#1D4ED8] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(29,78,216,0.28)] hover:border-[#DC2626] hover:shadow-[0_0_24px_rgba(37,99,235,0.42)]',
    iconBox: 'bg-[#1D4ED8] text-white shadow-[0_0_14px_rgba(59,130,246,0.45)]',
    badge: 'bg-[#DC2626] text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#1D4ED8] text-white shadow-[0_0_14px_rgba(59,130,246,0.45)]',
  },
  combo5: {
    button: 'border-[#DB2777] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(219,39,119,0.28)] hover:border-[#92400E] hover:shadow-[0_0_24px_rgba(236,72,153,0.42)]',
    iconBox: 'bg-[#BE185D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
    badge: 'bg-[#78350F] text-white shadow-[0_0_10px_rgba(146,64,14,0.35)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#78350F] text-white shadow-[0_0_14px_rgba(146,64,14,0.4)]',
  },
  combo6: {
    button: 'border-[#16A34A] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(22,163,74,0.3)] hover:border-[#DB2777] hover:shadow-[0_0_24px_rgba(34,197,94,0.45)]',
    iconBox: 'bg-[#15803D] text-white shadow-[0_0_14px_rgba(34,197,94,0.5)]',
    badge: 'bg-[#DB2777] text-white shadow-[0_0_10px_rgba(236,72,153,0.45)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#DB2777] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
  },
  combo7: {
    button: 'border-[#0D9488] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(13,148,136,0.3)] hover:border-[#DC2626] hover:shadow-[0_0_24px_rgba(20,184,166,0.45)]',
    iconBox: 'bg-[#0F766E] text-white shadow-[0_0_14px_rgba(20,184,166,0.45)]',
    badge: 'bg-[#DC2626] text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#0F766E] text-white shadow-[0_0_14px_rgba(20,184,166,0.45)]',
  },
  combo8: {
    button: 'border-[#1D4ED8] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(29,78,216,0.28)] hover:border-[#EA580C] hover:shadow-[0_0_24px_rgba(59,130,246,0.42)]',
    iconBox: 'bg-[#1E3A8A] text-white shadow-[0_0_14px_rgba(59,130,246,0.45)]',
    badge: 'bg-[#EA580C] text-white shadow-[0_0_10px_rgba(249,115,22,0.45)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#EA580C] text-white shadow-[0_0_14px_rgba(249,115,22,0.45)]',
  },
  combo9: {
    button: 'border-[#16A34A] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(22,163,74,0.28)] hover:border-[#7C3AED] hover:shadow-[0_0_24px_rgba(124,58,237,0.4)]',
    iconBox: 'bg-[#15803D] text-white shadow-[0_0_14px_rgba(34,197,94,0.45)]',
    badge: 'bg-[#7C3AED] text-white shadow-[0_0_10px_rgba(139,92,246,0.45)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#7C3AED] text-white shadow-[0_0_14px_rgba(139,92,246,0.45)]',
  },
  combo10: {
    button: 'border-[#BE185D] bg-white text-[#111827] shadow-[0_4px_20px_-4px_rgba(190,24,93,0.28)] hover:border-[#78350F] hover:shadow-[0_0_24px_rgba(236,72,153,0.4)]',
    iconBox: 'bg-[#9D174D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
    badge: 'bg-[#78350F] text-white shadow-[0_0_10px_rgba(146,64,14,0.4)]',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#9D174D] text-white shadow-[0_0_14px_rgba(236,72,153,0.45)]',
  },
  ivory: {
    button: 'border-[#B91C1C] bg-white text-[#111827] shadow-sm hover:border-[#1E3A8A]',
    iconBox: 'bg-[#B91C1C] text-white',
    badge: 'bg-[#1E3A8A] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#B91C1C] text-white',
  },
  cream: {
    button: 'border-[#EA580C] bg-white text-[#111827] shadow-sm hover:border-[#B91C1C]',
    iconBox: 'bg-[#EA580C] text-white',
    badge: 'bg-[#B91C1C] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#B91C1C] text-white',
  },
  sky: {
    button: 'border-[#1E3A8A] bg-white text-[#111827] shadow-sm hover:border-[#BE185D]',
    iconBox: 'bg-[#1E3A8A] text-white',
    badge: 'bg-[#BE185D] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#1E3A8A] text-white',
  },
  lime: {
    button: 'border-[#15803D] bg-white text-[#111827] shadow-sm hover:border-[#BE185D]',
    iconBox: 'bg-[#15803D] text-white',
    badge: 'bg-[#BE185D] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#BE185D] text-white',
  },
  sunny: {
    button: 'border-[#B91C1C] bg-white text-[#111827] shadow-sm hover:border-[#D97706]',
    iconBox: 'bg-[#B91C1C] text-white',
    badge: 'bg-[#D97706] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#B91C1C] text-white',
  },
  coral: {
    button: 'border-[#EA580C] bg-white text-[#111827] shadow-sm hover:border-[#B91C1C]',
    iconBox: 'bg-[#EA580C] text-white',
    badge: 'bg-[#B91C1C] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#B91C1C] text-white',
  },
  fresh: {
    button: 'border-[#15803D] bg-white text-[#111827] shadow-sm hover:border-[#0F766E]',
    iconBox: 'bg-[#15803D] text-white',
    badge: 'bg-[#0F766E] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#15803D] text-white',
  },
  purple: {
    button: 'border-[#1D4ED8] bg-white text-[#111827] shadow-sm hover:border-[#B91C1C]',
    iconBox: 'bg-[#1D4ED8] text-white',
    badge: 'bg-[#B91C1C] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#1D4ED8] text-white',
  },
  pink: {
    button: 'border-[#BE185D] bg-white text-[#111827] shadow-sm hover:border-[#78350F]',
    iconBox: 'bg-[#BE185D] text-white',
    badge: 'bg-[#78350F] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#78350F] text-white',
  },
  orange: {
    button: 'border-[#EA580C] bg-white text-[#111827] shadow-sm hover:border-[#B91C1C]',
    iconBox: 'bg-[#EA580C] text-white',
    badge: 'bg-[#B91C1C] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#EA580C] text-white',
  },
  dark: {
    button: 'border-[#9D174D] bg-white text-[#111827] shadow-sm hover:border-[#1E3A8A]',
    iconBox: 'bg-[#9D174D] text-white',
    badge: 'bg-[#1E3A8A] text-white',
    sublabel: 'text-[#374151]',
    chevronBox: 'bg-[#9D174D] text-white',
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
      <div className={`mx-auto mt-4 max-w-3xl sm:mt-5 ${className}`}>
        <Link
          to={to}
          className={`group flex w-full items-center justify-between gap-2.5 rounded-2xl border-2 px-3.5 py-3.5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] sm:gap-4 sm:rounded-3xl sm:px-6 sm:py-5 ${styles.button}`}
        >
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            {icon && (
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl shadow-2xs transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12 ${styles.iconBox}`}
              >
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-display text-[15px] font-extrabold leading-snug sm:text-lg">
                  {label}
                </span>
                {badge && (
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold sm:px-2.5 sm:text-[11px] ${styles.badge}`}
                  >
                    {badge}
                  </span>
                )}
              </div>
              {sublabel && (
                <p className={`mt-0.5 text-xs font-semibold leading-snug sm:text-sm ${styles.sublabel}`}>
                  {sublabel}
                </p>
              )}
            </div>
          </div>

          <span
            className={`cta-shine inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-full text-xs font-extrabold transition-transform duration-200 group-hover:translate-x-0.5 sm:h-10 sm:w-auto sm:px-4 ${styles.chevronBox}`}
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
