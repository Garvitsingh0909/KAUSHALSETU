import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { SCHOOL_CONTACT } from '../../utils/schoolSecurity';

interface LandingFooterProps {
  onSignInClick: () => void;
}

export function LandingFooter({ onSignInClick }: LandingFooterProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <a
              href="#top"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-display whitespace-nowrap"
            >
              Kaushal Setu
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Practical student skills, verified pathways, and school-isolated readiness workspaces.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            <a href="#demo" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
              Demo
            </a>
            <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
              How It Works
            </a>
            <a href="#tracks" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
              Tracks
            </a>
            <a href="#schools" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
              Schools
            </a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
              FAQ
            </a>
            <button
              type="button"
              onClick={onSignInClick}
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer whitespace-nowrap"
            >
              Portal Login
            </button>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2027 Kaushal Setu</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${SCHOOL_CONTACT.email}`}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {SCHOOL_CONTACT.email}
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
