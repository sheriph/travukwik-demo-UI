import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
} from 'lucide-react';
import { getProgrammeById, STUDY_PROGRAMMES } from '@/data/study';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { InterestModal } from '@/components/study/InterestModal';

export function generateStaticParams() {
  return STUDY_PROGRAMMES.map((course) => ({ id: course.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getProgrammeById(id);
  if (!course) return { title: 'Programme not found' };
  return {
    title: `${course.name} — ${course.university}`,
    description: course.overview,
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getProgrammeById(id);

  if (!course) {
    notFound();
  }

  return (
    <section className="bg-surface-alt pt-28 pb-28 lg:pt-36 lg:pb-24">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-ink-500"
        >
          <Link href="/" className="hover:text-brand-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/study-abroad" className="hover:text-brand-600 transition-colors">
            Study Abroad
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-ink-900">{course.university}</span>
        </nav>

        {/* Header */}
        <header className="mb-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Eyebrow>{course.level}</Eyebrow>
            {course.qsRank && (
              <>
                <span aria-hidden="true" className="text-ink-500">·</span>
                <span className="font-mono text-[13px] font-medium text-ink-700 tabular-nums">
                  QS World Rank #{course.qsRank}
                </span>
              </>
            )}
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink-900">
            {course.name}
          </h1>

          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-ink-600">
            <span className="font-semibold text-ink-900">{course.university}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {course.city}, {course.country}
            </span>
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left editorial details */}
          <div className="lg:col-span-7 space-y-6">
            <article className="rounded-3xl border border-surface-line bg-surface p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-8">
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-ink-900">Programme overview</h2>
                <p className="text-base leading-7 text-ink-600">{course.overview}</p>
                <p className="text-[13px] font-medium text-ink-500">
                  Study areas: {course.areas.join(' · ')}
                </p>
              </div>

              <div className="border-t border-surface-line pt-6 space-y-3">
                <h2 className="text-xl font-bold text-ink-900">What you study</h2>
                <ul className="space-y-2.5">
                  {course.modules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2.5 text-[15px] text-ink-700">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-surface-line pt-6 space-y-3">
                <h2 className="text-xl font-bold text-ink-900">Entry requirements</h2>
                <ul className="space-y-2.5">
                  {course.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5 text-[15px] text-ink-700">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-surface-line pt-6 flex flex-wrap gap-6 text-sm">
                <div className="inline-flex items-center gap-2 text-ink-700">
                  <Calendar className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span>
                    <strong className="text-ink-900">Intakes:</strong>{' '}
                    {course.intakes.join(', ')}
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 text-ink-700">
                  <Clock className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span>
                    <strong className="text-ink-900">Duration:</strong>{' '}
                    {course.durationDisplay}
                  </span>
                </div>
              </div>
            </article>

            <Link
              href="/study-abroad"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-600 hover:text-ink-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to course finder
            </Link>
          </div>

          {/* Right sticky university & facts panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-3xl border border-surface-line bg-surface p-6 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 font-mono text-base font-semibold text-brand-600 border border-brand-100"
                >
                  {course.universityInitials}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
                    Global Partner School
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-ink-900">
                    {course.university}
                  </h2>
                  <p className="text-sm text-ink-600">
                    {course.campus} · {course.country}
                  </p>
                </div>
              </div>

              <a
                href={course.websitePlaceholder}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-ink-900 transition-colors"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                University website (preview link)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <dl className="divide-y divide-surface-line border-y border-surface-line text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-500">Tuition</dt>
                  <dd className="font-bold text-brand-600 tabular-nums">
                    {course.tuitionDisplay}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-500">Application fee</dt>
                  <dd className="font-semibold text-ink-900 tabular-nums">
                    {course.applicationFee}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-500">Duration</dt>
                  <dd className="font-semibold text-ink-900">{course.durationDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-500">Intakes</dt>
                  <dd className="font-semibold text-ink-900 text-right">
                    {course.intakes.join(', ')}
                  </dd>
                </div>
              </dl>

              <InterestModal course={course} />

              <p className="text-[13px] leading-5 text-ink-500">
                Expression of interest only — not an application. Our Surulere desk follows up personally with entry and visa timelines.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
