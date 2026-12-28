'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { OrderableServiceSlug, Service } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import {
  calculateHotelPrice,
  calculateTourTotal,
  formatNaira,
  generateOrderReference,
  isValidEmail,
  isValidPhone,
  type HotelTier,
} from '@/lib/travukwik';
import { cn } from '@/lib/utils';
import { DisclaimerStrip, ServiceIcon } from '@/components/ui/SharedPrimitives';

interface TourRow {
  id: number;
  title: string;
  date: string;
}

interface FormErrors {
  [key: string]: string;
}

interface SubmittedOrder {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  summaryLines: Array<{ label: string; value: string }>;
  totalLabel: string;
}

interface OrderFormProps {
  service: Service & { slug: OrderableServiceSlug };
}

const INPUT_CLASS =
  'min-h-[46px] w-full rounded-xl border border-surface-line bg-surface px-4 text-base text-ink-900 placeholder:text-ink-500/70 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20';

const LABEL_CLASS = 'block text-sm font-semibold text-ink-800 mb-1.5';

export function OrderForm({ service }: OrderFormProps) {
  // Common traveller fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Flight fields
  const [tripType, setTripType] = useState<'one-way' | 'return'>('return');
  const [origin, setOrigin] = useState('Lagos (LOS)');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [cabinClass, setCabinClass] = useState('Economy');

  // Hotel fields
  const [hotelTier, setHotelTier] = useState<HotelTier>('third-party');
  const [hotelCity, setHotelCity] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');

  // Tour fields
  const [tourCity, setTourCity] = useState('');
  const [tourRows, setTourRows] = useState<TourRow[]>([
    { id: 1, title: '', date: '' },
  ]);
  const [nextTourId, setNextTourId] = useState(2);

  // Insurance fields
  const [insDestination, setInsDestination] = useState('');
  const [insZone, setInsZone] = useState('Schengen States');
  const [insStart, setInsStart] = useState('');
  const [insEnd, setInsEnd] = useState('');
  const [insDob, setInsDob] = useState('');
  const [insNin, setInsNin] = useState('');

  // Consultation fields
  const [targetCountry, setTargetCountry] = useState('');
  const [sessionFormat, setSessionFormat] = useState('Surulere office');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  // UI state
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);

  const tourPricing = calculateTourTotal(tourRows.length);
  const hotelTotal = calculateHotelPrice(hotelTier);

  const currentTotalLabel = (() => {
    switch (service.slug) {
      case 'flight':
        return formatNaira(10000);
      case 'hotel':
        return formatNaira(hotelTotal);
      case 'tour':
        return formatNaira(tourPricing.total);
      case 'insurance':
        return 'Quote on request';
      case 'consultation':
        return formatNaira(150000);
    }
  })();

  const addTourRow = () => {
    setTourRows((prev) => [...prev, { id: nextTourId, title: '', date: '' }]);
    setNextTourId((n) => n + 1);
  };

  const removeTourRow = (id: number) => {
    setTourRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const updateTourRow = (id: number, field: 'title' | 'date', value: string) => {
    setTourRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name as shown on your passport.';
    }
    if (!isValidEmail(email)) {
      next.email = 'Please enter a valid email address for delivery.';
    }
    if (!isValidPhone(phone)) {
      next.phone = 'Please enter a reachable phone number.';
    }

    if (service.slug === 'flight') {
      if (!origin.trim()) next.origin = 'Departure city is required.';
      if (!destination.trim()) next.destination = 'Destination city is required.';
      if (!departureDate) next.departureDate = 'Select a departure date.';
      if (tripType === 'return' && !returnDate) {
        next.returnDate = 'Select a return date or switch to one-way.';
      }
      if (tripType === 'return' && departureDate && returnDate && returnDate < departureDate) {
        next.returnDate = 'Return date must be on or after departure.';
      }
    }

    if (service.slug === 'hotel') {
      if (!hotelCity.trim()) next.hotelCity = 'Destination city is required.';
      if (!checkIn) next.checkIn = 'Select a check-in date.';
      if (!checkOut) next.checkOut = 'Select a check-out date.';
      if (checkIn && checkOut && checkOut <= checkIn) {
        next.checkOut = 'Check-out must be after check-in.';
      }
    }

    if (service.slug === 'tour') {
      if (!tourCity.trim()) next.tourCity = 'Destination city is required.';
      tourRows.forEach((row, index) => {
        if (!row.title.trim()) {
          next[`tour-title-${row.id}`] = `Enter an activity for tour ${index + 1}.`;
        }
        if (!row.date) {
          next[`tour-date-${row.id}`] = `Select a date for tour ${index + 1}.`;
        }
      });
    }

    if (service.slug === 'insurance') {
      if (!insDestination.trim()) next.insDestination = 'Destination country is required.';
      if (!insStart) next.insStart = 'Select your departure date.';
      if (!insEnd) next.insEnd = 'Select your return date.';
      if (insStart && insEnd && insEnd < insStart) {
        next.insEnd = 'End date must be on or after departure.';
      }
      if (!insDob) next.insDob = 'Date of birth is required for quoting.';
    }

    if (service.slug === 'consultation') {
      if (!targetCountry.trim()) next.targetCountry = 'Tell us the country or visa type.';
      if (!preferredDate) next.preferredDate = 'Select a preferred consultation date.';
    }

    return next;
  };

  const buildSummaryLines = (): Array<{ label: string; value: string }> => {
    switch (service.slug) {
      case 'flight':
        return [
          { label: 'Trip type', value: tripType === 'return' ? 'Return' : 'One-way' },
          { label: 'Route', value: `${origin} → ${destination}` },
          {
            label: 'Dates',
            value:
              tripType === 'return'
                ? `${departureDate} to ${returnDate}`
                : departureDate,
          },
          { label: 'Cabin', value: cabinClass },
        ];
      case 'hotel':
        return [
          {
            label: 'Confirmation tier',
            value: hotelTier === 'direct' ? 'Direct hotel confirmation' : '3rd-party confirmation',
          },
          { label: 'City', value: hotelCity },
          { label: 'Stay', value: `${checkIn} to ${checkOut}` },
          { label: 'Guests', value: guests },
        ];
      case 'tour':
        return [
          { label: 'City', value: tourCity },
          { label: 'Tours included', value: `${tourRows.length}` },
          {
            label: 'Discount',
            value: tourPricing.hasDiscount
              ? `30% bundle savings (−${formatNaira(tourPricing.discountAmount)})`
              : 'Add 3+ tours for 30% off',
          },
        ];
      case 'insurance':
        return [
          { label: 'Destination', value: insDestination },
          { label: 'Coverage zone', value: insZone },
          { label: 'Dates', value: `${insStart} to ${insEnd}` },
          { label: 'NIN provided', value: insNin.trim() ? 'Yes (optional)' : 'Not provided' },
        ];
      case 'consultation':
        return [
          { label: 'Target visa / country', value: targetCountry },
          { label: 'Format', value: sessionFormat },
          { label: 'Preferred date', value: preferredDate },
        ];
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    // TODO(BACKEND): Replace simulated timeout with order submission endpoint to create Payload order and trigger confirmation email.
    window.setTimeout(() => {
      const reference = generateOrderReference();
      setSubmitted({
        reference,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        summaryLines: buildSummaryLines(),
        totalLabel: currentTotalLabel,
      });
      setSubmitting(false);
    }, 600);
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setFullName('');
    setEmail('');
    setPhone('');
    setDestination('');
    setDepartureDate('');
    setReturnDate('');
    setHotelCity('');
    setCheckIn('');
    setCheckOut('');
    setTourCity('');
    setTourRows([{ id: 1, title: '', date: '' }]);
    setInsDestination('');
    setInsStart('');
    setInsEnd('');
    setInsDob('');
    setInsNin('');
    setTargetCountry('');
    setPreferredDate('');
    setNotes('');
  };

  if (submitted) {
    return (
      <div
        aria-live="polite"
        className="mx-auto max-w-3xl rounded-3xl border border-surface-line bg-surface p-6 sm:p-10 shadow-[var(--shadow-card)]"
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-surface-line pb-6">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50 text-success">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-success">
                Request recorded
              </p>
              <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-ink-900">
                Payment pending — our desk will confirm
              </h2>
              <p className="mt-1 text-sm text-ink-600">
                Our Lagos desk will confirm once we see the transfer and deliver your documents to{' '}
                <strong className="text-ink-900">{submitted.email}</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-50 px-5 py-4 border border-brand-100">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
              Order Reference
            </p>
            <p
              data-testid="order-reference"
              className="mt-1 font-mono text-2xl font-medium tracking-wider text-ink-900"
            >
              {submitted.reference}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
              Amount
            </p>
            <p className="mt-1 text-2xl font-bold text-brand-600 tabular-nums">
              {submitted.totalLabel}
            </p>
          </div>
        </div>

        {/* Summary rows */}
        <dl className="mt-6 divide-y divide-surface-line rounded-2xl border border-surface-line">
          <div className="flex justify-between gap-4 px-5 py-3 text-sm">
            <dt className="text-ink-500">Service</dt>
            <dd className="font-semibold text-ink-900 text-right">{service.title}</dd>
          </div>
          <div className="flex justify-between gap-4 px-5 py-3 text-sm">
            <dt className="text-ink-500">Traveller</dt>
            <dd className="font-semibold text-ink-900 text-right">{submitted.fullName}</dd>
          </div>
          {submitted.summaryLines.map((line) => (
            <div key={line.label} className="flex justify-between gap-4 px-5 py-3 text-sm">
              <dt className="text-ink-500">{line.label}</dt>
              <dd className="font-semibold text-ink-900 text-right">{line.value}</dd>
            </div>
          ))}
        </dl>

        {/* Demo bank transfer instructions */}
        <div className="mt-6 rounded-2xl border border-amber-200 bg-warning-bg p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-ink-900">
              Bank Transfer Instructions
            </h3>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-warning border border-amber-200">
              Demo data
            </span>
          </div>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-600">Bank</dt>
              <dd className="font-semibold text-ink-900">{SITE_CONFIG.demoBank.bankName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-600">Account name</dt>
              <dd className="font-semibold text-ink-900">{SITE_CONFIG.demoBank.accountName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-600">Account number</dt>
              <dd className="font-mono font-medium text-ink-900 tabular-nums">
                {SITE_CONFIG.demoBank.accountNumber}
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-[13px] leading-5 text-warning">
            {SITE_CONFIG.demoBank.sortNote}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start again
          </button>
          <Link
            href="/services"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-surface-line bg-surface px-6 text-sm font-semibold text-ink-800 hover:bg-surface-alt transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to services
          </Link>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div className="space-y-6">
      {/* Mobile collapsed price/delivery strip */}
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-brand-50 px-5 py-3.5 lg:hidden">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
            Estimated total
          </p>
          <p className="text-xl font-bold text-ink-900 tabular-nums">
            {currentTotalLabel}
          </p>
        </div>
        <div className="text-right text-[13px] text-ink-600">
          <p className="inline-flex items-center gap-1 font-medium text-ink-800">
            <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            {service.delivery}
          </p>
          <p>Bank transfer only</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 space-y-6 rounded-3xl border border-surface-line bg-surface p-6 sm:p-8 shadow-[var(--shadow-card)]"
        >
          {errorCount > 0 && (
            <div
              role="alert"
              aria-live="polite"
              className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  Please check {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} before continuing.
                </p>
              </div>
            </div>
          )}

          {/* Common traveller details */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-bold text-ink-900">
              1. Traveller contact details
            </legend>
            <div>
              <label htmlFor="fullName" className={LABEL_CLASS}>
                Full name (as on passport)
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Chinedu Okafor"
                aria-invalid={Boolean(errors.fullName)}
                className={cn(INPUT_CLASS, errors.fullName && 'border-red-500')}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-[13px] text-red-600">{errors.fullName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className={LABEL_CLASS}>
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={cn(INPUT_CLASS, errors.email && 'border-red-500')}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[13px] text-red-600">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className={LABEL_CLASS}>
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0909 512 1909"
                  aria-invalid={Boolean(errors.phone)}
                  className={cn(INPUT_CLASS, errors.phone && 'border-red-500')}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-[13px] text-red-600">{errors.phone}</p>
                )}
              </div>
            </div>
          </fieldset>

          <hr className="border-surface-line" />

          {/* Service-specific fields */}
          {service.slug === 'flight' && (
            <fieldset className="space-y-4">
              <legend className="text-lg font-bold text-ink-900">
                2. Flight itinerary details
              </legend>

              <div className="inline-flex rounded-full bg-surface-alt p-1 border border-surface-line">
                {(['return', 'one-way'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setTripType(type)}
                    className={cn(
                      'min-h-[40px] rounded-full px-5 text-sm font-semibold transition-colors whitespace-nowrap',
                      tripType === type
                        ? 'bg-surface text-ink-900 shadow-xs'
                        : 'text-ink-600 hover:text-ink-900'
                    )}
                  >
                    {type === 'return' ? 'Return' : 'One-way'}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="origin" className={LABEL_CLASS}>
                    Departure city / airport
                  </label>
                  <input
                    id="origin"
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    aria-invalid={Boolean(errors.origin)}
                    className={cn(INPUT_CLASS, errors.origin && 'border-red-500')}
                  />
                  {errors.origin && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.origin}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="destination" className={LABEL_CLASS}>
                    Destination city / airport
                  </label>
                  <input
                    id="destination"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. London (LHR)"
                    aria-invalid={Boolean(errors.destination)}
                    className={cn(INPUT_CLASS, errors.destination && 'border-red-500')}
                  />
                  {errors.destination && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.destination}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="departureDate" className={LABEL_CLASS}>
                    Departure date
                  </label>
                  <input
                    id="departureDate"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    aria-invalid={Boolean(errors.departureDate)}
                    className={cn(INPUT_CLASS, errors.departureDate && 'border-red-500')}
                  />
                  {errors.departureDate && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.departureDate}</p>
                  )}
                </div>
                {tripType === 'return' && (
                  <div>
                    <label htmlFor="returnDate" className={LABEL_CLASS}>
                      Return date
                    </label>
                    <input
                      id="returnDate"
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      aria-invalid={Boolean(errors.returnDate)}
                      className={cn(INPUT_CLASS, errors.returnDate && 'border-red-500')}
                    />
                    {errors.returnDate && (
                      <p className="mt-1.5 text-[13px] text-red-600">{errors.returnDate}</p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="cabinClass" className={LABEL_CLASS}>
                  Cabin preference
                </label>
                <select
                  id="cabinClass"
                  value={cabinClass}
                  onChange={(e) => setCabinClass(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="Economy">Economy</option>
                  <option value="Premium Economy">Premium Economy</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </fieldset>
          )}

          {service.slug === 'hotel' && (
            <fieldset className="space-y-4">
              <legend className="text-lg font-bold text-ink-900">
                2. Hotel voucher details
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'third-party' as const,
                      title: '3rd-party confirmation',
                      price: '₦10,000',
                      note: 'Standard booking voucher for embassy files',
                    },
                    {
                      id: 'direct' as const,
                      title: 'Direct hotel confirmation',
                      price: '₦15,000',
                      note: 'Issued with property-level confirmation format',
                    },
                  ]
                ).map((option) => {
                  const selected = hotelTier === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setHotelTier(option.id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex flex-col items-start rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                        selected
                          ? 'border-brand-500 bg-brand-50'
                          : 'border-surface-line bg-surface hover:bg-surface-alt'
                      )}
                    >
                      <span className="text-sm font-bold text-ink-900">{option.title}</span>
                      <span className="mt-1 text-xl font-bold text-brand-600 tabular-nums">
                        {option.price}
                      </span>
                      <span className="mt-1 text-[13px] text-ink-600">{option.note}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label htmlFor="hotelCity" className={LABEL_CLASS}>
                  Destination city
                </label>
                <input
                  id="hotelCity"
                  type="text"
                  value={hotelCity}
                  onChange={(e) => setHotelCity(e.target.value)}
                  placeholder="e.g. Paris, France"
                  aria-invalid={Boolean(errors.hotelCity)}
                  className={cn(INPUT_CLASS, errors.hotelCity && 'border-red-500')}
                />
                {errors.hotelCity && (
                  <p className="mt-1.5 text-[13px] text-red-600">{errors.hotelCity}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="checkIn" className={LABEL_CLASS}>
                    Check-in
                  </label>
                  <input
                    id="checkIn"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    aria-invalid={Boolean(errors.checkIn)}
                    className={cn(INPUT_CLASS, errors.checkIn && 'border-red-500')}
                  />
                  {errors.checkIn && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.checkIn}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="checkOut" className={LABEL_CLASS}>
                    Check-out
                  </label>
                  <input
                    id="checkOut"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    aria-invalid={Boolean(errors.checkOut)}
                    className={cn(INPUT_CLASS, errors.checkOut && 'border-red-500')}
                  />
                  {errors.checkOut && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.checkOut}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="guests" className={LABEL_CLASS}>
                    Guests
                  </label>
                  <select
                    id="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="1">1 guest</option>
                    <option value="2">2 guests</option>
                    <option value="3">3 guests</option>
                    <option value="4">4 guests</option>
                  </select>
                </div>
              </div>
            </fieldset>
          )}

          {service.slug === 'tour' && (
            <fieldset className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-lg font-bold text-ink-900">
                  2. Tour itinerary rows
                </legend>
                {tourPricing.hasDiscount ? (
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-success border border-green-200">
                    30% bundle discount applied
                  </span>
                ) : (
                  <span className="text-[13px] font-medium text-brand-600">
                    Add {Math.max(0, 3 - tourRows.length)} more for 30% off
                  </span>
                )}
              </div>

              <div>
                <label htmlFor="tourCity" className={LABEL_CLASS}>
                  Destination city
                </label>
                <input
                  id="tourCity"
                  type="text"
                  value={tourCity}
                  onChange={(e) => setTourCity(e.target.value)}
                  placeholder="e.g. Rome, Italy"
                  aria-invalid={Boolean(errors.tourCity)}
                  className={cn(INPUT_CLASS, errors.tourCity && 'border-red-500')}
                />
                {errors.tourCity && (
                  <p className="mt-1.5 text-[13px] text-red-600">{errors.tourCity}</p>
                )}
              </div>

              <div className="space-y-3">
                {tourRows.map((row, index) => (
                  <div
                    key={row.id}
                    className="rounded-2xl border border-surface-line bg-surface-alt p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-500">
                        Tour {index + 1} · ₦10,000
                      </span>
                      {tourRows.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTourRow(row.id)}
                          aria-label={`Remove tour ${index + 1}`}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-7">
                        <label htmlFor={`tour-title-${row.id}`} className={LABEL_CLASS}>
                          Sightseeing / activity
                        </label>
                        <input
                          id={`tour-title-${row.id}`}
                          type="text"
                          value={row.title}
                          onChange={(e) => updateTourRow(row.id, 'title', e.target.value)}
                          placeholder="e.g. Louvre & Seine river cruise"
                          className={cn(
                            INPUT_CLASS,
                            errors[`tour-title-${row.id}`] && 'border-red-500'
                          )}
                        />
                        {errors[`tour-title-${row.id}`] && (
                          <p className="mt-1 text-[13px] text-red-600">
                            {errors[`tour-title-${row.id}`]}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-5">
                        <label htmlFor={`tour-date-${row.id}`} className={LABEL_CLASS}>
                          Preferred date
                        </label>
                        <input
                          id={`tour-date-${row.id}`}
                          type="date"
                          value={row.date}
                          onChange={(e) => updateTourRow(row.id, 'date', e.target.value)}
                          className={cn(
                            INPUT_CLASS,
                            errors[`tour-date-${row.id}`] && 'border-red-500'
                          )}
                        />
                        {errors[`tour-date-${row.id}`] && (
                          <p className="mt-1 text-[13px] text-red-600">
                            {errors[`tour-date-${row.id}`]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addTourRow}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-brand-500 bg-brand-50 px-5 text-sm font-semibold text-brand-600 hover:bg-brand-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add another tour
              </button>
            </fieldset>
          )}

          {service.slug === 'insurance' && (
            <fieldset className="space-y-4">
              <legend className="text-lg font-bold text-ink-900">
                2. Coverage & trip dates
              </legend>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="insDestination" className={LABEL_CLASS}>
                    Destination country
                  </label>
                  <input
                    id="insDestination"
                    type="text"
                    value={insDestination}
                    onChange={(e) => setInsDestination(e.target.value)}
                    placeholder="e.g. Germany"
                    aria-invalid={Boolean(errors.insDestination)}
                    className={cn(INPUT_CLASS, errors.insDestination && 'border-red-500')}
                  />
                  {errors.insDestination && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.insDestination}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="insZone" className={LABEL_CLASS}>
                    Coverage zone
                  </label>
                  <select
                    id="insZone"
                    value={insZone}
                    onChange={(e) => setInsZone(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="Schengen States">Schengen States</option>
                    <option value="UK / Worldwide excl. USA">UK / Worldwide excl. USA</option>
                    <option value="Worldwide incl. USA & Canada">Worldwide incl. USA &amp; Canada</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="insStart" className={LABEL_CLASS}>
                    Departure date
                  </label>
                  <input
                    id="insStart"
                    type="date"
                    value={insStart}
                    onChange={(e) => setInsStart(e.target.value)}
                    aria-invalid={Boolean(errors.insStart)}
                    className={cn(INPUT_CLASS, errors.insStart && 'border-red-500')}
                  />
                  {errors.insStart && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.insStart}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="insEnd" className={LABEL_CLASS}>
                    Return date
                  </label>
                  <input
                    id="insEnd"
                    type="date"
                    value={insEnd}
                    onChange={(e) => setInsEnd(e.target.value)}
                    aria-invalid={Boolean(errors.insEnd)}
                    className={cn(INPUT_CLASS, errors.insEnd && 'border-red-500')}
                  />
                  {errors.insEnd && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.insEnd}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="insDob" className={LABEL_CLASS}>
                    Date of birth
                  </label>
                  <input
                    id="insDob"
                    type="date"
                    value={insDob}
                    onChange={(e) => setInsDob(e.target.value)}
                    aria-invalid={Boolean(errors.insDob)}
                    className={cn(INPUT_CLASS, errors.insDob && 'border-red-500')}
                  />
                  {errors.insDob && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.insDob}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="insNin" className={LABEL_CLASS}>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-ink-500" aria-hidden="true" />
                    NIN (optional)
                  </span>
                </label>
                <input
                  id="insNin"
                  type="text"
                  value={insNin}
                  onChange={(e) => setInsNin(e.target.value)}
                  placeholder="Optional — only if the insurer requires it"
                  className={INPUT_CLASS}
                />
                <p className="mt-1.5 text-[13px] text-ink-500">
                  Only if the insurer requires it. Leave blank if you prefer to share later with the desk.
                </p>
              </div>
            </fieldset>
          )}

          {service.slug === 'consultation' && (
            <fieldset className="space-y-4">
              <legend className="text-lg font-bold text-ink-900">
                2. Advisory session details
              </legend>

              <div>
                <label htmlFor="targetCountry" className={LABEL_CLASS}>
                  Target country &amp; visa type
                </label>
                <input
                  id="targetCountry"
                  type="text"
                  value={targetCountry}
                  onChange={(e) => setTargetCountry(e.target.value)}
                  placeholder="e.g. UK Standard Visitor Visa"
                  aria-invalid={Boolean(errors.targetCountry)}
                  className={cn(INPUT_CLASS, errors.targetCountry && 'border-red-500')}
                />
                {errors.targetCountry && (
                  <p className="mt-1.5 text-[13px] text-red-600">{errors.targetCountry}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sessionFormat" className={LABEL_CLASS}>
                    Session format
                  </label>
                  <select
                    id="sessionFormat"
                    value={sessionFormat}
                    onChange={(e) => setSessionFormat(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="Surulere office">In-person (Surulere office)</option>
                    <option value="Phone / video call">Phone / video call</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="preferredDate" className={LABEL_CLASS}>
                    Preferred date
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className={cn(INPUT_CLASS, errors.preferredDate && 'border-red-500')}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 text-[13px] text-red-600">{errors.preferredDate}</p>
                  )}
                </div>
              </div>
            </fieldset>
          )}

          <div>
            <label htmlFor="notes" className={LABEL_CLASS}>
              Additional notes (optional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share embassy deadlines, companions, or prior refusal context if relevant."
              className={cn(INPUT_CLASS, 'py-3 min-h-[96px] resize-y')}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-brand-500 px-8 text-base font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            {submitting
              ? 'Sending…'
              : service.slug === 'insurance'
                ? 'Request insurance quote'
                : `Submit request · ${currentTotalLabel}`}
          </button>
        </form>

        {/* Sticky summary card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <div className="rounded-3xl border border-surface-line bg-surface p-6 sm:p-7 shadow-[var(--shadow-card)]">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[13px] font-medium text-ink-500">
                  {service.category} · {service.delivery}
                </p>
                <h2 className="text-xl font-bold text-ink-900">{service.title}</h2>
              </div>
            </div>

            {service.hasReservationDisclaimer && (
              <DisclaimerStrip className="mt-5" />
            )}

            <div className="mt-6 space-y-2.5 border-y border-surface-line py-5 text-sm">
              {service.slug === 'tour' && (
                <>
                  <div className="flex justify-between gap-4">
                    <span className="text-ink-600">
                      {tourRows.length} {tourRows.length === 1 ? 'tour' : 'tours'} × ₦10,000
                    </span>
                    <span className="font-semibold text-ink-900 tabular-nums">
                      {formatNaira(tourPricing.subtotal)}
                    </span>
                  </div>
                  {tourPricing.hasDiscount && (
                    <div className="flex justify-between gap-4 text-success">
                      <span>30% multi-tour discount</span>
                      <span className="font-semibold tabular-nums">
                        −{formatNaira(tourPricing.discountAmount)}
                      </span>
                    </div>
                  )}
                </>
              )}

              {service.slug === 'hotel' && (
                <div className="flex justify-between gap-4">
                  <span className="text-ink-600">
                    {hotelTier === 'direct' ? 'Direct confirmation' : '3rd-party confirmation'}
                  </span>
                  <span className="font-semibold text-ink-900 tabular-nums">
                    {formatNaira(hotelTotal)}
                  </span>
                </div>
              )}

              <div className="flex items-baseline justify-between gap-4 pt-1">
                <span className="font-semibold text-ink-900">
                  {service.slug === 'insurance' ? 'Pricing' : 'Total due'}
                </span>
                <span
                  data-testid="summary-total"
                  className="text-2xl font-bold text-brand-600 tabular-nums"
                >
                  {currentTotalLabel}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <h3 className="text-sm font-bold text-ink-900">What happens next</h3>
              <ol className="space-y-2 text-[13px] leading-5 text-ink-600">
                <li>1. We record your request and issue a reference code.</li>
                <li>2. We email your invoice and verified transfer details.</li>
                <li>3. Our Surulere desk confirms payment personally.</li>
                <li>4. We deliver your documents straight to your email.</li>
              </ol>
            </div>

            <p className="mt-5 rounded-xl bg-surface-alt px-4 py-3 text-[13px] leading-5 font-medium text-ink-700 border border-surface-line">
              Payment by bank transfer only — no card payment.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
