import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useAuth } from '../context/AuthContext';
import { useAssessment } from '../context/AssessmentContext';
import { useBusiness } from '../context/BusinessContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useGOne } from '../context/GOneContext';
import { SKILLS_DB } from '../data/skills';
import { OPPORTUNITIES_DB, calculateMatch } from '../data/opportunities';
import { MatchScoreBadge } from '../components/opportunities/MatchScoreBadge';
import { StudentReportCertificateModal } from '../components/profile/StudentReportCertificateModal';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Blocks,
  CheckCircle2,
  Compass,
  FileText,
  Target,
  TrendingUp,
  Trophy,
  User,
} from 'lucide-react';
import { cn } from '../lib/utils';

type DashboardViewMode = 'all' | 'focus';

const VIEW_MODE_STORAGE_KEY = 'ks_dashboard_view_mode_v1';

function readInitialViewMode(): DashboardViewMode {
  try {
    const saved = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    return saved === 'focus' ? 'focus' : 'all';
  } catch {
    return 'all';
  }
}

export default function Dashboard() {
  const { profile, financialGoal, userSkills, customSkills, customOpportunities, getSkillDetails } = useProfile();
  const { studentRoster } = useAuth();
  const { attempts, getLatestAttemptForSkill } = useAssessment();
  const { scenarios } = useBusiness();
  const { progressMetrics, projects } = useRoadmap();
  const { oneNextStep } = useGOne();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState<DashboardViewMode>(readInitialViewMode);
  const [reportModalMode, setReportModalMode] = useState<'report' | 'certificate' | null>(null);

  const handleSetViewMode = (mode: DashboardViewMode) => {
    setViewMode(mode);
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  };

  const allSkills = useMemo(() => [...SKILLS_DB, ...customSkills], [customSkills]);
  const allOpps = useMemo(() => [...OPPORTUNITIES_DB, ...customOpportunities], [customOpportunities]);

  const userSkillIdSet = useMemo(
    () => new Set(userSkills.map((us) => us.skillId)),
    [userSkills]
  );

  const verifiedSkillsCount = useMemo(() => {
    const verifiedIds = new Set<string>();
    userSkills.forEach((us) => {
      if (
        us.indicativeProficiency ||
        us.evidenceLevel === 'High evidence' ||
        us.evidenceLevel === 'Moderate evidence' ||
        (typeof us.latestScorePercentage === 'number' && us.latestScorePercentage >= 60)
      ) {
        verifiedIds.add(us.skillId);
      }
    });
    attempts.forEach((a) => {
      if (a.skillId && a.quizScore.percentage >= 60) {
        verifiedIds.add(a.skillId);
      }
    });
    return verifiedIds.size;
  }, [userSkills, attempts]);

  const averageAssessmentScore = useMemo(() => {
    const scores = userSkills
      .map((s) => s.latestScorePercentage)
      .filter((v): v is number => typeof v === 'number');
    if (scores.length === 0) return null;
    return Math.round(scores.reduce((sum, v) => sum + v, 0) / scores.length);
  }, [userSkills]);

  const topOpportunities = useMemo(() => {
    if (userSkills.length === 0) return [];
    return allOpps
      .map((opp) => ({ ...opp, match: calculateMatch(userSkills, opp, allSkills) }))
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 3);
  }, [allOpps, userSkills, allSkills]);

  const badgeMetrics = useMemo(() => {
    let totalScoreSum = 0;
    let assessedTotal = 0;
    let revenueSum = 0;

    userSkills.forEach((us) => {
      const attempt = getLatestAttemptForSkill(us.skillId);
      const score = us.latestScorePercentage ?? attempt?.quizScore?.percentage;
      if (typeof score === 'number') {
        totalScoreSum += score;
        assessedTotal += 1;
      }
      const details = getSkillDetails(us.skillId);
      if (details?.avgSalaryPerProjectINR) {
        const cleaned = parseInt(String(details.avgSalaryPerProjectINR).replace(/[^\d]/g, ''), 10);
        if (!Number.isNaN(cleaned)) {
          revenueSum += revenueSum === 0 ? cleaned : Math.round(cleaned * 0.25);
        }
      }
    });

    return {
      totalSkills: userSkills.length,
      verifiedCount: verifiedSkillsCount,
      averageScore: assessedTotal > 0 ? Math.round(totalScoreSum / assessedTotal) : 0,
      totalRevenueSum: revenueSum,
    };
  }, [userSkills, verifiedSkillsCount, getLatestAttemptForSkill, getSkillDetails]);

  const journeySteps = [
    {
      label: '1. Skills',
      value: String(userSkills.length),
      sub: `${verifiedSkillsCount} verified`,
      route: '/skills',
      valueClass: 'text-slate-900 dark:text-white',
    },
    {
      label: '2. Assessments',
      value: averageAssessmentScore !== null ? `${averageAssessmentScore}%` : '—',
      sub: averageAssessmentScore !== null ? 'Average quiz score' : 'Take your first quiz',
      route: '/assessment',
      valueClass: 'text-slate-900 dark:text-white',
    },
    {
      label: '3. Business',
      value: `₹${financialGoal.monthlyTargetINR.toLocaleString('en-IN')}`,
      sub: `${scenarios.length} saved model${scenarios.length === 1 ? '' : 's'}`,
      route: '/business-builder',
      valueClass: 'text-emerald-700 dark:text-emerald-400',
    },
    {
      label: '4. Roadmap',
      value: `${progressMetrics.completedActions}/${progressMetrics.totalActions}`,
      sub: `${projects.length} portfolio project${projects.length === 1 ? '' : 's'}`,
      route: '/roadmap',
      valueClass: 'text-slate-900 dark:text-white',
    },
  ];

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Greeting Header & All Tools / Focus Mode Toggle */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-display text-balance">
            {profile?.name ? `Welcome back, ${profile.name}` : 'Student Skill & Venture Workspace'}
          </h1>
          {profile?.schoolOrOrg ? (
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {profile.schoolOrOrg}
              {profile.academicGrade ? ` · ${profile.academicGrade}` : ''}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              <User className="w-3.5 h-3.5" />
              <span>Personalize student name &amp; school</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setReportModalMode('report')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Skill Report</span>
          </button>
          <button
            type="button"
            onClick={() => setReportModalMode('certificate')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Certificate</span>
          </button>

          <div
            role="group"
            aria-label="Dashboard view mode"
            className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shrink-0"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'all'}
              onClick={() => handleSetViewMode('all')}
              className={cn(
                'px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                viewMode === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              All Tools
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'focus'}
              onClick={() => handleSetViewMode('focus')}
              className={cn(
                'px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                viewMode === 'focus'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              Focus Mode
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1: SLIM FOCUS BAR (Single Primary Anchor) + QUIET SECONDARY LINKS */}
      <section className="space-y-3">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>Next step · {oneNextStep.stage}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-display text-balance">
              {oneNextStep.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {oneNextStep.action}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(oneNextStep.targetPath)}
            className="py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
          >
            <span>Continue Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <nav
          aria-label="Quick workspace links"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          <button
            type="button"
            onClick={() => navigate('/dna')}
            className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Skill DNA</span>
          </button>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
          <button
            type="button"
            onClick={() => navigate('/arena')}
            className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Arena &amp; Ranks</span>
          </button>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
          <button
            type="button"
            onClick={() => navigate('/build')}
            className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <Blocks className="w-3.5 h-3.5" />
            <span>What Can I Build?</span>
          </button>
        </nav>
      </section>

      {/* SECTION 2: UNIFIED 4-STEP JOURNEY & PROGRESS BAR (All Tools Mode) */}
      {viewMode === 'all' && (
        <section
          aria-label="Workspace progress and tools"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {journeySteps.map((step) => (
            <button
              key={step.route}
              type="button"
              onClick={() => navigate(step.route)}
              className="group text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-4 sm:p-5 shadow-xs transition-colors cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {step.label}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0" />
              </div>
              <div>
                <span className={cn('text-2xl font-bold font-mono tabular-nums block', step.valueClass)}>
                  {step.value}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5 tabular-nums">
                  {step.sub}
                </span>
              </div>
            </button>
          ))}
        </section>
      )}

      {/* SECTION 3: TOP SKILL-MATCHED OPPORTUNITIES */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-display">
            Top Matched Opportunities
          </h2>
          <button
            type="button"
            onClick={() => navigate('/opportunities')}
            className="text-blue-600 dark:text-blue-400 font-semibold text-xs hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <span>Explore All ({allOpps.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {topOpportunities.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-3">
            <Target className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">
              Add Your First Skills to Unlock Real Matches
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              We score pathways strictly against skills you have genuinely added or assessed. Select your competencies or take a quick assessment to see tailored opportunities.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate('/skills')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Add Skills
              </button>
              <button
                type="button"
                onClick={() => navigate('/assessment')}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Take Assessment
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {topOpportunities.map((opp) => {
              const missingCount = opp.requiredSkills.filter((id) => !userSkillIdSet.has(id)).length;
              const visibleSkills = opp.requiredSkills.slice(0, 3);
              const extraSkillsCount = Math.max(0, opp.requiredSkills.length - visibleSkills.length);

              return (
                <article
                  key={opp.id}
                  onClick={() => navigate(`/opportunities/${opp.id}`)}
                  className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-xs p-5 flex flex-col cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {opp.category}
                    </span>
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0"
                    >
                      <MatchScoreBadge
                        opportunity={opp}
                        precomputedMatch={opp.match}
                        variant="compact"
                      />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/opportunities/${opp.id}`);
                      }}
                      className="text-left group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors inline-flex items-start gap-1.5 w-full justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                    >
                      <span>{opp.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0 mt-0.5 transition-colors" />
                    </button>
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {opp.solution}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <p
                      className={cn(
                        'text-xs font-semibold tabular-nums',
                        missingCount === 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-700 dark:text-slate-300'
                      )}
                    >
                      {missingCount === 0
                        ? 'All required skills matched'
                        : `${missingCount} skill${missingCount === 1 ? '' : 's'} to unlock`}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      {visibleSkills.map((id, idx) => {
                        const hasSkill = userSkillIdSet.has(id);
                        const skillName = allSkills.find((s) => s.id === id)?.name || id;
                        return (
                          <React.Fragment key={id}>
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                                ·
                              </span>
                            )}
                            <span
                              className={cn(
                                'inline-flex items-center gap-1',
                                hasSkill && 'text-slate-800 dark:text-slate-200 font-medium'
                              )}
                            >
                              {hasSkill && (
                                <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              )}
                              <span>{skillName}</span>
                            </span>
                          </React.Fragment>
                        );
                      })}
                      {extraSkillsCount > 0 && (
                        <>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                            ·
                          </span>
                          <span className="font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                            +{extraSkillsCount} more
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Direct Printable Skill Report & Official Certificate Studio */}
      <StudentReportCertificateModal
        isOpen={reportModalMode !== null}
        initialMode={reportModalMode || 'report'}
        onClose={() => setReportModalMode(null)}
        profile={profile}
        studentCode={studentRoster?.studentCode}
        rollNumber={studentRoster?.rollNumber}
        userSkills={userSkills}
        getSkillDetails={getSkillDetails}
        getLatestAttemptForSkill={getLatestAttemptForSkill}
        matchedOpportunities={topOpportunities}
        projects={projects}
        badgeMetrics={badgeMetrics}
        monthlyGoalINR={financialGoal.monthlyTargetINR}
      />
    </div>
  );
}
