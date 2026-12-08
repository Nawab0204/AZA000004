import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, MAIN_LOGO_IMG } from '../data/siteData';
import { BRAND_ROUTE_SET, BRAND_SHOWCASE_ITEMS } from '../data/brandPagesData';
import type { BrandInstallationRoute, PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const PRIMARY_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Kitchens', route: '/kitchens' },
  { label: 'Bedroom Wardrobes', route: '/bedrooms' },
  { label: 'Walk-In Wardrobes', route: '/wardrobes' },
  { label: 'Media Walls', route: '/media-walls' },
  { label: 'Our Projects', route: '/projects' },
];

const MOBILE_SECONDARY_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'About', route: '/about' },
  { label: 'FAQs', route: '/faqs' },
  { label: 'Contact', route: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DFD7]">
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

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {PRIMARY_LINKS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === '/kitchens' &&
                BRAND_ROUTE_SET.has(currentRoute as BrandInstallationRoute));
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B13] ${
                  isActive
                    ? 'text-[#1C1917] border-[#9A5B13]'
                    : 'text-[#57534E] border-transparent hover:text-[#1C1917] hover:border-[#D6CFC5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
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

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5DFD7] bg-[#FAF8F5] px-4 sm:px-6 py-6 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {[
              { label: 'Home', route: '/' as PageRoute },
              ...PRIMARY_LINKS,
              ...MOBILE_SECONDARY_LINKS,
            ].map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] flex items-center ${
                    isActive
                      ? 'bg-[#F3EFEA] text-[#1C1917] font-semibold'
                      : 'text-[#57534E] hover:bg-[#F3EFEA]/60 hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-[#E5DFD7]">
              <p className="px-3 pb-1.5 text-xs font-semibold text-[#9A5B13] uppercase tracking-wider">
                Kitchen Brands We Install
              </p>
              <div className="grid grid-cols-2 gap-1">
                {BRAND_SHOWCASE_ITEMS.map((brand) => {
                  const isActive = currentRoute === brand.route;
                  return (
                    <a
                      key={brand.id}
                      href={brand.route}
                      onClick={(e) => handleLinkClick(e, brand.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[40px] flex items-center ${
                        isActive
                          ? 'bg-[#F3EFEA] text-[#1C1917] font-semibold'
                          : 'text-[#57534E] hover:bg-[#F3EFEA]/60 hover:text-[#1C1917]'
                      }`}
                    >
                      {brand.shortName}
                    </a>
                  );
                })}
              </div>
            </div>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors min-h-[44px]"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
