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

/* Combo 10: Butter Yellow (#FFE8A3) + Baby Pink (#FFB5C8) + Mint (#A8E6CF) — Cute illustrations */
const PARTNER_ROLES = [
  {
    icon: Building2,
    label: 'Book Distributors',
    badge: 'bg-[#FFB5C8] text-[#111827] border-[#111827]',
  },
  {
    icon: Store,
    label: 'Wholesalers & Retailers',
    badge: 'bg-[#FFE8A3] text-[#111827] border-[#111827]',
  },
  {
    icon: School,
    label: 'School Partners',
    badge: 'bg-[#A8E6CF] text-[#111827] border-[#111827]',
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
          ? 'relative overflow-hidden bg-white py-10 text-[#111827] sm:py-16 lg:py-20'
          : 'relative overflow-hidden border-b border-[#E5E7EB] bg-white py-10 text-[#111827] sm:py-14 lg:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFB5C8] bg-[#FFE8A3] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#111827]">
              <Handshake className="h-3.5 w-3.5 text-[#111827]" aria-hidden="true" />
              <span>YOUR CITY. YOUR DEALERSHIP.</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#111827] sm:text-4xl">
              Become an <span className="text-[#DB2777]">Authorized Dealer</span>
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#374151] sm:text-base">
              Explore partner roles as a book distributor, wholesaler, retailer, or school partner
              with dedicated dealership support.
            </p>
          </div>
        )}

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
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-md sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C4B5FD] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
                    <Handshake className="h-4 w-4" aria-hidden="true" />
                    <span>YOUR CITY. YOUR DEALERSHIP. YOUR GROWTH.</span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-[2.65rem]">
                    Become an <span className="text-[#7C3AED]">Authorized Dealer</span>
                  </h2>
                </div>

                <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-[#5B527A] sm:text-lg">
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
                  <p className="font-display text-lg font-bold text-[#4C1D95]">
                    {BUSINESS_CONFIG.secondaryPositioning}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to="/enquiry"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span>Register as a Dealer</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    to="/dealership"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-6 py-3 text-sm font-extrabold text-[#4C1D95] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#EFE7FF]"
                  >
                    <span>Explore Partnership Opportunities</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Direct Dealership Contact Card */}
            <Reveal delayMs={100} className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 text-[#1E1B4B] shadow-md sm:p-8">
                <span className="inline-block rounded-full border border-[#FBCFE8] bg-[#FDF2F8] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#BE185D]">
                  Direct Dealership Desk
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-bold text-[#1E1B4B]">
                  Contact for Dealership Enquiries
                </h3>

                <div className="mt-5 space-y-3">
                  {BUSINESS_CONFIG.dealershipPhones.map((phone, idx) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="flex items-center justify-between rounded-2xl border border-[#DDD6FE] bg-[#FAF7FF] px-4 py-3 transition-colors hover:bg-[#EFE7FF]"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            idx === 0
                              ? 'bg-[#EFE7FF] text-[#6D28D9]'
                              : 'bg-[#FCE7F3] text-[#BE185D]'
                          }`}
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-extrabold text-[#1E1B4B]">{phone.display}</span>
                      </span>
                      <span className="text-xs font-extrabold text-[#7C3AED]">Tap to Call</span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="flex items-center justify-between rounded-2xl border border-[#DDD6FE] bg-[#F5F0FF] px-4 py-3 transition-colors hover:bg-[#EFE7FF]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="truncate text-sm font-bold text-[#1E1B4B]">
                        {BUSINESS_CONFIG.email}
                      </span>
                    </span>
                  </a>
                </div>

                <div className="mt-5 border-t-2 border-dashed border-[#DDD6FE] pt-5">
                  <a
                    href={directDealerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-4 py-3 text-sm font-extrabold text-[#4C1D95] shadow-2xs transition-colors hover:bg-[#EFE7FF]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                    <span>WhatsApp Dealership Team</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </MobileDropdown>
      </div>
    </section>
  );
}
