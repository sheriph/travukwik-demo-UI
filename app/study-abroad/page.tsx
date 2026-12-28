import type { Metadata } from 'next';
import { DEMO_STUDY_STATS } from '@/data/study';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { StudyFinder } from '@/components/study/StudyFinder';

export const metadata: Metadata = {
  title: 'Study Abroad Course Finder',
  description:
    'Search international undergraduate, postgraduate, and doctoral programmes by destination, study level, and tuition budget.',
};

export default function StudyAbroadPage() {
  return (
    <>
      <section className="bg-surface-alt pt-28 pb-12 lg:pt-36 lg:pb-16">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <Eyebrow>Course Finder</Eyebrow>
              <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink-900">
                Find your course, then let our desk help
              </h1>
              <p className="text-base sm:text-lg leading-7 text-ink-600">
                Compare degree options across global partner universities. Shortlist a programme and our Lagos admissions desk will walk you through next steps.
              </p>
            </div>

            <div className="rounded-2xl border border-surface-line bg-surface p-5 shadow-[var(--shadow-card)] lg:min-w-[340px]">
              <dl className="grid grid-cols-3 gap-4">
                <div>
                  <dt className="text-[12px] font-medium text-ink-500">Programmes</dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-brand-600 tabular-nums">
                    {DEMO_STUDY_STATS.programmes.toLocaleString('en-US')}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-ink-500">Destinations</dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-ink-900 tabular-nums">
                    {DEMO_STUDY_STATS.destinations}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-ink-500">Universities</dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-ink-900 tabular-nums">
                    {DEMO_STUDY_STATS.universities.toLocaleString('en-US')}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 border-t border-surface-line pt-2.5 text-[12px] text-ink-500">
                Demo catalogue figures shown for preview.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <StudyFinder />
        </Container>
      </section>
    </>
  );
}
