import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, GraduationCap, Mail } from 'lucide-react';
import schoolWorkshopImg from '../../assets/images/school_skills_workshop_1798821326223.jpg';
import studentOutcomeImg from '../../assets/images/student_outcome_showcase_1798821324162.jpg';
import {
  HOW_IT_WORKS_STEPS,
  LANDING_FAQS,
  OUTCOME_METRICS,
  PLATFORM_TOOLS,
  SKILL_TRACKS,
} from '../../data/landingShowcaseData';
import type { SkillCategory } from '../../data/skills';
import { SCHOOL_CONTACT } from '../../utils/schoolSecurity';
import { cn } from '../../lib/utils';

export function HowItWorksTabView({ onStartDemo }: { onStartDemo: () => void }) {
  return (
    <div className="max-w-5xl mx-auto w-full space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          Three clear steps from curiosity to verified work
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Move through diagnostic onboarding, live pathway matching, and printable portfolio deliverables at your own pace.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-slate-300 dark:bg-slate-700"
        />
        {HOW_IT_WORKS_STEPS.map((step) => (
          <article
            key={step.number}
            className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center relative z-10 tabular-nums">
                {step.number.replace('.', '')}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
              {step.detail}
            </p>
          </article>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
          {OUTCOME_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onStartDemo}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Try the Live Demo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function TracksTabView({ onOpenJoin }: { onOpenJoin: () => void }) {
  const [activeTrack, setActiveTrack] = useState<SkillCategory>('Technical');
  const [outcomeImgFailed, setOutcomeImgFailed] = useState(false);

  const selectedTrack = SKILL_TRACKS.find((t) => t.id === activeTrack) || SKILL_TRACKS[0];

  return (
    <div className="max-w-6xl mx-auto w-full space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {PLATFORM_TOOLS.map((tool) => (
          <article
            key={tool.id}
            className={cn(
              'p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4',
              tool.span
            )}
          >
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                {tool.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
                {tool.description}
              </p>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
              {tool.meta}
            </p>
          </article>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
              5 Practical Skill Tracks
            </h3>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto max-w-full">
              {SKILL_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrack(track.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0',
                    activeTrack === track.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  {track.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                {selectedTrack.headline}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedTrack.description}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                CBSE &amp; NEP alignment: {selectedTrack.cbseContext}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Tools &amp; Methods
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedTrack.tools.join(' · ')}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Sample Outputs
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedTrack.sampleProjects.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenJoin}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  <span>Join your school to unlock all 74 skills</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                {outcomeImgFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-2">
                    <BookOpen className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Applied Student Portfolios
                    </span>
                  </div>
                ) : (
                  <img
                    src={studentOutcomeImg}
                    alt="Sunlit student desk with wireframes, sketchbooks, graph paper, and a multimeter"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setOutcomeImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SchoolsTabView({ onOpenStaffLogin }: { onOpenStaffLogin: () => void }) {
  const [schoolImgFailed, setSchoolImgFailed] = useState(false);

  return (
    <div className="max-w-6xl mx-auto w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              For Principals &amp; Teachers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display leading-tight">
              Built for real classrooms, isolated per campus
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every school runs in its own private workspace. Principals control enrollment, invite teachers, register full classes in bulk, and export printable reports without collecting student emails.
            </p>
          </div>

          <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 text-sm">
            <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-semibold text-slate-900 dark:text-white">Unique Student IDs</dt>
              <dd className="text-xs font-mono text-slate-600 dark:text-slate-300">
                SCHOOL-NAME-ROLLNO-XX
              </dd>
            </div>
            <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-semibold text-slate-900 dark:text-white">Bulk Registration</dt>
              <dd className="text-xs text-slate-600 dark:text-slate-300">
                Onboard full sections with generated PINs
              </dd>
            </div>
            <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-semibold text-slate-900 dark:text-white">Live Code Lookup</dt>
              <dd className="text-xs text-slate-600 dark:text-slate-300">
                Verifies school name, city, and open status
              </dd>
            </div>
            <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-semibold text-slate-900 dark:text-white">A4 Printable Reports</dt>
              <dd className="text-xs text-slate-600 dark:text-slate-300">
                Skill certificates ready for PTMs and portfolios
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenStaffLogin}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>Staff &amp; Principal Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`mailto:${SCHOOL_CONTACT.email}?subject=School%20Onboarding%20Inquiry`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Request School Setup</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[280px] bg-slate-100 dark:bg-slate-950 overflow-hidden">
          {schoolImgFailed ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center gap-3">
              <GraduationCap className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              <p className="text-base font-semibold text-slate-900 dark:text-white font-display">
                Collaborative School Skill Labs
              </p>
            </div>
          ) : (
            <img
              src={schoolWorkshopImg}
              alt="Indian high school students and teacher collaborating on laptops and electronics prototypes in a sunlit lab"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setSchoolImgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function FaqTabView({ onOpenStudentRegister }: { onOpenStudentRegister: () => void }) {
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQS[0].id);

  return (
    <div className="max-w-3xl mx-auto w-full space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 sm:px-8 divide-y divide-slate-200 dark:divide-slate-800">
        {LANDING_FAQS.map((item) => {
          const isOpen = openFaqId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150',
                    isOpen && 'rotate-180 text-blue-600 dark:text-blue-400'
                  )}
                />
              </button>
              {isOpen && (
                <p className="pb-5 pr-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="space-y-0.5">
          <div className="text-sm font-bold text-slate-900 dark:text-white font-display">
            Ready to join your school?
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Onboarding &amp; support:{' '}
            <a
              href={`mailto:${SCHOOL_CONTACT.email}`}
              className="text-slate-700 dark:text-slate-200 underline underline-offset-2"
            >
              {SCHOOL_CONTACT.email}
            </a>
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenStudentRegister}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Join with School Code</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
