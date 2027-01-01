import React from 'react';

interface LandingHeaderProps {
  onSignInClick: () => void;
}

const NAV_LINKS = [
  { href: '#demo', label: 'Demo' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#tracks', label: 'Tracks' },
  { href: '#schools', label: 'Schools' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function LandingHeader({ onSignInClick }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-display whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Kaushal Setu
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 decoration-blue-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onSignInClick}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
        >
          Sign In
        </button>
      </div>
    </header>
  );
}
