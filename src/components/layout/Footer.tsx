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
import { BrandLogo } from '../ui/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const googleReviewReady = isGoogleReviewConfigured();

  return (
    <footer className="relative border-t border-[#DDD6FE] bg-gradient-to-b from-white via-[#FAF7FF] to-[#EFE7FF] text-[#1E1B4B]">
      <div className="rainbow-strip h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light-bg" />
            <p className="mt-4 font-display text-lg font-bold text-[#4C1D95]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-[#5B527A]">
              Established in {BUSINESS_CONFIG.establishedYear}, Kwality Publications is dedicated to
              shaping young minds with quality English and Hindi medium school books from Nursery to
              Class 8, paired with modern digital learning solutions.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C4B5FD] bg-white px-4 py-2 text-xs font-extrabold tracking-wide text-[#5B21B6]">
              <span>{BUSINESS_CONFIG.secondaryPositioning}</span>
            </div>
          </div>

          {/* Quick Links & Publications */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-[#4C1D95]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link to="/" className="text-[#5B527A] transition-colors hover:text-[#7C3AED]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#5B527A] transition-colors hover:text-[#7C3AED]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/publications"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Our Publications
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Digital Learning
                </Link>
              </li>
              <li>
                <Link
                  to="/dealership"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Become a Dealer
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Video Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/reviews"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  to="/enquiry"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Enquiry Form
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Digital & Catalogue Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-[#4C1D95]">
              Books &amp; Digital Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link
                  to="/publications/nursery"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Nursery &amp; Pre-Primary
                </Link>
              </li>
              <li>
                <Link
                  to="/publications/primary-classes"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Primary Classes (1–5)
                </Link>
              </li>
              <li>
                <Link
                  to="/publications/middle-school"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Middle School (6–8)
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning/ai-genie"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  AI Genie Academic Assistant
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning/video-lectures"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Video Lectures &amp; E-Books
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-learning/test-paper-generator"
                  className="text-[#5B527A] transition-colors hover:text-[#7C3AED]"
                >
                  Test Paper Generator
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Reviews CTA */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-[#4C1D95]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5B527A]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" aria-hidden="true" />
                <span className="font-medium">
                  {BUSINESS_CONFIG.address.line1} {BUSINESS_CONFIG.address.line2}{' '}
                  {BUSINESS_CONFIG.address.cityStatePin}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {BUSINESS_CONFIG.generalPhones.map((phone) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="font-bold text-[#4C1D95] underline decoration-[#C4B5FD] underline-offset-2 hover:text-[#7C3AED]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EC4899]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9]">
                    Dealership Enquiries
                  </span>
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {BUSINESS_CONFIG.dealershipPhones.map((phone) => (
                      <a
                        key={phone.e164}
                        href={`tel:${phone.e164}`}
                        className="font-bold text-[#4C1D95] underline decoration-[#FBCFE8] underline-offset-2 hover:text-[#BE185D]"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="break-all font-bold text-[#4C1D95] hover:text-[#7C3AED]"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={BUSINESS_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DDD6FE] bg-white text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FBCFE8] bg-white text-[#BE185D] transition-colors hover:bg-[#FDF2F8]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DDD6FE] bg-white text-[#6D28D9] transition-colors hover:bg-[#EFE7FF]"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.justdial}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kwality Publications on Justdial"
                className="flex h-9 items-center gap-1.5 rounded-xl border border-[#DDD6FE] bg-white px-3 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>Review Us on Google</span>
                </a>
              ) : (
                <Link
                  to="/reviews"
                  title="Direct Google Review link pending configuration"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-white px-3.5 py-1.5 text-xs font-bold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
                >
                  <Star className="h-3.5 w-3.5" />
                  <span>Google Review (Link Pending)</span>
                </Link>
              )}
              <a
                href={BUSINESS_CONFIG.reviews.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FBCFE8] bg-[#FDF2F8] px-3.5 py-1.5 text-xs font-extrabold text-[#BE185D] transition-colors hover:bg-[#FCE7F3]"
              >
                <span>Review on Justdial</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#DDD6FE] pt-7 text-center text-xs text-[#5B527A] sm:flex-row sm:text-left">
          <p className="font-semibold">
            © {currentYear} {BUSINESS_CONFIG.companyName}. All Rights Reserved.
          </p>
          <p className="font-bold text-[#4C1D95]">{BUSINESS_CONFIG.secondaryPositioning}</p>
        </div>

        <div className="mt-4 flex justify-center border-t border-[#DDD6FE]/60 pt-4 text-center text-xs text-[#5B527A]">
          <p className="font-semibold">
            Built by{' '}
            <a
              href="https://webbybuilder.online"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-[#6D28D9] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#4C1D95]"
            >
              WebbyBuilder
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
