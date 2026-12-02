import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_NAME, PLACEHOLDER_BUSINESS_INFO } from '../data/siteData';
import type { PageRoute } from '../types';

interface LegalPageProps {
  route: '/privacy-policy' | '/cookie-policy' | '/terms-and-conditions' | '/warranty';
  onNavigate: (route: PageRoute) => void;
}

const PlaceholderNotice: React.FC = () => (
  <div className="bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl p-5 text-sm text-[#57534E] leading-relaxed">
    <p className="font-semibold text-[#1C1917] mb-1">Placeholder Policy Notice</p>
    <p>
      This page provides a structured template for {BRAND_NAME}. Any unconfirmed legal, registration, contact, or warranty terms appear inside clearly labelled{' '}
      <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E5DFD7] text-[#1C1917]">
        [Placeholder: ...]
      </span>{' '}
      tags and must be reviewed and confirmed before formal publication.
    </p>
  </div>
);

export const LegalPage: React.FC<LegalPageProps> = ({ route, onNavigate }) => {
  const [cookieStatus, setCookieStatus] = useState<string>(() => {
    try {
      return window.localStorage.getItem('aza_cookie_consent_v1') || 'Not set';
    } catch {
      return 'Not set';
    }
  });

  const updateCookiePref = (value: 'essential' | 'all') => {
    try {
      window.localStorage.setItem('aza_cookie_consent_v1', value);
    } catch {
      // Ignore storage error
    }
    setCookieStatus(value);
  };

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-3 border-b border-[#E5DFD7] pb-6">
        <p className="text-xs font-medium text-[#9A5B13] tracking-wide">
          Legal & Policy Documentation
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917]">
          {route === '/privacy-policy' && 'Privacy Policy'}
          {route === '/cookie-policy' && 'Cookie Policy'}
          {route === '/terms-and-conditions' && 'Terms & Conditions'}
          {route === '/warranty' && 'Warranty & Aftercare'}
        </h1>
        <p className="text-xs text-[#57534E]">
          Effective Date: {PLACEHOLDER_BUSINESS_INFO.effectiveDate} · {PLACEHOLDER_BUSINESS_INFO.legalEntity}
        </p>
      </div>

      <PlaceholderNotice />

      {route === '/privacy-policy' && (
        <div className="space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">1. Data Controller Details</h2>
            <p>
              This privacy framework outlines how {BRAND_NAME} ({PLACEHOLDER_BUSINESS_INFO.legalEntity}) handles personal information submitted through consultation or contact enquiries.
            </p>
            <p>
              Registered Address: {PLACEHOLDER_BUSINESS_INFO.showroomAddress}. Privacy Contact: {PLACEHOLDER_BUSINESS_INFO.dataProtectionOfficer}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">2. Information Collected</h2>
            <p>
              When you complete a consultation or contact form, we may ask for your name, email address, telephone number, approximate area or postcode, and room requirements. In this standalone Google AI Studio preview, form entries are validated locally in your browser only and are not transmitted to external servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">3. Purpose & Retention</h2>
            <p>
              Enquiry details are used solely to respond to design consultation requests, prepare room specifications, and schedule surveys. Confirmed retention durations and lawful basis disclosures: [Placeholder: Confirm Data Retention Schedule & Lawful Basis Statements].
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">4. Your Rights</h2>
            <p>
              Individuals may request access, correction, or deletion of personal enquiry records by writing to {PLACEHOLDER_BUSINESS_INFO.dataProtectionOfficer}. [Placeholder: Confirm Applicable Supervisory Authority Details].
            </p>
          </section>
        </div>
      )}

      {route === '/cookie-policy' && (
        <div className="space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">1. What Cookies & Browser Storage Do</h2>
            <p>
              Cookies and equivalent browser storage keys help websites remember user preferences such as dismissed cookie notices or active interface choices.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">2. Categories Used on This Site</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="font-semibold text-[#1C1917]">Essential Storage:</span> Used locally (`aza_cookie_consent_v1`) to remember whether you dismissed the cookie banner.
              </li>
              <li>
                <span className="font-semibold text-[#1C1917]">Analytics or Third-Party Cookies:</span> [Placeholder: Confirm Whether Any Analytics Tools Are Connected Before Deployment — None Active in Preview].
              </li>
            </ul>
          </section>

          <section className="bg-white border border-[#E5DFD7] rounded-xl p-6 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">Manage Stored Preference</h2>
            <p className="text-sm text-[#57534E]">
              Current stored choice: <span className="font-semibold text-[#1C1917]">{cookieStatus}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => updateCookiePref('essential')}
                className="px-4 py-2 text-xs sm:text-sm font-medium bg-[#F3EFEA] hover:bg-[#E5DFD7] text-[#1C1917] rounded-lg min-h-[40px]"
              >
                Use Essential Only
              </button>
              <button
                type="button"
                onClick={() => updateCookiePref('all')}
                className="px-4 py-2 text-xs sm:text-sm font-semibold bg-[#1C1917] hover:bg-[#332E2A] text-white rounded-lg min-h-[40px]"
              >
                Accept Preferences
              </button>
            </div>
          </section>
        </div>
      )}

      {route === '/terms-and-conditions' && (
        <div className="space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">1. Website Use & Scope</h2>
            <p>
              This website presents design concepts, service descriptions, and consultation enquiry forms for {BRAND_NAME} ({PLACEHOLDER_BUSINESS_INFO.legalEntity}). Photography and room configurations illustrate possible bespoke designs and do not constitute a binding quotation or fixed price offer.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">2. Consultations, Surveys & Specifications</h2>
            <p>
              All bespoke kitchens, fitted bedrooms, custom wardrobes, and media walls are manufactured following an agreed written specification and measured site survey. [Placeholder: Confirm Written Quotation Validity Period & Deposit Schedule].
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">3. Payment, Cancellation & Governing Law</h2>
            <p>
              Payment milestones, custom-made order cancellation terms, and installation access responsibilities: [Placeholder: Confirm Payment Terms, Statutory Cooling-Off Disclosures & Governing Jurisdiction].
            </p>
          </section>
        </div>
      )}

      {route === '/warranty' && (
        <div className="space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">1. Structured Coverage Summary</h2>
            <p>
              Because specific guarantee durations have not yet been confirmed, all numerical warranty lengths are omitted and marked as placeholders below:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#E5DFD7] rounded-xl p-5 space-y-1.5">
                <h3 className="font-sans text-sm font-semibold text-[#1C1917]">Cabinetry & Workmanship</h3>
                <p className="text-xs text-[#57534E]">{PLACEHOLDER_BUSINESS_INFO.warrantyDuration}</p>
              </div>
              <div className="bg-white border border-[#E5DFD7] rounded-xl p-5 space-y-1.5">
                <h3 className="font-sans text-sm font-semibold text-[#1C1917]">Hinges, Runners & Fittings</h3>
                <p className="text-xs text-[#57534E]">{PLACEHOLDER_BUSINESS_INFO.hardwareWarrantyNote}</p>
              </div>
              <div className="bg-white border border-[#E5DFD7] rounded-xl p-5 space-y-1.5">
                <h3 className="font-sans text-sm font-semibold text-[#1C1917]">Worktops & Appliances</h3>
                <p className="text-xs text-[#57534E]">[Placeholder: Third-Party Worktop & Appliance Registration Details]</p>
              </div>
              <div className="bg-white border border-[#E5DFD7] rounded-xl p-5 space-y-1.5">
                <h3 className="font-sans text-sm font-semibold text-[#1C1917]">Aftercare Claims Contact</h3>
                <p className="text-xs text-[#57534E]">{PLACEHOLDER_BUSINESS_INFO.email}</p>
              </div>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">2. Routine Surface Care Guidelines</h2>
            <p>
              Wipe matte doors, timber veneers, and stone surfaces using a clean soft microfibre cloth lightly dampened with warm water, then dry immediately. Wipe standing moisture promptly around sinks, dishwashers, and kettle steam zones.
            </p>
          </section>
        </div>
      )}

      {/* Navigation Footer Links Inside Legal Area */}
      <div className="pt-8 border-t border-[#E5DFD7] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-xs font-medium text-[#57534E]">
          {(
            [
              { label: 'Privacy Policy', r: '/privacy-policy' },
              { label: 'Cookie Policy', r: '/cookie-policy' },
              { label: 'Terms & Conditions', r: '/terms-and-conditions' },
              { label: 'Warranty', r: '/warranty' },
            ] as const
          ).map((item) => (
            <a
              key={item.r}
              href={item.r}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.r);
              }}
              className={`hover:text-[#1C1917] ${route === item.r ? 'text-[#9A5B13] underline' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A5B13] hover:text-[#7C470D]"
        >
          <span>Contact Studio</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
