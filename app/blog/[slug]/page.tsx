import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, ChevronRight, Compass, Share2, Bookmark } from 'lucide-react';
import { BLOG_POSTS, getPostBySlug, getRelatedPosts } from '@/data/posts';
import { cn } from '@/lib/utils';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Typography';
import { PostCard } from '@/components/blog/PostCard';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Article not found' };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.slug, 3);

  return (
    <article className="bg-surface pt-28 pb-20 lg:pt-36 lg:pb-24">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-ink-500"
        >
          <Link href="/" className="hover:text-brand-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/blog" className="hover:text-brand-600 transition-colors">
            Blog
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-ink-900">{post.category}</span>
        </nav>

        <header className="mx-auto max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Eyebrow>{post.category}</Eyebrow>
            <span aria-hidden="true" className="text-ink-500">·</span>
            <span className="text-[13px] font-medium text-ink-500">{post.date}</span>
            <span aria-hidden="true" className="text-ink-500">·</span>
            <span className="text-[13px] font-medium text-ink-500">{post.readTime}</span>
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink-900">
            {post.title}
          </h1>

          <p className="text-lg leading-7 text-ink-600">{post.excerpt}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-surface-line py-4 text-sm text-ink-600">
            <p className="font-medium text-ink-800">Travukwik Editorial Desk · Lagos</p>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface-line text-ink-500"
                title="Share"
              >
                <Share2 className="h-4 w-4" />
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface-line text-ink-500"
                title="Save"
              >
                <Bookmark className="h-4 w-4" />
              </span>
            </div>
          </div>
        </header>

        {/* Hero visual */}
        <div className="mx-auto mt-8 max-w-4xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-surface-line bg-ink-900">
            {post.heroImage ? (
              <Image
                src={post.heroImage}
                alt={post.heroAlt ?? post.title}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 896px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            ) : (
              <div
                className={cn(
                  'absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-8 text-white',
                  post.accentGradient
                )}
              >
                <Compass className="h-10 w-10 text-white/75" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                    Travukwik Guide
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-bold text-white max-w-xl">
                    {post.category}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Prose content */}
        <div className="mx-auto mt-10 max-w-3xl space-y-8">
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <section
              aria-labelledby="key-takeaways"
              className="rounded-2xl border border-brand-100 bg-brand-50 p-6 space-y-3"
            >
              <h2
                id="key-takeaways"
                className="text-sm font-bold uppercase tracking-[0.16em] text-brand-600"
              >
                Key takeaways
              </h2>
              <ul className="space-y-2.5 text-[15px] leading-6 text-ink-800">
                {post.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="text-2xl font-bold tracking-[-0.015em] text-ink-900 pt-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base leading-7 text-ink-700">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pl-1">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-base leading-7 text-ink-700">
                      <Check className="mt-1.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {idx === 0 && (
                <blockquote className="my-6 rounded-2xl border border-surface-line bg-surface-alt p-6 text-xl font-bold leading-snug text-ink-900">
                  “{post.pullQuote}”
                </blockquote>
              )}
            </section>
          ))}

          <div className="border-t border-surface-line pt-6">
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-600 hover:text-ink-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>
        </div>

        {/* Related posts */}
        <section className="mt-20 border-t border-surface-line pt-14">
          <h2 className="text-2xl font-bold tracking-[-0.015em] text-ink-900">
            Related guides
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      </Container>
    </article>
  );
}
