import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface ConsultationFormProps {
  defaultSpace?: string;
  compact?: boolean;
  formTitle?: string;
  submitLabel?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  postcodeOrArea: string;
  spaceInterest: string;
  preferredContact: 'Email' | 'Telephone';
  message: string;
  consentChecked: boolean;
}

const SPACE_OPTIONS = [
  'Bespoke Kitchen',
  'Fitted Bedroom',
  'Custom Wardrobes',
  'Architectural Media Wall',
  'Multiple Rooms',
];

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  defaultSpace = 'Bespoke Kitchen',
  compact = false,
  formTitle = 'Consultation Enquiry',
  submitLabel = 'Request Consultation',
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    postcodeOrArea: '',
    spaceInterest: defaultSpace,
    preferredContact: 'Email',
    message: '',
    consentChecked: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact telephone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief overview of your room or requirements.';
    }
    if (!form.consentChecked) {
      nextErrors.consentChecked = 'Please confirm you are happy for your enquiry details to be stored for review.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedSummary({ ...form });
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      postcodeOrArea: '',
      spaceInterest: defaultSpace,
      preferredContact: 'Email',
      message: '',
      consentChecked: false,
    });
    setErrors({});
  };

  if (submittedSummary) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#7C470D] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
              Enquiry Prepared
            </h3>
            <p className="text-sm text-[#57534E] mt-1 leading-relaxed">
              Thank you, {submittedSummary.fullName}. Your consultation details for{' '}
              <span className="font-medium text-[#1C1917]">{submittedSummary.spaceInterest}</span> have been validated in this preview session.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5DFD7] text-sm">
          <div>
            <dt className="text-xs text-[#57534E]">Preferred Contact</dt>
            <dd className="font-medium text-[#1C1917] mt-0.5">{submittedSummary.preferredContact}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">Email</dt>
            <dd className="font-medium text-[#1C1917] mt-0.5">{submittedSummary.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">Telephone</dt>
            <dd className="font-medium text-[#1C1917] mt-0.5 tabular-nums">{submittedSummary.phone}</dd>
          </div>
          {submittedSummary.postcodeOrArea.trim() && (
            <div>
              <dt className="text-xs text-[#57534E]">Area / Postcode</dt>
              <dd className="font-medium text-[#1C1917] mt-0.5">{submittedSummary.postcodeOrArea}</dd>
            </div>
          )}
        </dl>

        <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-xl p-4 text-xs text-[#57534E] leading-relaxed">
          Preview notice: This standalone application runs locally within Google AI Studio without transmitting data to an external server or live email endpoint.
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#1C1917] bg-[#F3EFEA] hover:bg-[#E5DFD7] rounded-lg transition-colors min-h-[44px]"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
          {formTitle}
        </h3>
        <p className="text-sm text-[#57534E] mt-1">
          Fields marked with an asterisk (*) are required so we can tailor your consultation response.
        </p>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div className="space-y-1.5">
          <label htmlFor={`${formTitle}-name`} className="block text-sm font-medium text-[#1C1917]">
            Full Name *
          </label>
          <input
            id={`${formTitle}-name`}
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
          {errors.fullName && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formTitle}-email`} className="block text-sm font-medium text-[#1C1917]">
            Email Address *
          </label>
          <input
            id={`${formTitle}-email`}
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
          {errors.email && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formTitle}-phone`} className="block text-sm font-medium text-[#1C1917]">
            Telephone Number *
          </label>
          <input
            id={`${formTitle}-phone`}
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Your contact number"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
          {errors.phone && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formTitle}-area`} className="block text-sm font-medium text-[#1C1917]">
            Town or Postcode Area
          </label>
          <input
            id={`${formTitle}-area`}
            type="text"
            value={form.postcodeOrArea}
            onChange={(e) => setForm({ ...form, postcodeOrArea: e.target.value })}
            placeholder="Optional location details"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`${formTitle}-space`} className="block text-sm font-medium text-[#1C1917]">
            Project Focus
          </label>
          <select
            id={`${formTitle}-space`}
            value={form.spaceInterest}
            onChange={(e) => setForm({ ...form, spaceInterest: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          >
            {SPACE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-[#1C1917]">Preferred Reply Method</span>
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3EFEA] rounded-lg min-h-[44px]">
            {(['Email', 'Telephone'] as const).map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setForm({ ...form, preferredContact: method })}
                className={`text-sm font-medium rounded-md transition-colors min-h-[36px] ${
                  form.preferredContact === method
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${formTitle}-message`} className="block text-sm font-medium text-[#1C1917]">
          Room Outline & Notes *
        </label>
        <textarea
          id={`${formTitle}-message`}
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your space, style preferences, or timeline..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] resize-y"
        />
        {errors.message && (
          <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#57534E] leading-relaxed">
          <input
            type="checkbox"
            checked={form.consentChecked}
            onChange={(e) => setForm({ ...form, consentChecked: e.target.checked })}
            className="mt-0.5 w-4 h-4 rounded border-[#D6CFC5] text-[#9A5B13] focus:ring-[#9A5B13]"
          />
          <span>
            I acknowledge that this consultation form validates details locally in this standalone preview and follows the Privacy Policy placeholder framework.
          </span>
        </label>
        {errors.consentChecked && (
          <p className="text-xs text-[#B91C1C] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.consentChecked}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
      >
        {submitLabel}
      </button>
    </form>
  );
};
