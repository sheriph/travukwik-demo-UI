'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { cn } from '@/lib/utils';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const menuOpen = menuOpenForPath === pathname;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpenForPath(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const solid = !isHome || scrolled;

  const handleClose = () => {
    setMenuOpenForPath(null);
    triggerRef.current?.focus();
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-40 h-[72px] lg:h-[80px] transition-colors duration-200',
          solid
            ? 'bg-surface/95 backdrop-blur-md border-b border-surface-line shadow-sm text-ink-900'
            : 'bg-transparent text-white'
        )}
      >
        <Container className="flex h-full items-center justify-between gap-6 lg:gap-8">
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 shrink-0"
            aria-label="Travukwik home"
          >
            <BrandMark tone={solid ? 'dark' : 'light'} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {SITE_CONFIG.nav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 rounded',
                    solid
                      ? active
                        ? 'text-brand-600'
                        : 'text-ink-700 hover:text-brand-600'
                      : active
                        ? 'text-white'
                        : 'text-white/85 hover:text-white'
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 bottom-0 h-0.5 rounded-full',
                        solid ? 'bg-brand-500' : 'bg-white'
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className={cn(
                'hidden xl:inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 rounded',
                solid
                  ? 'text-ink-600 hover:text-brand-600'
                  : 'text-white/85 hover:text-white'
              )}
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpenForPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={cn(
              'lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2',
              solid
                ? 'text-ink-900 hover:bg-surface-alt'
                : 'text-white hover:bg-white/15'
            )}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </Container>
      </header>

      {/* Mobile slide-in navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={handleClose}
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-xs"
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col bg-surface px-6 py-5 text-ink-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-surface-line pb-4">
              <BrandMark tone="dark" />
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-700 hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile primary navigation" className="mt-6 flex flex-1 flex-col gap-1">
              {SITE_CONFIG.nav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpenForPath(null)}
                    className={cn(
                      'flex min-h-[48px] items-center rounded-xl px-4 text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                      active
                        ? 'bg-brand-50 text-brand-600'
                        : 'text-ink-800 hover:bg-surface-alt'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/about"
                onClick={() => setMenuOpenForPath(null)}
                className={cn(
                  'flex min-h-[48px] items-center rounded-xl px-4 text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                  isActivePath(pathname, '/about')
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-ink-800 hover:bg-surface-alt'
                )}
              >
                About Us
              </Link>
            </nav>

            <div className="border-t border-surface-line pt-5 space-y-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 text-base font-medium text-ink-700 tabular-nums"
              >
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/contact"
                onClick={() => setMenuOpenForPath(null)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand-500 px-6 text-base font-semibold text-white hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
