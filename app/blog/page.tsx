import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { BlogExplorer } from '@/components/blog/BlogExplorer';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Guides, visa-file tips, study abroad comparisons, and travel stories from the Travukwik Lagos desk.',
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-surface-alt pt-28 pb-12 lg:pt-36 lg:pb-16">
        <Container>
          <div className="max-w-2xl space-y-4">
            <Eyebrow>The Travukwik Blog</Eyebrow>
            <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink-900">
              Guides, visa tips &amp; travel stories
            </h1>
            <p className="text-base sm:text-lg leading-7 text-ink-600">
              Practical articles prepared from real questions travellers and students ask our Surulere desk.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <BlogExplorer />
        </Container>
      </section>
    </>
  );
}
