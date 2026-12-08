import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_NAME, MAIN_LOGO_IMG } from '../data/siteData';
import { BRAND_ROUTE_SET, BRAND_SHOWCASE_ITEMS } from '../data/brandPagesData';
import type { BrandInstallationRoute, PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type DropdownKey = 'services' | 'about';

interface MenuLinkItem {
  label: string;
  description?: string;
  route: PageRoute;
  hash?: string;
}

const SERVICES_WORK_ITEMS: MenuLinkItem[] = [
  {
    label: 'Fitted Kitchens',
    description: 'Shaker, handleless, gloss & breakfast pantries',
    route: '/kitchens',
  },
  {
    label: 'Bedroom Wardrobes',
    description: 'Over-bed bridging, alcove & loft-eaves suites',
    route: '/bedrooms',
  },
  {
    label: 'Walk-In Wardrobes',
    description: 'Hinged, mirrored sliding & backlit dressing rooms',
    route: '/wardrobes',
  },
  {
    label: 'Media Walls',
    description: 'Fluted timber, hearths & concealed cable walls',
    route: '/media-walls',
  },
];

const SERVICES_PORTFOLIO_ITEMS: MenuLinkItem[] = [
  {
    label: 'Recent Birmingham Case Studies',
    description: 'Detailed 6-part breakdowns with full material specs',
    route: '/projects',
  },
  {
    label: 'Site Walkthrough Videos',
    description: 'Unretouched handover video tours from finished jobs',
    route: '/projects',
    hash: 'walkthrough-videos',
  },
  {
    label: 'Completed Portfolio Archive',
    description: 'Browse all kitchen, bedroom, wardrobe & commercial work',
    route: '/projects',
    hash: 'portfolio-archive',
  },
];

const ABOUT_PRIMARY_ITEMS: MenuLinkItem[] = [
  {
    label: 'About Us & Craftsmanship',
    description: 'Our Birmingham studio, fitting standards & principles',
    route: '/about',
  },
  {
    label: 'Frequently Asked Questions',
    description: 'Site surveys, timelines, door hardware & care advice',
    route: '/faqs',
  },
  {
    label: 'Blogs & Planning Guides',
    description: 'Practical preparation checklists & design comparisons',
    route: '/blogs',
  },
  {
    label: 'Contact & Home Measure',
    description: 'Request a consultation, call, WhatsApp or view map',
    route: '/contact',
  },
  {
    label: 'Warranty & Aftercare',
    description: 'Cabinetry aftercare guidance & warranty framework',
    route: '/warranty',
  },
];

const ABOUT_POLICY_ITEMS: MenuLinkItem[] = [
  { label: 'Privacy Policy', route: '/privacy-policy' },
  { label: 'Cookie Policy', route: '/cookie-policy' },
  { label: 'Terms & Conditions', route: '/terms-and-conditions' },
];

const SERVICE_ROUTES = new Set<PageRoute>([
  '/kitchens',
  '/bedrooms',
  '/wardrobes',
  '/media-walls',
  '/projects',
]);

const ABOUT_ROUTES = new Set<PageRoute>([
  '/about',
  '/faqs',
  '/blogs',
  '/contact',
  '/warranty',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
]);

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey | null>('services');

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isHomeActive = currentRoute === '/';
  const isServicesActive =
    SERVICE_ROUTES.has(currentRoute) ||
    BRAND_ROUTE_SET.has(currentRoute as BrandInstallationRoute);
  const isAboutActive = ABOUT_ROUTES.has(currentRoute);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleOpenDropdown = (key: DropdownKey) => {
    clearCloseTimer();
    setOpenDropdown(key);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      clearCloseTimer();
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute, hash?: string) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const toggleDropdownClick = (key: DropdownKey) => {
    clearCloseTimer();
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DFD7]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-24 sm:h-28 lg:h-32 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Main Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label={`${BRAND_NAME} — Home`}
          className="inline-flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B13]"
        >
          <img
            src={MAIN_LOGO_IMG}
            alt={BRAND_NAME}
            referrerPolicy="no-referrer"
            className="h-20 sm:h-24 lg:h-28 w-auto object-contain mix-blend-multiply"
          />
        </a>

        {/* Zone 2: Direct Home Link + Services & About Dropdown Menus */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          {/* 1. HOME (Direct Link) */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-current={isHomeActive ? 'page' : undefined}
            className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B13] ${
              isHomeActive
                ? 'text-[#1C1917] border-[#9A5B13]'
                : 'text-[#57534E] border-transparent hover:text-[#1C1917] hover:border-[#D6CFC5]'
            }`}
          >
            Home
          </a>

          {/* 2. SERVICES DROPDOWN (Work We Do + Brands We Install + Portfolio) */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenDropdown('services')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() => toggleDropdownClick('services')}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B13] ${
                isServicesActive || openDropdown === 'services'
                  ? 'text-[#1C1917] border-[#9A5B13]'
                  : 'text-[#57534E] border-transparent hover:text-[#1C1917] hover:border-[#D6CFC5]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180 text-[#9A5B13]' : ''
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                role="menu"
                aria-label="Services, brands and portfolio options"
                className="fixed left-1/2 -translate-x-1/2 top-[104px] lg:top-[120px] pt-2 w-[min(94vw,980px)] z-50"
              >
                <div className="bg-white border border-[#E5DFD7] rounded-2xl shadow-lg p-6 lg:p-7 grid grid-cols-12 gap-6">
                  {/* Column 1: What We Do */}
                  <div className="col-span-4 space-y-2 border-r border-[#E5DFD7] pr-5">
                    <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                      Work We Do
                    </p>
                    <div className="space-y-1">
                      {SERVICES_WORK_ITEMS.map((item) => {
                        const active = currentRoute === item.route;
                        return (
                          <a
                            key={item.route}
                            href={item.route}
                            role="menuitem"
                            onClick={(e) => handleLinkClick(e, item.route)}
                            className={`block px-2.5 py-2 rounded-xl transition-colors group ${
                              active ? 'bg-[#F3EFEA]' : 'hover:bg-[#FAF8F5]'
                            }`}
                          >
                            <span
                              className={`block text-sm font-semibold transition-colors ${
                                active
                                  ? 'text-[#9A5B13]'
                                  : 'text-[#1C1917] group-hover:text-[#9A5B13]'
                              }`}
                            >
                              {item.label}
                            </span>
                            {item.description && (
                              <span className="block text-xs text-[#57534E] mt-0.5 leading-snug">
                                {item.description}
                              </span>
                            )}
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 2: Brands We Install (People/Retailers We Work With) */}
                  <div className="col-span-4 space-y-2 border-r border-[#E5DFD7] pr-5">
                    <div className="px-2.5 pb-1 space-y-0.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                        Brands We Install
                      </p>
                      <p className="text-[11px] text-[#57534E] leading-snug">
                        Independent installation for kitchens supplied by:
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-0.5">
                      {BRAND_SHOWCASE_ITEMS.map((brand) => {
                        const active = currentRoute === brand.route;
                        return (
                          <a
                            key={brand.id}
                            href={brand.route}
                            role="menuitem"
                            onClick={(e) => handleLinkClick(e, brand.route)}
                            className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-sm transition-colors group ${
                              active
                                ? 'bg-[#F3EFEA] font-semibold text-[#9A5B13]'
                                : 'font-medium text-[#1C1917] hover:bg-[#FAF8F5] hover:text-[#9A5B13]'
                            }`}
                          >
                            <span>{brand.brandName}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#9A5B13] transition-opacity" />
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 3: Portfolio & Proof */}
                  <div className="col-span-4 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                        Our Portfolio &amp; Case Studies
                      </p>
                      <div className="space-y-1">
                        {SERVICES_PORTFOLIO_ITEMS.map((item) => {
                          const active = currentRoute === item.route && !item.hash;
                          return (
                            <a
                              key={`${item.route}-${item.hash || 'main'}`}
                              href={item.hash ? `${item.route}#${item.hash}` : item.route}
                              role="menuitem"
                              onClick={(e) => handleLinkClick(e, item.route, item.hash)}
                              className={`block px-2.5 py-2 rounded-xl transition-colors group ${
                                active ? 'bg-[#F3EFEA]' : 'hover:bg-[#FAF8F5]'
                              }`}
                            >
                              <span
                                className={`block text-sm font-semibold transition-colors ${
                                  active
                                    ? 'text-[#9A5B13]'
                                    : 'text-[#1C1917] group-hover:text-[#9A5B13]'
                                }`}
                              >
                                {item.label}
                              </span>
                              {item.description && (
                                <span className="block text-xs text-[#57534E] mt-0.5 leading-snug">
                                  {item.description}
                                </span>
                              )}
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-xl p-4 space-y-2">
                      <p className="text-xs font-semibold text-[#1C1917]">
                        Already have a brand quote or plan?
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        Send your Wren, Howdens, Magnet, or Wickes plan for a dedicated Birmingham installation quote.
                      </p>
                      <a
                        href="/contact"
                        onClick={(e) => handleLinkClick(e, '/contact')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A5B13] hover:text-[#7C470D]"
                      >
                        <span>Request Fitting Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. ABOUT DROPDOWN (About Us, FAQs, Blogs, Contact & Policies) */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenDropdown('about')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              aria-haspopup="true"
              onClick={() => toggleDropdownClick('about')}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B13] ${
                isAboutActive || openDropdown === 'about'
                  ? 'text-[#1C1917] border-[#9A5B13]'
                  : 'text-[#57534E] border-transparent hover:text-[#1C1917] hover:border-[#D6CFC5]'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180 text-[#9A5B13]' : ''
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div
                role="menu"
                aria-label="About, FAQs, Blogs and Contact navigation"
                className="absolute right-0 top-full pt-3 w-[340px] z-50"
              >
                <div className="bg-white border border-[#E5DFD7] rounded-2xl shadow-lg p-3 space-y-1">
                  <p className="px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                    Studio, Guides &amp; Contact
                  </p>
                  {ABOUT_PRIMARY_ITEMS.map((item) => {
                    const active = currentRoute === item.route;
                    return (
                      <a
                        key={item.route}
                        href={item.route}
                        role="menuitem"
                        onClick={(e) => handleLinkClick(e, item.route)}
                        className={`block px-3 py-2.5 rounded-xl transition-colors group ${
                          active ? 'bg-[#F3EFEA]' : 'hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <span
                          className={`block text-sm font-semibold transition-colors ${
                            active
                              ? 'text-[#9A5B13]'
                              : 'text-[#1C1917] group-hover:text-[#9A5B13]'
                          }`}
                        >
                          {item.label}
                        </span>
                        {item.description && (
                          <span className="block text-xs text-[#57534E] mt-0.5 leading-snug">
                            {item.description}
                          </span>
                        )}
                      </a>
                    );
                  })}

                  <div className="mt-2 pt-2.5 border-t border-[#E5DFD7] px-3 pb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57534E]">
                    {ABOUT_POLICY_ITEMS.map((policy) => (
                      <a
                        key={policy.route}
                        href={policy.route}
                        role="menuitem"
                        onClick={(e) => handleLinkClick(e, policy.route)}
                        className={`hover:text-[#1C1917] transition-colors ${
                          currentRoute === policy.route ? 'text-[#9A5B13] font-semibold' : ''
                        }`}
                      >
                        {policy.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5DFD7] bg-white text-[#1C1917] hover:bg-[#F3EFEA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer with 3 Accordion Groups */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5DFD7] bg-[#FAF8F5] px-4 sm:px-6 py-5 max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="space-y-3">
            {/* Mobile Group 1: Direct Home Link */}
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-current={isHomeActive ? 'page' : undefined}
              className={`block bg-white border border-[#E5DFD7] rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                isHomeActive ? 'text-[#9A5B13]' : 'text-[#1C1917] hover:text-[#9A5B13]'
              }`}
            >
              Home
            </a>

            {/* Mobile Group 2: Services */}
            <div className="bg-white border border-[#E5DFD7] rounded-xl overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'services'}
                onClick={() =>
                  setMobileExpanded((prev) => (prev === 'services' ? null : 'services'))
                }
                className="w-full flex items-center justify-between px-4 py-3.5 text-left"
              >
                <span
                  className={`text-base font-semibold ${
                    isServicesActive ? 'text-[#9A5B13]' : 'text-[#1C1917]'
                  }`}
                >
                  Services
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileExpanded === 'services' ? 'rotate-180 text-[#9A5B13]' : 'text-[#57534E]'
                  }`}
                />
              </button>
              {mobileExpanded === 'services' && (
                <div className="border-t border-[#E5DFD7] bg-[#FAF8F5] px-3 py-3 space-y-4">
                  <div>
                    <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                      Work We Do
                    </p>
                    <div className="space-y-0.5">
                      {SERVICES_WORK_ITEMS.map((item) => (
                        <a
                          key={`mob-${item.route}`}
                          href={item.route}
                          onClick={(e) => handleLinkClick(e, item.route)}
                          className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                            currentRoute === item.route
                              ? 'bg-white text-[#9A5B13] font-semibold'
                              : 'text-[#1C1917] hover:bg-white'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                      Brands We Install
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      {BRAND_SHOWCASE_ITEMS.map((brand) => (
                        <a
                          key={`mob-${brand.id}`}
                          href={brand.route}
                          onClick={(e) => handleLinkClick(e, brand.route)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium ${
                            currentRoute === brand.route
                              ? 'bg-white text-[#9A5B13] font-semibold'
                              : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'
                          }`}
                        >
                          {brand.shortName}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B13]">
                      Our Portfolio
                    </p>
                    <div className="space-y-0.5">
                      {SERVICES_PORTFOLIO_ITEMS.map((item) => (
                        <a
                          key={`mob-${item.route}-${item.hash || 'main'}`}
                          href={item.hash ? `${item.route}#${item.hash}` : item.route}
                          onClick={(e) => handleLinkClick(e, item.route, item.hash)}
                          className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-white"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Group 3: About */}
            <div className="bg-white border border-[#E5DFD7] rounded-xl overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'about'}
                onClick={() =>
                  setMobileExpanded((prev) => (prev === 'about' ? null : 'about'))
                }
                className="w-full flex items-center justify-between px-4 py-3.5 text-left"
              >
                <span
                  className={`text-base font-semibold ${
                    isAboutActive ? 'text-[#9A5B13]' : 'text-[#1C1917]'
                  }`}
                >
                  About
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileExpanded === 'about' ? 'rotate-180 text-[#9A5B13]' : 'text-[#57534E]'
                  }`}
                />
              </button>
              {mobileExpanded === 'about' && (
                <div className="border-t border-[#E5DFD7] bg-[#FAF8F5] px-3 py-2 space-y-1">
                  {ABOUT_PRIMARY_ITEMS.map((item) => (
                    <a
                      key={`mob-${item.route}`}
                      href={item.route}
                      onClick={(e) => handleLinkClick(e, item.route)}
                      className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                        currentRoute === item.route
                          ? 'bg-white text-[#9A5B13] font-semibold'
                          : 'text-[#1C1917] hover:bg-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                  <div className="pt-2 mt-1 border-t border-[#E5DFD7] px-3 flex flex-wrap gap-3 text-xs text-[#57534E]">
                    {ABOUT_POLICY_ITEMS.map((policy) => (
                      <a
                        key={`mob-${policy.route}`}
                        href={policy.route}
                        onClick={(e) => handleLinkClick(e, policy.route)}
                        className="py-1 hover:text-[#1C1917]"
                      >
                        {policy.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-2 w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors min-h-[44px]"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
