import React, { useState } from 'react';
import { Maximize2, ArrowRight } from 'lucide-react';
import { PROJECT_ITEMS } from '../data/siteData';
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

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((item) => item.category === selectedCategory);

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
      <div className="max-w-3xl space-y-4 mb-10">
        <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
          Product & Installation Portfolio · {visibleProjects.length} designs shown
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight">
          Completed Interiors, Wardrobes & Joinery
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          Browse real kitchen installations, breakfast pantries, fitted bedroom walls, loft eaves, internal wardrobe carcass builds, utility spaces, custom slatted fit-outs, and media wall studies. Click any photograph to step through full detail.
        </p>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by room type"
        className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl mb-10"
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
                  <span aria-hidden="true">·</span>
                  <span>{project.layoutNote}</span>
                </div>

                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {project.title}
                </h2>

                <p className="text-sm text-[#57534E] leading-relaxed">{project.summary}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-4 border-t border-[#E5DFD7] space-y-3">
              <p className="text-xs font-medium text-[#1C1917]">{project.finishPalette}</p>
              <ul className="space-y-1.5 text-xs text-[#57534E]">
                {project.joineryHighlights.map((highlight) => (
                  <li key={highlight}>— {highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Consultation Prompt */}
      <div className="mt-16 bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            Have a similar space in mind?
          </h2>
          <p className="text-sm sm:text-base text-[#57534E]">
            Tell us about your room measurements and material preferences to arrange an initial consultation.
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
          <span>Request Consultation</span>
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
