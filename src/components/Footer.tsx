import React from 'react';
import { BRAND_NAME, PLACEHOLDER_BUSINESS_INFO } from '../data/siteData';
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-2xl font-semibold tracking-tight text-[#1C1917] inline-block"
            >
              {BRAND_NAME}
            </a>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-sm">
              Bespoke fitted kitchens, calm bedrooms, custom wardrobes, and architectural media walls tailored around your home.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-[#57534E]">
              <p>{PLACEHOLDER_BUSINESS_INFO.showroomAddress}</p>
              <p>{PLACEHOLDER_BUSINESS_INFO.email}</p>
              <p>{PLACEHOLDER_BUSINESS_INFO.phone}</p>
            </div>
          </div>

          {/* Spaces */}
          <div className="lg:col-span-3 space-y-3">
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

          {/* Studio & Guidance */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#1C1917]">Studio</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About', route: '/about' as PageRoute },
                { label: 'FAQs', route: '/faqs' as PageRoute },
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
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#1C1917]">Legal & Aftercare</h2>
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
          <p>All unconfirmed business and legal details are clearly marked as placeholders.</p>
        </div>
      </div>
    </footer>
  );
};
