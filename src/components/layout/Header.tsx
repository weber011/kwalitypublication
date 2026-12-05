import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, Handshake, Search, BookOpen, Laptop } from 'lucide-react';
import { CATALOGUE_CATEGORIES } from '../../data/catalogue';
import { DIGITAL_SOLUTIONS } from '../../data/digitalLearning';
import { scrollToSectionAndOpen } from '../../utils/sectionNavigation';
import { BrandLogo } from '../ui/BrandLogo';

const NAV_LINKS = [
  { label: 'Home', sectionId: 'hero', path: '/' },
  { label: 'About Us', sectionId: '', path: '/about' },
  { label: 'Publications', sectionId: 'publications', path: '/#publications' },
  { label: 'Digital Learning', sectionId: '', path: '/digital-learning' },
  { label: 'Gallery', sectionId: '', path: '/gallery' },
  { label: 'Reviews', sectionId: '', path: '/reviews' },
  { label: 'Contact', sectionId: '', path: '/contact' },
];

export function Header() {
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

    return [...categoryHits, ...digitalHits].slice(0, 6);
  }, [searchQuery]);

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
          ? 'border-b border-[#DDD6FE] bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="rainbow-strip h-1 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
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
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] xl:px-3.5 xl:text-sm ${
                  isActive
                    ? 'bg-[#EFE7FF] font-extrabold text-[#5B21B6] shadow-2xs'
                    : 'text-[#1E1B4B] hover:bg-[#F5F0FF] hover:text-[#6D28D9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Interactive Search Pill (Desktop) */}
          <div ref={searchBoxRef} className="relative hidden xl:block">
            <div className="flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#FAF7FF] px-3.5 py-1.5 shadow-2xs transition-colors focus-within:border-[#7C3AED] focus-within:bg-white">
              <Search className="h-4 w-4 shrink-0 text-[#7C3AED]" aria-hidden="true" />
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
                placeholder="Search books, series, topics..."
                aria-label="Search books, series, or digital topics"
                className="w-44 bg-transparent text-xs font-semibold text-[#1E1B4B] placeholder-[#7B729E] focus:outline-none"
              />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border-2 border-[#DDD6FE] bg-white p-2 shadow-xl">
                {searchResults.length > 0 ? (
                  <ul className="space-y-1">
                    {searchResults.map((hit) => (
                      <li key={hit.id}>
                        <button
                          type="button"
                          onClick={() => handleSearchSelect(hit.path)}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F5F0FF]"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFE7FF] text-[#6D28D9]">
                            {hit.kind === 'book' ? (
                              <BookOpen className="h-4 w-4" />
                            ) : (
                              <Laptop className="h-4 w-4" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-extrabold text-[#1E1B4B]">
                              {hit.title}
                            </span>
                            <span className="block truncate text-[11px] font-semibold text-[#5B527A]">
                              {hit.subtitle}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-2 text-xs font-semibold text-[#5B527A]">
                    No matching series or resources found.
                  </p>
                )}
              </div>
            )}
          </div>

          <Link
            to="/dealership"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-1.5 text-xs font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:from-[#6D28D9] hover:to-[#5B21B6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] sm:inline-flex xl:py-2 xl:text-sm"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#DDD6FE] bg-[#F5F0FF] text-[#5B21B6] transition-colors hover:bg-[#EFE7FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-t border-[#DDD6FE]/70 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[640px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 pt-3">
          <div className="flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#FAF7FF] px-3.5 py-2">
            <Search className="h-4 w-4 shrink-0 text-[#7C3AED]" aria-hidden="true" />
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
              className="w-full bg-transparent text-sm font-semibold text-[#1E1B4B] placeholder-[#7B729E] focus:outline-none"
            />
          </div>
          {searchQuery.trim().length > 0 && searchResults.length > 0 && (
            <ul className="mt-2 space-y-1 rounded-2xl border border-[#DDD6FE] bg-[#FAF7FF] p-2">
              {searchResults.map((hit) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    onClick={() => handleSearchSelect(hit.path)}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#1E1B4B] hover:bg-[#EFE7FF]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#6D28D9]" />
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
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-base font-bold text-[#1E1B4B] transition-colors hover:bg-[#F5F0FF] hover:text-[#6D28D9]"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4 text-[#7C3AED]" />
            </button>
          ))}

          <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#DDD6FE]/60 pt-3 sm:grid-cols-2">
            <Link
              to="/dealership"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm"
            >
              <Handshake className="h-4 w-4" />
              <span>Become a Dealer</span>
            </Link>
            <button
              type="button"
              onClick={handleEnquireClick}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-4 py-2.5 text-sm font-extrabold text-[#4C1D95]"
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
