/**
 * Storybook White + Violet educational SVG illustrations, stars & book icons.
 */

export function PlayfulCloud({ className = 'w-20 h-12 text-white/90' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M26 52H96C106.5 52 114 44.5 114 35C114 26.2 107.4 19.1 98.8 18.2C95.4 8.2 85.9 1 74.6 1C63.8 1 54.6 7.6 50.8 17C48.7 16.2 46.4 15.8 44 15.8C33.5 15.8 25 24.3 25 34.8C25 35.3 25 35.8 25.1 36.3C17.4 37.3 11.5 43.8 11.5 51.8C11.5 51.9 11.5 52 26 52Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SparkleStar({ className = 'w-6 h-6 text-[#8B5CF6]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 2L19.9 10.6L29.3 11.6L22.3 18L24.2 27.3L16 22.5L7.8 27.3L9.7 18L2.7 11.6L12.1 10.6L16 2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KidsOpenBookBadge({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 10.5C6 9.1 7.2 8 8.6 8.2C13 8.8 17 10.7 20 13.4C23 10.7 27 8.8 31.4 8.2C32.8 8 34 9.1 34 10.5V28.5C34 29.8 33 30.8 31.7 31C27.4 31.5 23.3 33.1 20 35.4C16.7 33.1 12.6 31.5 8.3 31C7 30.8 6 29.8 6 28.5V10.5Z"
        fill="#F5F0FF"
        stroke="#7C3AED"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M20 13.5V35" stroke="#EC4899" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M10.5 14.5H16" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
      <path d="M10.5 19.5H16" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 14.5H29.5" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 19.5H29.5" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="7" r="2.5" fill="#A855F7" />
    </svg>
  );
}

export function KidsBookStackIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <rect x="7" y="25" width="26" height="7" rx="3" fill="#6D28D9" />
      <rect x="9" y="16.5" width="22" height="7" rx="3" fill="#EC4899" />
      <rect x="11" y="8" width="18" height="7" rx="3" fill="#8B5CF6" />
      <path d="M11 28.5H28" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13 20H26" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15 11.5H24" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function RainbowUnderline({ className = 'h-3 w-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 9.5C68 3 185 2 276 8.5"
        stroke="url(#kp-violet-stroke)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="kp-violet-stroke"
          x1="4"
          y1="8"
          x2="276"
          y2="8"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function RainbowStrip({ className = 'h-1.5 w-full' }: { className?: string }) {
  return <div aria-hidden="true" className={`rainbow-strip ${className}`} />;
}

export function CuteKidsGenieIcon({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Soft lavender halo */}
      <circle cx="32" cy="32" r="29" fill="#F5F0FF" stroke="#7C3AED" strokeWidth="2.5" />
      {/* Genie magic tail */}
      <path
        d="M24 51C24 46 32 45 32 45C32 45 40 46 40 51C40 54.5 36.5 57 32 57C27.5 57 24 54.5 24 51Z"
        fill="#8B5CF6"
      />
      {/* Plump cute genie head */}
      <circle cx="32" cy="30" r="15" fill="#DDD6FE" stroke="#4C1D95" strokeWidth="2.2" />
      {/* Cute crystal crest */}
      <path
        d="M27 16C27 11.5 32 8 32 8C32 8 37 11.5 37 16"
        fill="#EC4899"
        stroke="#4C1D95"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="14" r="3" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <circle cx="22.5" cy="33.5" r="2.6" fill="#F472B6" opacity="0.75" />
      <circle cx="41.5" cy="33.5" r="2.6" fill="#F472B6" opacity="0.75" />
      {/* Happy sparkling eyes */}
      <circle cx="26.5" cy="29" r="2.6" fill="#1E1B4B" />
      <circle cx="37.5" cy="29" r="2.6" fill="#1E1B4B" />
      <circle cx="27.3" cy="28.1" r="0.9" fill="#FFFFFF" />
      <circle cx="38.3" cy="28.1" r="0.9" fill="#FFFFFF" />
      {/* Cheerful kid smile */}
      <path
        d="M27.5 35C29 37.5 35 37.5 36.5 35"
        stroke="#1E1B4B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Tiny twinkling violet/pink stars around genie */}
      <path d="M11 16L12.5 19.5L16 21L12.5 22.5L11 26L9.5 22.5L6 21L9.5 19.5L11 16Z" fill="#7C3AED" />
      <path d="M53 13L54.2 15.8L57 17L54.2 18.2L53 21L51.8 18.2L49 17L51.8 15.8L53 13Z" fill="#EC4899" />
      <circle cx="53" cy="43" r="2.5" fill="#A855F7" />
    </svg>
  );
}
