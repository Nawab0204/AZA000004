import React from 'react';
import { BRAND_SHOWCASE_ITEMS } from '../data/brandPagesData';
import { BRAND_NAME, CONTACT_INFO, MAIN_LOGO_IMG, PLACEHOLDER_BUSINESS_INFO } from '../data/siteData';
import { SocialLinksRow } from './SocialIcons';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#F3EFEA] border-t border-[#E5DFD7] text-[#1C1917]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              aria-label={`${BRAND_NAME} — Home`}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B13]"
            >
              <img
                src={MAIN_LOGO_IMG}
                alt={BRAND_NAME}
                referrerPolicy="no-referrer"
                className="h-28 sm:h-36 w-auto object-contain mix-blend-multiply"
              />
            </a>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-sm">
              {CONTACT_INFO.intro}
            </p>
            <div className="pt-1 space-y-1.5 text-xs text-[#57534E]">
              <p>
                <span className="font-semibold text-[#1C1917]">{CONTACT_INFO.studioLabel}:</span>{' '}
                {CONTACT_INFO.studioLocation}
              </p>
              <p>
                <span className="font-semibold text-[#1C1917]">{CONTACT_INFO.directContactLabel}:</span>{' '}
                <a href={CONTACT_INFO.phoneHref} className="hover:text-[#9A5B13] transition-colors">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-semibold text-[#1C1917]">{CONTACT_INFO.emailLabel}:</span>{' '}
                <a href={CONTACT_INFO.emailHref} className="hover:text-[#9A5B13] transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                <span className="font-semibold text-[#1C1917]">Hours:</span>{' '}
                {PLACEHOLDER_BUSINESS_INFO.openingHours}
              </p>
            </div>
            <div className="pt-2">
              <SocialLinksRow />
            </div>
          </div>

          {/* Spaces */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#1C1917]">Collections</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Kitchens', route: '/kitchens' as PageRoute },
                { label: 'Bedrooms', route: '/bedrooms' as PageRoute },
                { label: 'Wardrobes', route: '/wardrobes' as PageRoute },
                { label: 'Media Walls', route: '/media-walls' as PageRoute },
                { label: 'Projects', route: '/projects' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleNav(e, link.route)}
                    className="text-[#57534E] hover:text-[#1C1917] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kitchen Brands We Install */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#1C1917]">Brands We Install</h2>
            <ul className="space-y-2.5 text-sm">
              {BRAND_SHOWCASE_ITEMS.map((brand) => (
                <li key={brand.id}>
                  <a
                    href={brand.route}
                    onClick={(e) => handleNav(e, brand.route)}
                    className="text-[#57534E] hover:text-[#1C1917] transition-colors"
                  >
                    {brand.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio & Guidance */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#1C1917]">Studio</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About', route: '/about' as PageRoute },
                { label: 'FAQs', route: '/faqs' as PageRoute },
                { label: 'Blogs', route: '/blogs' as PageRoute },
                { label: 'Contact', route: '/contact' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleNav(e, link.route)}
                    className="text-[#57534E] hover:text-[#1C1917] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Care */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#1C1917]">Legal &amp; Care</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Privacy Policy', route: '/privacy-policy' as PageRoute },
                { label: 'Cookie Policy', route: '/cookie-policy' as PageRoute },
                { label: 'Terms & Conditions', route: '/terms-and-conditions' as PageRoute },
                { label: 'Warranty Information', route: '/warranty' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleNav(e, link.route)}
                    className="text-[#57534E] hover:text-[#1C1917] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5DFD7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <p>{BRAND_NAME}. {PLACEHOLDER_BUSINESS_INFO.legalEntity}.</p>
          <p>
            Independent installation for major UK &amp; European kitchen brands. We are not an affiliated representative or partner of featured suppliers.
          </p>
        </div>
      </div>
    </footer>
  );
};
