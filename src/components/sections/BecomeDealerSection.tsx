import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Handshake,
  Mail,
  MessageCircle,
  Phone,
  Store,
  Building2,
  School,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { KidsBookStackIcon } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';

/* Combo 10: Deep Pink (#9D174D) + Rich Brown (#78350F) + Dark Green (#15803D) on Pure White */
const PARTNER_ROLES = [
  {
    icon: Building2,
    label: 'Book Distributors',
    badge: 'bg-[#9D174D] text-white border-[#9D174D]',
  },
  {
    icon: Store,
    label: 'Wholesalers & Retailers',
    badge: 'bg-[#78350F] text-white border-[#78350F]',
  },
  {
    icon: School,
    label: 'School Partners',
    badge: 'bg-[#15803D] text-white border-[#15803D]',
  },
];

export function BecomeDealerSection({ standalone = false }: { standalone?: boolean }) {
  const directDealerWhatsApp = buildWhatsAppUrl(
    'Hello Kwality Publications,\nI would like to enquire about becoming an Authorized Dealer / Distributor in my city.'
  );

  return (
    <section
      id="become-dealer"
      className={
        standalone
          ? 'relative overflow-hidden bg-white py-8 text-[#111827] sm:py-12 lg:py-16'
          : 'relative overflow-hidden border-b border-[#E5E7EB] bg-white py-6 text-[#111827] sm:py-9'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone ? (
          <div className="mx-auto max-w-3xl rounded-3xl border-2 border-[#9D174D] bg-white p-5 text-center shadow-sm sm:p-7">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#78350F] bg-[#9D174D] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
              <Handshake className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span>Dealer Information</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-[#111827] sm:text-3xl">
              Partner as a <span className="text-[#9D174D]">Dealer</span> or{' '}
              <span className="text-[#78350F]">School</span>
            </h2>
            <p className="mt-2 text-xs font-semibold text-[#374151] sm:text-sm">
              Distributors, wholesalers, booksellers, and schools can view full partnership
              benefits or submit a quick dealership enquiry on our dedicated pages.
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
              <Link
                to="/dealership"
                className="cta-shine inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#9D174D] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#BE185D] sm:w-auto sm:text-sm"
              >
                <span>View Full Dealer Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/enquiry"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#78350F] bg-white px-5 py-2.5 text-xs font-extrabold text-[#78350F] transition-colors hover:bg-[#78350F] hover:text-white sm:w-auto sm:text-sm"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <MobileDropdown
            sectionId="become-dealer"
            to="/dealership"
            standalone={standalone}
            label="Become an Authorized Dealer"
            sublabel="Partner benefits, roles & dealership phone numbers"
            badge="Partner With Us"
            icon={<Handshake className="h-5 w-5" aria-hidden="true" />}
            variant="combo10"
          >
          <div className="mt-6 grid grid-cols-1 gap-8 md:mt-0 lg:grid-cols-12 lg:items-center lg:gap-10">
            <Reveal className="lg:col-span-7">
              <div className="rounded-3xl border-2 border-[#9D174D] bg-white p-6 shadow-md sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#9D174D] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
                    <Handshake className="h-4 w-4" aria-hidden="true" />
                    <span>YOUR CITY. YOUR DEALERSHIP. YOUR GROWTH.</span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-[2.65rem]">
                    Become an <span className="text-[#9D174D]">Authorized</span>{' '}
                    <span className="text-[#78350F]">Dealer</span>
                  </h2>
                </div>

                <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-[#374151] sm:text-lg">
                  Partner with Kwality Publications and become part of a growing educational
                  publishing network. Explore business opportunities as a distributor, wholesaler,
                  retailer or school partner.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {PARTNER_ROLES.map((role) => {
                    const Icon = role.icon;
                    return (
                      <div
                        key={role.label}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold shadow-2xs sm:text-sm ${role.badge}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{role.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center gap-2.5">
                  <KidsBookStackIcon className="h-7 w-7 shrink-0" />
                  <p className="font-display text-lg font-bold text-[#78350F]">
                    {BUSINESS_CONFIG.secondaryPositioning}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to="/enquiry"
                    className="cta-shine inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#9D174D] px-6 py-3 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(236,72,153,0.45)] transition-all hover:bg-[#BE185D]"
                  >
                    <span>Register as a Dealer</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    to="/dealership"
                    className="cta-shine inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#78350F] bg-white px-6 py-3 text-sm font-extrabold text-[#78350F] shadow-[0_0_16px_rgba(146,64,14,0.22)] transition-all hover:bg-[#78350F] hover:text-white"
                  >
                    <span>Explore Partnership Opportunities</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Direct Dealership Contact Card */}
            <Reveal delayMs={100} className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#78350F] bg-white p-6 text-[#111827] shadow-md sm:p-8">
                <span className="inline-block rounded-full bg-[#78350F] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                  Direct Dealership Desk
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-bold text-[#111827]">
                  Contact for Dealership Enquiries
                </h3>

                <div className="mt-5 space-y-3">
                  {BUSINESS_CONFIG.dealershipPhones.map((phone, idx) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="flex items-center justify-between rounded-2xl border-2 border-[#E5E7EB] bg-white px-4 py-3 transition-colors hover:border-[#9D174D]"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${
                            idx === 0 ? 'bg-[#9D174D]' : 'bg-[#78350F]'
                          }`}
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-extrabold text-[#111827]">{phone.display}</span>
                      </span>
                      <span className="text-xs font-extrabold text-[#9D174D]">Tap to Call</span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="flex items-center justify-between rounded-2xl border-2 border-[#E5E7EB] bg-white px-4 py-3 transition-colors hover:border-[#78350F]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#9D174D] text-white">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="truncate text-sm font-bold text-[#111827]">
                        {BUSINESS_CONFIG.email}
                      </span>
                    </span>
                  </a>
                </div>

                <div className="mt-5 border-t-2 border-dashed border-[#E5E7EB] pt-5">
                  <a
                    href={directDealerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#15803D] bg-[#15803D] px-4 py-3 text-sm font-extrabold text-white shadow-2xs transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>WhatsApp Dealership Team</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </MobileDropdown>
        )}
      </div>
    </section>
  );
}
