import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
  School,
  Send,
  Sparkles,
  Store,
  Truck,
  User,
  Building2,
  X,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import {
  buildQuickPopupEnquiryMessage,
  buildWhatsAppUrl,
  type QuickPopupEnquiryPayload,
} from '../../utils/whatsapp';
import { CuteKidsGenieIcon } from './KidsAccents';

let dismissedDuringPageVisit = false;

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

export function WelcomeEnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState<QuickPopupEnquiryPayload['role'] | ''>('');
  const [organizationName, setOrganizationName] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (dismissedDuringPageVisit) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 550);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    dismissedDuringPageVisit = true;
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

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

    const msg = buildQuickPopupEnquiryMessage({
      role: role as QuickPopupEnquiryPayload['role'],
      organizationName,
      name,
      phone: normalizePhone(phone),
    });

    const whatsappUrl = buildWhatsAppUrl(msg, BUSINESS_CONFIG.whatsapp.primaryDigits);
    setPreparedUrl(whatsappUrl);
    dismissedDuringPageVisit = true;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/55 p-3.5 backdrop-blur-xs sm:p-6"
      onClick={handleClose}
    >
      <div
        className="animate-popup-in relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[28px] border-2 border-[#C4B5FD] bg-white shadow-2xl shadow-[#4C1D95]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rainbow-strip h-2 w-full" aria-hidden="true" />

        {/* Cute Cut / Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close quick enquiry popup"
          className="absolute right-3.5 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#DDD6FE] bg-white text-[#5B21B6] shadow-xs transition-all hover:scale-105 hover:border-[#EC4899] hover:bg-[#FDF2F8] hover:text-[#BE185D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-br from-[#F5F0FF] via-white to-[#FDF2F8] px-5 pt-5 pb-4 sm:px-6">
          <div className="flex items-center gap-3 pr-9">
            <CuteKidsGenieIcon className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#DDD6FE] bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#6D28D9]">
                <Sparkles className="h-3 w-3 text-[#EC4899]" aria-hidden="true" />
                <span>Quick Connect</span>
              </span>
              <h2
                id="welcome-enquiry-title"
                className="mt-1 font-display text-xl font-bold leading-tight text-[#1E1B4B] sm:text-2xl"
              >
                Welcome to Kwality!
              </h2>
              <p className="text-xs font-semibold text-[#5B527A]">
                Tell us who you are for quick book &amp; dealership info.
              </p>
            </div>
          </div>
        </div>

        {/* Form Body or Confirmation */}
        <div className="px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
          {preparedUrl ? (
            <div className="rounded-2xl border-2 border-[#C4B5FD] bg-[#F5F0FF] p-5 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#7C3AED]" />
              <h3 className="mt-2.5 font-display text-lg font-bold text-[#1E1B4B]">
                Enquiry Ready on WhatsApp!
              </h3>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#5B527A]">
                Please tap <strong>Send</strong> in the WhatsApp chat to deliver your details to our
                team.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#DDD6FE] bg-white px-4 py-2 text-xs font-extrabold text-[#5B21B6] hover:bg-[#FAF7FF]"
                >
                  Continue to Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Role Selector: Seller | Distributor | School */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]">
                  You are a <span className="text-[#BE185D]">*</span>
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
                        className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-2.5 text-center transition-all ${
                          active
                            ? 'border-[#7C3AED] bg-[#F5F0FF] text-[#4C1D95] shadow-xs ring-2 ring-[#DDD6FE]'
                            : 'border-[#E5DCFF] bg-[#FAF7FF] text-[#5B527A] hover:border-[#C4B5FD] hover:bg-white'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                            active ? 'bg-[#7C3AED] text-white' : 'bg-white text-[#6D28D9]'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="mt-1.5 font-display text-xs font-bold sm:text-sm">
                          {opt.label}
                        </span>
                        <span className="text-[10px] font-semibold opacity-80">{opt.caption}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.role && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#BE185D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.role}</span>
                  </p>
                )}
              </div>

              {/* Company / Firm / School Name */}
              <div>
                <label
                  htmlFor="popup-org-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  {isSchool ? 'School Name' : 'Company / Firm Name'}{' '}
                  <span className="text-[#BE185D]">*</span>
                </label>
                <div className="relative mt-1">
                  <Building2
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]"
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
                    className={`w-full rounded-xl border-2 py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#1E1B4B] outline-none transition-colors focus:ring-4 ${
                      errors.organizationName
                        ? 'border-[#EC4899] bg-[#FDF2F8] focus:ring-[#EC4899]/20'
                        : 'border-[#DDD6FE] bg-[#FAF7FF] focus:border-[#7C3AED] focus:bg-white focus:ring-[#EDE9FE]'
                    }`}
                  />
                </div>
                {errors.organizationName && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#BE185D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.organizationName}</span>
                  </p>
                )}
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="popup-person-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  Your Name <span className="text-[#BE185D]">*</span>
                </label>
                <div className="relative mt-1">
                  <User
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]"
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
                    className={`w-full rounded-xl border-2 py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#1E1B4B] outline-none transition-colors focus:ring-4 ${
                      errors.name
                        ? 'border-[#EC4899] bg-[#FDF2F8] focus:ring-[#EC4899]/20'
                        : 'border-[#DDD6FE] bg-[#FAF7FF] focus:border-[#7C3AED] focus:bg-white focus:ring-[#EDE9FE]'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#BE185D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="popup-phone"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  Phone No. <span className="text-[#BE185D]">*</span>
                </label>
                <div className="relative mt-1">
                  <Phone
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]"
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
                    className={`w-full rounded-xl border-2 py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#1E1B4B] outline-none transition-colors focus:ring-4 ${
                      errors.phone
                        ? 'border-[#EC4899] bg-[#FDF2F8] focus:ring-[#EC4899]/20'
                        : 'border-[#DDD6FE] bg-[#FAF7FF] focus:border-[#7C3AED] focus:bg-white focus:ring-[#EDE9FE]'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#BE185D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6D28D9] px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-[#7C3AED]/25 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Quick Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 block w-full py-1 text-center text-xs font-bold text-[#5B527A] transition-colors hover:text-[#4C1D95]"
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
