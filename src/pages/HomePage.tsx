import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { SafeImage } from '../components/SafeImage';
import { ConsultationForm } from '../components/ConsultationForm';
import { FinishExplorer } from '../components/FinishExplorer';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { SocialLinksRow } from '../components/SocialIcons';
import { CONTACT_INFO, HOME_FEATURED_PRODUCTS, SERVICE_PAGES, STUDIO_IMAGES } from '../data/siteData';
import type { LightboxSlide, PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const FEATURED_COLLECTIONS: {
  key: 'kitchens' | 'bedrooms' | 'wardrobes' | 'media-walls';
  tag: string;
  description: string;
}[] = [
  {
    key: 'kitchens',
    tag: '01 · Kitchens',
    description:
      'Shaker, pocket-door pantries, modern matte, high-gloss, and concrete-effect cabinetry tailored with tall larders and islands.',
  },
  {
    key: 'bedrooms',
    tag: '02 · Bedrooms',
    description:
      'Over-bed bridging wardrobes, sloped loft-eaves cabinetry, recessed alcove storage, and coordinated bedside joinery.',
  },
  {
    key: 'wardrobes',
    tag: '03 · Wardrobes',
    description:
      'Floor-to-ceiling hinged, mirrored sliding, walnut dressing suites, and structured multi-bay internal drawer systems.',
  },
  {
    key: 'media-walls',
    tag: '04 · Media Walls',
    description:
      'Fluted timber panelling, limestone fireplace surrounds, full-wall chalk bookcases, and concealed cable management.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    detail: 'Discuss room layouts, daily routines, storage priorities, and preferred door profiles and colours.',
  },
  {
    step: '02',
    title: 'Measured Technical Survey',
    detail: 'Exact wall widths, ceiling heights, alcoves, plumbing points, and power positions are recorded on site.',
  },
  {
    step: '03',
    title: 'Design & Specification Review',
    detail: 'Review layout elevations, appliance clearances, internal wardrobe dividers, and worktop pairings.',
  },
  {
    step: '04',
    title: 'Tailored Installation',
    detail: 'Careful scribing, door alignment, hardware calibration, and clean finishing around your room architecture.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxSlides: LightboxSlide[] = HOME_FEATURED_PRODUCTS.map((item) => ({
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
      {/* 1. Large Photographic Hero Slider */}
      <HeroSlider onNavigate={onNavigate} />

      {/* 2. Featured Room Collections (2x2 Architectural Grid) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Fitted Interior Collections
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] leading-tight">
              Four bespoke spaces crafted with consistent site-measured precision.
            </h2>
          </div>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#9A5B13] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Full Project Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {FEATURED_COLLECTIONS.map((item) => {
            const service = SERVICE_PAGES[item.key];
            return (
              <article
                key={item.key}
                className="group bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <a
                  href={service.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(service.route);
                  }}
                  className="block aspect-[16/10] overflow-hidden bg-[#ECE5DC]"
                >
                  <SafeImage
                    src={service.heroImage}
                    alt={service.heroAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#57534E]">
                      {item.tag} · {service.galleryItems.length} designs
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                      <a
                        href={service.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(service.route);
                        }}
                        className="hover:text-[#9A5B13] transition-colors"
                      >
                        {service.title}
                      </a>
                    </h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
                  </div>

                  <div>
                    <a
                      href={service.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(service.route);
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A5B13] hover:text-[#7C470D] transition-colors"
                    >
                      <span>View {service.title} & Gallery</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Real Product & Installation Showcase Strip */}
      <section className="bg-white border-y border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                Recent Work & Product Photography
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                Real cabinetry, fitted internals, and completed rooms.
              </h2>
              <p className="text-base text-[#57534E] leading-relaxed">
                Inspect examples across pocket-door kitchen pantries, loft-eaves wardrobes, walnut drawer fit-outs, over-bed bridging walls, and living room elevations.
              </p>
            </div>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F3EFEA] hover:bg-[#E5DFD7] text-[#1C1917] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Explore All 31 Designs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {HOME_FEATURED_PRODUCTS.map((product, index) => (
              <article
                key={product.id}
                className="group bg-[#FAF8F5] border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Inspect ${product.title} full photograph`}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-[#ECE5DC] text-left"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917]/80 text-white text-xs font-medium backdrop-blur-xs">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div className="p-6 space-y-2.5">
                    <p className="text-xs font-medium text-[#9A5B13]">{product.styleTag}</p>
                    <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                      <a
                        href={product.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(product.route);
                        }}
                        className="hover:text-[#9A5B13] transition-colors"
                      >
                        {product.title}
                      </a>
                    </h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">{product.description}</p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-[#E5DFD7] text-xs text-[#57534E]">
                  {product.finishSummary}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Door Profile & Finish Explorer */}
      <FinishExplorer onNavigate={onNavigate} />

      {/* 5. Craftsmanship & Process Split Section */}
      <section className="bg-[#F3EFEA] border-y border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[360px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC]">
                <SafeImage
                  src={STUDIO_IMAGES.installationCraft}
                  alt="On-site bespoke cabinetry installation with woodgrain overhead cupboards and fluted island"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                  From Survey to Installation
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                  Measured, specified, and fitted directly to your walls.
                </h2>
                <p className="text-base text-[#57534E] leading-relaxed">
                  Every room brings distinct natural light, ceiling heights, and structural alcoves. Our four-stage workflow keeps technical tolerances, appliance clearances, and finish choices clear before installation begins.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WORKFLOW_STEPS.map((item) => (
                  <div key={item.step} className="bg-white border border-[#E5DFD7] rounded-xl p-5 space-y-2">
                    <p className="font-mono text-xs text-[#9A5B13] tabular-nums">{item.step}</p>
                    <h3 className="font-display text-xl font-semibold text-[#1C1917]">{item.title}</h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
                >
                  About Our Craft & Process
                </a>
                <a
                  href="/faqs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/faqs');
                  }}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-[#FAF8F5] text-[#1C1917] border border-[#E5DFD7] text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
                >
                  Read Common FAQs
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Consultation Enquiry Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              {CONTACT_INFO.heading}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] leading-tight">
              Book a design consultation for your home.
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              {CONTACT_INFO.intro}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl p-5 text-sm">
              <div>
                <dt className="text-xs text-[#57534E]">{CONTACT_INFO.studioLabel}</dt>
                <dd className="font-semibold text-[#1C1917] mt-0.5">{CONTACT_INFO.studioLocation}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">{CONTACT_INFO.directContactLabel}</dt>
                <dd className="font-semibold text-[#1C1917] mt-0.5 tabular-nums">
                  <a href={CONTACT_INFO.phoneHref} className="hover:text-[#9A5B13] transition-colors">
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#57534E]">{CONTACT_INFO.emailLabel}</dt>
                <dd className="font-semibold text-[#1C1917] mt-0.5">
                  <a href={CONTACT_INFO.emailHref} className="hover:text-[#9A5B13] transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#1C1917]">Follow us</p>
              <SocialLinksRow />
            </div>

            <div className="pt-4 border-t border-[#E5DFD7] space-y-3 text-sm text-[#57534E]">
              <p>
                Looking for answers on hinged vs. sliding doors, internal shelving options, or surface care before reaching out?
              </p>
              <a
                href="/faqs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/faqs');
                }}
                className="inline-flex items-center gap-2 font-semibold text-[#9A5B13] hover:text-[#7C470D]"
              >
                <span>Explore FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm compact formTitle="Request a Consultation" />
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
