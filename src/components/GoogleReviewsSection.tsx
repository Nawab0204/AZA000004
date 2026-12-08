import React, { useEffect, useState } from 'react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import {
  fetchAzaPlaceOnce,
  GOOGLE_BUSINESS_PROFILE_URL,
  type AzaPlaceData,
} from '../utils/googlePlaceClient';

const StarRow: React.FC<{ rating: number; sizeClass?: string }> = ({
  rating,
  sizeClass = 'w-4 h-4',
}) => {
  const rounded = Math.round(rating);
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = starIndex <= rounded;
        return (
          <Star
            key={starIndex}
            className={`${sizeClass} ${
              filled ? 'fill-[#FABB05] text-[#FABB05]' : 'fill-transparent text-[#D6CFC5]'
            }`}
          />
        );
      })}
    </div>
  );
};

const GoogleWordmark: React.FC = () => (
  <span className="inline-flex items-center font-sans text-xs font-semibold tracking-tight" aria-label="Google">
    <span className="text-[#4285F4]">G</span>
    <span className="text-[#EA4335]">o</span>
    <span className="text-[#FBBC05]">o</span>
    <span className="text-[#4285F4]">g</span>
    <span className="text-[#34A853]">l</span>
    <span className="text-[#EA4335]">e</span>
  </span>
);

const ReviewsCarouselShell: React.FC<{
  state: 'loading' | 'ready' | 'unavailable';
  data: AzaPlaceData | null;
}> = ({ state, data }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = data?.reviews ?? [];
  const totalReviewsInCarousel = reviews.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [totalReviewsInCarousel]);

  const handlePrev = () => {
    if (totalReviewsInCarousel <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalReviewsInCarousel) % totalReviewsInCarousel);
  };

  const handleNext = () => {
    if (totalReviewsInCarousel <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalReviewsInCarousel);
  };

  const activeReview = reviews[activeIndex];
  const profileHref = data?.googleMapsUri || GOOGLE_BUSINESS_PROFILE_URL;

  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      className="scroll-mt-32 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs">
        {/* Top Summary Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#E5DFD7]">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9A5B13] tracking-wide">
              <span>Verified Customer Feedback · Powered by</span>
              <GoogleWordmark />
            </div>
            <h2
              id="google-reviews-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight"
            >
              Genuine Google Business Profile Reviews
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Live customer feedback retrieved directly from our Google Business Profile for AZA Kitchen &amp; Bedroom in Birmingham.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {state === 'ready' && data && data.rating !== null && (
              <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-xl px-5 py-3.5 flex items-center gap-4">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-semibold text-[#1C1917] tabular-nums">
                      {data.rating.toFixed(1)}
                    </span>
                    <span className="text-xs text-[#57534E]">/ 5.0</span>
                  </div>
                  <div className="mt-1">
                    <StarRow rating={data.rating} sizeClass="w-3.5 h-3.5" />
                  </div>
                </div>
                {typeof data.userRatingCount === 'number' && (
                  <div className="pl-4 border-l border-[#E5DFD7] text-xs text-[#57534E]">
                    <p className="font-semibold text-[#1C1917] tabular-nums">
                      {data.userRatingCount} {data.userRatingCount === 1 ? 'Review' : 'Reviews'}
                    </p>
                    <p>on Google</p>
                  </div>
                )}
              </div>
            )}

            <a
              href={profileHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
            >
              <span>Read All Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Body Content */}
        <div className="pt-8">
          {state === 'loading' && (
            <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-xl p-8 text-center space-y-2 animate-pulse">
              <p className="text-sm font-semibold text-[#1C1917]">
                Loading live Google Business Profile reviews...
              </p>
              <p className="text-xs text-[#57534E]">
                Fetching current rating and published customer reviews from Google Places.
              </p>
            </div>
          )}

          {state === 'ready' && totalReviewsInCarousel > 0 && activeReview && (
            <div className="space-y-6">
              {/* Featured Interactive Review Card + Controls */}
              <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5DFD7]">
                  <div className="flex items-center gap-3.5">
                    {activeReview.authorPhotoUri ? (
                      <img
                        src={activeReview.authorPhotoUri}
                        alt={activeReview.authorName}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-[#E5DFD7]"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 rounded-full bg-[#ECE5DC] border border-[#E5DFD7] flex items-center justify-center text-sm font-semibold text-[#1C1917]"
                      >
                        {activeReview.authorName.slice(0, 1).toUpperCase()}
                      </div>
                    )}

                    <div>
                      {activeReview.authorUri ? (
                        <a
                          href={activeReview.authorUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-semibold text-[#1C1917] hover:text-[#9A5B13] transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>{activeReview.authorName}</span>
                        </a>
                      ) : (
                        <p className="text-base font-semibold text-[#1C1917]">
                          {activeReview.authorName}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-2.5 mt-1">
                        <StarRow rating={activeReview.rating} sizeClass="w-3.5 h-3.5" />
                        {activeReview.relativePublishTimeDescription && (
                          <span className="text-xs text-[#57534E]">
                            {activeReview.relativePublishTimeDescription}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Carousel Navigation Arrows */}
                  {totalReviewsInCarousel > 1 && (
                    <div className="flex items-center gap-2 self-end md:self-auto">
                      <span className="text-xs font-mono text-[#57534E] tabular-nums mr-1">
                        {activeIndex + 1} / {totalReviewsInCarousel}
                      </span>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous Google review"
                        className="w-10 h-10 rounded-lg border border-[#E5DFD7] bg-white hover:bg-[#F3EFEA] text-[#1C1917] inline-flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next Google review"
                        className="w-10 h-10 rounded-lg border border-[#E5DFD7] bg-white hover:bg-[#F3EFEA] text-[#1C1917] inline-flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-6 space-y-4">
                  <Quote className="w-6 h-6 text-[#9A5B13]/60" aria-hidden="true" />
                  <p className="text-base sm:text-lg text-[#1C1917] leading-relaxed">
                    {activeReview.text}
                  </p>
                </div>
              </div>

              {/* Quick Thumbnails / Selector Bar for Available API Reviews */}
              {totalReviewsInCarousel > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {reviews.map((rev, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={rev.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`text-left p-3.5 rounded-xl border transition-all ${
                          selected
                            ? 'bg-[#F3EFEA] border-[#9A5B13]'
                            : 'bg-white border-[#E5DFD7] hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#1C1917] truncate">
                            {rev.authorName}
                          </span>
                          <span className="text-[11px] font-mono text-[#9A5B13] tabular-nums shrink-0">
                            {rev.rating.toFixed(1)}★
                          </span>
                        </div>
                        <p className="text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                          {rev.text || 'Star rating published on Google Maps.'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* API Disclosure + Attribution Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#57534E]">
                <p>
                  Showing up to {totalReviewsInCarousel} recent reviews provided via the official Google Places API. View our full review history on Google Maps.
                </p>
                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <span>Powered by</span>
                  <GoogleWordmark />
                </div>
              </div>
            </div>
          )}

          {((state === 'ready' && totalReviewsInCarousel === 0) || state === 'unavailable') && (
            <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-base font-semibold text-[#1C1917]">
                  View verified customer feedback on our Google Business Profile
                </p>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {state === 'ready'
                    ? 'Google Places did not return text review snippets for this listing right now. Use the button to read genuine ratings and customer reviews directly on Google.'
                    : 'Live Google Places review loading is temporarily unavailable in this session. You can read every genuine customer review directly on our verified Google Business Profile.'}
                </p>
              </div>
              <a
                href={profileHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-[#F3EFEA] border border-[#E5DFD7] text-[#1C1917] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Open Google Business Profile</span>
                <ExternalLink className="w-4 h-4 text-[#9A5B13]" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const PlacesReviewsLoader: React.FC = () => {
  const placesLib = useMapsLibrary('places');
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [data, setData] = useState<AzaPlaceData | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    void fetchAzaPlaceOnce(placesLib).then((resolved) => {
      if (cancelled) return;
      if (resolved) {
        setData(resolved);
        setStatus('ready');
      } else {
        setStatus('unavailable');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  return <ReviewsCarouselShell state={status} data={data} />;
};

export const GoogleReviewsSection: React.FC = () => {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();

  if (!apiKey) {
    return <ReviewsCarouselShell state="unavailable" data={null} />;
  }

  return (
    <APIProvider apiKey={apiKey} language="en" region="GB">
      <PlacesReviewsLoader />
    </APIProvider>
  );
};
