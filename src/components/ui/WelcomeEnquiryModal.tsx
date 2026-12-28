import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
  School,
  Sparkles,
  Store,
  Truck,
  User,
  Building2,
  X,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import {
  buildQuickPopupEnquiryMessage,
  buildWhatsAppUrl,
  type QuickPopupEnquiryPayload,
} from '../../utils/whatsapp';
import { CuteKidsGenieIcon } from './KidsAccents';

interface WelcomeEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROLE_OPTIONS: {
  value: QuickPopupEnquiryPayload['role'];
  label: string;
  caption: string;
  icon: typeof Store;
}[] = [
  { value: 'Seller', label: 'Seller', caption: 'Book Shop / Retail', icon: Store },
  { value: 'Distributor', label: 'Distributor', caption: 'Wholesale / Supply', icon: Truck },
  { value: 'School', label: 'School', caption: 'Principal / Admin', icon: School },
];

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

function isValidIndianPhone(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizePhone(raw));
}

export function WelcomeEnquiryModal({ isOpen, onClose }: WelcomeEnquiryModalProps) {
  const { contactConfig } = useSiteData();
  const [role, setRole] = useState<QuickPopupEnquiryPayload['role'] | ''>('');
  const [organizationName, setOrganizationName] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    if (whatsappUrl) {
      setRole('');
      setOrganizationName('');
      setName('');
      setPhone('');
      setWhatsappUrl(null);
    }
    setErrors({});
    onClose();
  }, [onClose, whatsappUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const isSchool = role === 'School';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!role) {
      nextErrors.role = 'Please select Seller, Distributor, or School.';
    }
    if (!organizationName.trim() || organizationName.trim().length < 2) {
      nextErrors.organizationName = isSchool
        ? 'Please enter your school name.'
        : 'Please enter your company / firm name.';
    }
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidIndianPhone(phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const normalizedPhone = normalizePhone(phone);
    const message = buildQuickPopupEnquiryMessage({
      role: role as QuickPopupEnquiryPayload['role'],
      organizationName: organizationName.trim(),
      name: name.trim(),
      phone: normalizedPhone,
    });
    const url = buildWhatsAppUrl(message, contactConfig.whatsappDigits);

    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-enquiry-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 p-3.5 backdrop-blur-xs sm:p-6"
      onClick={handleClose}
    >
      <div
        className="animate-popup-in relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[28px] border-2 border-[#B91C1C] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rainbow-strip h-2 w-full" aria-hidden="true" />

        {/* Cute Cut / Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close quick enquiry popup"
          className="absolute right-3.5 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#E5E7EB] bg-white text-[#B91C1C] shadow-xs transition-all hover:scale-105 hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="border-b border-[#E2E8F0] bg-white px-5 pt-5 pb-4 sm:px-6">
          <div className="flex items-center gap-3 pr-9">
            <CuteKidsGenieIcon className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                <Sparkles className="h-3 w-3 text-[#FDE68A]" aria-hidden="true" />
                <span>WhatsApp Quick Connect</span>
              </span>
              <h2
                id="welcome-enquiry-title"
                className="mt-1 font-display text-xl font-bold leading-tight text-[#111827] sm:text-2xl"
              >
                Welcome to Kwality!
              </h2>
              <p className="text-xs font-semibold text-[#374151]">
                Fill your details to send your enquiry directly on WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* Form Body or Confirmation */}
        <div className="px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
          {whatsappUrl ? (
            <div className="rounded-2xl border-2 border-[#15803D] bg-[#F0FDF4] p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D]" />
              <h3 className="mt-2.5 font-display text-lg font-bold text-[#111827]">
                WhatsApp Chat Ready!
              </h3>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#374151]">
                Your enquiry message is prepared for WhatsApp. If WhatsApp did not open
                automatically, tap the button below.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full border-2 border-[#E5E7EB] bg-white px-5 py-2 text-xs font-extrabold text-[#374151] hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  Continue to Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Role Selector: Seller | Distributor | School */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#111827]">
                  You are a <span className="text-[#B91C1C]">*</span>
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {ROLE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = role === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setRole(opt.value);
                          clearError('role');
                        }}
                        className={`flex min-w-0 flex-col items-center justify-center rounded-2xl border-2 px-1.5 py-2 text-center transition-all sm:px-2 sm:py-2.5 ${
                          active
                            ? 'border-[#B91C1C] bg-[#B91C1C] text-white shadow-sm'
                            : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#B91C1C]'
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-xl sm:h-8 sm:w-8 ${
                            active ? 'bg-white text-[#B91C1C]' : 'bg-[#B91C1C] text-white'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                        </span>
                        <span className="mt-1 truncate font-display text-[11px] font-bold sm:mt-1.5 sm:text-sm">
                          {opt.label}
                        </span>
                        <span
                          className={`mt-0.5 text-[9px] font-semibold leading-tight sm:text-[10px] ${
                            active ? 'text-white/90' : 'text-[#4B5563]'
                          }`}
                        >
                          {opt.caption}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.role && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.role}</span>
                  </p>
                )}
              </div>

              {/* Company / Firm / School Name */}
              <div>
                <label
                  htmlFor="popup-org-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#111827]"
                >
                  {isSchool ? 'School Name' : 'Company / Firm Name'}{' '}
                  <span className="text-[#B91C1C]">*</span>
                </label>
                <div className="relative mt-1">
                  <Building2
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B91C1C]"
                    aria-hidden="true"
                  />
                  <input
                    id="popup-org-name"
                    type="text"
                    value={organizationName}
                    onChange={(e) => {
                      setOrganizationName(e.target.value);
                      clearError('organizationName');
                    }}
                    placeholder={
                      isSchool ? 'Enter your school name' : 'Enter your company or firm name'
                    }
                    className={`w-full rounded-xl border-2 py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#111827] outline-none transition-colors focus:ring-4 ${
                      errors.organizationName
                        ? 'border-[#DC2626] bg-white focus:ring-[#DC2626]/20'
                        : 'border-[#E5E7EB] bg-white focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                    }`}
                  />
                </div>
                {errors.organizationName && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.organizationName}</span>
                  </p>
                )}
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="popup-person-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#111827]"
                >
                  Your Name <span className="text-[#B91C1C]">*</span>
                </label>
                <div className="relative mt-1">
                  <User
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B91C1C]"
                    aria-hidden="true"
                  />
                  <input
                    id="popup-person-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError('name');
                    }}
                    placeholder="Enter your full name"
                    className={`w-full rounded-xl border-2 py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#111827] outline-none transition-colors focus:ring-4 ${
                      errors.name
                        ? 'border-[#DC2626] bg-white focus:ring-[#DC2626]/20'
                        : 'border-[#E5E7EB] bg-white focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="popup-phone"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#111827]"
                >
                  Phone No. <span className="text-[#B91C1C]">*</span>
                </label>
                <div className="relative mt-1">
                  <Phone
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B91C1C]"
                    aria-hidden="true"
                  />
                  <input
                    id="popup-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError('phone');
                    }}
                    placeholder="10-digit mobile number"
                    className={`w-full rounded-xl border-2 py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#111827] outline-none transition-colors focus:ring-4 ${
                      errors.phone
                        ? 'border-[#DC2626] bg-white focus:ring-[#DC2626]/20'
                        : 'border-[#E5E7EB] bg-white focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="cta-shine inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(22,163,74,0.45)] transition-all hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 block w-full py-1 text-center text-xs font-bold text-[#4B5563] transition-colors hover:text-[#B91C1C]"
                >
                  Skip &amp; Continue Browsing
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
