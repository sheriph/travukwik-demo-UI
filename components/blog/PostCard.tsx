import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import type { BlogPost } from '@/data/posts';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: BlogPost;
  featured?: boolean;
  className?: string;
}

export function PostCard({ post, featured = false, className }: PostCardProps) {
  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-surface-line bg-surface shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]',
        featured && 'lg:grid lg:grid-cols-12 lg:items-stretch',
        className
      )}
    >
      <Link
        href={`/blog/${post.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          'relative block aspect-[16/9] overflow-hidden bg-ink-900',
          featured && 'lg:col-span-7 lg:aspect-auto lg:min-h-[340px]'
        )}
      >
        {post.heroImage ? (
          <Image
            src={post.heroImage}
            alt={post.heroAlt ?? post.title}
            fill
            sizes={
              featured
                ? '(max-width: 1023px) 100vw, 58vw'
                : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
            }
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={cn(
              'absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-6 text-white transition-transform duration-500 group-hover:scale-105',
              post.accentGradient
            )}
          >
            <Compass className="h-7 w-7 text-white/75" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Travukwik Journal
              </p>
              <p className="mt-1 text-lg font-bold text-white/95 line-clamp-2">
                {post.category}
              </p>
            </div>
          </div>
        )}
      </Link>

      <div
        className={cn(
          'flex flex-1 flex-col p-6',
          featured && 'lg:col-span-5 lg:justify-center lg:p-8'
        )}
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-ink-500">
          <span className="font-semibold text-brand-600">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h3
          className={cn(
            'mt-3 font-bold tracking-[-0.01em] text-ink-900',
            featured ? 'text-2xl lg:text-3xl leading-tight' : 'text-xl leading-snug'
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="hover:text-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-[15px] leading-6 text-ink-600">
          {post.excerpt}
        </p>

        <div className="mt-5 pt-4 border-t border-surface-line">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-ink-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded"
          >
            <span>Read article</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
