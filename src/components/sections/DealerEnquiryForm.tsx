import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileImage,
  Loader2,
  MessageCircle,
  Send,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import {
  buildDealerEnquiryMessage,
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
  type DealerEnquiryPayload,
} from '../../utils/whatsapp';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const ENQUIRY_TYPES = [
  'Book Distributor',
  'Wholesaler',
  'Retailer / Book Shop',
  'School',
  'Other',
] as const;

const MEDIUM_OPTIONS = ['English Medium Books', 'Hindi Medium Books', 'Both'] as const;

type FormErrors = Partial<Record<keyof DealerEnquiryPayload | 'attachment', string>>;

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function isValidIndianMobile(raw: string): boolean {
  const tenDigits = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(tenDigits);
}

const INITIAL_FORM: DealerEnquiryPayload = {
  name: '',
  businessName: '',
  mobile: '',
  whatsapp: '',
  city: '',
  state: '',
  enquiryType: '',
  interestedIn: '',
  message: '',
};

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

interface DealerEnquiryFormProps {
  embeddedOnDetailPage?: boolean;
}

export function DealerEnquiryForm({ embeddedOnDetailPage = false }: DealerEnquiryFormProps) {
  const [form, setForm] = useState<DealerEnquiryPayload>(INITIAL_FORM);
  const [sameAsMobile, setSameAsMobile] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedSignature, setLastSubmittedSignature] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [duplicateNotice, setDuplicateNotice] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const isBookSellerSelected =
    form.enquiryType === 'Retailer / Book Shop' ||
    form.enquiryType === 'Wholesaler' ||
    form.enquiryType === 'Book Distributor';
  const isSchoolSelected = form.enquiryType === 'School';
  const showAdditionalSection = isBookSellerSelected || isSchoolSelected;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.businessName.trim() || form.businessName.trim().length < 2) {
      nextErrors.businessName = isSchoolSelected
        ? 'Please enter your School name.'
        : isBookSellerSelected
          ? 'Please enter your Firm / Book Shop name.'
          : 'Please enter your Firm, Shop, or School name.';
    }
    if (!form.mobile.trim()) {
      nextErrors.mobile = 'Please enter your mobile number.';
    } else if (!isValidIndianMobile(form.mobile)) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }

    if (!form.whatsapp.trim()) {
      nextErrors.whatsapp = 'Please enter your WhatsApp number.';
    } else if (!isValidIndianMobile(form.whatsapp)) {
      nextErrors.whatsapp =
        'Please enter a valid 10-digit Indian WhatsApp number (starting with 6–9).';
    }

    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!form.state.trim()) {
      nextErrors.state = 'Please enter your state.';
    }
    if (!ENQUIRY_TYPES.includes(form.enquiryType as (typeof ENQUIRY_TYPES)[number])) {
      nextErrors.enquiryType = 'Please select an enquiry type.';
    }
    if (!MEDIUM_OPTIONS.includes(form.interestedIn as (typeof MEDIUM_OPTIONS)[number])) {
      nextErrors.interestedIn = 'Please select which medium books you are interested in.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof DealerEnquiryPayload, value: string) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'mobile' && sameAsMobile) {
        updated.whatsapp = value;
      }
      return updated;
    });
    setDuplicateNotice(false);
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (field === 'mobile' && sameAsMobile && errors.whatsapp) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.whatsapp;
        return copy;
      });
    }
  };

  const handleSameAsMobileToggle = (checked: boolean) => {
    setSameAsMobile(checked);
    if (checked) {
      setForm((prev) => ({ ...prev, whatsapp: prev.mobile }));
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.whatsapp;
        return copy;
      });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'File size should be 10 MB or smaller.',
      }));
      return;
    }

    setDuplicateNotice(false);
    setErrors((prev) => {
      if (!prev.attachment) return prev;
      const copy = { ...prev };
      delete copy.attachment;
      return copy;
    });

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setUploadedFile(file);
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleRemoveFile = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setUploadedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const normalizedPayload: DealerEnquiryPayload = {
      ...form,
      mobile: normalizeIndianMobile(form.mobile),
      whatsapp: normalizeIndianMobile(form.whatsapp),
      attachmentName: showAdditionalSection && uploadedFile ? uploadedFile.name : undefined,
    };

    const signature = JSON.stringify(normalizedPayload);
    if (lastSubmittedSignature === signature && preparedWhatsAppUrl) {
      setDuplicateNotice(true);
      return;
    }

    setIsSubmitting(true);
    setDuplicateNotice(false);

    const formattedMessage = buildDealerEnquiryMessage(normalizedPayload);
    const waUrl = buildWhatsAppUrl(formattedMessage);

    window.setTimeout(() => {
      setPreparedMessage(formattedMessage);
      setPreparedWhatsAppUrl(waUrl);
      setLastSubmittedSignature(signature);
      setIsSubmitting(false);

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 320);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  const inputBase = (hasError: boolean) =>
    `mt-1.5 w-full rounded-xl border-2 px-4 py-3 text-sm font-medium text-[#1E1B4B] outline-none transition-colors focus:ring-4 ${
      hasError
        ? 'border-[#EC4899] bg-[#FDF2F8] focus:ring-[#EC4899]/20'
        : 'border-[#DDD6FE] bg-[#FAF7FF] focus:border-[#7C3AED] focus:bg-white focus:ring-[#EDE9FE]'
    }`;

  const formCard = (
    <Reveal delayMs={80}>
      <div
        className={`${
          embeddedOnDetailPage ? '' : 'mt-6 sm:mt-10'
        } overflow-hidden rounded-3xl border-2 border-[#C4B5FD] bg-white shadow-lg`}
      >
        <div className="rainbow-strip h-2 w-full" aria-hidden="true" />
        <div className="p-6 sm:p-8 lg:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="dealer-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  Name <span className="text-[#BE185D]">*</span>
                </label>
                <input
                  id="dealer-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={inputBase(Boolean(errors.name))}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Firm / Shop / School Name */}
              <div>
                <label
                  htmlFor="dealer-business"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  {isSchoolSelected
                    ? 'School Name'
                    : isBookSellerSelected
                      ? 'Firm / Shop Name'
                      : 'Firm / Shop / School Name'}{' '}
                  <span className="text-[#A83228]">*</span>
                </label>
                <input
                  id="dealer-business"
                  type="text"
                  required
                  value={form.businessName}
                  onChange={(e) => handleFieldChange('businessName', e.target.value)}
                  placeholder={
                    isSchoolSelected
                      ? 'Enter your school name'
                      : isBookSellerSelected
                        ? 'Enter your firm or book shop name'
                        : 'Enter business or school name'
                  }
                  aria-invalid={Boolean(errors.businessName)}
                  className={inputBase(Boolean(errors.businessName))}
                />
                {errors.businessName && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.businessName}</span>
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="dealer-mobile"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  Mobile Number <span className="text-[#A83228]">*</span>
                </label>
                <input
                  id="dealer-mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={form.mobile}
                  onChange={(e) => handleFieldChange('mobile', e.target.value)}
                  placeholder="10-digit Indian mobile number"
                  aria-invalid={Boolean(errors.mobile)}
                  className={inputBase(Boolean(errors.mobile))}
                />
                {errors.mobile && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.mobile}</span>
                  </p>
                )}
              </div>

              {/* WhatsApp Number */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="dealer-whatsapp"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                  >
                    WhatsApp Number <span className="text-[#A83228]">*</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold text-[#6D28D9]">
                    <input
                      type="checkbox"
                      checked={sameAsMobile}
                      onChange={(e) => handleSameAsMobileToggle(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#7C3AED]"
                    />
                    <span>Same as mobile</span>
                  </label>
                </div>
                <input
                  id="dealer-whatsapp"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={form.whatsapp}
                  onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                  placeholder="10-digit WhatsApp number"
                  aria-invalid={Boolean(errors.whatsapp)}
                  className={inputBase(Boolean(errors.whatsapp))}
                />
                {errors.whatsapp && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.whatsapp}</span>
                  </p>
                )}
              </div>

              {/* City */}
              <div>
                <label
                  htmlFor="dealer-city"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  City <span className="text-[#A83228]">*</span>
                </label>
                <input
                  id="dealer-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  placeholder="Enter your city"
                  aria-invalid={Boolean(errors.city)}
                  className={inputBase(Boolean(errors.city))}
                />
                {errors.city && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.city}</span>
                  </p>
                )}
              </div>

              {/* State */}
              <div>
                <label
                  htmlFor="dealer-state"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  State <span className="text-[#A83228]">*</span>
                </label>
                <input
                  id="dealer-state"
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => handleFieldChange('state', e.target.value)}
                  placeholder="Enter your state"
                  aria-invalid={Boolean(errors.state)}
                  className={inputBase(Boolean(errors.state))}
                />
                {errors.state && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.state}</span>
                  </p>
                )}
              </div>

              {/* Enquiry Type Dropdown */}
              <div>
                <label
                  htmlFor="dealer-type"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  Enquiry Type <span className="text-[#A83228]">*</span>
                </label>
                <select
                  id="dealer-type"
                  required
                  value={form.enquiryType}
                  onChange={(e) => handleFieldChange('enquiryType', e.target.value)}
                  aria-invalid={Boolean(errors.enquiryType)}
                  className={inputBase(Boolean(errors.enquiryType))}
                >
                  <option value="">Select Enquiry Type</option>
                  {ENQUIRY_TYPES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.enquiryType && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.enquiryType}</span>
                  </p>
                )}
              </div>

              {/* Interested In */}
              <div>
                <label
                  htmlFor="dealer-medium"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                >
                  Interested In <span className="text-[#A83228]">*</span>
                </label>
                <select
                  id="dealer-medium"
                  required
                  value={form.interestedIn}
                  onChange={(e) => handleFieldChange('interestedIn', e.target.value)}
                  aria-invalid={Boolean(errors.interestedIn)}
                  className={inputBase(Boolean(errors.interestedIn))}
                >
                  <option value="">Select Book Medium</option>
                  {MEDIUM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.interestedIn && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#A83228]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.interestedIn}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Additional Conditional Fields appearing when Book Seller or School is selected from dropdown */}
            {showAdditionalSection && (
              <div
                className={`rounded-2xl border-2 p-4 sm:p-5 ${
                  isSchoolSelected
                    ? 'border-[#C4B5FD] bg-[#F5F0FF]'
                    : 'border-[#FBCFE8] bg-[#FDF2F8]'
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p
                      className={`text-xs font-extrabold uppercase tracking-wider ${
                        isSchoolSelected ? 'text-[#5B21B6]' : 'text-[#BE185D]'
                      }`}
                    >
                      Additional Details for {form.enquiryType}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#5B527A]">
                      {isSchoolSelected
                        ? 'Upload your School Visiting Card / Banner below.'
                        : 'Upload your Firm Visiting Card below.'}
                    </p>
                  </div>
                </div>

                {/* Upload Visiting Card / Banner */}
                <div>
                  <label
                    htmlFor="dealer-attachment"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                  >
                    {isSchoolSelected ? 'Upload Visiting Card / Banner' : 'Upload Visiting Card'}{' '}
                    <span className="text-[#5B527A]">(Photo or PDF)</span>
                  </label>

                  <div className="mt-2">
                    {!uploadedFile ? (
                      <label
                        htmlFor="dealer-attachment"
                        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#C4B5FD] bg-white px-4 py-5 text-center transition-colors hover:border-[#7C3AED] hover:bg-[#FAF7FF]"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE7FF] text-[#6D28D9]">
                          <UploadCloud className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-sm font-extrabold text-[#5B21B6]">
                            {isSchoolSelected
                              ? 'Tap to upload School Visiting Card or Banner'
                              : 'Tap to upload Visiting Card'}
                          </span>
                          <span className="mt-0.5 block text-xs font-semibold text-[#5B527A]">
                            JPG, PNG, WEBP or PDF (up to 10 MB)
                          </span>
                        </div>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#C4B5FD] bg-white p-3.5">
                        <div className="flex min-w-0 items-center gap-3">
                          {previewUrl ? (
                            <img
                              src={previewUrl}
                              alt="Uploaded preview"
                              className="h-14 w-20 shrink-0 rounded-xl border border-[#DDD6FE] object-cover shadow-2xs"
                            />
                          ) : (
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EFE7FF] text-[#6D28D9]">
                              <FileImage className="h-6 w-6" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-extrabold text-[#4C1D95]">
                              {uploadedFile.name}
                            </p>
                            <p className="text-xs font-semibold text-[#6D28D9]">
                              {(uploadedFile.size / 1024).toFixed(0)} KB &bull; Ready
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          aria-label="Remove uploaded file"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] text-[#BE185D] hover:bg-[#FCE7F3]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}

                    <input
                      ref={fileInputRef}
                      id="dealer-attachment"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </div>

                  {errors.attachment && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-[#BE185D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.attachment}</span>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Message / Enquiry (Optional) */}
            <div>
              <label
                htmlFor="dealer-message"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
              >
                Message / Enquiry <span className="text-[#5B527A]">(Optional)</span>
              </label>
              <textarea
                id="dealer-message"
                rows={3}
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                placeholder="Share classes required, approximate requirement, or any questions..."
                className="mt-1.5 w-full rounded-xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-4 py-3 text-sm font-medium text-[#1E1B4B] outline-none transition-colors focus:border-[#7C3AED] focus:bg-white focus:ring-4 focus:ring-[#EDE9FE]"
              />
            </div>

            {/* Duplicate Submission Notice */}
            {duplicateNotice && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border-2 border-[#C4B5FD] bg-[#F5F0FF] p-3.5 text-xs font-semibold text-[#5B21B6]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                <span>
                  These exact enquiry details were already prepared for WhatsApp. You can use the{' '}
                  <strong>Open WhatsApp Again</strong> button below or update any field to prepare
                  a new enquiry.
                </span>
              </div>
            )}

            {/* Submit + Direct WhatsApp CTA */}
            <div className="flex flex-col gap-3 border-t-2 border-dashed border-[#DDD6FE] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-7 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Preparing WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Register Now</span>
                    </>
                  )}
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-5 py-3 text-sm font-extrabold text-[#4C1D95] transition-colors hover:bg-[#EFE7FF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                  <span>Direct WhatsApp Enquiry</span>
                </a>
              </div>

              <p className="text-xs font-semibold text-[#5B527A]">
                Enquiries connect to {BUSINESS_CONFIG.whatsapp.primaryDisplay} on WhatsApp
              </p>
            </div>
          </form>

          {/* Transparent Confirmation Panel after Validation & WhatsApp Launch */}
          {preparedWhatsAppUrl && preparedMessage && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl border-2 border-[#8B5CF6] bg-[#F5F0FF] p-5 text-[#4C1D95]"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED]" />
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                    Enquiry Ready — Complete Sending in WhatsApp
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#1E1B4B]">
                    Your details have been validated and formatted into a WhatsApp message.{' '}
                    <strong>
                      Please tap &ldquo;Send&rdquo; inside WhatsApp to deliver your enquiry to
                      Kwality Publications.
                    </strong>
                  </p>

                  {showAdditionalSection && uploadedFile && (
                    <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#DDD6FE] bg-white p-3 text-xs font-bold text-[#4C1D95]">
                      {previewUrl && (
                        <img
                          src={previewUrl}
                          alt="Uploaded visiting card preview"
                          className="h-10 w-14 shrink-0 rounded-lg object-cover"
                        />
                      )}
                      <span>
                        Please also attach <strong>{uploadedFile.name}</strong> in the WhatsApp
                        chat window before tapping Send.
                      </span>
                    </div>
                  )}

                  <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-[#DDD6FE] bg-white p-3 font-sans text-xs text-[#1E1B4B]">
                    {preparedMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-2 text-xs font-extrabold text-white shadow-2xs"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Open WhatsApp Again</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );

  return (
    <section
      id="enquiry-form"
      className={embeddedOnDetailPage ? 'py-4' : 'bg-[#FAF7FF] py-10 sm:py-14 lg:py-16'}
    >
      <div className={embeddedOnDetailPage ? '' : 'mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'}>
        {!embeddedOnDetailPage && (
          <Reveal>
            <SectionHeader
              eyebrow="Partner With Us"
              accent="purple"
              title={
                <>
                  Become a Dealer / <span className="text-[#7C3AED]">Enquiry Form</span>
                </>
              }
              subtitle="Submit your dealership, bookseller, or school book enquiry on our dedicated enquiry form page."
            />
          </Reveal>
        )}

        {embeddedOnDetailPage ? (
          formCard
        ) : (
          <MobileDropdown
            sectionId="enquiry-form"
            to="/enquiry"
            label="Open Enquiry Form"
            sublabel="Fill details, upload Visiting Card / Banner & send via WhatsApp"
            badge="Quick Form"
            icon={<Send className="h-5 w-5" aria-hidden="true" />}
            variant="purple"
          >
            {formCard}
          </MobileDropdown>
        )}
      </div>
    </section>
  );
}
