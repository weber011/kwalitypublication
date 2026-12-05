import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { KidsOpenBookBadge } from '../ui/KidsAccents';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ContactSectionProps {
  standalone?: boolean;
  focusMap?: boolean;
}

export function ContactSection({ standalone = false, focusMap = false }: ContactSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  return (
    <section
      id="contact"
      className={
        standalone
          ? 'bg-gradient-to-b from-[#F5F0FF] via-white to-[#FAF7FF] py-10 sm:py-16 lg:py-20'
          : 'bg-[#F5F0FF] py-10 sm:py-14 lg:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={focusMap ? 'Location Map & Directions' : 'Contact Us'}
            accent="purple"
            title={
              focusMap ? (
                <>
                  Visit Our <span className="text-[#7C3AED]">Meerut Office.</span>
                </>
              ) : (
                <>
                  Let&apos;s Build <span className="text-[#7C3AED]">Better Learning</span> Together.
                </>
              )
            }
            subtitle="Reach out to our publishing office in Meerut for school book requirements, specimen copies, digital learning support, or dealership partnerships."
          />
        </Reveal>

        {!standalone ? (
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to="/contact"
              className="group flex items-center justify-between gap-4 rounded-3xl border-2 border-[#DDD6FE] bg-white px-5 py-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#FAF7FF] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] sm:px-6 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F5F0FF] text-[#6D28D9] shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#1E1B4B] sm:text-lg">
                      Contact Details
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#DDD6FE] bg-[#F5F0FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#5B21B6]">
                      Phones &amp; Email
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#5B527A] sm:text-sm">
                    Office address, general &amp; dealership phones, email &amp; WhatsApp
                  </p>
                </div>
              </div>
              <span className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#EFE7FF] px-3.5 text-xs font-extrabold text-[#5B21B6]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/location-map"
              className="group flex items-center justify-between gap-4 rounded-3xl border-2 border-[#FBCFE8] bg-white px-5 py-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EC4899] hover:bg-[#FDF2F8] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] sm:px-6 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#BE185D] shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#1E1B4B] sm:text-lg">
                      Location Map
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#FBCFE8] bg-[#FDF2F8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#BE185D]">
                      Meerut Office
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#5B527A] sm:text-sm">
                    Interactive Google Maps location &amp; directions to Baghpat Road
                  </p>
                </div>
              </div>
              <span className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] px-3.5 text-xs font-extrabold text-[#BE185D]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12">
            {/* Official Contact Details Card Column */}
            <Reveal className={focusMap ? 'order-2 lg:col-span-5' : 'lg:col-span-5'}>
              <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-md sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#1E1B4B]">
                        {BUSINESS_CONFIG.companyName}
                      </h3>
                      <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#7C3AED]">
                        {BUSINESS_CONFIG.secondaryPositioning}
                      </p>
                    </div>
                    <KidsOpenBookBadge className="h-8 w-8 shrink-0" />
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#BE185D]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#BE185D]">
                        Office Address
                      </p>
                      <address className="mt-1 text-sm font-medium not-italic leading-relaxed text-[#1E1B4B]">
                        {BUSINESS_CONFIG.address.line1}
                        <br />
                        {BUSINESS_CONFIG.address.line2}
                        <br />
                        {BUSINESS_CONFIG.address.cityStatePin}
                      </address>
                    </div>
                  </div>

                  {/* General Phone Numbers */}
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#DDD6FE] bg-[#F5F0FF] p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6]">
                        Phone Numbers
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {BUSINESS_CONFIG.generalPhones.map((phone) => (
                          <a
                            key={phone.e164}
                            href={`tel:${phone.e164}`}
                            className="text-sm font-extrabold text-[#1E1B4B] underline decoration-[#C4B5FD] underline-offset-4 hover:text-[#6D28D9]"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dealership Enquiry Numbers */}
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#C4B5FD] bg-[#FAF7FF] p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE7FF] text-[#4C1D95]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]">
                        Dealership Enquiry Numbers
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {BUSINESS_CONFIG.dealershipPhones.map((phone) => (
                          <a
                            key={phone.e164}
                            href={`tel:${phone.e164}`}
                            className="text-sm font-extrabold text-[#1E1B4B] underline decoration-[#A78BFA] underline-offset-4 hover:text-[#6D28D9]"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#DDD6FE] bg-white p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE7FF] text-[#6D28D9]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6]">
                        Email
                      </p>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="mt-1 block break-all text-sm font-extrabold text-[#1E1B4B] hover:underline"
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-7 grid grid-cols-2 gap-2.5 border-t-2 border-dashed border-[#DDD6FE] pt-6">
                  <a
                    href={`tel:${BUSINESS_CONFIG.generalPhones[0].e164}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#FBCFE8] bg-[#FDF2F8] px-3 py-2.5 text-xs font-extrabold text-[#BE185D] transition-colors hover:bg-[#FCE7F3] sm:text-sm"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-3 py-2.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                    <span>WhatsApp Us</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#DDD6FE] bg-white px-3 py-2.5 text-xs font-extrabold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF] sm:text-sm"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Get Directions</span>
                  </a>

                  <Link
                    to="/enquiry"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-3 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:from-[#6D28D9] hover:to-[#5B21B6] sm:text-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Enquiry</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Embedded Google Map Column */}
            <Reveal delayMs={100} className={focusMap ? 'order-1 lg:col-span-7' : 'lg:col-span-7'}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#DDD6FE] bg-white shadow-md">
                <div className="relative min-h-[340px] flex-1 bg-[#F5F0FF] sm:min-h-[420px]">
                  <iframe
                    title="Kwality Publications Location — Meerut, Uttar Pradesh"
                    src={BUSINESS_CONFIG.maps.embedUrl}
                    className="h-full min-h-[340px] w-full border-0 sm:min-h-[420px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#DDD6FE] bg-[#FAF7FF] px-5 py-4 sm:flex-row sm:items-center">
                  <p className="text-xs font-semibold text-[#1E1B4B]">
                    254, GF Vishwakarma Industrial Estate, Panchli Khurd, Baghpat Road, Meerut –
                    250002
                  </p>
                  <a
                    href={BUSINESS_CONFIG.maps.openInMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#C4B5FD] bg-white px-4 py-2 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
