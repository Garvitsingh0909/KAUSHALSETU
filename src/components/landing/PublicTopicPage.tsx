import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { SCHOOL_CONTACT } from '../../utils/schoolSecurity';
import { PUBLIC_TOPIC_NAV_PAGES, type PublicTopicPageMeta } from '../../utils/seoMeta';
import { cn } from '../../lib/utils';
import { AuthPortalCard, type AuthAction, type RoleTab } from './AuthPortalCard';
import { SkillMatcherDemo } from './SkillMatcherDemo';
import {
  FaqTabView,
  HowItWorksTabView,
  SchoolsTabView,
  TracksTabView,
} from './LandingTabViews';

interface PublicTopicPageProps {
  page: PublicTopicPageMeta;
  onNavigate: (path: string, hash?: string) => void;
  roleTab?: RoleTab;
  authAction?: AuthAction;
  onRoleTabChange?: (role: RoleTab) => void;
  onAuthActionChange?: (action: AuthAction) => void;
  firstInputRef?: React.RefObject<HTMLInputElement | null>;
}

const SCHOOL_ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Request campus workspace',
    detail: 'Share your school name and city so your private campus space and Join Code are issued.',
  },
  {
    step: '02',
    title: 'Invite teachers & sections',
    detail: 'Principals distribute Teacher Invite Codes or onboard entire classes in bulk with generated PINs.',
  },
  {
    step: '03',
    title: 'Track applied progress',
    detail: 'Students log in using SCHOOL-NAME-ROLLNO-XX IDs and export printable A4 reports for PTMs.',
  },
] as const;

export function PublicTopicPage({
  page,
  onNavigate,
  roleTab,
  authAction,
  onRoleTabChange,
  onAuthActionChange,
  firstInputRef,
}: PublicTopicPageProps) {
  const { isDark, toggleTheme } = useTheme();
  const [localRole, setLocalRole] = useState<RoleTab>('student');
  const [localAction, setLocalAction] = useState<AuthAction>('signin');
  const localInputRef = useRef<HTMLInputElement>(null);

  const effectiveRole = roleTab ?? localRole;
  const effectiveAction = authAction ?? localAction;
  const handleRoleChange = onRoleTabChange ?? setLocalRole;
  const handleActionChange = onAuthActionChange ?? setLocalAction;
  const inputRef = firstInputRef ?? localInputRef;

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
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
    onNavigate(path, hash);
  };

  const otherPages = PUBLIC_TOPIC_NAV_PAGES.filter((item) => item.slug !== page.slug).slice(0, 3);
  const isLoginPage = page.slug === 'login';

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Clean 3-Zone Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            title="Kaushal Setu Home"
            className="text-xl font-bold text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            style={{ fontFamily: "'Dancing Script', 'Caveat', cursive" }}
          >
            Kaushal <span className="text-blue-600 dark:text-blue-400">Setu</span>
          </a>

          <nav
            aria-label="Topic pages navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {PUBLIC_TOPIC_NAV_PAGES.map((item) => {
              const isActive = item.slug === page.slug;
              return (
                <a
                  key={item.slug}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={cn(
                    'whitespace-nowrap shrink-0 underline-offset-4 decoration-blue-600',
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 font-semibold underline'
                      : 'hover:text-slate-900 dark:hover:text-white hover:underline'
                  )}
                >
                  {item.navLabel}
                </a>
              );
            })}
          </nav>

          {isLoginPage ? (
            <a
              href="/#details"
              onClick={(e) => handleLinkClick(e, '/', 'details')}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Overview
            </a>
          ) : (
            <a
              href="/login"
              onClick={(e) => handleLinkClick(e, '/login')}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Sign In
            </a>
          )}
        </div>
      </header>

      <main className="flex-1">
        {isLoginPage ? (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-24">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <a
                href="/#details"
                onClick={(e) => handleLinkClick(e, '/', 'details')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </a>

              <nav
                aria-label="Mobile topic pages"
                className="flex md:hidden items-center gap-4 overflow-x-auto max-w-full pb-1 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {PUBLIC_TOPIC_NAV_PAGES.map((item) => (
                  <a
                    key={item.slug}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white"
                  >
                    {item.navLabel}
                  </a>
                ))}
              </nav>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-6 space-y-6 pt-2">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {page.eyebrow}
                  </p>
                  <h1
                    className="font-bold tracking-tight text-slate-900 dark:text-white font-display leading-[1.08]"
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 3.1rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {page.h1}
                  </h1>
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[54ch]">
                    {page.lead}
                  </p>
                </div>

                <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 text-sm">
                  <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <dt className="font-semibold text-slate-900 dark:text-white">Students</dt>
                    <dd className="text-xs text-slate-600 dark:text-slate-300">
                      Use your Student ID and 6-digit PIN, or join with your school code
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <dt className="font-semibold text-slate-900 dark:text-white">Teachers &amp; Principals</dt>
                    <dd className="text-xs text-slate-600 dark:text-slate-300">
                      Sign in with your school email or redeem a Teacher Invite Code
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-2">
                    <dt className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>Campus-isolated access</span>
                    </dt>
                    <dd className="text-xs text-slate-600 dark:text-slate-300">
                      Zero student emails required
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Need help with a school workspace? Contact{' '}
                  <a
                    href={`mailto:${SCHOOL_CONTACT.email}`}
                    className="text-slate-700 dark:text-slate-200 underline underline-offset-2"
                  >
                    {SCHOOL_CONTACT.email}
                  </a>
                </p>
              </div>

              <div className="lg:col-span-6">
                <AuthPortalCard
                  roleTab={effectiveRole}
                  authAction={effectiveAction}
                  onRoleTabChange={handleRoleChange}
                  onAuthActionChange={handleActionChange}
                  firstInputRef={inputRef}
                />
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* Route-Specific Semantic Hero */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-12 sm:pb-14">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <a
                  href="/#details"
                  onClick={(e) => handleLinkClick(e, '/', 'details')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Overview</span>
                </a>

                <nav
                  aria-label="Mobile topic pages"
                  className="flex md:hidden items-center gap-4 overflow-x-auto max-w-full pb-1 text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  {PUBLIC_TOPIC_NAV_PAGES.map((item) => (
                    <a
                      key={item.slug}
                      href={item.path}
                      aria-current={item.slug === page.slug ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className={cn(
                        'whitespace-nowrap shrink-0',
                        item.slug === page.slug
                          ? 'text-blue-600 dark:text-blue-400 font-semibold'
                          : 'hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      {item.navLabel}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="max-w-3xl space-y-4">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {page.eyebrow}
                </p>
                <h1
                  className="font-bold tracking-tight text-slate-900 dark:text-white font-display leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  {page.h1}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[62ch]">
                  {page.lead}
                </p>
              </div>
            </section>

            {/* Dedicated Route Content */}
            {page.slug === 'career-pathways' && (
              <>
                <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-14 sm:py-20 px-4 sm:px-6">
                  <SkillMatcherDemo onSaveMatches={() => onNavigate('/login')} />
                </section>
                <section className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-14 sm:py-20 px-4 sm:px-6">
                  <HowItWorksTabView
                    onStartDemo={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  />
                </section>
              </>
            )}

            {page.slug === 'skill-assessments' && (
              <>
                <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-14 sm:py-20 px-4 sm:px-6">
                  <TracksTabView onOpenJoin={() => onNavigate('/login')} />
                </section>
                <section className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-14 sm:py-20 px-4 sm:px-6">
                  <HowItWorksTabView onStartDemo={() => onNavigate('/career-pathways')} />
                </section>
              </>
            )}

            {page.slug === 'for-schools' && (
              <>
                <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-14 sm:py-20 px-4 sm:px-6">
                  <SchoolsTabView onOpenStaffLogin={() => onNavigate('/login')} />
                </section>
                <section className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-14 sm:py-20 px-4 sm:px-6">
                  <div className="max-w-6xl mx-auto space-y-6">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                      How school onboarding works
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {SCHOOL_ONBOARDING_STEPS.map((item) => (
                        <article
                          key={item.step}
                          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
                        >
                          <span className="inline-flex w-9 h-9 rounded-full bg-blue-600 text-white font-mono text-xs font-bold items-center justify-center tabular-nums">
                            {item.step}
                          </span>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">
                            {item.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {page.slug === 'faq' && (
              <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-14 sm:py-20 px-4 sm:px-6">
                <FaqTabView onOpenStudentRegister={() => onNavigate('/login')} />
              </section>
            )}
          </>
        )}

        {/* Explore Other Topic Pages (Internal SEO Links) */}
        <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 py-14 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                Explore more on Kaushal Setu
              </h2>
              {!isLoginPage && (
                <a
                  href="/login"
                  onClick={(e) => handleLinkClick(e, '/login')}
                  className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                >
                  Open Sign In Portal
                </a>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherPages.map((item) => (
                <a
                  key={item.slug}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-blue-500/60 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {item.navLabel}
                    </div>
                    <div className="text-base font-bold text-slate-900 dark:text-white font-display leading-snug">
                      {item.h1}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    <span>Read page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
            >
              Home
            </a>
            {PUBLIC_TOPIC_NAV_PAGES.map((item) => (
              <a
                key={item.slug}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={cn(
                  'whitespace-nowrap',
                  item.slug === page.slug
                    ? 'text-slate-900 dark:text-white font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {item.navLabel}
              </a>
            ))}
            <a
              href="/login"
              onClick={(e) => handleLinkClick(e, '/login')}
              className={cn(
                'whitespace-nowrap',
                isLoginPage
                  ? 'text-slate-900 dark:text-white font-semibold'
                  : 'hover:text-slate-900 dark:hover:text-white'
              )}
            >
              Sign In
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="text-lg font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: "'Dancing Script', 'Caveat', cursive" }}
              >
                Kaushal <span className="text-blue-600 dark:text-blue-400">Setu</span>
              </a>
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

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
