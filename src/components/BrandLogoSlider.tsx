import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_SHOWCASE_ITEMS } from '../data/brandPagesData';
import type { BrandShowcaseItem, PageRoute } from '../types';

interface BrandLogoSliderProps {
  onNavigate: (route: PageRoute) => void;
}

const BrandCard: React.FC<{
  brand: BrandShowcaseItem;
  onNavigate: (route: PageRoute) => void;
  tabHidden?: boolean;
}> = ({ brand, onNavigate, tabHidden = false }) => (
  <a
    href={brand.route}
    onClick={(e) => {
      e.preventDefault();
      onNavigate(brand.route);
    }}
    tabIndex={tabHidden ? -1 : undefined}
    aria-label={`${brand.brandName} kitchen installation guide`}
    className="group flex flex-col justify-between bg-white border border-[#E5DFD7] hover:border-[#9A5B13]/70 rounded-2xl p-5 sm:p-6 w-[240px] sm:w-[272px] shrink-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
  >
    {/* Elevated Logo Stage */}
    <div className="h-20 sm:h-24 w-full flex items-center justify-center px-4 py-3 bg-[#FAF8F5]/70 border border-[#F3EFEA] rounded-xl group-hover:bg-white transition-colors duration-300">
      <img
        src={brand.logoSrc}
        alt={brand.logoAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="max-h-12 sm:max-h-14 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
      />
    </div>

    {/* Editorial Brand Details */}
    <div className="pt-4 mt-4 border-t border-[#F3EFEA] space-y-2 flex-1 flex flex-col justify-between">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-sans text-base font-semibold text-[#1C1917] group-hover:text-[#9A5B13] transition-colors">
            {brand.brandName}
          </h3>
          <span className="w-7 h-7 rounded-full bg-[#FAF8F5] group-hover:bg-[#9A5B13] border border-[#E5DFD7] group-hover:border-[#9A5B13] inline-flex items-center justify-center transition-colors shrink-0">
            <ArrowRight className="w-3.5 h-3.5 text-[#9A5B13] group-hover:text-white transition-all duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
        <p className="text-xs font-medium text-[#57534E] leading-relaxed line-clamp-2">
          {brand.originNote}
        </p>
      </div>

      <p className="text-[11px] text-[#9A5B13] font-semibold tracking-wide pt-1">
        View installation details
      </p>
    </div>
  </a>
);

export const BrandLogoSlider: React.FC<BrandLogoSliderProps> = ({ onNavigate }) => {
  return (
    <section
      aria-labelledby="brands-we-install-heading"
      className="bg-[#F3EFEA] border-y border-[#E5DFD7] overflow-hidden py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#9A5B13] tracking-wide">
            <span className="w-6 h-px bg-[#9A5B13]" aria-hidden="true" />
            <span>Kitchen Brands We Install</span>
          </div>
          <h2
            id="brands-we-install-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] leading-tight"
          >
            Experienced Installing Kitchens From Leading Brands
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Precision installation across Birmingham and the Midlands for kitchens supplied by Wren Kitchens, Wickes, B&amp;Q, Magnet, Howdens, Nobilia, and Schmidt. Select any brand to explore tailored fitting services.
          </p>
        </div>
      </div>

      {/* Continuous Seamless Horizontal Carousel with Soft Edge Masks */}
      <div className="brand-marquee-container relative py-2">
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 z-10 bg-gradient-to-r from-[#F3EFEA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 z-10 bg-gradient-to-l from-[#F3EFEA] to-transparent"
        />

        <div className="brand-marquee-track gap-5 sm:gap-6 px-4 sm:px-6">
          {/* Primary Track */}
          <div className="flex items-stretch gap-5 sm:gap-6 shrink-0">
            {BRAND_SHOWCASE_ITEMS.map((brand) => (
              <BrandCard key={brand.id} brand={brand} onNavigate={onNavigate} />
            ))}
          </div>

          {/* Seamless Loop Duplicate Track */}
          <div
            aria-hidden="true"
            className="brand-marquee-duplicate flex items-stretch gap-5 sm:gap-6 shrink-0"
          >
            {BRAND_SHOWCASE_ITEMS.map((brand) => (
              <BrandCard
                key={`${brand.id}-dup`}
                brand={brand}
                onNavigate={onNavigate}
                tabHidden
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
