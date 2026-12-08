import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  MapPin,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { BRAND_PAGE_LIST, BRAND_PAGES_BY_ROUTE } from '../data/brandPagesData';
import { CONTACT_INFO } from '../data/siteData';
import type { BrandInstallationRoute, LightboxSlide, PageRoute } from '../types';

interface BrandInstallationPageProps {
  route: BrandInstallationRoute;
  onNavigate: (route: PageRoute) => void;
}

export const BrandInstallationPage: React.FC<BrandInstallationPageProps> = ({
  route,
  onNavigate,
}) => {
  const data = BRAND_PAGES_BY_ROUTE[route];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setOpenFaqIndex(0);
    setLightboxIndex(null);
  }, [route]);

  const otherBrands = BRAND_PAGE_LIST.filter((item) => item.route !== route);

  const lightboxSlides: LightboxSlide[] = data.galleryItems.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.styleTag,
    meta: item.finishSummary,
    description: item.description,
    image: item.image,
    imageAlt: item.imageAlt,
  }));

  const handleNav = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div>
      {/* 1. Breadcrumb & Hero Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#57534E]">
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="hover:text-[#1C1917] transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A5B13]" />
          <a
            href="/kitchens"
            onClick={(e) => handleNav(e, '/kitchens')}
            className="hover:text-[#1C1917] transition-colors"
          >
            Kitchens
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A5B13]" />
          <span className="font-medium text-[#1C1917]">{data.brandName} Kitchen Installation</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            {/* Authentic Brand Logo Card + Eyebrow */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center justify-center bg-white border border-[#E5DFD7] rounded-xl px-4 py-2.5 h-14">
                <img
                  src={data.logoSrc}
                  alt={data.logoAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-9 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                {data.heroEyebrow}
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08]">
              {data.h1}
            </h1>

            <p className="text-base text-[#57534E] leading-relaxed">{data.heroLead}</p>

            <p className="text-xs text-[#57534E] bg-[#F3EFEA] border border-[#E5DFD7] rounded-lg px-4 py-2.5">
              Independent kitchen fitting service for cabinetry supplied by {data.brandName}. We are not an official partner or representative of {data.brandName}.
            </p>

            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
              >
                <span>Request an Installation Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-[#F3EFEA] text-[#1C1917] border border-[#E5DFD7] text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
              >
                WhatsApp Your Plan
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC]">
              <SafeImage
                src={data.heroImage}
                alt={data.heroImageAlt}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Service Introduction + Brand Products Overview */}
      <section className="bg-[#F3EFEA] border-y border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                Independent Kitchen Fitting
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                {data.introHeading}
              </h2>
              {data.introParagraphs.map((para, idx) => (
                <p key={idx} className="text-base text-[#57534E] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                {data.brandName} Product Familiarity
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                {data.brandOverviewHeading}
              </h2>
              {data.brandOverviewParagraphs.map((para, idx) => (
                <p key={idx} className="text-base text-[#57534E] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Brand Product Range Notes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.brandRanges.map((range, idx) => (
              <div
                key={range.name}
                className="bg-white border border-[#E5DFD7] rounded-2xl p-6 space-y-3"
              >
                <p className="font-mono text-xs text-[#9A5B13] tabular-nums">
                  0{idx + 1} · Cabinetry Focus
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {range.name}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{range.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Relevant Installation Services Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
            Scope of Installation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
            {data.servicesHeading}
          </h2>
          <p className="text-base text-[#57534E] leading-relaxed">{data.servicesIntro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.services.map((service) => (
            <div
              key={service.title}
              className="bg-white border border-[#E5DFD7] rounded-2xl p-6 space-y-2.5"
            >
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#9A5B13] shrink-0 mt-1" />
                <h3 className="font-sans text-base font-semibold text-[#1C1917]">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed pl-6">{service.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Installed Kitchen Photography Gallery */}
      <section className="bg-white border-y border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                Installed Cabinetry Photography
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                {data.galleryHeading}
              </h2>
              <p className="text-base text-[#57534E] leading-relaxed">{data.galleryIntro}</p>
            </div>
            <a
              href="/projects"
              onClick={(e) => handleNav(e, '/projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#9A5B13] transition-colors shrink-0"
            >
              <span>Browse All Portfolio Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {data.galleryItems.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-[#FAF8F5] border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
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

                <div className="px-6 pb-5 pt-3 border-t border-[#E5DFD7] text-xs text-[#57534E]">
                  {item.finishSummary}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. Installation Process + Customer Trust */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div>
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Installation Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {data.processHeading}
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">{data.processIntro}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-[#E5DFD7] rounded-2xl p-6 space-y-2.5"
              >
                <p className="font-mono text-xs text-[#9A5B13] tabular-nums">{step.step}</p>
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">{step.title}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Trust & Midlands Service Coverage */}
        <div className="bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-8 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9A5B13] tracking-wide">
                <ShieldCheck className="w-4 h-4" />
                <span>Customer Trust &amp; Verified Feedback</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
                {data.trustHeading}
              </h2>
            </div>

            <a
              href="https://share.google/fXCYULYnfRZOshs4C"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#FAF8F5] border border-[#E5DFD7] text-[#1C1917] text-sm font-semibold rounded-lg transition-colors shrink-0 min-h-[44px]"
            >
              <span>Read Google Business Reviews</span>
              <ExternalLink className="w-4 h-4 text-[#9A5B13]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.trustPoints.map((pt) => (
              <div
                key={pt.title}
                className="bg-white border border-[#E5DFD7] rounded-xl p-6 space-y-2"
              >
                <h3 className="font-sans text-base font-semibold text-[#1C1917]">{pt.title}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{pt.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E5DFD7] flex flex-wrap items-center gap-3 text-xs text-[#57534E]">
            <MapPin className="w-4 h-4 text-[#9A5B13] shrink-0" />
            <span>
              Serving <strong className="text-[#1C1917]">Birmingham</strong>, Solihull, Sutton Coldfield, Edgbaston, Harborne, Wolverhampton, Walsall, Coventry &amp; neighbouring Midlands locations.
            </span>
          </div>
        </div>
      </section>

      {/* 8. Brand-Specific FAQs */}
      <section className="bg-white border-t border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Common questions on {data.brandName} kitchen installation.
            </h2>
          </div>

          <div className="max-w-3xl divide-y divide-[#E5DFD7] border-y border-[#E5DFD7]">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <h3 className="font-sans text-base font-semibold text-[#1C1917]">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9A5B13] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 & 10. Strong Consultation CTA + Cross-Links to Other Brand Installation Pages */}
      <section className="bg-[#F3EFEA] border-t border-[#E5DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-14">
          <div className="bg-white border border-[#E5DFD7] rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {data.ctaHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">{data.ctaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Request Installation Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center px-5 py-3.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C1917] border border-[#E5DFD7] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                Call {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
                  Explore Other Brands We Install
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Dedicated installation guides for other kitchen suppliers.
                </h2>
              </div>
              <a
                href="/kitchens"
                onClick={(e) => handleNav(e, '/kitchens')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A5B13] hover:text-[#7C470D] shrink-0"
              >
                <span>View Bespoke Kitchens</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherBrands.map((other) => (
                <a
                  key={other.id}
                  href={other.route}
                  onClick={(e) => handleNav(e, other.route)}
                  className="group bg-white border border-[#E5DFD7] hover:border-[#9A5B13] rounded-xl p-4 flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-16 h-10 bg-white border border-[#F3EFEA] rounded-lg px-1.5 py-1 flex items-center justify-center shrink-0">
                      <img
                        src={other.logoSrc}
                        alt={other.logoAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="max-h-7 w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1C1917] group-hover:text-[#9A5B13] transition-colors truncate">
                        {other.brandName} Installation
                      </p>
                      <p className="text-xs text-[#57534E] truncate">{other.seo.title.split('|')[0]}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9A5B13] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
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
