import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import type { FaqCategory, PageRoute } from '../types';

interface FaqsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Design & Consultation',
  'Kitchens',
  'Bedrooms & Wardrobes',
  'Media Walls',
  'Installation & Care',
];

export const FaqsPage: React.FC<FaqsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-4 max-w-2xl">
        <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
          Guidance & Process
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          Practical details on how consultations, technical surveys, bespoke storage configurations, media wall wiring, and daily care work.
        </p>
      </div>

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter FAQs by topic"
        className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl"
      >
        {FAQ_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(category);
                const firstMatch =
                  category === 'All'
                    ? FAQ_ITEMS[0]
                    : FAQ_ITEMS.find((item) => item.category === category);
                setOpenId(firstMatch?.id ?? null);
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors min-h-[38px] whitespace-nowrap ${
                active
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {visibleFaqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="bg-white border border-[#E5DFD7] rounded-xl overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors min-h-[56px]"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#9A5B13]">{item.category}</p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#57534E] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#1C1917]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#57534E] leading-relaxed border-t border-[#F3EFEA]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact CTA */}
      <div className="bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
            Have a specific room question?
          </h2>
          <p className="text-sm text-[#57534E]">
            Send us your room outline and measurements through our consultation enquiry form.
          </p>
        </div>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <span>Contact Us</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
