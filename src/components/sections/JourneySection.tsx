import { Compass, Layers, BookMarked, Cpu } from 'lucide-react';
import { KidsBookStackIcon, KidsOpenBookBadge } from '../ui/KidsAccents';
import { MobileDropdown } from '../ui/MobileDropdown';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

/* Combo 4: Purple (#8B5CF6) + Lemon Yellow (#FFE45E) — Creative learning */
const JOURNEY_PILLARS = [
  {
    badge: '2009 — The Beginning',
    title: 'A Vision for Accessible Quality Education',
    description:
      'Founded in 2009 with a clear mission to make well-crafted, trustworthy school educational books accessible to every learner.',
    icon: Compass,
    nodeBg: 'bg-[#8B5CF6]',
    badgeClass: 'bg-[#8B5CF6] text-white',
    cardBorder: 'border-[#8B5CF6] hover:border-[#111827]',
    iconColor: 'text-[#8B5CF6]',
  },
  {
    badge: 'Portfolio Growth',
    title: 'Nursery to Class 8 Across Both Mediums',
    description:
      'Expanded our publishing portfolio across Nursery, Kindergarten, Primary, and Middle school stages in both English and Hindi medium.',
    icon: BookMarked,
    nodeBg: 'bg-[#FFE45E]',
    badgeClass: 'bg-[#FFE45E] text-[#111827]',
    cardBorder: 'border-[#FFE45E] hover:border-[#111827]',
    iconColor: 'text-[#111827]',
  },
  {
    badge: 'Network Expansion',
    title: 'Strengthening Pan-India Distribution',
    description:
      'Built enduring partnerships with schools, booksellers, dealers, and distributors across India grounded in reliability and timely supply.',
    icon: Layers,
    nodeBg: 'bg-[#8B5CF6]',
    badgeClass: 'bg-[#8B5CF6] text-white',
    cardBorder: 'border-[#8B5CF6] hover:border-[#111827]',
    iconColor: 'text-[#8B5CF6]',
  },
  {
    badge: 'Modern Innovation',
    title: 'Integrating Books with Digital & AI Tools',
    description:
      'Embraced educational technology—integrating Video Lectures, E-Books, Test Paper Generator, and AI Genie alongside print textbooks.',
    icon: Cpu,
    nodeBg: 'bg-[#FFE45E]',
    badgeClass: 'bg-[#FFE45E] text-[#111827]',
    cardBorder: 'border-[#FFE45E] hover:border-[#111827]',
    iconColor: 'text-[#111827]',
  },
];

export function JourneySection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="journey"
      className={
        standalone
          ? 'bg-white py-10 sm:py-16 lg:py-20'
          : 'border-b border-[#E5E7EB] bg-white py-10 sm:py-14 lg:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <SectionHeader
            eyebrow="Our Establishment & Journey"
            accent="combo4"
            title={
              <>
                Growing with Education <span className="text-[#8B5CF6]">Since 2009.</span>
              </>
            }
            subtitle="From Meerut to schools and educational partners across India — discover our milestones and growth."
          />
        )}

        <MobileDropdown
          sectionId="journey"
          to="/journey"
          standalone={standalone}
          label="Explore Our Journey"
          sublabel="Milestones from 2009 to Pan-India digital reach"
          badge="4 Pillars"
          icon={<Compass className="h-5 w-5" aria-hidden="true" />}
          variant="combo4"
        >
          <div className="mt-6 grid grid-cols-1 gap-8 md:mt-0 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Story Cards Column */}
            <Reveal className="lg:col-span-5">
              <div>
                <SectionHeader
                  eyebrow="Our Establishment & Journey"
                  accent="combo4"
                  title={
                    <>
                      Growing with Education <span className="text-[#8B5CF6]">Since 2009.</span>
                    </>
                  }
                  align="left"
                />
              </div>

              <div className="mt-6 space-y-3.5">
                <div className="rounded-3xl border-2 border-[#8B5CF6] bg-white p-5 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <KidsOpenBookBadge className="h-8 w-8 shrink-0" />
                    <p className="text-sm font-semibold leading-relaxed text-[#111827]">
                      Established in 2009, Kwality Publications began its journey with a vision to
                      make quality educational resources accessible to every learner.
                    </p>
                  </div>
                </div>
                <div className="rounded-3xl border-2 border-[#FFE45E] bg-white p-5 shadow-2xs">
                  <p className="text-sm font-semibold leading-relaxed text-[#111827]">
                    Over the years, we have expanded our portfolio, strengthened our distribution
                    network and embraced technological advancements in education.
                  </p>
                </div>
                <div className="rounded-3xl border-2 border-[#8B5CF6] bg-white p-5 shadow-2xs">
                  <p className="text-sm font-semibold leading-relaxed text-[#111827]">
                    Our journey reflects our unwavering commitment to academic excellence,
                    innovation, quality and customer satisfaction.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border-2 border-[#111827] bg-[#FFE45E] p-6 text-[#111827] shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5B21B6]">
                    Foundation Milestone
                  </p>
                  <KidsBookStackIcon className="h-8 w-8" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-[#111827]">
                  2009 — The Beginning
                </p>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-[#1F2937]">
                  Over a decade and a half of dedicated educational publishing from Meerut to
                  schools and educational partners across India.
                </p>
              </div>
            </Reveal>

            {/* Right Colourful Stepping-Stone Timeline Column */}
            <div className="lg:col-span-7">
              <div className="relative space-y-5 border-l-4 border-[#8B5CF6] pl-6 sm:pl-8">
                {JOURNEY_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <Reveal key={pillar.title} delayMs={idx * 70}>
                      <div
                        className={`relative rounded-3xl border-2 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 sm:p-6 ${pillar.cardBorder}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[35px] top-6 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-white sm:-left-[43px] ${pillar.nodeBg}`}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${pillar.badgeClass}`}
                          >
                            {pillar.badge}
                          </span>
                          <Icon className={`h-5 w-5 ${pillar.iconColor}`} aria-hidden="true" />
                        </div>
                        <h3 className="mt-3 font-display text-xl font-bold text-[#111827]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-[#374151]">
                          {pillar.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </MobileDropdown>
      </div>
    </section>
  );
}
