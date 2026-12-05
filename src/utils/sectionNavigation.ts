export const OPEN_SECTION_EVENT = 'kp:open-section';

/**
 * Dispatches an event so mobile-collapsed sections open automatically
 * when navigated to via header, hero, or CTA buttons, then scrolls smoothly.
 */
export function openSection(sectionId: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_SECTION_EVENT, { detail: sectionId }));
}

export function scrollToSectionAndOpen(sectionId: string): boolean {
  openSection(sectionId);
  const el = document.getElementById(sectionId);
  if (el) {
    // Allow React a frame to expand the mobile dropdown before scrolling
    window.requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return true;
  }
  return false;
}
