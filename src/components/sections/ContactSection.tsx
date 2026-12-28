import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { useSiteData } from '../../context/SiteDataContext';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { KidsOpenBookBadge } from '../ui/KidsAccents';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ContactSectionProps {
  standalone?: boolean;
  focusMap?: boolean;
}

export function ContactSection({ standalone = false, focusMap = false }: ContactSectionProps) {
  const { contactConfig } = useSiteData();
  const whatsappUrl = buildWhatsAppUrl(
    buildGeneralWhatsAppMessage(),
    contactConfig.whatsappDigits
  );
  const firstGeneralPhone = contactConfig.generalPhones[0] ?? BUSINESS_CONFIG.generalPhones[0];

  return (
    <section
      id="contact"
      className={
        standalone
          ? 'bg-white py-8 sm:py-12 lg:py-16'
          : 'border-b border-[#E2E8F0] bg-white py-6 sm:py-9'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={focusMap ? 'Location Map & Directions' : 'Contact Us'}
            accent="combo3"
            title={
              focusMap ? (
                <>
                  Visit Our <span className="text-[#EA580C]">Meerut</span>{' '}
                  <span className="text-[#B91C1C]">Office.</span>
                </>
              ) : (
                <>
                  Let&apos;s Build <span className="text-[#EA580C]">Better Learning</span>{' '}
                  <span className="text-[#B91C1C]">Together.</span>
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
              className="group flex items-center justify-between gap-4 rounded-3xl border-2 border-[#B91C1C] bg-white px-5 py-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA580C] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] sm:px-6 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#B91C1C] text-white shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#111827] sm:text-lg">
                      Contact Details
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                      Phones &amp; Email
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#374151] sm:text-sm">
                    Office address, general &amp; dealership phones, email &amp; WhatsApp
                  </p>
                </div>
              </div>
              <span className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#B91C1C] px-3.5 text-xs font-extrabold text-white transition-colors group-hover:bg-[#EA580C]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/location-map"
              className="group flex items-center justify-between gap-4 rounded-3xl border-2 border-[#EA580C] bg-white px-5 py-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] sm:px-6 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#111827] sm:text-lg">
                      Location Map
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#B91C1C] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                      Meerut Office
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#374151] sm:text-sm">
                    Interactive Google Maps location &amp; directions to Baghpat Road
                  </p>
                </div>
              </div>
              <span className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#EA580C] px-3.5 text-xs font-extrabold text-white transition-colors group-hover:bg-[#B91C1C]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12">
            {/* Official Contact Details Card Column */}
            <Reveal className={focusMap ? 'order-2 lg:col-span-5' : 'lg:col-span-5'}>
              <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-[#EA580C] bg-white p-6 shadow-md sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#111827]">
                        {BUSINESS_CONFIG.companyName}
                      </h3>
                      <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#B91C1C]">
                        {BUSINESS_CONFIG.secondaryPositioning}
                      </p>
                    </div>
                    <KidsOpenBookBadge className="h-8 w-8 shrink-0" />
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#B91C1C] bg-white p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#B91C1C]">
                        Office Address
                      </p>
                      <address className="mt-1 text-sm font-medium not-italic leading-relaxed text-[#111827]">
                        {contactConfig.address.line1}
                        <br />
                        {contactConfig.address.line2}
                        <br />
                        {contactConfig.address.cityStatePin}
                      </address>
                    </div>
                  </div>

                  {/* General Phone Numbers */}
                  <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#EA580C] bg-white p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                        Phone Numbers
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {contactConfig.generalPhones.map((phone) => (
                          <a
                            key={phone.e164}
                            href={`tel:${phone.e164}`}
                            className="text-sm font-extrabold text-[#111827] underline decoration-[#EA580C] underline-offset-4 hover:text-[#B91C1C]"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dealership Enquiry Numbers */}
                  <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#B91C1C] bg-white p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#B91C1C]">
                        Dealership Enquiry Numbers
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {contactConfig.dealershipPhones.map((phone) => (
                          <a
                            key={phone.e164}
                            href={`tel:${phone.e164}`}
                            className="text-sm font-extrabold text-[#111827] underline decoration-[#B91C1C] underline-offset-4 hover:text-[#EA580C]"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#EA580C] bg-white p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                        Email
                      </p>
                      <a
                        href={`mailto:${contactConfig.email}`}
                        className="mt-1 block break-all text-sm font-extrabold text-[#111827] hover:text-[#B91C1C] hover:underline"
                      >
                        {contactConfig.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-7 grid grid-cols-2 gap-2.5 border-t-2 border-dashed border-[#E5E7EB] pt-6">
                  <a
                    href={`tel:${firstGeneralPhone.e164}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#B91C1C] px-3 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#991B1B] sm:text-sm"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-3 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#166534] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 text-white" />
                    <span>WhatsApp Us</span>
                  </a>

                  <a
                    href={contactConfig.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#EA580C] bg-white px-3 py-2.5 text-xs font-extrabold text-[#EA580C] transition-colors hover:bg-[#EA580C] hover:text-white sm:text-sm"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Get Directions</span>
                  </a>

                  <Link
                    to="/enquiry"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#EA580C] px-3 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#B91C1C] sm:text-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Enquiry</span>
                  </Link>
                </div>

                {/* Official Social Media Links inside Contact Page */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-4">
                  <span className="mr-1 text-xs font-extrabold uppercase tracking-wider text-[#374151]">
                    Follow Us:
                  </span>
                  <a
                    href={BUSINESS_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kwality Publications on Facebook"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-[#1D4ED8] bg-white px-2.5 text-xs font-extrabold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white"
                  >
                    <Facebook className="h-3.5 w-3.5" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kwality Publications on Instagram"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-[#BE185D] bg-white px-2.5 text-xs font-extrabold text-[#BE185D] transition-colors hover:bg-[#BE185D] hover:text-white"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kwality Publications on YouTube"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-[#B91C1C] bg-white px-2.5 text-xs font-extrabold text-[#B91C1C] transition-colors hover:bg-[#B91C1C] hover:text-white"
                  >
                    <Youtube className="h-3.5 w-3.5" />
                    <span>YouTube</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.social.justdial}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kwality Publications on Justdial"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-[#78350F] bg-white px-2.5 text-xs font-extrabold text-[#78350F] transition-colors hover:bg-[#78350F] hover:text-white"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Justdial</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Embedded Google Map Column */}
            <Reveal delayMs={100} className={focusMap ? 'order-1 lg:col-span-7' : 'lg:col-span-7'}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#B91C1C] bg-white shadow-md">
                <div className="relative min-h-[340px] flex-1 bg-white sm:min-h-[420px]">
                  <iframe
                    title="Kwality Publications Location — Meerut, Uttar Pradesh"
                    src={contactConfig.maps.embedUrl}
                    className="h-full min-h-[340px] w-full border-0 sm:min-h-[420px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] bg-white px-5 py-4 sm:flex-row sm:items-center">
                  <p className="text-xs font-semibold text-[#111827]">
                    {contactConfig.address.line1} {contactConfig.address.line2}{' '}
                    {contactConfig.address.cityStatePin}
                  </p>
                  <a
                    href={contactConfig.maps.openInMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B91C1C] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#EA580C]"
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
