'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  STUDY_DESTINATIONS,
  STUDY_LEVELS,
  STUDY_PROGRAMMES,
  type CourseResult,
  type StudyLevel,
} from '@/data/study';
import { filterAndSortProgrammes, paginateItems } from '@/lib/travukwik';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/SharedPrimitives';

const PAGE_SIZE = 6;

function CourseResultCard({ course }: { course: CourseResult }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-surface-line bg-surface p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 font-mono text-sm font-semibold text-brand-600 border border-brand-100"
        >
          {course.universityInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] font-medium text-ink-500">
            <span className="font-semibold text-brand-600">{course.level}</span>
            {course.qsRank && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">QS #{course.qsRank}</span>
              </>
            )}
          </div>
          <h3 className="mt-1 text-lg font-bold leading-snug text-ink-900">
            <Link
              href={`/study-abroad/${course.id}`}
              className="hover:text-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded"
            >
              {course.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-ink-600 truncate">
            {course.university} · {course.city}, {course.country}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-surface-line py-4 text-sm">
        <div>
          <dt className="text-[12px] font-medium text-ink-500">Annual tuition</dt>
          <dd className="mt-0.5 font-bold text-ink-900 tabular-nums">
            {course.tuitionDisplay}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] font-medium text-ink-500">Duration</dt>
          <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold text-ink-800">
            <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            {course.durationDisplay}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-[12px] font-medium text-ink-500">Upcoming intakes</dt>
          <dd className="mt-0.5 inline-flex items-center gap-1.5 text-ink-700">
            <Calendar className="h-3.5 w-3.5 text-brand-600 shrink-0" aria-hidden="true" />
            <span>{course.intakes.join(' · ')}</span>
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-[13px] text-ink-500 truncate">
          {course.areas.slice(0, 2).join(' · ')}
        </span>
        <Link
          href={`/study-abroad/${course.id}`}
          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full bg-brand-50 px-4 text-sm font-semibold text-brand-600 whitespace-nowrap transition-colors hover:bg-brand-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <span>View programme</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

export function StudyFinder() {
  const resultsRef = useRef<HTMLDivElement>(null);

  const [destination, setDestination] = useState<string>('All');
  const [keyword, setKeyword] = useState<string>('');
  const [level, setLevel] = useState<'All' | StudyLevel>('All');
  const [maxTuition, setMaxTuition] = useState<string>('any');
  const [sort, setSort] = useState<'recommended' | 'tuition' | 'duration'>('recommended');
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const filtered = useMemo(
    () =>
      filterAndSortProgrammes(STUDY_PROGRAMMES, {
        destination,
        keyword,
        level,
        maxTuitionUsd: maxTuition === 'any' ? null : Number(maxTuition),
        sort,
      }),
    [destination, keyword, level, maxTuition, sort]
  );

  const paginated = useMemo(
    () => paginateItems(filtered, page, PAGE_SIZE),
    [filtered, page]
  );

  const triggerSimulatedSearch = () => {
    setLoading(true);
    setPage(1);
    // TODO(BACKEND): Swap simulated search transition for catalogue API query against read-only university index.
    window.setTimeout(() => {
      setLoading(false);
    }, 300);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSimulatedSearch();
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDestinationClick = (code: string) => {
    const next = destination === code ? 'All' : code;
    setDestination(next);
    setPage(1);
    setLoading(true);
    window.setTimeout(() => setLoading(false), 300);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClearFilters = () => {
    setDestination('All');
    setKeyword('');
    setLevel('All');
    setMaxTuition('any');
    setSort('recommended');
    setPage(1);
  };

  const hasActiveFilters =
    destination !== 'All' || keyword.trim() !== '' || level !== 'All' || maxTuition !== 'any';

  return (
    <div className="space-y-14">
      {/* Centrepiece pill search bar */}
      <div className="space-y-4">
        <form
          onSubmit={handleSearchSubmit}
          className="rounded-3xl lg:rounded-full border border-surface-line bg-surface p-2 shadow-[var(--shadow-card)] flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-0 lg:divide-x lg:divide-surface-line"
        >
          <div className="flex-1 px-4 py-1.5 lg:max-w-[260px]">
            <label
              htmlFor="study-destination"
              className="block text-xs font-semibold text-ink-500"
            >
              Destination
            </label>
            <select
              id="study-destination"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setPage(1);
              }}
              className="mt-0.5 min-h-[34px] w-full bg-transparent text-base font-medium text-ink-900 focus:outline-none"
            >
              <option value="All">All destinations</option>
              {STUDY_DESTINATIONS.map((dest) => (
                <option key={dest.code} value={dest.code}>
                  {dest.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 px-4 py-1.5">
            <label
              htmlFor="study-keyword"
              className="block text-xs font-semibold text-ink-500"
            >
              Keyword
            </label>
            <input
              id="study-keyword"
              type="search"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1);
              }}
              placeholder="Program or university, e.g. nursing, MBA"
              className="mt-0.5 min-h-[34px] w-full bg-transparent text-base text-ink-900 placeholder:text-ink-500/75 focus:outline-none"
            />
          </div>

          <div className="p-1 lg:pl-3 lg:pr-1">
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full lg:w-auto items-center justify-center gap-2 rounded-full bg-brand-500 px-8 text-[15px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Search
            </button>
          </div>
        </form>

        {/* Secondary filter controls */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-600 mr-1">
            <SlidersHorizontal className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            Filters
          </span>

          <div className="relative">
            <label className="sr-only" htmlFor="filter-level">
              Study level
            </label>
            <select
              id="filter-level"
              value={level}
              onChange={(e) => {
                setLevel(e.target.value as 'All' | StudyLevel);
                setPage(1);
              }}
              className="appearance-none min-h-[44px] rounded-full border border-surface-line bg-surface pl-4 pr-10 text-sm font-medium text-ink-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {STUDY_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 'All' ? 'All levels' : lvl}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
          </div>

          <div className="relative">
            <label className="sr-only" htmlFor="filter-tuition">
              Maximum annual tuition
            </label>
            <select
              id="filter-tuition"
              value={maxTuition}
              onChange={(e) => {
                setMaxTuition(e.target.value);
                setPage(1);
              }}
              className="appearance-none min-h-[44px] rounded-full border border-surface-line bg-surface pl-4 pr-10 text-sm font-medium text-ink-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              <option value="any">Any tuition budget</option>
              <option value="15000">Up to $15,000 / yr</option>
              <option value="25000">Up to $25,000 / yr</option>
              <option value="35000">Up to $35,000 / yr</option>
              <option value="50000">Up to $50,000 / yr</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
          </div>

          <div className="relative">
            <label className="sr-only" htmlFor="filter-sort">
              Sort programmes
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as 'recommended' | 'tuition' | 'duration');
                setPage(1);
              }}
              className="appearance-none min-h-[44px] rounded-full border border-surface-line bg-surface pl-4 pr-10 text-sm font-medium text-ink-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="tuition">Sort: Lowest tuition</option>
              <option value="duration">Sort: Shortest duration</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="min-h-[44px] rounded-full px-4 text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Destination explorer */}
      <section aria-labelledby="destination-explorer-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="destination-explorer-heading"
            className="text-xl font-bold text-ink-900"
          >
            Choose a destination
          </h2>
          <p className="text-[13px] text-ink-500">
            Select a country code to filter the sample catalogue below
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {STUDY_DESTINATIONS.map((dest) => {
            const active = destination === dest.code;
            return (
              <button
                key={dest.code}
                type="button"
                onClick={() => handleDestinationClick(dest.code)}
                aria-pressed={active}
                className={cn(
                  'flex min-h-[72px] items-center gap-3.5 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                  active
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-surface-line bg-surface hover:border-brand-500/60 hover:bg-surface-alt'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-medium',
                    active
                      ? 'bg-brand-500 text-white'
                      : 'bg-brand-50 text-brand-600'
                  )}
                >
                  {dest.code}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-ink-900 truncate">
                    {dest.name}
                  </span>
                  <span className="block text-[12px] text-ink-500 font-mono tabular-nums">
                    {dest.programmeCount.toLocaleString('en-US')} courses
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Results section */}
      <section ref={resultsRef} className="scroll-mt-28 space-y-6">
        <div
          aria-live="polite"
          className="flex flex-wrap items-baseline justify-between gap-2 border-b border-surface-line pb-4"
        >
          <h2 className="text-2xl font-bold tracking-[-0.015em] text-ink-900">
            Featured programmes
          </h2>
          <p className="text-sm text-ink-600 font-mono tabular-nums">
            {loading
              ? 'Updating…'
              : `${filtered.length} ${filtered.length === 1 ? 'programme' : 'programmes'} shown`}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-surface-line bg-surface p-6 space-y-4"
              >
                <div className="flex gap-4">
                  <Skeleton className="h-12 w-12 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-16 w-full" />
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-10 w-36 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : paginated.items.length === 0 ? (
          <div className="rounded-3xl border border-surface-line bg-surface-alt px-6 py-16 text-center">
            <h3 className="text-xl font-bold text-ink-900">
              No programmes match — try a different destination or budget
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[15px] text-ink-600">
              Our preview catalogue covers 18 sample courses across 12 countries. Reset filters to browse everything available.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {paginated.items.map((course) => (
                <CourseResultCard key={course.id} course={course} />
              ))}
            </div>

            {paginated.totalPages > 1 && (
              <nav
                aria-label="Programme pagination"
                className="flex items-center justify-center gap-2 pt-4"
              >
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={paginated.currentPage <= 1}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-surface-line bg-surface px-4 text-sm font-semibold text-ink-800 hover:bg-surface-alt disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <span className="px-3 font-mono text-sm text-ink-600 tabular-nums">
                  Page {paginated.currentPage} / {paginated.totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
                  disabled={paginated.currentPage >= paginated.totalPages}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-surface-line bg-surface px-4 text-sm font-semibold text-ink-800 hover:bg-surface-alt disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}
