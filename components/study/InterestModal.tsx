'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { CourseResult } from '@/data/study';
import { isValidEmail, isValidPhone } from '@/lib/travukwik';
import { cn } from '@/lib/utils';

interface InterestModalProps {
  course: CourseResult;
}

const INPUT_CLASS =
  'min-h-[44px] w-full rounded-xl border border-surface-line bg-surface px-3.5 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20';

const LABEL_CLASS = 'block text-sm font-semibold text-ink-800 mb-1';

export function InterestModal({ course }: InterestModalProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [level, setLevel] = useState<string>(course.level);
  const [studyArea, setStudyArea] = useState(course.areas[0] ?? '');
  const [intake, setIntake] = useState(course.intakes[0] ?? '');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setOpen(false);
    setSubmitted(false);
    setErrors({});
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setSubmitted(false);
        setErrors({});
        window.setTimeout(() => triggerRef.current?.focus(), 0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Full name is required.';
    if (!isValidEmail(email)) next.email = 'Enter a valid email address.';
    if (!isValidPhone(phone)) next.phone = 'Enter a valid phone number.';

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    // TODO(BACKEND): Submit expression-of-interest record to Payload and notify admissions desk.
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  return (
    <>
      {/* Desktop / inline trigger button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-brand-500 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
      >
        I’m interested in this programme
      </button>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-surface-line bg-surface/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand-500 px-6 text-[15px] font-semibold text-white hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          I’m interested in this programme
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="interest-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <button
            type="button"
            aria-label="Close modal backdrop"
            onClick={handleClose}
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-xs"
          />

          <div className="relative z-10 flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-surface-line bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-surface-line px-6 py-4">
              <div>
                <h2
                  id="interest-modal-title"
                  className="text-lg font-bold text-ink-900"
                >
                  Express interest
                </h2>
                <p className="text-[13px] text-ink-500">{course.university}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close interest dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-600 hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 space-y-5">
              {submitted ? (
                <div aria-live="polite" className="py-8 text-center space-y-4">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-success">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-bold text-ink-900">
                    Request recorded — our desk will be in touch
                  </h3>
                  <p className="mx-auto max-w-sm text-[15px] leading-6 text-ink-600">
                    Our Lagos admissions advisors will review your interest in{' '}
                    <strong className="text-ink-900">{course.name}</strong> and reply to{' '}
                    <strong className="text-ink-900">{email}</strong> with next steps.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-brand-500 px-7 text-sm font-semibold text-white hover:bg-brand-600"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {/* Read-only snapshot panel */}
                  <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm space-y-1.5">
                    <p className="font-bold text-ink-900">{course.name}</p>
                    <p className="text-ink-700">{course.university} · {course.city}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[13px] font-medium text-brand-600 tabular-nums">
                      <span>{course.tuitionDisplay}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.durationDisplay}</span>
                    </div>
                  </div>

                  <p className="rounded-xl bg-surface-alt px-3.5 py-2.5 text-[13px] leading-5 text-ink-600 border border-surface-line">
                    This is an expression of interest, not an application. Our desk will reply with next steps.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label htmlFor="int-name" className={LABEL_CLASS}>
                        Full name
                      </label>
                      <input
                        id="int-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Amina Bello"
                        className={cn(INPUT_CLASS, errors.fullName && 'border-red-500')}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[13px] text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="int-email" className={LABEL_CLASS}>
                          Email address
                        </label>
                        <input
                          id="int-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={cn(INPUT_CLASS, errors.email && 'border-red-500')}
                        />
                        {errors.email && (
                          <p className="mt-1 text-[13px] text-red-600">{errors.email}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="int-phone" className={LABEL_CLASS}>
                          Phone number
                        </label>
                        <input
                          id="int-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0909 512 1909"
                          className={cn(INPUT_CLASS, errors.phone && 'border-red-500')}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-[13px] text-red-600">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="int-level" className={LABEL_CLASS}>
                          Level
                        </label>
                        <select
                          id="int-level"
                          value={level}
                          onChange={(e) => setLevel(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="Foundation">Foundation</option>
                          <option value="Undergraduate">Undergraduate</option>
                          <option value="Postgraduate">Postgraduate</option>
                          <option value="PhD">PhD</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="int-intake" className={LABEL_CLASS}>
                          Preferred intake
                        </label>
                        <select
                          id="int-intake"
                          value={intake}
                          onChange={(e) => setIntake(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {course.intakes.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="int-area" className={LABEL_CLASS}>
                          Study area
                        </label>
                        <input
                          id="int-area"
                          type="text"
                          value={studyArea}
                          onChange={(e) => setStudyArea(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="int-budget" className={LABEL_CLASS}>
                          Annual budget (optional)
                        </label>
                        <input
                          id="int-budget"
                          type="text"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          placeholder="e.g. $20,000 / yr"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="int-message" className={LABEL_CLASS}>
                        Message (optional)
                      </label>
                      <textarea
                        id="int-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share questions about scholarships, English tests, or entry dates."
                        className={cn(INPUT_CLASS, 'py-2.5 min-h-[84px] resize-y')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand-500 px-6 text-[15px] font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                    >
                      {submitting ? 'Sending…' : 'Send expression of interest'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
