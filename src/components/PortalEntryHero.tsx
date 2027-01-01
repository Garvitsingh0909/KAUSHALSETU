import React, { useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { LandingHeader } from './landing/LandingHeader';
import { AuthPortalCard, type AuthAction, type RoleTab } from './landing/AuthPortalCard';
import { SkillMatcherDemo } from './landing/SkillMatcherDemo';
import { LandingSections } from './landing/LandingSections';
import { LandingFooter } from './landing/LandingFooter';
import { SHOWCASE_STATS } from '../data/landingShowcaseData';

export function PortalEntryHero() {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [roleTab, setRoleTab] = useState<RoleTab>('student');
  const [authAction, setAuthAction] = useState<AuthAction>('signin');

  const focusPortal = (nextRole?: RoleTab, nextAction?: AuthAction) => {
    if (nextRole) setRoleTab(nextRole);
    if (nextAction) setAuthAction(nextAction);
    const portalEl = document.getElementById('portal-login');
    if (portalEl) {
      portalEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 320);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors selection:bg-blue-600 selection:text-white"
    >
      <LandingHeader onSignInClick={() => focusPortal('student', 'signin')} />

      <main className="flex-1">
        {/* HERO SPLIT: Editorial Proposition + Isolated Auth Portal Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <div className="space-y-6 my-auto">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  Student Skills &amp; Career Pathways
                </p>

                <h1
                  className="font-bold tracking-tight text-slate-900 dark:text-white font-display leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                    textWrap: 'balance',
                  }}
                >
                  Turn practical student skills into verified career pathways
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[58ch]">
                  Assess applied competencies, explore{' '}
                  <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-white">
                    {SHOWCASE_STATS.totalOpportunities}
                  </span>{' '}
                  real INR-benchmarked opportunities, and plan micro-ventures inside a secure, school-isolated workspace.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('demo')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Try Live Matcher Demo</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('schools')}
                    className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap py-2"
                  >
                    For Schools &amp; Principals
                  </button>
                </div>
              </div>

              {/* Clean Key Facts Strip */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-slate-200 dark:border-slate-800">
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
              </div>
            </div>

            <div className="lg:col-span-5">
              <AuthPortalCard
                roleTab={roleTab}
                authAction={authAction}
                onRoleTabChange={setRoleTab}
                onAuthActionChange={setAuthAction}
                firstInputRef={firstInputRef}
              />
            </div>
          </div>
        </section>

        {/* INTERACTIVE MINI DEMO */}
        <SkillMatcherDemo onSaveMatches={() => focusPortal('student', 'register')} />

        {/* FIVE EDITORIAL SECTIONS */}
        <LandingSections
          onOpenStudentRegister={() => focusPortal('student', 'register')}
          onOpenStaffLogin={() => focusPortal('staff', 'signin')}
        />
      </main>

      <LandingFooter onSignInClick={() => focusPortal('student', 'signin')} />
    </div>
  );
}
