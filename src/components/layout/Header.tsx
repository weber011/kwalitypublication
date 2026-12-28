import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, Handshake, Search, BookOpen, Laptop } from 'lucide-react';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';
import { DIGITAL_SOLUTIONS } from '../../data/digitalLearning';
import { useSiteData } from '../../context/SiteDataContext';
import { scrollToSectionAndOpen } from '../../utils/sectionNavigation';
import { BrandLogo } from '../ui/BrandLogo';

const NAV_LINKS = [
  { label: 'Home', sectionId: 'hero', path: '/' },
  { label: 'About Us', sectionId: '', path: '/about' },
  { label: 'Our Products', sectionId: '', path: '/publications' },
  { label: 'Digital Learning', sectionId: '', path: '/digital-learning' },
  { label: 'Gallery', sectionId: '', path: '/gallery' },
  { label: 'Reviews', sectionId: '', path: '/reviews' },
  { label: 'Contact', sectionId: '', path: '/contact' },
];

export function Header() {
  const { seriesList } = useSiteData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchFocused(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const seriesHits = seriesList.filter(
      (book) =>
        book.title.toLowerCase().includes(q) ||
        book.medium.toLowerCase().includes(q) ||
        (book.tagline && book.tagline.toLowerCase().includes(q)) ||
        (book.searchAliases && book.searchAliases.some((a) => a.toLowerCase().includes(q)))
    ).map((book) => ({
      id: `series-${book.slug}`,
      title: book.title,
      subtitle: `${book.medium} Series`,
      path: `/publications/${book.slug}`,
      kind: 'book' as const,
    }));

    const categoryHits = CATALOGUE_CATEGORIES.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.classesCovered.toLowerCase().includes(q) ||
        cat.stageLabel.toLowerCase().includes(q) ||
        cat.shortDescription.toLowerCase().includes(q)
    ).map((cat) => ({
      id: `cat-${cat.slug}`,
      title: cat.title,
      subtitle: cat.classesCovered,
      path: `/publications/${cat.slug}`,
      kind: 'book' as const,
    }));

    const digitalHits = DIGITAL_SOLUTIONS.filter(
      (sol) =>
        sol.name.toLowerCase().includes(q) ||
        sol.title.toLowerCase().includes(q) ||
        sol.shortDescription.toLowerCase().includes(q)
    ).map((sol) => ({
      id: `dig-${sol.slug}`,
      title: sol.name,
      subtitle: sol.title,
      path: `/digital-learning/${sol.slug}`,
      kind: 'digital' as const,
    }));

    return [...seriesHits, ...categoryHits, ...digitalHits].slice(0, 8);
  }, [searchQuery, seriesList]);

  const handleSearchSelect = (path: string) => {
    setSearchQuery('');
    setSearchFocused(false);
    setMobileOpen(false);
    navigate(path);
  };

  const handleNavClick = (sectionId: string, path: string) => {
    setMobileOpen(false);
    if (sectionId && location.pathname === '/') {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (scrollToSectionAndOpen(sectionId)) {
        return;
      }
    }
    navigate(path);
  };

  const handleEnquireClick = () => {
    setMobileOpen(false);
    navigate('/enquiry');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileOpen || location.pathname !== '/'
          ? 'border-b border-[#E5E7EB] bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="rainbow-strip h-1 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-2.5 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8">
        <BrandLogo
          compact
          onClick={() => {
            setMobileOpen(false);
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        />

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.path === '/' && location.pathname === '/') ||
              (item.path !== '/' &&
                !item.path.startsWith('/#') &&
                location.pathname.startsWith(item.path));
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.sectionId, item.path)}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-extrabold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] xl:px-3 xl:text-[13px] ${
                  isActive
                    ? 'bg-[#B91C1C] text-white shadow-sm'
                    : 'text-[#111827] hover:bg-[#FEE2E2]/60 hover:text-[#991B1B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Interactive Search Pill (Desktop) */}
          <div ref={searchBoxRef} className="relative hidden xl:block">
            <div className="flex items-center gap-1.5 rounded-full border-2 border-[#B91C1C]/75 bg-white px-3 py-1.5 shadow-2xs transition-colors focus-within:border-[#B91C1C]">
              <Search className="h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchResults.length > 0) {
                    e.preventDefault();
                    handleSearchSelect(searchResults[0].path);
                  }
                }}
                placeholder="Search books, series..."
                aria-label="Search books, series, or digital topics"
                className="w-32 bg-transparent text-xs font-bold text-[#111827] placeholder-[#6B7280] focus:outline-none 2xl:w-44"
              />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border-2 border-[#B91C1C] bg-white p-2 shadow-xl">
                {searchResults.length > 0 ? (
                  <ul className="space-y-1">
                    {searchResults.map((hit) => (
                      <li key={hit.id}>
                        <button
                          type="button"
                          onClick={() => handleSearchSelect(hit.path)}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#FEE2E2]/45"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B91C1C] text-white">
                            {hit.kind === 'book' ? (
                              <BookOpen className="h-4 w-4" />
                            ) : (
                              <Laptop className="h-4 w-4" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-extrabold text-[#111827]">
                              {hit.title}
                            </span>
                            <span className="block truncate text-[11px] font-semibold text-[#374151]">
                              {hit.subtitle}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-2 text-xs font-semibold text-[#374151]">
                    No matching series or resources found.
                  </p>
                )}
              </div>
            )}
          </div>

          <Link
            to="/dealership"
            className="cta-shine hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-[#B91C1C] px-4 py-1.5 text-xs font-extrabold text-white shadow-[0_0_18px_rgba(239,68,68,0.42)] transition-all hover:bg-[#DC2626] hover:shadow-[0_0_24px_rgba(244,63,94,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] sm:inline-flex xl:py-2 xl:text-sm"
          >
            <Handshake className="h-4 w-4" aria-hidden="true" />
            <span>Become a Dealer</span>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#B91C1C] bg-[#B91C1C] text-white transition-colors hover:bg-[#991B1B] sm:h-11 sm:w-11 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-t border-[#E5E7EB] bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[640px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 pt-3">
          <div className="flex items-center gap-2 rounded-full border-2 border-[#B91C1C]/75 bg-white px-3.5 py-2">
            <Search className="h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length > 0) {
                  e.preventDefault();
                  handleSearchSelect(searchResults[0].path);
                }
              }}
              placeholder="Search books, series, topics..."
              aria-label="Mobile search books and series"
              className="w-full bg-transparent text-sm font-semibold text-[#111827] placeholder-[#6B7280] focus:outline-none"
            />
          </div>
          {searchQuery.trim().length > 0 && searchResults.length > 0 && (
            <ul className="mt-2 space-y-1 rounded-2xl border-2 border-[#B91C1C]/40 bg-white p-2">
              {searchResults.map((hit) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    onClick={() => handleSearchSelect(hit.path)}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#111827] hover:bg-[#FEE2E2]/50"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#B91C1C]" />
                    <span className="truncate">{hit.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.sectionId, item.path)}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-base font-bold text-[#111827] transition-colors hover:bg-[#FEE2E2]/50 hover:text-[#B91C1C]"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4 text-[#B91C1C]" />
            </button>
          ))}

          <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#E5E7EB] pt-3 sm:grid-cols-2">
            <Link
              to="/dealership"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#B91C1C] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#991B1B]"
            >
              <Handshake className="h-4 w-4" />
              <span>Become a Dealer</span>
            </Link>
            <button
              type="button"
              onClick={handleEnquireClick}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#B91C1C] bg-white px-4 py-2.5 text-sm font-extrabold text-[#B91C1C] hover:bg-[#FEF2F2]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
