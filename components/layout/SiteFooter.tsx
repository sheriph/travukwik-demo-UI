import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900 text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
          {/* Brand column */}
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
            >
              <BrandMark tone="light" />
            </Link>
            <p className="max-w-xs text-sm leading-6 text-ink-300 text-slate-300">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SITE_CONFIG.socials.map((social) => {
                const Icon = social.name === 'Facebook' ? Facebook : Instagram;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-800 text-white transition-colors hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact column */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
              Contact Us
            </h2>
            <ul className="space-y-3.5 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links column */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
              Quick Links
            </h2>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5 text-sm text-slate-200">
                {SITE_CONFIG.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 border-t border-ink-800 pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-slate-400">
          <p>© {year} Travukwik. All rights reserved.</p>
          <p>{SITE_CONFIG.shortCity} · Human travel desk</p>
        </div>
      </Container>
    </footer>
  );
}
