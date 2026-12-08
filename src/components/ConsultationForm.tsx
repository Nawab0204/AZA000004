import React, { useEffect, useId, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

const EMAILJS_SERVICE_ID = 'service_8j7eeqq';
const EMAILJS_TEMPLATE_ID = 'template_i251sic';
const EMAILJS_PUBLIC_KEY = 'ffb3INt3-tfGtbnpr';

interface ConsultationFormProps {
  defaultSpace?: string;
  compact?: boolean;
  formTitle?: string;
  submitLabel?: string;
}

interface FormState {
  user_name: string;
  user_email: string;
  user_phone: string;
  message: string;
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  compact = false,
  formTitle = 'Send Us a Message',
  submitLabel = 'Send Message',
}) => {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<FormState>({
    user_name: '',
    user_email: '',
    user_phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }, []);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.user_name.trim() || form.user_name.trim().length < 2) {
      nextErrors.user_name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.user_email.trim())) {
      nextErrors.user_email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.user_phone.trim())) {
      nextErrors.user_phone = 'Please enter a valid contact phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please enter your question or brief project details.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    if (!validate() || !formRef.current) return;

    setStatus('sending');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setSubmittedData({ ...form });
      setStatus('success');
      setForm({
        user_name: '',
        user_email: '',
        user_phone: '',
        message: '',
      });
      setErrors({});
      formRef.current.reset();
    } catch (err) {
      console.error('EmailJS submission failed:', err);
      setStatus('error');
      setErrorMessage(
        'We could not send your message right now. Please try again or reach us directly by phone or WhatsApp.'
      );
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setStatus('idle');
    setErrorMessage('');
    setErrors({});
  };

  if (status === 'success' && submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#1F8A4D] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
              Message Sent Successfully
            </h3>
            <p className="text-sm text-[#57534E] mt-1 leading-relaxed">
              Thank you, <span className="font-medium text-[#1C1917]">{submittedData.user_name}</span>. Your message has been sent and our Birmingham team will get back to you shortly.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5DFD7] text-sm">
          <div>
            <dt className="text-xs text-[#57534E]">Email Address</dt>
            <dd className="font-medium text-[#1C1917] mt-0.5">{submittedData.user_email}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">Phone Number</dt>
            <dd className="font-medium text-[#1C1917] mt-0.5 tabular-nums">
              {submittedData.user_phone}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-[#57534E]">Your Question</dt>
            <dd className="text-[#1C1917] mt-1 leading-relaxed">{submittedData.message}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#1C1917] bg-[#F3EFEA] hover:bg-[#E5DFD7] rounded-lg transition-colors min-h-[44px]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
          {formTitle}
        </h3>
        <p className="text-sm text-[#57534E] mt-1">
          Leave your name, email, phone number, and question below and our Birmingham team will reply promptly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor={`${uid}-user_name`} className="block text-sm font-medium text-[#1C1917]">
            Full Name *
          </label>
          <input
            id={`${uid}-user_name`}
            name="user_name"
            type="text"
            autoComplete="name"
            required
            value={form.user_name}
            onChange={(e) => {
              setForm({ ...form, user_name: e.target.value });
              if (errors.user_name) setErrors({ ...errors, user_name: undefined });
            }}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
          {errors.user_name && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.user_name}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-user_email`} className="block text-sm font-medium text-[#1C1917]">
            Email Address *
          </label>
          <input
            id={`${uid}-user_email`}
            name="user_email"
            type="email"
            autoComplete="email"
            required
            value={form.user_email}
            onChange={(e) => {
              setForm({ ...form, user_email: e.target.value });
              if (errors.user_email) setErrors({ ...errors, user_email: undefined });
            }}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
          {errors.user_email && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.user_email}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-user_phone`} className="block text-sm font-medium text-[#1C1917]">
            Phone Number *
          </label>
          <input
            id={`${uid}-user_phone`}
            name="user_phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.user_phone}
            onChange={(e) => {
              setForm({ ...form, user_phone: e.target.value });
              if (errors.user_phone) setErrors({ ...errors, user_phone: undefined });
            }}
            placeholder="+44 7000 000000"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] min-h-[44px]"
          />
          {errors.user_phone && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.user_phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-message`} className="block text-sm font-medium text-[#1C1917]">
          Overall Question *
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={compact ? 4 : 5}
          required
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Tell us about your kitchen, bedroom wardrobe, or installation question..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD7] rounded-lg text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none focus:ring-2 focus:ring-[#9A5B13]/30 focus:border-[#9A5B13] resize-y"
        />
        {errors.message && (
          <p className="text-xs text-[#B91C1C] flex items-center gap-1 mt-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 text-xs sm:text-sm text-[#991B1B] space-y-1"
        >
          <p className="font-semibold flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Unable to Send Form</span>
          </p>
          <p>
            {errorMessage} Direct phone:{' '}
            <a href={CONTACT_INFO.phoneHref} className="underline font-semibold">
              {CONTACT_INFO.phoneDisplay}
            </a>{' '}
            or{' '}
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] disabled:opacity-70 rounded-lg transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{submitLabel}</span>
          </>
        )}
      </button>
    </form>
  );
};
