import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, GraduationCap, BookOpen } from 'lucide-react';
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

interface LandingSectionsProps {
  onOpenStudentRegister: () => void;
  onOpenStaffLogin: () => void;
}

export function LandingSections({
  onOpenStudentRegister,
  onOpenStaffLogin,
}: LandingSectionsProps) {
  const [activeTrack, setActiveTrack] = useState<SkillCategory>('Technical');
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQS[0].id);
  const [schoolImgFailed, setSchoolImgFailed] = useState(false);
  const [outcomeImgFailed, setOutcomeImgFailed] = useState(false);

  const selectedTrack = SKILL_TRACKS.find((t) => t.id === activeTrack) || SKILL_TRACKS[0];

  return (
    <>
      {/* 01. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl space-y-2.5 mb-12">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              How It Works
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
              style={{ textWrap: 'balance' }}
            >
              Three clear steps from curiosity to verified work
            </h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Built so students spend time practicing useful skills and comparing realistic projects rather than guessing career labels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="pt-6 border-t border-slate-300 dark:border-slate-700 space-y-3"
              >
                <span className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02. PLATFORM TOOLS & SKILL TRACKS */}
      <section
        id="tracks"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-16">
          {/* Asymmetric Bento: Core Modules */}
          <div>
            <div className="max-w-2xl space-y-2.5 mb-10">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Platform Tools
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
                style={{ textWrap: 'balance' }}
              >
                One calm workspace for assessments, projects, and planning
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {PLATFORM_TOOLS.map((tool) => (
                <article
                  key={tool.id}
                  className={cn(
                    'p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 flex flex-col justify-between gap-5',
                    tool.span
                  )}
                >
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
                      {tool.description}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                    {tool.meta}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive 5 Skill Tracks Explorer */}
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-display">
                  Explore the 5 skill tracks
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Switch domains to see typical tools, sample deliverables, and curriculum links.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto max-w-full">
                {SKILL_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveTrack(track.id)}
                    className={cn(
                      'px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0',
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-3">
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display">
                  {selectedTrack.headline}
                </h4>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
                  {selectedTrack.description}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
                  Curriculum link: {selectedTrack.cbseContext}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-8">
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Common Tools
                  </div>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {selectedTrack.tools.map((tool) => (
                      <li key={tool} className="pb-2 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Sample Student Outputs
                  </div>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {selectedTrack.sampleProjects.map((project) => (
                      <li key={project} className="pb-2 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0">
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. FOR SCHOOLS, PRINCIPALS & TEACHERS */}
      <section
        id="schools"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  For Schools &amp; Educators
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
                  style={{ textWrap: 'balance' }}
                >
                  Built for real classrooms, isolated per campus
                </h2>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
                  Every school operates in its own isolated workspace. Principals control enrollment, invite subject teachers, register classes in bulk, and review student readiness without collecting personal student email addresses.
                </p>
              </div>

              <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="text-sm font-semibold text-slate-900 dark:text-white">
                    Unique Student IDs
                  </dt>
                  <dd className="text-sm text-slate-600 dark:text-slate-300 font-mono">
                    SCHOOL-NAME-ROLLNO-XX
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="text-sm font-semibold text-slate-900 dark:text-white">
                    Bulk Class Registration
                  </dt>
                  <dd className="text-sm text-slate-600 dark:text-slate-300">
                    Principals can onboard full sections quickly
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="text-sm font-semibold text-slate-900 dark:text-white">
                    Live School Code Preview
                  </dt>
                  <dd className="text-sm text-slate-600 dark:text-slate-300">
                    Verifies school name, city, and enrollment status
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="text-sm font-semibold text-slate-900 dark:text-white">
                    Printable Reports
                  </dt>
                  <dd className="text-sm text-slate-600 dark:text-slate-300">
                    A4 skill summaries ready for portfolios and PTMs
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenStaffLogin}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Staff &amp; Principal Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`mailto:${SCHOOL_CONTACT.email}?subject=School%20Onboarding%20Inquiry`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Request School Setup</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                {schoolImgFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-900 dark:to-slate-950 gap-3">
                    <GraduationCap className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                    <p className="text-base font-semibold text-slate-900 dark:text-white font-display">
                      Collaborative School Skill Labs
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                      Teachers, principals, and students working inside a single campus-isolated workspace.
                    </p>
                  </div>
                ) : (
                  <img
                    src={schoolWorkshopImg}
                    alt="Indian high school students and a teacher collaborating on laptops and electronics prototypes in a sunlit lab"
                    referrerPolicy="no-referrer"
                    onError={() => setSchoolImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. REAL-WORLD OUTCOMES & CBSE ALIGNMENT */}
      <section
        id="outcomes"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Outcomes &amp; Curriculum Alignment
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
                style={{ textWrap: 'balance' }}
              >
                Practical proof aligned with CBSE and NEP skill priorities
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
              Every module pairs a concrete learning objective with an observable output—so students finish with real projects, pricing sheets, and verified assessments.
            </p>
          </div>

          <div className="w-full aspect-[16/9] max-h-[440px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            {outcomeImgFailed ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-slate-100 to-slate-200/70 dark:from-slate-900 dark:to-slate-950 gap-3">
                <BookOpen className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                <p className="text-base font-semibold text-slate-900 dark:text-white font-display">
                  Applied Student Portfolios &amp; Venture Plans
                </p>
              </div>
            ) : (
              <img
                src={studentOutcomeImg}
                alt="Sunlit student desk with wireframes, sketchbooks, graph paper, and a multimeter showing practical project planning"
                referrerPolicy="no-referrer"
                onError={() => setOutcomeImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800">
            {OUTCOME_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-slate-900 dark:text-white">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {metric.label}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. FAQ & SCHOOL ONBOARDING */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                FAQ &amp; Onboarding
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
                style={{ textWrap: 'balance' }}
              >
                Common questions before your school joins
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
                Have a student code ready, or want to activate Kaushal Setu for your school? Use the links below to get started directly.
              </p>

              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={onOpenStudentRegister}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Join with School Code</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  School onboarding &amp; support:{' '}
                  <a
                    href={`mailto:${SCHOOL_CONTACT.email}`}
                    className="text-slate-800 dark:text-slate-200 font-medium underline underline-offset-2"
                  >
                    {SCHOOL_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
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
                      <span className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200',
                          isOpen && 'rotate-180 text-blue-600 dark:text-blue-400'
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
