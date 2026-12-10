import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useAssessment } from '../context/AssessmentContext';
import { useBusiness } from '../context/BusinessContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useGOne } from '../context/GOneContext';
import { SKILLS_DB } from '../data/skills';
import { OPPORTUNITIES_DB, calculateMatch } from '../data/opportunities';
import { MatchScoreBadge } from '../components/opportunities/MatchScoreBadge';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderKanban,
  ShieldCheck,
  Target,
  TrendingUp,
  Trophy,
  User,
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { profile, financialGoal, userSkills, customSkills, customOpportunities } = useProfile();
  const { attempts } = useAssessment();
  const { scenarios } = useBusiness();
  const { progressMetrics, projects } = useRoadmap();
  const { oneNextStep } = useGOne();
  const navigate = useNavigate();

  const allSkills = useMemo(() => [...SKILLS_DB, ...customSkills], [customSkills]);
  const allOpps = useMemo(() => [...OPPORTUNITIES_DB, ...customOpportunities], [customOpportunities]);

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

  const coreModules = [
    {
      title: 'Skills & Assessments',
      description: 'Add competencies and verify proficiency with quizzes & practical rubrics.',
      route: '/skills',
      icon: ShieldCheck,
      stat: `${userSkills.length} added · ${verifiedSkillsCount} verified`,
    },
    {
      title: 'What Can I Build?',
      description: 'Explore tangible micro-projects unlocked by your current skill mix.',
      route: '/build',
      icon: Blocks,
      stat: 'Project ideas & deliverables',
    },
    {
      title: 'Build My Business',
      description: 'Model pricing, costs, and monthly INR break-even customer targets.',
      route: '/business-builder',
      icon: Briefcase,
      stat: `${scenarios.length} saved model${scenarios.length === 1 ? '' : 's'}`,
    },
    {
      title: 'Action Roadmap',
      description: 'Follow structured 6-stage milestones and build your student portfolio.',
      route: '/roadmap',
      icon: FolderKanban,
      stat: `${progressMetrics.completedActions}/${progressMetrics.totalActions} actions · ${projects.length} projects`,
    },
  ];

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      {/* Page Greeting & Non-Blocking Profile Prompt */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wide">
            Kaushal Setu · Student Workspace
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-display mt-0.5 text-balance">
            {profile?.name ? `Welcome back, ${profile.name}` : 'Student Skill & Venture Workspace'}
          </h1>
        </div>

        {profile?.schoolOrOrg ? (
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            {profile.schoolOrOrg}
            {profile.academicGrade ? ` · ${profile.academicGrade}` : ''}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            <span>Personalize student name &amp; school</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* SECTION 1: CORE PORTFOLIO SNAPSHOT (Non-Gamified KPI Strip) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => navigate('/skills')}
          className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-4 shadow-xs transition-colors cursor-pointer"
        >
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Active Skills
          </span>
          <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums block mt-1">
            {userSkills.length}
          </span>
          <span className="text-[11px] text-slate-600 dark:text-slate-400 block mt-0.5 tabular-nums">
            {verifiedSkillsCount} assessment verified
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/assessment')}
          className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-4 shadow-xs transition-colors cursor-pointer"
        >
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Assessment Average
          </span>
          <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums block mt-1">
            {averageAssessmentScore !== null ? `${averageAssessmentScore}%` : '—'}
          </span>
          <span className="text-[11px] text-slate-600 dark:text-slate-400 block mt-0.5">
            {averageAssessmentScore !== null ? 'Across verified skills' : 'Take your first quiz'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/business-builder')}
          className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-4 shadow-xs transition-colors cursor-pointer"
        >
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Monthly Target
          </span>
          <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums block mt-1">
            ₹{financialGoal.monthlyTargetINR.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-slate-600 dark:text-slate-400 block mt-0.5 tabular-nums">
            {scenarios.length} financial model{scenarios.length === 1 ? '' : 's'} saved
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/roadmap')}
          className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-4 shadow-xs transition-colors cursor-pointer"
        >
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Roadmap &amp; Portfolio
          </span>
          <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums block mt-1">
            {progressMetrics.completedActions}/{progressMetrics.totalActions}
          </span>
          <span className="text-[11px] text-slate-600 dark:text-slate-400 block mt-0.5 tabular-nums">
            {projects.length} portfolio project{projects.length === 1 ? '' : 's'}
          </span>
        </button>
      </section>

      {/* SECTION 2: NEXT RECOMMENDED STEP & CORE WORKSPACE MODULES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recommended Next Step */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between gap-5 transition-colors">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Compass className="w-4 h-4" />
              <span>Recommended Next Step · {oneNextStep.stage}</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
              {oneNextStep.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {oneNextStep.action}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {oneNextStep.reason}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigate(oneNextStep.targetPath)}
              className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Continue Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/dna')}
              className="py-2.5 px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Skill DNA</span>
            </button>
          </div>
        </div>

        {/* Core Pathway Modules */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between gap-4 transition-colors">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                Core Skill &amp; Venture Tools
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Jump directly into any stage of your vocational pathway.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/arena')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Arena &amp; Ranks</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {coreModules.map((mod) => (
              <button
                key={mod.route}
                type="button"
                onClick={() => navigate(mod.route)}
                className="text-left p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 transition-colors flex flex-col justify-between gap-2 cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                    <mod.icon className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>{mod.title}</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mod.description}
                </p>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {mod.stat}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TOP SKILL-MATCHED OPPORTUNITIES */}
      <section className="space-y-4">
        <div className="flex justify-between items-end border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
              Personalised Pathways
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
              Top Matched Opportunities
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/opportunities')}
            className="text-blue-600 dark:text-blue-400 font-semibold text-xs hover:underline flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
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
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                Add Skills
              </button>
              <button
                type="button"
                onClick={() => navigate('/assessment')}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Take Assessment
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {topOpportunities.map((opp) => (
              <div
                key={opp.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-xs flex flex-col justify-between overflow-hidden"
              >
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                      {opp.category}
                    </span>
                    <MatchScoreBadge
                      opportunity={opp}
                      precomputedMatch={opp.match}
                      variant="compact"
                    />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    {opp.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {opp.solution}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1.5">
                      Required Skills
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {opp.requiredSkills.map((id) => {
                        const hasSkill = userSkills.some((us) => us.skillId === id);
                        return (
                          <span
                            key={id}
                            className={cn(
                              'text-[10px] px-2 py-0.5 rounded font-medium border flex items-center gap-1',
                              hasSkill
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 font-semibold'
                                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                            )}
                          >
                            {hasSkill && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />}
                            {allSkills.find((s) => s.id === id)?.name || id}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/opportunities/${opp.id}`)}
                  className="w-full bg-slate-50 dark:bg-slate-800/70 p-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 border-t border-slate-100 dark:border-slate-800 cursor-pointer"
                >
                  <span>View Full Pathway</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
