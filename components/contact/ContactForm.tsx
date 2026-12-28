'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { isValidEmail, isValidPhone } from '@/lib/travukwik';
import { cn } from '@/lib/utils';

const SUBJECTS = [
  'General',
  'Destinations',
  'Visa',
  'Study Abroad',
  'Insurance',
  'Other',
] as const;

const INPUT_CLASS =
  'min-h-[46px] w-full rounded-xl border border-surface-line bg-surface px-4 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20';

const LABEL_CLASS = 'block text-sm font-semibold text-ink-800 mb-1.5';

export function ContactForm() {
  const searchParams = useSearchParams();
  const destinationParam = searchParams.get('destination')?.trim() ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<string>(
    destinationParam ? 'Destinations' : 'General'
  );
  const [message, setMessage] = useState(
    destinationParam
      ? `I'm interested in ${destinationParam} and would like a travel quote.`
      : ''
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (phone.trim() && !isValidPhone(phone)) {
      next.phone = 'Enter a valid phone number or leave blank.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    // TODO(BACKEND): Send contact enquiry to Payload / SMTP notification route.
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  if (submitted) {
    return (
      <div
        aria-live="polite"
        className="rounded-3xl border border-surface-line bg-surface p-8 sm:p-10 shadow-[var(--shadow-card)] text-center space-y-4"
      >
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-success">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-bold text-ink-900">
          Message recorded — we’ll reply shortly
        </h2>
        <p className="mx-auto max-w-md text-[15px] leading-6 text-ink-600">
          Thank you, <strong className="text-ink-900">{name}</strong>. Our Surulere desk has logged your <strong className="text-ink-900">{subject}</strong> enquiry and will reply to{' '}
          <strong className="text-ink-900">{email}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setEmail('');
            setPhone('');
            setMessage('');
          }}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-surface-line bg-surface p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-ink-900">Send our desk a message</h2>
        <p className="mt-1 text-sm text-ink-600">
          {destinationParam
            ? `Enquiry prefilled for ${destinationParam}. Edit anything below before sending.`
            : 'Share your travel plans or visa question and a human advisor will reply.'}
        </p>
      </div>

      <div>
        <label htmlFor="contact-name" className={LABEL_CLASS}>
          Full name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          className={cn(INPUT_CLASS, errors.name && 'border-red-500')}
        />
        {errors.name && <p className="mt-1 text-[13px] text-red-600">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(INPUT_CLASS, errors.email && 'border-red-500')}
          />
          {errors.email && <p className="mt-1 text-[13px] text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className={LABEL_CLASS}>
            Phone number (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0909 512 1909"
            aria-invalid={Boolean(errors.phone)}
            className={cn(INPUT_CLASS, errors.phone && 'border-red-500')}
          />
          {errors.phone && <p className="mt-1 text-[13px] text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={LABEL_CLASS}>
          Subject
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={INPUT_CLASS}
        >
          {SUBJECTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className={LABEL_CLASS}>
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us where you are going, preferred dates, or how our desk can help."
          aria-invalid={Boolean(errors.message)}
          className={cn(INPUT_CLASS, 'py-3 min-h-[132px] resize-y', errors.message && 'border-red-500')}
        />
        {errors.message && <p className="mt-1 text-[13px] text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-brand-500 px-8 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
