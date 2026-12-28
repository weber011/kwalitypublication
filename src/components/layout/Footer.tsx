import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Star,
  Facebook,
  Instagram,
  Youtube,
  Compass,
} from 'lucide-react';
import { BUSINESS_CONFIG, isGoogleReviewConfigured } from '../../config/business';
import { useSiteData } from '../../context/SiteDataContext';
import { BrandLogo } from '../ui/BrandLogo';

export function Footer() {
  const { contactConfig } = useSiteData();
  const currentYear = new Date().getFullYear();
  const googleReviewReady = isGoogleReviewConfigured();

  return (
    <footer className="relative border-t border-[#E5E7EB] bg-white text-[#111827]">
      <div className="rainbow-strip h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light-bg" />
            <p className="mt-4 font-display text-lg font-bold text-[#B91C1C]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-[#374151]">
              Established in {BUSINESS_CONFIG.establishedYear}, Kwality Publications is dedicated to
              shaping young minds with quality English and Hindi medium school books from Nursery to
              Class 8, paired with modern digital learning solutions.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#1E3A8A] bg-white px-4 py-2 text-xs font-extrabold tracking-wide text-[#1E3A8A]">
              <span>{BUSINESS_CONFIG.secondaryPositioning}</span>
            </div>
          </div>

          {/* Quick Links & Publications */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-[#1E3A8A]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link to="/" className="text-[#374151] transition-colors hover:text-[#B91C1C]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#374151] transition-colors hover:text-[#B91C1C]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/publications"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Digital Learning
                </Link>
              </li>
              <li>
                <Link
                  to="/dealership"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Become a Dealer
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Video Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/reviews"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  to="/enquiry"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Enquiry Form
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Digital & Catalogue Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-[#1E3A8A]">
              Books &amp; Digital Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link
                  to="/publications/nursery"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Nursery &amp; Pre-Primary
                </Link>
              </li>
              <li>
                <Link
                  to="/publications/primary-classes"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Primary Classes (1–5)
                </Link>
              </li>
              <li>
                <Link
                  to="/publications/middle-school"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Middle School (6–8)
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning/ai-genie"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  AI Genie Academic Assistant
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning/video-lectures"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Video Lectures &amp; E-Books
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning/test-paper-generator"
                  className="text-[#374151] transition-colors hover:text-[#B91C1C]"
                >
                  Test Paper Generator
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Reviews CTA */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-[#1E3A8A]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#374151]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span className="font-medium">
                  {contactConfig.address.line1} {contactConfig.address.line2}{' '}
                  {contactConfig.address.cityStatePin}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {contactConfig.generalPhones.map((phone) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="font-bold text-[#111827] underline decoration-[#1E3A8A]/50 underline-offset-2 hover:text-[#B91C1C]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#BE185D]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#BE185D]">
                    Dealership Enquiries
                  </span>
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {contactConfig.dealershipPhones.map((phone) => (
                      <a
                        key={phone.e164}
                        href={`tel:${phone.e164}`}
                        className="font-bold text-[#111827] underline decoration-[#BE185D]/50 underline-offset-2 hover:text-[#BE185D]"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="break-all font-bold text-[#111827] hover:text-[#B91C1C]"
                >
                  {contactConfig.email}
                </a>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#B91C1C] bg-[#FEF2F2] px-3.5 py-1.5 text-xs font-extrabold text-[#B91C1C] transition-colors hover:bg-[#B91C1C] hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Contact &amp; Location Map</span>
              </Link>
            </div>

            {/* Social Media Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={BUSINESS_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1D4ED8] bg-white text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#BE185D] bg-white text-[#BE185D] transition-colors hover:bg-[#BE185D] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#B91C1C] bg-white text-[#B91C1C] transition-colors hover:bg-[#B91C1C] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.justdial}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on Justdial"
                className="flex h-9 items-center gap-1.5 rounded-xl border-2 border-[#78350F] bg-white px-3 text-xs font-extrabold text-[#78350F] transition-colors hover:bg-[#78350F] hover:text-white"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Justdial</span>
              </a>
            </div>

            {/* Review Us CTAs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {googleReviewReady ? (
                <a
                  href={BUSINESS_CONFIG.reviews.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#15803D] px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#166534]"
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>Review Us on Google</span>
                </a>
              ) : (
                <Link
                  to="/reviews"
                  title="Direct Google Review link pending configuration"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#15803D] bg-white px-3.5 py-1.5 text-xs font-bold text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
                >
                  <Star className="h-3.5 w-3.5" />
                  <span>Google Review (Link Pending)</span>
                </Link>
              )}
              <a
                href={BUSINESS_CONFIG.reviews.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#BE185D] px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#9D174D]"
              >
                <span>Review on Justdial</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E5E7EB] pt-7 text-center text-xs text-[#374151] sm:flex-row sm:text-left">
          <p className="font-semibold">
            © {currentYear} {BUSINESS_CONFIG.companyName}. All Rights Reserved.
          </p>
          <p className="font-bold text-[#B91C1C]">{BUSINESS_CONFIG.secondaryPositioning}</p>
        </div>

        <div className="mt-4 flex justify-center border-t border-[#E5E7EB] pt-4 text-center text-xs text-[#374151]">
          <p className="font-semibold">
            Built by{' '}
            <a
              href="https://webbybuilder.online"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-[#1E3A8A] underline decoration-[#B91C1C]/60 underline-offset-4 transition-colors hover:text-[#B91C1C]"
            >
              WebbyBuilder
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
