'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  BLOG_POSTS,
  POST_CATEGORIES,
  type PostCategory,
} from '@/data/posts';
import { paginateItems } from '@/lib/travukwik';
import { cn } from '@/lib/utils';
import { PostCard } from './PostCard';

const PAGE_SIZE = 6;

export function BlogExplorer() {
  const [category, setCategory] = useState<'All' | PostCategory>('All');
  const [page, setPage] = useState(1);

  const featured = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  const filtered = useMemo(() => {
    const base =
      category === 'All'
        ? BLOG_POSTS.filter((p) => p.slug !== featured.slug)
        : BLOG_POSTS.filter((p) => p.category === category);
    return base;
  }, [category, featured.slug]);

  const paginated = useMemo(
    () => paginateItems(filtered, page, PAGE_SIZE),
    [filtered, page]
  );

  return (
    <div className="space-y-12">
      {category === 'All' && <PostCard post={featured} featured />}

      <div className="space-y-8">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2 border-b border-surface-line pb-5"
        >
          {POST_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setPage(1);
                }}
                aria-pressed={active}
                className={cn(
                  'min-h-[44px] rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                  active
                    ? 'bg-brand-500 text-white'
                    : 'border border-surface-line bg-surface text-ink-700 hover:border-brand-500/50 hover:text-brand-600'
                )}
              >
                {item}
              </button>
            );
          })}
        </div>

        {paginated.items.length === 0 ? (
          <div className="rounded-3xl border border-surface-line bg-surface-alt px-6 py-14 text-center">
            <p className="text-lg font-bold text-ink-900">
              No articles in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Show all articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.items.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {paginated.totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="flex items-center justify-center gap-2 pt-2"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={paginated.currentPage <= 1}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-surface-line bg-surface px-4 text-sm font-semibold text-ink-800 hover:bg-surface-alt disabled:opacity-40"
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
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-surface-line bg-surface px-4 text-sm font-semibold text-ink-800 hover:bg-surface-alt disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
