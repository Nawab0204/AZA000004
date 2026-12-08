import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { CONTACT_INFO, PLACEHOLDER_BUSINESS_INFO, STUDIO_IMAGES } from '../data/siteData';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const DESIGN_PRINCIPLES = [
  {
    index: '01',
    title: 'Proportion Before Ornament',
    body: 'Every kitchen run, bedroom wall, and wardrobe bay starts with accurate sightlines, balanced door widths, and practical clearances so the architecture feels calm.',
  },
  {
    index: '02',
    title: 'Tactile, Honest Surfaces',
    body: 'We pair low-sheen matte finishes, high-gloss lacquers, warm timber veneers, fluted panelling, and durable worktop materials selected for daily use.',
  },
  {
    index: '03',
    title: 'Hidden Internal Order',
    body: 'From pantry larders and deep pan drawers to multi-bay wardrobe rails, drawer towers, and concealed media cabling, functional order sits behind every closed door.',
  },
];

const CONSTRUCTION_DETAILS = [
  {
    title: 'Site-Measured Scribe Precision',
    detail:
      'Walls and ceilings rarely run dead-level. Perimeter infill scribers and ceiling fillets are trimmed on site so fitted runs finish flush without dust gaps.',
  },
  {
    title: 'Dedicated Service & Appliance Framing',
    detail:
      'Built-in oven stacks, tall pantry doors, laundry recesses, and neat boiler housings are integrated seamlessly inside the same door profile.',
  },
  {
    title: 'Hardware & Track Smoothness',
    detail:
      'Soft-close door hinges, deep pan drawer runners, and upper-and-lower sliding wardrobe tracks are aligned carefully after load placement.',
  },
  {
    title: 'Residential & Commercial Joinery',
    detail:
      'Beyond residential kitchens, bedrooms, and media walls, the same cabinetry and slatted panelling discipline extends to custom shelving and commercial counters.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Studio Overview Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
            About AZA Kitchens & Bedrooms
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08]">
            Made-to-measure interiors fitted cleanly around daily living.
          </h1>
          <p className="text-base text-[#57534E] leading-relaxed">
            AZA Kitchens & Bedrooms focuses on bespoke fitted kitchens, calm bedroom cabinetry, custom wardrobes, and architectural living room media walls tailored to each room's exact dimensions.
          </p>
          <p className="text-base text-[#57534E] leading-relaxed">
            Rather than forcing rigid off-the-shelf unit widths into irregular spaces, we plan cabinetry runs to scribe cleanly to walls, alcoves, and ceiling heights—combining straightforward layout ergonomics with tailored internals and coordinated hardware.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
            >
              <span>Arrange a Consultation</span>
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
              View Completed Projects
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[340px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC]">
            <SafeImage
              src={STUDIO_IMAGES.installationCraft}
              alt="Craftsman installing custom timber overhead cabinetry and fluted island during a kitchen fit-out"
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three Guiding Principles */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#9A5B13] tracking-wide">Design Philosophy</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
            How every room is planned and fitted
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DESIGN_PRINCIPLES.map((item) => (
            <div key={item.index} className="bg-white border border-[#E5DFD7] rounded-2xl p-7 space-y-3">
              <p className="font-mono text-xs text-[#9A5B13] tabular-nums">{item.index}</p>
              <h3 className="font-display text-2xl font-semibold text-[#1C1917]">{item.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Construction Standards & Product Detail Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          <div className="rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC] aspect-[4/3]">
            <SafeImage
              src={STUDIO_IMAGES.bedroomInteriorOpen}
              alt="Custom wardrobe internal shelving, metal hanging rails, and built-in drawers"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC] aspect-[4/3]">
            <SafeImage
              src={STUDIO_IMAGES.commercialJoinery}
              alt="Custom slatted reception counter and perimeter fitted wall shelving installation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
              Construction & Fit-Out Focus
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Practical detailing from carcass framing to final alignment.
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              Long-term durability depends on the structure behind the doors as much as the visible finish on the front.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CONSTRUCTION_DETAILS.map((detail) => (
              <div
                key={detail.title}
                className="bg-white border border-[#E5DFD7] rounded-xl p-6 space-y-2"
              >
                <h3 className="font-sans text-base font-semibold text-[#1C1917]">{detail.title}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{detail.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Details & Birmingham Showcase Poster */}
      <section className="bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[300px] aspect-[9/16] rounded-xl overflow-hidden border border-[#E5DFD7] bg-[#1C1917] shadow-sm">
            <SafeImage
              src={STUDIO_IMAGES.birminghamPoster}
              alt="AZA Kitchen and Bedroom Birmingham studio showcase poster highlighting design, supply, install, and transform services"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#9A5B13] tracking-wide">{CONTACT_INFO.heading}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {CONTACT_INFO.studioLabel} & Enquiries
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              {CONTACT_INFO.intro} Unconfirmed legal and opening hour particulars remain marked as placeholders.
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-[#E5DFD7] rounded-xl p-5 text-sm">
            <div>
              <dt className="text-xs text-[#57534E]">{CONTACT_INFO.studioLabel}</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">{CONTACT_INFO.studioLocation}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">Service Coverage</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">{CONTACT_INFO.serviceArea}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">{CONTACT_INFO.directContactLabel}</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5 tabular-nums">
                <a href={CONTACT_INFO.phoneHref} className="hover:text-[#9A5B13] transition-colors">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">{CONTACT_INFO.emailLabel}</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">
                <a href={CONTACT_INFO.emailHref} className="hover:text-[#9A5B13] transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#57534E]">Consultation Hours</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">{PLACEHOLDER_BUSINESS_INFO.openingHours}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
};
