import React, { useEffect } from 'react';
import { ArrowDown, ArrowLeft, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { SHOWCASE_STATS } from '../../data/landingShowcaseData';
import { SCHOOL_CONTACT } from '../../utils/schoolSecurity';
import { PUBLIC_TOPIC_NAV_PAGES, PUBLIC_TOPIC_PAGES } from '../../utils/seoMeta';
import { AuthPortalCard, type AuthAction, type RoleTab } from './AuthPortalCard';
import { SkillMatcherDemo } from './SkillMatcherDemo';
import {
  FaqTabView,
  HowItWorksTabView,
  SchoolsTabView,
  TracksTabView,
} from './LandingTabViews';

interface FullDetailsWindowProps {
  onBackToIntro: () => void;
  onNavigate?: (path: string, hash?: string) => void;
  roleTab: RoleTab;
  authAction: AuthAction;
  onRoleTabChange: (role: RoleTab) => void;
  onAuthActionChange: (action: AuthAction) => void;
  firstInputRef: React.RefObject<HTMLInputElement | null>;
  initialSection?: string | null;
}

export function FullDetailsWindow({
  onBackToIntro,
  onNavigate,
  roleTab,
  authAction,
  onRoleTabChange,
  onAuthActionChange,
  firstInputRef,
  initialSection,
}: FullDetailsWindowProps) {
  const { isDark, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const focusPortal = (nextRole?: RoleTab, nextAction?: AuthAction) => {
    if (nextRole) onRoleTabChange(nextRole);
    if (nextAction) onAuthActionChange(nextAction);
    document.getElementById('portal-login')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 250);
  };

  useEffect(() => {
    if (!initialSection) return;
    const targetId = initialSection === 'login' ? 'portal-login' : initialSection;
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialSection]);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Clean 3-Zone Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBackToIntro}
            title="Back to welcome screen"
            className="text-xl font-bold text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            style={{ fontFamily: "'Dancing Script', 'Caveat', cursive" }}
          >
            Kaushal <span className="text-blue-600 dark:text-blue-400">Setu</span>
          </button>

          <nav
            aria-label="Platform pages navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {PUBLIC_TOPIC_NAV_PAGES.map((item) => (
              <a
                key={item.slug}
                href={item.path}
                onClick={(event) => {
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
                  onNavigate(item.path);
                }}
                className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 decoration-blue-600 whitespace-nowrap shrink-0"
              >
                {item.navLabel}
              </a>
            ))}
          </nav>

          <a
            href="/login"
            onClick={(event) => {
              if (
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
              focusPortal('student', 'signin');
            }}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Sign In
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* OPENING OF WINDOW 2: Overview on the left, Sign In right next to it */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pt-12 sm:pb-20">
          <div className="mb-6">
            <button
              type="button"
              onClick={onBackToIntro}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Welcome</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <div className="space-y-5 my-auto">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  Platform Overview
                </p>
                <h1
                  className="font-bold tracking-tight text-slate-900 dark:text-white font-display leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                    textWrap: 'balance',
                  }}
                >
                  Everything students and schools need to turn skills into real outcomes
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[58ch]">
                  Sign in directly on the right to enter your dashboard, or scroll below to test the live skill-to-opportunity matcher and explore every detail.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('demo')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span>Try Live Matcher Demo</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('schools')}
                    className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap py-2"
                  >
                    For Schools &amp; Principals
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {SHOWCASE_STATS.totalSkills}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Curated Skills
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {SHOWCASE_STATS.totalOpportunities}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    INR Pathways
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {SHOWCASE_STATS.totalDomains}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Skill Tracks
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    100%
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    School Isolated
                  </div>
                </div>
              </div>
            </div>

            {/* Sign In Card directly beside opening of Window 2 */}
            <div className="lg:col-span-5">
              <AuthPortalCard
                roleTab={roleTab}
                authAction={authAction}
                onRoleTabChange={onRoleTabChange}
                onAuthActionChange={onAuthActionChange}
                firstInputRef={firstInputRef}
              />
            </div>
          </div>
        </section>

        {/* Interactive Demo Section */}
        <section
          id="demo"
          className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-16 sm:py-24 px-4 sm:px-6"
        >
          <SkillMatcherDemo onSaveMatches={() => focusPortal('student', 'register')} />
        </section>

        {/* 01. How It Works */}
        <section
          id="how-it-works"
          className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-16 sm:py-24 px-4 sm:px-6"
        >
          <HowItWorksTabView onStartDemo={() => scrollToSection('demo')} />
        </section>

        {/* 02. Platform Tools & Skill Tracks */}
        <section
          id="tracks"
          className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-6xl mx-auto mb-10 space-y-2">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Platform Tools &amp; Skill Tracks
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              Built around applied practice and real-world deliverables
            </h2>
          </div>
          <TracksTabView onOpenJoin={() => focusPortal('student', 'register')} />
        </section>

        {/* 03. For Schools, Principals & Teachers */}
        <section
          id="schools"
          className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-16 sm:py-24 px-4 sm:px-6"
        >
          <SchoolsTabView onOpenStaffLogin={() => focusPortal('staff', 'signin')} />
        </section>

        {/* 04. FAQ & School Onboarding */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-2">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              FAQ &amp; School Onboarding
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              Common questions before your school joins
            </h2>
          </div>
          <FaqTabView onOpenStudentRegister={() => focusPortal('student', 'register')} />
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-5 text-xs text-slate-500 dark:text-slate-400">
          <nav aria-label="Dedicated topic guides" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {PUBLIC_TOPIC_PAGES.map((item) => (
              <a
                key={item.slug}
                href={item.path}
                onClick={(event) => {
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
                  onNavigate(item.path);
                }}
                className="hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
              >
                {item.navLabel}
              </a>
            ))}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <button
                type="button"
                onClick={onBackToIntro}
                className="text-lg font-bold text-slate-900 dark:text-white cursor-pointer"
                style={{ fontFamily: "'Dancing Script', 'Caveat', cursive" }}
              >
                Kaushal <span className="text-blue-600 dark:text-blue-400">Setu</span>
              </button>
              <span aria-hidden="true">·</span>
              <span>© 2027</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${SCHOOL_CONTACT.email}`}
                className="hover:text-slate-900 dark:hover:text-white"
              >
                {SCHOOL_CONTACT.email}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onBackToIntro}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
              >
                Welcome Screen
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium cursor-pointer whitespace-nowrap"
              >
                {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
