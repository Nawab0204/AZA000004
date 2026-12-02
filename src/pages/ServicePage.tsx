import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Maximize2 } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { SERVICE_PAGES } from '../data/siteData';
import type { LightboxSlide, PageRoute } from '../types';

interface ServicePageProps {
  serviceKey: 'kitchens' | 'bedrooms' | 'wardrobes' | 'media-walls';
  onNavigate: (route: PageRoute) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ serviceKey, onNavigate }) => {
  const data = SERVICE_PAGES[serviceKey];
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveFilter('All');
    setLightboxIndex(null);
  }, [serviceKey]);

  const visibleGallery =
    activeFilter === 'All'
      ? data.galleryItems
      : data.galleryItems.filter((item) => item.filterGroup === activeFilter);

  const lightboxSlides: LightboxSlide[] = visibleGallery.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.styleTag,
    meta: item.finishSummary,
    description: item.description,
    image: item.image,
    imageAlt: item.imageAlt,
  }));

  return (
    <div>
      {/* 1. Architectural Hero Split */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">{data.eyebrow}</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08]">
              {data.headline}
            </h1>
            <p className="text-base text-[#57534E] leading-relaxed">{data.lead}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
              >
                <span>Enquire About {data.title}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-[#F3EFEA] text-[#1C1917] border border-[#E5DFD7] text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
              >
                View All Projects
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC]">
              <SafeImage
                src={data.heroImage}
                alt={data.heroAlt}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview, Craftsmanship Photo & Style Configurations */}
      <section className="bg-[#F3EFEA] border-y border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-14">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                {data.overviewHeading}
              </h2>
              {data.overviewParagraphs.map((para, idx) => (
                <p key={idx} className="text-base text-[#57534E] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] max-h-[460px] rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC]">
                <SafeImage
                  src={data.secondaryImage}
                  alt={data.secondaryAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 Architectural Configurations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.styles.map((style) => (
              <div
                key={style.number}
                className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs text-[#9A5B13] tabular-nums">{style.number}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917]">{style.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{style.summary}</p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[#E5DFD7]">
                  {style.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
                      <Check className="w-4 h-4 text-[#9A5B13] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Installed Product & Finish Gallery with Interactive Style Filters */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Product Photography & Designs · {visibleGallery.length} shown
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {data.galleryHeading}
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">{data.galleryIntro}</p>
          </div>

          {data.galleryFilters.length > 1 && (
            <div
              role="tablist"
              aria-label={`Filter ${data.title} gallery`}
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl self-start lg:self-auto"
            >
              {data.galleryFilters.map((filter) => {
                const selected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveFilter(filter);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors min-h-[38px] whitespace-nowrap ${
                      selected
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleGallery.map((item, idx) => (
            <article
              key={item.id}
              className="group bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative block w-full aspect-[4/3] overflow-hidden bg-[#ECE5DC] text-left"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917]/80 text-white text-xs font-medium backdrop-blur-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </span>
                </button>

                <div className="p-6 space-y-2.5">
                  <p className="text-xs font-medium text-[#9A5B13]">{item.styleTag}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-[#F3EFEA] text-xs text-[#57534E]">
                {item.finishSummary}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Architectural Planning Guide & Materials */}
      <section className="bg-[#F3EFEA] border-t border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-14">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">Design Planning</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                {data.planningGuideHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.planningGuidePoints.map((pt) => (
                <div key={pt.title} className="bg-white border border-[#E5DFD7] rounded-xl p-6 space-y-2">
                  <h3 className="font-sans text-base font-semibold text-[#1C1917]">{pt.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 border-t border-[#E5DFD7]">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                Specification Guide
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#1C1917] leading-tight">
                Materials, hardware, and lighting details.
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Every finish and internal component is confirmed alongside your measured survey before production begins.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {data.materialConsiderations.map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-[#E5DFD7] rounded-xl p-6 space-y-2"
                >
                  <h3 className="font-sans text-base font-semibold text-[#1C1917]">{item.label}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E5DFD7] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {data.ctaHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">{data.ctaBody}</p>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <GalleryLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onNavigate={onNavigate}
      />
    </div>
  );
};
