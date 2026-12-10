/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KAUSHAL SETU — SKILL BADGE CARD COMPONENT
 * Displays an individual skill with its assessment-backed visual proficiency badge,
 * score progress bar, evidence level, validation comparison, and direct actions.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Award, 
  Calendar, 
  RotateCcw, 
  Eye, 
  Zap, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Trash2,
  TrendingUp,
  FileCheck2,
  Coins
} from 'lucide-react';
import { UserSkill } from '../../context/ProfileContext';
import { Skill } from '../../data/skills';
import { AssessmentAttempt } from '../../data/assessmentTypes';
import { ProficiencyBadge, normalizeProficiencyLevel, PROFICIENCY_CONFIGS } from './ProficiencyBadge';
import { AnimatedNumber } from '../common/AnimatedNumber';
import { LivePulseDot } from '../common/MotionWrapper';
import { cn } from '../../lib/utils';

interface SkillBadgeCardProps {
  key?: React.Key;
  userSkill: UserSkill;
  skillDetails?: Skill;
  latestAttempt?: AssessmentAttempt;
  onViewDetails?: (skillId: string) => void;
  onRemoveSkill?: (skillId: string) => void;
}

export function SkillBadgeCard({
  userSkill,
  skillDetails,
  latestAttempt,
  onViewDetails,
  onRemoveSkill
}: SkillBadgeCardProps) {
  const skillName = skillDetails?.name || userSkill.skillId;
  const category = skillDetails?.category || 'General';

  // Determine effective assessed level: prefer explicit indicativeProficiency, then latestAttempt
  const assessedLevel = userSkill.indicativeProficiency || latestAttempt?.indicativeProficiency;
  const isAssessed = Boolean(assessedLevel);
  const canonicalAssessed = normalizeProficiencyLevel(assessedLevel);
  const config = (canonicalAssessed && PROFICIENCY_CONFIGS[canonicalAssessed])
    ? PROFICIENCY_CONFIGS[canonicalAssessed]
    : PROFICIENCY_CONFIGS['Unassessed'];

  // Assessment score metrics
  const scorePct = userSkill.latestScorePercentage ?? latestAttempt?.quizScore?.percentage;
  const rubricScore = userSkill.latestRubricScore ?? latestAttempt?.totalRubricScore;
  const maxRubric = latestAttempt?.maxRubricScore || 20;
  const evidenceLevel = userSkill.evidenceLevel || latestAttempt?.evidenceLevel;
  const lastDate = userSkill.lastAssessedDate || latestAttempt?.timestamp;
  const attemptsCount = userSkill.attemptsCount || (latestAttempt ? 1 : 0);

  // Self-report vs Assessed comparison
  const selfReportedLevel = userSkill.proficiency;
  const hasSelfReportComparison = isAssessed && selfReportedLevel && selfReportedLevel !== assessedLevel;

  const getRevenueForCategory = (cat: string) => {
    switch (cat) {
      case 'Technical':
        return '₹28,000 – ₹45,000 / mo';
      case 'Creative':
        return '₹22,000 – ₹38,000 / mo';
      case 'Entrepreneurial':
        return '₹24,000 – ₹42,000 / mo';
      case 'Communication':
        return '₹18,000 – ₹32,000 / mo';
      default:
        return '₹16,000 – ₹28,000 / mo';
    }
  };
  const revenuePotential = getRevenueForCategory(category);

  return (
    <div 
      className={cn(
        "rounded-xl border p-5 transition-colors bg-white dark:bg-slate-900 flex flex-col justify-between relative group shadow-xs",
        isAssessed ? config.borderClass : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
      )}
    >
      {/* Top Banner / Category & Actions */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-md">
                {category}
              </span>
              {isAssessed ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
                  <LivePulseDot color="emerald" />
                  Assessment Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-md">
                  <HelpCircle className="w-3 h-3 text-slate-400" />
                  Self-Reported
                </span>
              )}
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {skillName}
            </h3>

            {/* Professional Earning Potential Tag */}
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-md flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-slate-500 dark:text-slate-400">Earning Potential:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-100">{revenuePotential}</span>
              </span>
            </div>
          </div>

          {onRemoveSkill && (
            <button
              onClick={() => onRemoveSkill(userSkill.skillId)}
              className="text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors btn-press"
              title="Remove skill from profile"
              aria-label="Remove skill"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Visual Proficiency Badge Display */}
        <div className="my-3.5 p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {isAssessed ? 'Assessed Competency Tier' : 'Declared Competency Level'}
            </span>
            {isAssessed && (
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Tier {config.tierNumber} of 5
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <ProficiencyBadge
              level={isAssessed ? assessedLevel : selfReportedLevel}
              evidenceLevel={isAssessed ? evidenceLevel : undefined}
              scorePercentage={scorePct}
              size="md"
              variant="detailed"
              showStars={true}
              showScore={false}
            />

            {/* Quick Score Gauge Pill */}
            {scorePct !== undefined && (
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase">Assessment Score</span>
                <span className="font-mono font-black text-slate-900 dark:text-white text-sm sm:text-base">
                  <AnimatedNumber value={Math.round(scorePct)} suffix="%" duration={600} />
                </span>
              </div>
            )}
          </div>

          {/* Progress Bar reflecting the level */}
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-3">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(15, isAssessed ? (config.tierNumber * 20) : (selfReportedLevel ? 35 : 15))}%` }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={cn("h-full rounded-full", config.barColor)}
            />
          </div>
        </div>

        {/* Skill Overview & Tool Stack */}
        <div className="my-3 space-y-2.5">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
            {skillDetails?.description || `Hands-on practical capability in ${skillName} for real-world project execution.`}
          </p>

          {/* Tool Stack Tags */}
          {skillDetails?.toolStack && skillDetails.toolStack.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {skillDetails.toolStack.slice(0, 4).map((tool, idx) => (
                <span key={idx} className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-slate-700">
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Validation Insight if Self-Reported differs from Assessed */}
        {hasSelfReportComparison && (
          <div className="p-2.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-800/60 text-xs text-blue-900 dark:text-blue-200 mb-3 flex items-start gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-tight">
              <span className="font-bold">Calibrated Evidence:</span> Self-reported as{' '}
              <span className="font-semibold underline">{selfReportedLevel}</span>, calibrated to{' '}
              <span className="font-bold text-blue-950 dark:text-white underline">{assessedLevel}</span> based on assessment scoring.
            </div>
          </div>
        )}

        {/* Metadata Details (Rubric, Last Date, Attempts) */}
        {isAssessed ? (
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-950/50 rounded-xl p-2.5 border border-slate-100 dark:border-slate-800 mb-3">
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-400 block font-bold uppercase">Practical Rubric</span>
              <span className="font-bold text-slate-800 dark:text-slate-100 text-xs flex items-center gap-1 mt-0.5">
                <FileCheck2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                {rubricScore !== undefined ? (
                  <span><AnimatedNumber value={rubricScore} duration={500} />/{maxRubric} pts</span>
                ) : 'Verified Task'}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-400 block font-bold uppercase">Evidence Depth</span>
              <span className="font-bold text-slate-800 dark:text-slate-100 text-xs truncate block mt-0.5">
                {evidenceLevel || 'Standard Evidence'}
              </span>
            </div>
            {lastDate && (
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  Assessed: {new Date(lastDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                {attemptsCount > 0 && (
                  <span className="font-medium bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-700 dark:text-slate-300">
                    {attemptsCount} attempt{attemptsCount > 1 ? 's' : ''}
                  </span>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/60 mb-3 text-xs text-amber-900 dark:text-amber-200">
            <p className="text-[11px] font-medium leading-relaxed">
              This skill currently relies on self-reported proficiency. Take the vocational competency quiz and practical task to unlock your verified badge.
            </p>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        {isAssessed ? (
          <>
            {onViewDetails && (
              <button
                type="button"
                onClick={() => onViewDetails(userSkill.skillId)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl transition-all btn-press"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Details</span>
              </button>
            )}

            <Link
              to={`/assessment/${userSkill.skillId}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 px-3 py-1.5 rounded-xl transition-all ml-auto btn-press"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </Link>
          </>
        ) : (
          <Link
            to={`/assessment/${userSkill.skillId}`}
            className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 px-4 py-2 rounded-xl transition-all shadow-xs btn-press"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400 dark:text-emerald-200" />
            <span>Take Assessment & Earn Badge</span>
          </Link>
        )}
      </div>
    </div>
  );
}
