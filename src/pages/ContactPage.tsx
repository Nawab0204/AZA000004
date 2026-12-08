import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { SocialLinksRow } from '../components/SocialIcons';
import { StudioLocationMap } from '../components/StudioLocationMap';
import { CONTACT_INFO, PLACEHOLDER_BUSINESS_INFO } from '../data/siteData';

type EnquiryMode = 'consultation' | 'general';

export const ContactPage: React.FC = () => {
  const [enquiryMode, setEnquiryMode] = useState<EnquiryMode>('consultation');

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
          Contact & Consultation
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight">
          {CONTACT_INFO.heading}
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          {CONTACT_INFO.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Birmingham Studio & Direct Contact */}
        <aside className="lg:col-span-5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              {CONTACT_INFO.heading}
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {CONTACT_INFO.intro}
            </p>
          </div>

          <div className="space-y-5 pt-2">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white border border-[#E5DFD7] flex items-center justify-center text-[#9A5B13] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#57534E]">{CONTACT_INFO.studioLabel}</p>
                <p className="text-sm font-semibold text-[#1C1917] mt-0.5">
                  {CONTACT_INFO.studioLocation}
                </p>
                <p className="text-xs text-[#57534E] mt-0.5">
                  {CONTACT_INFO.serviceArea}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white border border-[#E5DFD7] flex items-center justify-center text-[#9A5B13] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#57534E]">{CONTACT_INFO.directContactLabel}</p>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-sm font-semibold text-[#1C1917] hover:text-[#9A5B13] transition-colors mt-0.5 inline-block tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white border border-[#E5DFD7] flex items-center justify-center text-[#9A5B13] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#57534E]">{CONTACT_INFO.emailLabel}</p>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="text-sm font-semibold text-[#1C1917] hover:text-[#9A5B13] transition-colors mt-0.5 inline-block"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white border border-[#E5DFD7] flex items-center justify-center text-[#9A5B13] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#57534E]">Hours</p>
                <p className="text-sm font-semibold text-[#1C1917] mt-0.5">
                  {PLACEHOLDER_BUSINESS_INFO.openingHours}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5DFD7] space-y-3">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1F8A4D] hover:bg-[#176E3C] text-white text-sm font-semibold rounded-lg transition-colors min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message Us on WhatsApp</span>
            </a>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-[#1C1917]">Follow Our Work</p>
              <SocialLinksRow variant="card" />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5DFD7] space-y-2 text-xs text-[#57534E] leading-relaxed">
            <p className="font-semibold text-[#1C1917]">Helpful details to include:</p>
            <p>— Approximate room width, length, and ceiling height.</p>
            <p>— Which space(s) you are planning and any renovation timescales.</p>
            <p>— Preferred cabinet style (handleless, shaker, fluted timber, or sliding doors).</p>
          </div>
        </aside>

        {/* Right Column: Dual-Mode Interactive Form */}
        <div className="lg:col-span-7 space-y-4">
          <div
            role="tablist"
            aria-label="Choose enquiry form type"
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={enquiryMode === 'consultation'}
              onClick={() => setEnquiryMode('consultation')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors min-h-[40px] whitespace-nowrap ${
                enquiryMode === 'consultation'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Design Consultation
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={enquiryMode === 'general'}
              onClick={() => setEnquiryMode('general')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors min-h-[40px] whitespace-nowrap ${
                enquiryMode === 'general'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              General Contact
            </button>
          </div>

          {enquiryMode === 'consultation' ? (
            <ConsultationForm
              key="consultation"
              formTitle="Book a Design Consultation"
              submitLabel="Submit Consultation Request"
            />
          ) : (
            <ConsultationForm
              key="general"
              defaultSpace="Multiple Rooms"
              formTitle="Send a General Enquiry"
              submitLabel="Send Enquiry"
            />
          )}
        </div>
      </div>

      {/* Interactive Birmingham Location Map */}
      <section aria-labelledby="contact-map-heading" className="space-y-4 pt-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#9A5B13] tracking-wide">Location &amp; Directions</p>
          <h2 id="contact-map-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            Our Birmingham Base &amp; Midlands Service Coverage
          </h2>
        </div>
        <StudioLocationMap compact />
      </section>
    </div>
  );
};
