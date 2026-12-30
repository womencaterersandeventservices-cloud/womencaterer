import { useState, useEffect, FormEvent } from 'react';
import {
  MessageCircle,
  Phone,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_TYPE_OPTIONS,
  RANCHI_SERVICE_AREAS,
  buildWhatsAppUrl,
} from '../data/siteData';

export interface EnquiryPrefill {
  eventType?: string;
  location?: string;
  timestamp: number;
}

interface EnquiryFormProps {
  prefill: EnquiryPrefill | null;
}

interface FormState {
  fullName: string;
  mobile: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guests: string;
  foodPreference: 'Vegetarian' | 'Non-Vegetarian' | 'Both';
  requirements: string;
}

export function EnquiryForm({ prefill }: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    eventType: 'Wedding Catering',
    eventDate: '',
    eventLocation: '',
    guests: '',
    foodPreference: 'Both',
    requirements: '',
  });

  const [error, setError] = useState<string>('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      eventType: prefill.eventType ?? prev.eventType,
      eventLocation: prefill.location ?? prev.eventLocation,
    }));
    setSubmittedUrl(null);
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = form.fullName.trim();
    const cleanedPhone = form.mobile.replace(/\D/g, '');
    const trimmedLocation = form.eventLocation.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name so we can address you warmly.');
      return;
    }

    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!form.eventDate) {
      setError('Please select your preferred event date.');
      return;
    }

    if (!trimmedLocation) {
      setError('Please enter the event location or Ranchi locality.');
      return;
    }

    if (!form.guests || Number(form.guests) < 10) {
      setError('Please enter the approximate number of guests (minimum 10).');
      return;
    }

    const messageLines = [
      'Namaste Woman Caterers & Event Services,',
      'I would like to request a catering quote:',
      '',
      `Name: ${trimmedName}`,
      `Mobile: ${cleanedPhone}`,
      `Event Type: ${form.eventType}`,
      `Event Date: ${form.eventDate}`,
      `Location: ${trimmedLocation}, Ranchi`,
      `Approx. Guests: ${form.guests}`,
      `Food Preference: ${form.foodPreference}`,
      form.requirements.trim()
        ? `Additional Requirements: ${form.requirements.trim()}`
        : '',
      '',
      'Kindly share availability and menu suggestions. Thank you!',
    ].filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));

    const message = messageLines.join('\n');
    const url = buildWhatsAppUrl(message, BUSINESS_INFO.bookingWhatsappNumber);

    setSubmittedMessage(message);
    setSubmittedUrl(url);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-sm border border-gold-rule bg-ivory px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy min-h-[44px]';

  const labelClass = 'block text-xs font-semibold uppercase tracking-[0.12em] text-ink';

  if (submittedUrl) {
    return (
      <div className="rounded-sm border border-gold-rule bg-ivory p-6 sm:p-10">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Enquiry Ready
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-burgundy sm:text-3xl">
              Thank You, {form.fullName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Your event details have been formatted cleanly for our WhatsApp desk (
              <span className="font-medium text-ink tabular-nums">
                +91 {BUSINESS_INFO.bookingWhatsappDisplay}
              </span>
              ). Tap below to send your enquiry straight to Chumki Das &amp; team.
            </p>
          </div>
        </div>

        <pre className="mt-6 whitespace-pre-wrap rounded-sm border border-gold-rule/70 bg-cream p-4 font-sans text-sm leading-relaxed text-ink">
          {submittedMessage}
        </pre>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-forest-soft whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send Enquiry on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-gold-rule bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-burgundy hover:text-burgundy whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-forest" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Message
              </>
            )}
          </button>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-burgundy/30 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-burgundy transition-colors hover:bg-cream whitespace-nowrap"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedUrl(null)}
          className="mt-5 text-xs font-medium text-ink-muted underline underline-offset-4 transition-colors hover:text-burgundy"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-gold-rule bg-ivory p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Ananya Mukherjee"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="mobile" className={labelClass}>
            Mobile Number *
          </label>
          <input
            id="mobile"
            type="tel"
            required
            autoComplete="tel"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="eventType" className={labelClass}>
            Event Type *
          </label>
          <select
            id="eventType"
            value={form.eventType}
            onChange={(e) => setForm({ ...form, eventType: e.target.value })}
            className={inputClass}
          >
            {EVENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="eventDate" className={labelClass}>
            Event Date *
          </label>
          <input
            id="eventDate"
            type="date"
            required
            value={form.eventDate}
            onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="eventLocation" className={labelClass}>
            Event Location *
          </label>
          <input
            id="eventLocation"
            type="text"
            list="ranchi-localities"
            required
            placeholder="e.g. Lalpur, Morabadi, Kanke"
            value={form.eventLocation}
            onChange={(e) => setForm({ ...form, eventLocation: e.target.value })}
            className={inputClass}
          />
          <datalist id="ranchi-localities">
            {RANCHI_SERVICE_AREAS.map((area) => (
              <option key={area} value={area} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="guests" className={labelClass}>
            Number of Guests *
          </label>
          <input
            id="guests"
            type="number"
            min={10}
            max={5000}
            required
            placeholder="e.g. 150"
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className={`${inputClass} tabular-nums`}
          />
        </div>

        {/* Food Preference Segmented Control */}
        <div className="sm:col-span-2">
          <span className={labelClass}>Food Preference *</span>
          <div
            role="radiogroup"
            aria-label="Food preference"
            className="mt-2 grid grid-cols-3 gap-2"
          >
            {(['Vegetarian', 'Non-Vegetarian', 'Both'] as const).map((option) => {
              const selected = form.foodPreference === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setForm({ ...form, foodPreference: option })}
                  className={`min-h-[44px] rounded-sm px-2 py-2 text-xs font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy sm:text-sm ${
                    selected
                      ? 'bg-burgundy text-ivory'
                      : 'border border-gold-rule bg-cream/60 text-ink hover:border-burgundy'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="requirements" className={labelClass}>
            Additional Requirements
          </label>
          <textarea
            id="requirements"
            rows={3}
            placeholder="Share favourite dishes (e.g. shorshe ilish, paneer tikka, biryani), venue notes or special requests..."
            value={form.requirements}
            onChange={(e) => setForm({ ...form, requirements: e.target.value })}
            className={`${inputClass} min-h-[96px] resize-y`}
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-sm border border-burgundy/40 bg-burgundy/5 px-4 py-2.5 text-sm font-medium text-burgundy"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-burgundy px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors duration-150 hover:bg-burgundy-soft whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Request a Catering Quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="text-xs text-ink-muted">
          Prepares your enquiry directly for Booking WhatsApp ({BUSINESS_INFO.bookingWhatsappDisplay}).
        </p>
      </div>
    </form>
  );
}
