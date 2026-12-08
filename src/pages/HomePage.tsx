import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Lightbulb,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { BrandLogoSlider } from '../components/BrandLogoSlider';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { StudioLocationMap } from '../components/StudioLocationMap';
import { SafeImage } from '../components/SafeImage';
import { ConsultationForm } from '../components/ConsultationForm';
import { FinishExplorer } from '../components/FinishExplorer';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { SocialLinksRow } from '../components/SocialIcons';
import {
  CONTACT_INFO,
  FAQ_ITEMS,
  HOME_FEATURED_PRODUCTS,
  PLACEHOLDER_BUSINESS_INFO,
  PROJECT_ITEMS,
  SERVICE_PAGES,
  STUDIO_IMAGES,
} from '../data/siteData';
import type { LightboxSlide, PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const KITCHEN_INSTALL_SERVICES = [
  {
    title: 'Full Kitchen Cabinet & Unit Fitting',
    detail:
      'Rigid factory-built or flat-pack cabinet installation levelled on a single laser datum with crisp, even door gaps.',
  },
  {
    title: 'Islands, Pantries & Worktop Jointing',
    detail:
      'Anchored kitchen islands, pocket-door pantry fit-outs, mason’s mitre laminate/timber worktops, and stone template prep.',
  },
  {
    title: 'Integrated Appliances & Refurbishment',
    detail:
      'Clean housing for ovens, hobs, extractors, dishwashers, and laundry appliances alongside door and drawer replacement.',
  },
];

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

const WHY_CHOOSE_POINTS = [
  {
    title: 'Birmingham & Midlands Fitting Specialists',
    detail:
      'Direct communication from survey through completion with installers experienced across older terraces and new extensions alike.',
  },
  {
    title: 'Experienced With Leading UK & European Brands',
    detail:
      'Whether supplying cabinetry from Wren, Wickes, B&Q, Magnet, Howdens, Nobilia, or Schmidt — or booking made-to-measure rooms — fitting standards stay uncompromising.',
  },
  {
    title: 'Precision Scribing & Honest Quotations',
    detail:
      'Laser-levelled plinths, flush worktop mitres, dust-conscious site practice, and transparent installation pricing without showroom sales pressure.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    detail:
      'Discuss your kitchen brand plan or room layout, storage priorities, worktop style, and target installation timeframe.',
  },
  {
    step: '02',
    title: 'Measured Technical Survey',
    detail:
      'Exact wall widths, ceiling heights, alcoves, plumbing points, ducting paths, and power positions are checked on site.',
  },
  {
    step: '03',
    title: 'Preparation & Carcass Installation',
    detail:
      'Strip-out of tired cabinetry, rigid or flat-pack carcass setup on a laser datum, and custom wall scribing.',
  },
  {
    step: '04',
    title: 'Worktops, Appliances & Handover',
    detail:
      'Precision worktop jointing, integrated appliance installation, door and drawer alignment, and clean room sign-off.',
  },
];

const SERVICE_AREA_LOCATIONS = [
  'Birmingham City Centre',
  'Solihull',
  'Sutton Coldfield',
  'Edgbaston',
  'Harborne',
  'Moseley & Kings Heath',
  'Wolverhampton',
  'Walsall',
  'West Bromwich',
  'Coventry',
  'Dudley',
  'Lichfield & Tamworth',
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [litHomeIds, setLitHomeIds] = useState<Record<string, boolean>>({});

  const toggleHomeCardLight = (id: string) => {
    setLitHomeIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const lightboxSlides: LightboxSlide[] = HOME_FEATURED_PRODUCTS.map((item) => {
    const showAlt = Boolean(item.alternateImage && litHomeIds[item.id]);
    return {
      id: item.id,
      title: item.title,
      subtitle: item.styleTag,
      meta: item.finishSummary,
      description: item.description,
      image: showAlt && item.alternateImage ? item.alternateImage : item.image,
      imageAlt: showAlt && item.alternateImageAlt ? item.alternateImageAlt : item.imageAlt,
    };
  });

  const topFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <div>
      {/* 1. Large Photographic Hero Slider */}
      <HeroSlider onNavigate={onNavigate} />

      {/* 2. Business Introduction & Core Kitchen Installation Services */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Birmingham &amp; Midlands Specialists
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Professional kitchen installation &amp; bespoke fitted interiors.
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Based in Birmingham and serving homeowners across the Midlands, AZA Kitchens &amp; Bedrooms combines skilled site carpentry with clean modern project organisation — installing kitchens supplied by major retailers alongside custom bedrooms, wardrobes, and media walls.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[42px]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/kitchens"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kitchens');
                }}
                className="inline-flex items-center px-5 py-2.5 bg-white hover:bg-[#F3EFEA] border border-[#E5DFD7] text-[#1C1917] text-sm font-semibold rounded-lg transition-colors min-h-[42px]"
              >
                Kitchen Services
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {KITCHEN_INSTALL_SERVICES.map((service) => (
              <div
                key={service.title}
                className="bg-white border border-[#E5DFD7] rounded-2xl p-5 sm:p-6 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-7 h-7 rounded-lg bg-[#F3EFEA] border border-[#E5DFD7] flex items-center justify-center">
                    <Check className="w-4 h-4 text-[#9A5B13]" />
                  </div>
                  <h3 className="font-sans text-base font-semibold text-[#1C1917]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{service.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Kitchen Brands We Install — Automated Brand Logo Slider */}
      <BrandLogoSlider onNavigate={onNavigate} />

      {/* 4. Featured Room Collections (2x2 Architectural Grid) */}
      <section
        id="featured-collections"
        className="scroll-mt-32 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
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
                      <span>View {service.title} &amp; Gallery</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Completed Installations / Portfolio Showcase Strip */}
      <section className="bg-white border-y border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                Recent Work &amp; Product Photography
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
              <span>Explore All {PROJECT_ITEMS.length} Designs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {HOME_FEATURED_PRODUCTS.map((product, index) => {
              const hasToggle = Boolean(product.alternateImage);
              const isLit = Boolean(hasToggle && litHomeIds[product.id]);
              const activeSrc =
                isLit && product.alternateImage ? product.alternateImage : product.image;
              const activeAlt =
                isLit && product.alternateImageAlt ? product.alternateImageAlt : product.imageAlt;

              return (
                <article
                  key={product.id}
                  className="group bg-[#FAF8F5] border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
                >
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`Inspect ${product.title} full photograph`}
                        className="relative block w-full aspect-[4/3] overflow-hidden bg-[#ECE5DC] text-left"
                      >
                        <SafeImage
                          src={activeSrc}
                          alt={activeAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917]/80 text-white text-xs font-medium backdrop-blur-xs">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </span>
                      </button>

                      {hasToggle && (
                        <div className="px-4 py-2 bg-white border-b border-[#E5DFD7] flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#57534E]">
                            Lighting Preview
                          </span>
                          <div className="inline-flex rounded-lg bg-[#F3EFEA] border border-[#E5DFD7] p-0.5">
                            <button
                              type="button"
                              onClick={() => isLit && toggleHomeCardLight(product.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                                !isLit
                                  ? 'bg-white text-[#1C1917] shadow-xs'
                                  : 'text-[#57534E] hover:text-[#1C1917]'
                              }`}
                            >
                              <Sun className="w-3 h-3 text-[#9A5B13]" />
                              <span>{product.primaryLabel ?? 'Lights Off'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => !isLit && toggleHomeCardLight(product.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                                isLit
                                  ? 'bg-[#1C1917] text-white shadow-xs'
                                  : 'text-[#57534E] hover:text-[#1C1917]'
                              }`}
                            >
                              <Lightbulb className="w-3 h-3 text-[#E5A93B]" />
                              <span>{product.alternateLabel ?? 'Lights On'}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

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

                  <div className="px-6 pb-5 pt-3 border-t border-[#E5DFD7] space-y-1">
                    <p className="text-xs text-[#57534E]">{product.finishSummary}</p>
                    {product.catalogBadge && (
                      <p className="text-[11px] font-medium text-[#9A5B13]">{product.catalogBadge}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Finish Explorer */}
      <FinishExplorer onNavigate={onNavigate} />

      {/* 6. Why Choose Us + Our 4-Stage Installation Process */}
      <section
        id="installation-process"
        className="scroll-mt-32 bg-[#F3EFEA] border-y border-[#E5DFD7]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
          {/* Why Choose Us Row */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9A5B13] tracking-wide">
                <ShieldCheck className="w-4 h-4" />
                <span>Why Choose Us</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                Dependable local installation built around precision and transparency.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_CHOOSE_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#E5DFD7] rounded-2xl p-6 space-y-2.5"
                >
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Stage Process Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pt-6 border-t border-[#E5DFD7]">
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
                  Our Installation Process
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
                  About Our Craft &amp; Process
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

      {/* 7. Live Google Business Profile Reviews Section */}
      <GoogleReviewsSection />

      {/* 8 & 9. Frequently Asked Questions + Service Areas */}
      <section
        id="service-areas"
        className="scroll-mt-32 bg-[#F3EFEA] border-y border-[#E5DFD7]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* FAQs Accordion */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                  Frequently Asked Questions
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  Clear answers before booking your consultation.
                </h2>
              </div>

              <div className="bg-white border border-[#E5DFD7] rounded-2xl px-6 divide-y divide-[#E5DFD7]">
                {topFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left"
                      >
                        <h3 className="font-sans text-sm sm:text-base font-semibold text-[#1C1917]">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          className={`w-4 h-4 text-[#9A5B13] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 pr-6 text-sm text-[#57534E] leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <a
                href="/faqs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/faqs');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A5B13] hover:text-[#7C470D]"
              >
                <span>View All FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Birmingham & Midlands Service Areas Card */}
            <div className="lg:col-span-5 bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9A5B13] tracking-wide">
                  <MapPin className="w-4 h-4" />
                  <span>Service Areas</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Kitchen &amp; Bedroom Fitting Across Birmingham &amp; the Midlands
                </h2>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Based in Birmingham, our installation team covers residential properties and home extensions across the West Midlands and neighbouring counties.
                </p>
              </div>

              <ul className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm">
                {SERVICE_AREA_LOCATIONS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FAF8F5] border border-[#E5DFD7] text-[#1C1917] font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9A5B13] shrink-0" />
                    <span className="truncate">{area}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-[#57534E] leading-relaxed pt-2 border-t border-[#E5DFD7]">
                Unsure if your postcode is covered? Message us on WhatsApp or send a quick enquiry with your town and project timeline.
              </p>
            </div>
          </div>

          {/* Interactive Birmingham Location Map */}
          <div className="mt-12 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                  Studio Location Map
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Find Us in Birmingham
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Use the interactive map below to view our Birmingham location and get directions.
              </p>
            </div>
            <StudioLocationMap />
          </div>
        </div>
      </section>

      {/* 10. Consultation Enquiry Section */}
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
              <div>
                <dt className="text-xs text-[#57534E]">{CONTACT_INFO.emailLabel}</dt>
                <dd className="font-semibold text-[#1C1917] mt-0.5">
                  <a href={CONTACT_INFO.emailHref} className="hover:text-[#9A5B13] transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">Hours</dt>
                <dd className="font-semibold text-[#1C1917] mt-0.5">
                  {PLACEHOLDER_BUSINESS_INFO.openingHours}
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
