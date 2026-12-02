import React, { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import type { PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  onNavigate: (route: PageRoute) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const slideCount = HERO_SLIDES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goNext, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured interior spaces"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }}
      className="relative w-full h-[580px] sm:h-[640px] lg:h-[700px] overflow-hidden bg-[#ECE5DC]"
    >
      {/* Photographic Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isCurrent = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src={slide.image}
              alt={slide.imageAlt}
              priority={index === 0}
              className="w-full h-full object-cover object-center"
            />
            {/* Measured Scrim for WCAG AA 4.5:1 Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/82 via-[#1C1917]/35 to-[#1C1917]/15" />
          </div>
        );
      })}

      {/* Overlay Typography & Controls */}
      <div className="relative z-20 h-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 sm:pb-12 lg:pb-14">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#F5EDE2]">
            {activeSlide.categoryLabel}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight">
            {activeSlide.headline}
          </h1>

          <p className="text-sm sm:text-base text-[#F5EDE2]/95 leading-relaxed max-w-xl">
            {activeSlide.summary}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={activeSlide.targetRoute}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(activeSlide.targetRoute);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF8F5] text-[#1C1917] hover:bg-white rounded-lg text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
            >
              <span>{activeSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center justify-center px-6 py-3 bg-[#1C1917]/75 hover:bg-[#1C1917] text-white border border-white/30 backdrop-blur-xs rounded-lg text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
            >
              Book Consultation
            </a>
          </div>
        </div>

        {/* Slide Index Bar & Prev / Next Controls */}
        <div className="mt-8 pt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select featured interior slide">
            {HERO_SLIDES.map((slide, index) => {
              const selected = index === activeIndex;
              const shortLabel = slide.categoryLabel.split('·')[1]?.trim() ?? slide.categoryLabel;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                    selected
                      ? 'bg-[#FAF8F5] text-[#1C1917]'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[11px] mr-1.5 opacity-75">0{index + 1}</span>
                  {shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <span className="font-mono text-xs text-white/80 tabular-nums mr-1">
              0{activeIndex + 1} / 0{slideCount}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1C1917]/70 hover:bg-[#1C1917] text-white border border-white/25 transition-colors"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1C1917]/70 hover:bg-[#1C1917] text-white border border-white/25 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1C1917]/70 hover:bg-[#1C1917] text-white border border-white/25 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
