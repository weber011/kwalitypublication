import { Compass, ExternalLink, Facebook, Instagram, Share2, Youtube } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { KidsOpenBookBadge } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const SOCIAL_CHANNELS = [
  {
    name: 'Facebook',
    description: 'Official updates, book announcements & events',
    href: BUSINESS_CONFIG.social.facebook,
    icon: Facebook,
    badgeClass: 'bg-[#F5F0FF] text-[#5B21B6]',
    borderClass: 'border-[#DDD6FE] hover:border-[#7C3AED]',
    linkClass: 'text-[#6D28D9]',
  },
  {
    name: 'Instagram',
    description: 'Visual highlights, book previews & digital learning',
    href: BUSINESS_CONFIG.social.instagram,
    icon: Instagram,
    badgeClass: 'bg-[#FDF2F8] text-[#BE185D]',
    borderClass: 'border-[#FBCFE8] hover:border-[#EC4899]',
    linkClass: 'text-[#BE185D]',
  },
  {
    name: 'Justdial',
    description: 'Verified business listing & customer reviews',
    href: BUSINESS_CONFIG.social.justdial,
    icon: Compass,
    badgeClass: 'bg-[#EFE7FF] text-[#4C1D95]',
    borderClass: 'border-[#C4B5FD] hover:border-[#6D28D9]',
    linkClass: 'text-[#5B21B6]',
  },
  {
    name: 'YouTube',
    description: 'Educational content & publication showcases',
    href: BUSINESS_CONFIG.social.youtube,
    icon: Youtube,
    badgeClass: 'bg-[#FAF7FF] text-[#6D28D9]',
    borderClass: 'border-[#DDD6FE] hover:border-[#7C3AED]',
    linkClass: 'text-[#7C3AED]',
  },
];

export function SocialMediaSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="social-media"
      className={standalone ? 'bg-white py-10 sm:py-16 lg:py-20' : 'bg-white py-10 sm:py-14 lg:py-16'}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Official Channels"
            accent="pink"
            title={
              <>
                Stay Connected With <span className="text-[#7C3AED]">Kwality Publications.</span>
              </>
            }
            subtitle="Follow our official channels for publication updates, digital learning highlights, and institutional announcements."
          />
        </Reveal>

        <MobileDropdown
          sectionId="social-media"
          to="/social-channels"
          standalone={standalone}
          label="Official Social Channels"
          sublabel="Facebook, Instagram, Justdial & YouTube"
          badge="4 Channels"
          icon={<Share2 className="h-5 w-5" aria-hidden="true" />}
          variant="pink"
        >
          <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_CHANNELS.map((channel, idx) => {
              const Icon = channel.icon;
              return (
                <Reveal key={channel.name} delayMs={idx * 50}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`editorial-card group flex h-full flex-col justify-between rounded-3xl border-2 p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${channel.borderClass}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-2xs ${channel.badgeClass}`}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-2">
                          <KidsOpenBookBadge className="h-6 w-6 opacity-80" />
                          <ExternalLink
                            className="h-4 w-4 text-[#7B729E] transition-colors group-hover:text-[#6D28D9]"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-[#1E1B4B]">
                        {channel.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#5B527A]">
                        {channel.description}
                      </p>
                    </div>
                    <span
                      className={`mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold ${channel.linkClass} group-hover:underline`}
                    >
                      <span>Visit Official Page</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </MobileDropdown>
      </div>
    </section>
  );
}
