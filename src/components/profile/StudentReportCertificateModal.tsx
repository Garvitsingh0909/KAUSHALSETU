import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Printer, Award, FileText, ShieldCheck } from 'lucide-react';
import { UserProfile, UserSkill } from '../../context/ProfileContext';
import { Skill } from '../../data/skills';
import { AssessmentAttempt } from '../../data/assessmentTypes';
import { Opportunity } from '../../data/opportunities';
import { StudentProject } from '../../data/roadmap';
import { normalizeProficiencyLevel } from './ProficiencyBadge';
import { cn } from '../../lib/utils';

interface StudentReportCertificateModalProps {
  isOpen: boolean;
  initialMode?: 'report' | 'certificate';
  onClose: () => void;
  profile: UserProfile;
  userSkills: UserSkill[];
  getSkillDetails: (skillId: string) => Skill | undefined;
  getLatestAttemptForSkill: (skillId: string) => AssessmentAttempt | undefined;
  matchedOpportunities: Opportunity[];
  projects: StudentProject[];
  badgeMetrics: {
    totalSkills: number;
    verifiedCount: number;
    averageScore: number;
    totalRevenueSum: number;
  };
  monthlyGoalINR: number;
}

export function StudentReportCertificateModal({
  isOpen,
  initialMode = 'report',
  onClose,
  profile,
  userSkills,
  getSkillDetails,
  getLatestAttemptForSkill,
  matchedOpportunities,
  projects,
  badgeMetrics,
  monthlyGoalINR,
}: StudentReportCertificateModalProps) {
  const [docMode, setDocMode] = useState<'report' | 'certificate'>(initialMode);

  useEffect(() => {
    setDocMode(initialMode);
  }, [initialMode, isOpen]);

  useEffect(() => {
    const cleanup = () => {
      document.body.classList.remove('ks-printing-document');
    };
    window.addEventListener('afterprint', cleanup);
    return () => {
      window.removeEventListener('afterprint', cleanup);
      cleanup();
    };
  }, []);

  if (!isOpen) return null;

  const studentName = profile?.name?.trim() || 'Student Learner';
  const schoolName = profile?.schoolOrOrg?.trim() || 'Kaushal Setu Partner School';
  const gradeLabel = profile?.academicGrade?.trim() || 'Class 10';
  const issuedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const verificationSerial = `KS-${String(userSkills.length).padStart(2, '0')}${String(
    badgeMetrics.verifiedCount
  ).padStart(2, '0')}-${new Date().getFullYear()}`;

  const topSkills = userSkills.slice(0, 6).map((us) => {
    const sk = getSkillDetails(us.skillId);
    const attempt = getLatestAttemptForSkill(us.skillId);
    const tier = normalizeProficiencyLevel(us.indicativeProficiency || attempt?.indicativeProficiency || us.proficiency);
    const score = us.latestScorePercentage ?? attempt?.quizScore?.percentage;
    return {
      id: us.skillId,
      name: sk?.name || us.skillId.replace(/_/g, ' '),
      category: sk?.category || 'Applied',
      tier,
      evidence: us.evidenceLevel || attempt?.evidenceLevel || 'Recorded',
      score,
      lastAssessed: us.lastAssessedDate || (attempt?.timestamp ? attempt.timestamp.slice(0, 10) : 'Recorded'),
    };
  });

  const handlePrint = () => {
    document.body.classList.add('ks-printing-document');
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => {
        document.body.classList.remove('ks-printing-document');
      }, 1000);
    }, 60);
  };

  const completedProjectsCount = projects.filter((p) => p.status === 'completed').length;

  return createPortal(
    <div
      className="print-portal-root fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex flex-col items-center justify-start p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Student Skill Report and Certificate"
    >
      {/* Top Toolbar (Hidden During Print) */}
      <div className="no-print w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-3 shadow-md sticky top-0 z-10">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => setDocMode('report')}
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              docMode === 'report'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Career Skill Report</span>
          </button>
          <button
            type="button"
            onClick={() => setDocMode('certificate')}
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              docMode === 'certificate'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Official Certificate</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save as PDF</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <div className="print-sheet w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-xl p-6 sm:p-10 text-slate-900 mb-8">
        {docMode === 'report' ? (
          <div className="space-y-6">
            {/* Institutional Header */}
            <div className="border-b-2 border-slate-900 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-blue-700 tracking-wide">
                  Kaushal Setu · Student Competency &amp; Market Dossier
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mt-1">
                  {studentName}
                </h1>
                <div className="text-xs text-slate-600 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold text-slate-800">{schoolName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{gradeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile?.role || 'Student'}</span>
                </div>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-slate-600 space-y-0.5 tabular-nums">
                <div>Issued: {issuedDate}</div>
                <div>Dossier ID: {verificationSerial}</div>
              </div>
            </div>

            {/* Key KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 print-avoid-break">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-semibold text-slate-500">Active Skills</div>
                <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  {badgeMetrics.totalSkills}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-semibold text-slate-500">Verified Assessments</div>
                <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  {badgeMetrics.verifiedCount} ({badgeMetrics.averageScore || 0}%)
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-semibold text-slate-500">Monthly Benchmark</div>
                <div className="text-xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                  ₹{badgeMetrics.totalRevenueSum.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-semibold text-slate-500">Portfolio Projects</div>
                <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  {completedProjectsCount} / {projects.length}
                </div>
              </div>
            </div>

            {/* Verified Competency Table */}
            <div className="space-y-2.5 print-avoid-break">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 font-display">
                  01. Verified Skill Competency Matrix
                </h2>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  Monthly Target: ₹{monthlyGoalINR.toLocaleString('en-IN')}
                </span>
              </div>

              {topSkills.length === 0 ? (
                <div className="p-4 rounded-xl border border-slate-200 text-xs text-slate-500">
                  No skills recorded yet. Complete skill assessments to populate verified scores.
                </div>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-600 bg-slate-50">
                      <th className="py-2 px-3 font-semibold">Skill Name</th>
                      <th className="py-2 px-3 font-semibold">Domain</th>
                      <th className="py-2 px-3 font-semibold">Proficiency Tier</th>
                      <th className="py-2 px-3 font-semibold">Evidence</th>
                      <th className="py-2 px-3 font-semibold text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {topSkills.map((sk) => (
                      <tr key={sk.id}>
                        <td className="py-2 px-3 font-semibold text-slate-900">{sk.name}</td>
                        <td className="py-2 px-3 text-slate-600">{sk.category}</td>
                        <td className="py-2 px-3 font-semibold text-blue-700">{sk.tier}</td>
                        <td className="py-2 px-3 text-slate-600">{sk.evidence}</td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">
                          {sk.score !== undefined ? `${sk.score}%` : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Top Matched INR Opportunities */}
            <div className="space-y-2.5 print-avoid-break">
              <h2 className="text-sm font-bold text-slate-900 font-display">
                02. Top Matched Real-World Pathways (INR)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedOpportunities.slice(0, 4).map((opp) => (
                  <div key={opp.id} className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-xs text-slate-900">{opp.title}</div>
                      {opp.compensationLabel && (
                        <div className="text-[11px] font-mono font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                          {opp.compensationLabel}
                        </div>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-600 line-clamp-2">
                      {opp.solution || opp.problemProfile?.overview}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Portfolio & Footer Signatures */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-600 print-avoid-break">
              <div>
                <div className="font-semibold text-slate-800">Faculty Mentor / Lab Coordinator</div>
                <div className="mt-8 border-t border-slate-300 pt-1.5 text-[11px]">
                  Signature &amp; Institution Stamp · {schoolName}
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-800">Kaushal Setu Credential Record</div>
                <div className="mt-8 border-t border-slate-300 pt-1.5 text-[11px] font-mono tabular-nums">
                  Ref {verificationSerial} · Verified on {issuedDate}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* OFFICIAL COMPETENCY CERTIFICATE */
          <div className="border-2 border-slate-900 p-2 rounded-xl">
            <div className="border border-slate-300 rounded-lg p-6 sm:p-10 space-y-8 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 tracking-wide">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Kaushal Setu · Vocational &amp; Entrepreneurship Pathway Program</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display tracking-tight">
                  Certificate of Vocational Competency
                </h1>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  Certificate No. {verificationSerial}
                </p>
              </div>

              <div className="space-y-3 py-2">
                <p className="text-sm text-slate-600">This certificate is proudly presented to</p>
                <div className="text-3xl sm:text-4xl font-bold text-slate-900 font-display border-b border-slate-300 pb-3 max-w-lg mx-auto">
                  {studentName}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed pt-1">
                  of <strong className="text-slate-900">{schoolName}</strong> ({gradeLabel}), for successfully completing practical skill diagnostics, micro-enterprise unit economics modeling, and applied vocational pathway mapping.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto py-4 border-y border-slate-200 text-center">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Verified Skills</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                    {badgeMetrics.verifiedCount || badgeMetrics.totalSkills}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Assessment Average</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-blue-700 mt-0.5">
                    {badgeMetrics.averageScore > 0 ? `${badgeMetrics.averageScore}%` : 'Completed'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Portfolio Projects</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-emerald-700 mt-0.5">
                    {completedProjectsCount}
                  </div>
                </div>
              </div>

              {topSkills.length > 0 && (
                <div className="space-y-1.5 max-w-xl mx-auto">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Demonstrated Competency Areas
                  </div>
                  <div className="text-xs font-medium text-slate-800">
                    {topSkills.map((sk) => `${sk.name} (${sk.tier})`).join(' · ')}
                  </div>
                </div>
              )}

              <div className="pt-8 grid grid-cols-2 gap-8 max-w-xl mx-auto text-xs text-slate-600">
                <div className="pt-6 border-t border-slate-300">
                  <div className="font-semibold text-slate-900">{schoolName}</div>
                  <div className="text-[11px] text-slate-500">Coordinator / Principal Signature</div>
                </div>
                <div className="pt-6 border-t border-slate-300">
                  <div className="font-semibold text-slate-900 font-mono tabular-nums">{issuedDate}</div>
                  <div className="text-[11px] text-slate-500">Date of Issuance</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
