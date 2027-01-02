import React from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { SHOWCASE_STATS } from '../../data/landingShowcaseData';
import { PUBLIC_TOPIC_NAV_PAGES } from '../../utils/seoMeta';

interface WelcomeIntroWindowProps {
  onContinue: () => void;
  onNavigate?: (path: string, hash?: string) => void;
}

export function WelcomeIntroWindow({ onContinue, onNavigate }: WelcomeIntroWindowProps) {
  const { isDark, toggleTheme } = useTheme();

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (
      !onNavigate ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Minimal corner theme toggle */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-end">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>
      </div>

      {/* Centered Handwritten Intro Stage — instant paint, zero animation lag */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="max-w-2xl w-full space-y-6">
          <h1
            className="font-bold text-slate-900 dark:text-white select-none px-4 pb-2"
            style={{
              fontFamily: "'Dancing Script', 'Caveat', cursive",
              fontSize: 'clamp(4.25rem, 11vw, 7.5rem)',
              lineHeight: 1.12,
              fontWeight: 700,
            }}
          >
            Kaushal <span className="text-blue-600 dark:text-blue-400">Setu</span>
          </h1>

          <div className="space-y-3">
            <p
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Turn practical student skills into verified career pathways
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              Assess applied competencies, explore INR-benchmarked projects, and plan micro-ventures inside a secure, school-isolated workspace.
            </p>
          </div>

          <div className="pt-3 flex flex-col items-center gap-5">
            <button
              type="button"
              onClick={onContinue}
              autoFocus
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono tabular-nums">{SHOWCASE_STATS.totalSkills}</span> curated skills
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{SHOWCASE_STATS.totalOpportunities}</span> INR pathways
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{SHOWCASE_STATS.totalDomains}</span> skill tracks
            </p>
          </div>
        </div>
      </main>

      {/* Quiet crawlable footer links for direct discovery and Google sitelinks */}
      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-6 pt-2">
        <nav
          aria-label="Explore Kaushal Setu"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
        >
          {PUBLIC_TOPIC_NAV_PAGES.map((item) => (
            <a
              key={item.slug}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.path)}
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap transition-colors"
            >
              {item.navLabel}
            </a>
          ))}
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700 hidden sm:inline">
            |
          </span>
          <a
            href="/login"
            onClick={(e) => handleLinkClick(e, '/login')}
            className="font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
          >
            Sign In
          </a>
        </nav>
      </footer>
    </div>
  );
}
