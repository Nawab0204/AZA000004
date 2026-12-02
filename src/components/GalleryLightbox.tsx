import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { LightboxSlide, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface GalleryLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
  onNavigate: (route: PageRoute) => void;
  ctaLabel?: string;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  slides,
  activeIndex,
  onChangeIndex,
  onNavigate,
  ctaLabel = 'Enquire About This Style',
}) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < slides.length;
  const current = isOpen ? slides[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onChangeIndex(null);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, slides.length, onChangeIndex]);

  if (!isOpen || activeIndex === null || !current) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % slides.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-lightbox-title"
      className="fixed inset-0 z-50 bg-[#1C1917]/90 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
      onClick={() => onChangeIndex(null)}
    >
      <div
        className="bg-[#FAF8F5] rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl border border-[#E5DFD7]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#E5DFD7]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#9A5B13] font-medium">
              <span className="truncate">{current.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#57534E]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
            <h3
              id="gallery-lightbox-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] truncate"
            >
              {current.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photograph"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#F3EFEA] hover:bg-[#E5DFD7] text-[#1C1917] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photograph"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#F3EFEA] hover:bg-[#E5DFD7] text-[#1C1917] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onChangeIndex(null)}
              aria-label="Close photograph modal"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#1C1917] hover:bg-[#332E2A] text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Full Photo Viewport */}
        <div className="max-h-[62vh] bg-[#ECE5DC] overflow-hidden flex items-center justify-center">
          <SafeImage
            src={current.image}
            alt={current.imageAlt}
            className="w-full h-full max-h-[62vh] object-contain"
          />
        </div>

        {/* Footer Details */}
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border-t border-[#E5DFD7]">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1C1917]">{current.meta}</p>
            <p className="text-sm text-[#57534E] leading-relaxed">{current.description}</p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onChangeIndex(null);
              onNavigate('/contact');
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
};
