import React, { useState } from 'react';
import {
  Maximize2,
  ArrowRight,
  Film,
  Lightbulb,
  Sun,
  Layers,
  LayoutGrid,
  Palette,
  Wrench,
  CalendarCheck,
} from 'lucide-react';
import {
  INSTALLATION_VIDEOS,
  PROJECT_CASE_STUDIES,
  PROJECT_ITEMS,
} from '../data/siteData';
import type { LightboxSlide, PageRoute, ProjectCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import { GalleryLightbox } from '../components/GalleryLightbox';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Kitchens',
  'Bedrooms',
  'Wardrobes',
  'Media Walls',
  'Utility & Commercial',
];

const VIDEO_CATEGORIES: ProjectCategory[] = ['All', 'Kitchens', 'Bedrooms', 'Wardrobes'];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [selectedVideoCategory, setSelectedVideoCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [caseStudyLightOn, setCaseStudyLightOn] = useState<Record<string, boolean>>({});

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((item) => item.category === selectedCategory);

  const visibleVideos =
    selectedVideoCategory === 'All'
      ? INSTALLATION_VIDEOS
      : INSTALLATION_VIDEOS.filter((item) => item.category === selectedVideoCategory);

  const lightboxSlides: LightboxSlide[] = visibleProjects.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: `${item.category} · ${item.layoutNote}`,
    meta: item.finishPalette,
    description: item.summary,
    image: item.image,
    imageAlt: item.imageAlt,
  }));

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="max-w-3xl space-y-4 mb-12">
        <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
          Real Birmingham Installations · {PROJECT_CASE_STUDIES.length} Flagship Case Studies &amp;{' '}
          {INSTALLATION_VIDEOS.length} Site Walkthroughs
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight">
          Recent Projects &amp; Real Case Studies
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          Explore genuine client installations across Birmingham and the West Midlands alongside
          finished site walkthrough videos. Every case study pairs authentic handover footage with
          detailed room specifications and materials used.
        </p>
      </div>

      {/* SECTION 1: Featured 6-Part Case Studies */}
      <section aria-labelledby="case-studies-heading" className="space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E5DFD7]">
          <div>
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide mb-1">
              Recent Birmingham Case Studies &amp; Real Proof
            </p>
            <h2
              id="case-studies-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]"
            >
              Design &rarr; Supply &rarr; Install Project Breakdowns
            </h2>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A5B13] hover:text-[#7D480C] transition-colors shrink-0"
          >
            <span>Book a Free Home Measure in Birmingham</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-12">
          {PROJECT_CASE_STUDIES.map((cs) => {
            const isLit = Boolean(caseStudyLightOn[cs.id]);
            const activeCoverSrc =
              isLit && cs.alternateToggleImage ? cs.alternateToggleImage : cs.coverImage;
            const activeCoverAlt =
              isLit && cs.alternateToggleAlt ? cs.alternateToggleAlt : cs.coverImageAlt;

            return (
              <article
                key={cs.id}
                className="bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden shadow-xs"
              >
                {/* 1. Header & 2. Quick Specs Badges */}
                <div className="p-6 sm:p-8 border-b border-[#E5DFD7] bg-[#FAF8F5] space-y-5">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                      {cs.subtitleTag}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                      {cs.title}
                    </h3>
                  </div>

                  {/* 4 Quick Specs Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="bg-white border border-[#E5DFD7] rounded-xl px-4 py-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#78716C] uppercase tracking-wider">
                        <Layers className="w-3.5 h-3.5 text-[#9A5B13]" />
                        <span>Category</span>
                      </div>
                      <p className="text-sm font-semibold text-[#1C1917]">{cs.badges.category}</p>
                    </div>

                    <div className="bg-white border border-[#E5DFD7] rounded-xl px-4 py-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#78716C] uppercase tracking-wider">
                        <LayoutGrid className="w-3.5 h-3.5 text-[#9A5B13]" />
                        <span>Layout</span>
                      </div>
                      <p className="text-sm font-semibold text-[#1C1917]">{cs.badges.layout}</p>
                    </div>

                    <div className="bg-white border border-[#E5DFD7] rounded-xl px-4 py-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#78716C] uppercase tracking-wider">
                        <Palette className="w-3.5 h-3.5 text-[#9A5B13]" />
                        <span>Finish &amp; Colour</span>
                      </div>
                      <p className="text-sm font-semibold text-[#1C1917]">{cs.badges.finish}</p>
                    </div>

                    <div className="bg-white border border-[#E5DFD7] rounded-xl px-4 py-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#78716C] uppercase tracking-wider">
                        <Wrench className="w-3.5 h-3.5 text-[#9A5B13]" />
                        <span>Services Provided</span>
                      </div>
                      <p className="text-sm font-semibold text-[#1C1917]">{cs.badges.services}</p>
                    </div>
                  </div>
                </div>

                {/* Body: Narrative, Specs & Visual Gallery */}
                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: 3. Challenge, 4. Solution & Craftsmanship, 5. Materials & Hardware Specs */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9A5B13]">
                        The Client&apos;s Brief / Challenge
                      </h4>
                      <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                        {cs.challenge}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9A5B13]">
                        The Solution &amp; Craftsmanship
                      </h4>
                      <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                        {cs.solution}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                        Materials &amp; Hardware Specification
                      </h4>
                      <dl className="divide-y divide-[#E5DFD7] border border-[#E5DFD7] rounded-xl bg-[#FAF8F5]">
                        {cs.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs sm:text-sm"
                          >
                            <dt className="sm:col-span-4 font-semibold text-[#1C1917]">
                              {spec.label}
                            </dt>
                            <dd className="sm:col-span-8 text-[#57534E]">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="pt-2">
                      <a
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/contact');
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
                      >
                        <CalendarCheck className="w-4 h-4 text-[#D99B4E]" />
                        <span>Book a Free Home Measure in Birmingham</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: 6. Visual Gallery (Photos, Interactive LED Toggle & Walkthrough Videos) */}
                  <div className="lg:col-span-6 space-y-5">
                    {activeCoverSrc && (
                      <div className="border border-[#E5DFD7] rounded-xl overflow-hidden bg-[#FAF8F5]">
                        <div className="aspect-[4/3] bg-[#ECE5DC] overflow-hidden">
                          <SafeImage
                            src={activeCoverSrc}
                            alt={activeCoverAlt || cs.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {cs.alternateToggleImage && (
                          <div className="px-4 py-3 bg-white border-t border-[#E5DFD7] flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs text-[#57534E]">
                              Compare ambient daylight finish vs. warm under-cabinet LEDs
                            </span>
                            <div
                              role="group"
                              aria-label="Toggle kitchen lighting view"
                              className="inline-flex items-center p-0.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-lg"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setCaseStudyLightOn((prev) => ({ ...prev, [cs.id]: false }))
                                }
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                                  !isLit
                                    ? 'bg-white text-[#1C1917] shadow-xs'
                                    : 'text-[#57534E] hover:text-[#1C1917]'
                                }`}
                              >
                                <Sun className="w-3 h-3" />
                                <span>Lights Off &middot; Day</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setCaseStudyLightOn((prev) => ({ ...prev, [cs.id]: true }))
                                }
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                                  isLit
                                    ? 'bg-[#1C1917] text-white shadow-xs'
                                    : 'text-[#57534E] hover:text-[#1C1917]'
                                }`}
                              >
                                <Lightbulb className="w-3 h-3 text-[#D99B4E]" />
                                <span>Lights On &middot; LEDs</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Video Walkthrough(s) */}
                    <div
                      className={`grid grid-cols-1 ${
                        cs.videos.length > 1 || cs.secondaryCoverImage ? 'sm:grid-cols-2' : ''
                      } gap-4`}
                    >
                      {cs.videos.map((vid) => (
                        <div
                          key={vid.id}
                          className="border border-[#E5DFD7] rounded-xl overflow-hidden bg-[#FAF8F5] flex flex-col"
                        >
                          <div className="aspect-[4/3] bg-[#1C1917] overflow-hidden border-b border-[#E5DFD7]">
                            <video
                              src={vid.videoSrc}
                              controls
                              preload="metadata"
                              playsInline
                              className="w-full h-full object-contain"
                            >
                              Your browser does not support embedded video playback.
                            </video>
                          </div>
                          <div className="p-3.5 space-y-1">
                            <p className="text-xs font-semibold text-[#1C1917]">{vid.label}</p>
                            {vid.caption && (
                              <p className="text-xs text-[#57534E] leading-relaxed">{vid.caption}</p>
                            )}
                          </div>
                        </div>
                      ))}

                      {cs.secondaryCoverImage && (
                        <div className="border border-[#E5DFD7] rounded-xl overflow-hidden bg-[#FAF8F5] flex flex-col">
                          <div className="aspect-[4/3] bg-[#ECE5DC] overflow-hidden border-b border-[#E5DFD7]">
                            <SafeImage
                              src={cs.secondaryCoverImage}
                              alt={cs.secondaryCoverAlt || cs.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-3.5 space-y-1">
                            <p className="text-xs font-semibold text-[#1C1917]">
                              Birmingham Fitted Bedrooms Feature
                            </p>
                            <p className="text-xs text-[#57534E] leading-relaxed">
                              Showcasing custom floor-to-ceiling L-shaped storage and integrated
                              warm lighting across Birmingham homes.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: All Real Site Walkthrough Videos */}
      <section
        id="walkthrough-videos"
        className="scroll-mt-32 mt-20 pt-16 border-t border-[#E5DFD7] space-y-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9A5B13] tracking-wide">
              <Film className="w-4 h-4" />
              <span>All Site Walkthrough Videos &middot; {visibleVideos.length} clips shown</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Real Site Walkthroughs &amp; Completed Fit-Outs
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Watch raw, unretouched site walkthroughs recorded across finished kitchens, fitted
              bedrooms, and custom wardrobes in Birmingham and the Midlands.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter video walkthroughs by room category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl self-start lg:self-auto"
          >
            {VIDEO_CATEGORIES.map((category) => {
              const active = selectedVideoCategory === category;
              const count =
                category === 'All'
                  ? INSTALLATION_VIDEOS.length
                  : INSTALLATION_VIDEOS.filter((v) => v.category === category).length;

              return (
                <button
                  key={`vid-${category}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedVideoCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors min-h-[38px] whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {category}{' '}
                  <span className="font-mono text-xs opacity-65 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleVideos.map((video) => (
            <article
              key={video.id}
              className="bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="relative aspect-[4/3] bg-[#1C1917] overflow-hidden border-b border-[#E5DFD7]">
                  <video
                    src={video.videoSrc}
                    controls
                    preload="metadata"
                    playsInline
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support embedded video playback.
                  </video>
                </div>

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#9A5B13]">{video.category}</span>
                    <span className="font-mono tabular-nums">{video.duration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917] leading-snug">
                    {video.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{video.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-[#E5DFD7] text-xs font-medium text-[#1C1917]">
                {video.finishPalette}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 3: Full Completed Portfolio & Style Catalog Archive */}
      <section
        id="portfolio-archive"
        className="scroll-mt-32 mt-20 pt-16 border-t border-[#E5DFD7] space-y-8"
      >
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
            Completed Rooms &amp; Style Catalog &middot; {visibleProjects.length} shown
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Completed Interiors, Wardrobes &amp; Media Walls
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Browse style inspirations, utility rooms, custom dressing rooms, and architectural media
            walls. Click any photograph to inspect full detail.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by room type"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? PROJECT_ITEMS.length
                : PROJECT_ITEMS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors min-h-[40px] whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {category}{' '}
                <span className="font-mono text-xs opacity-65 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${project.title} full photograph`}
                  className="relative block w-full aspect-[4/3] overflow-hidden bg-[#ECE5DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917]/80 text-white text-xs font-medium backdrop-blur-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </span>
                </button>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#9A5B13]">{project.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{project.layoutNote}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#57534E] leading-relaxed">{project.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E5DFD7] space-y-3">
                <p className="text-xs font-medium text-[#1C1917]">{project.finishPalette}</p>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {project.joineryHighlights.map((highlight) => (
                    <li key={highlight}>&mdash; {highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Consultation Prompt */}
      <div className="mt-16 bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            Planning a Kitchen, Wardrobe, or Media Wall in Birmingham?
          </h2>
          <p className="text-sm sm:text-base text-[#57534E]">
            Tell us about your room measurements and finish preferences to book a complimentary home
            measure consultation.
          </p>
        </div>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <span>Book a Free Home Measure</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <GalleryLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onNavigate={onNavigate}
        ctaLabel="Enquire Now"
      />
    </div>
  );
};
