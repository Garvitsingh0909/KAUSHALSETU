import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Printer,
  Award,
  FileText,
  Copy,
  Check,
  Eye,
  EyeOff,
  Download,
  Share2,
} from 'lucide-react';
import { UserProfile, UserSkill } from '../../context/ProfileContext';
import { Skill } from '../../data/skills';
import { AssessmentAttempt } from '../../data/assessmentTypes';
import { Opportunity } from '../../data/opportunities';
import { StudentProject } from '../../data/roadmap';
import { normalizeProficiencyLevel } from './ProficiencyBadge';
import {
  generateStudentCertificatePdf,
  generateStudentSkillReportPdf,
  StudentTranscriptPdfOptions,
} from '../../utils/studentTranscriptPdf';
import { shareOrDownloadPdf, triggerPdfDownload } from '../../utils/loginDetailsPdf';
import { cn } from '../../lib/utils';

interface StudentReportCertificateModalProps {
  isOpen: boolean;
  initialMode?: 'report' | 'certificate';
  onClose: () => void;
  profile: UserProfile;
  studentCode?: string;
  rollNumber?: string;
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

const DOMAIN_ORDER = ['Technical', 'Design', 'Business', 'Creative', 'Life Skills'] as const;

const PROJECT_STATUS_LABELS: Record<string, string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  planning: 'Planning',
};

export function StudentReportCertificateModal({
  isOpen,
  initialMode = 'report',
  onClose,
  profile,
  studentCode,
  rollNumber,
  userSkills,
  getSkillDetails,
  getLatestAttemptForSkill,
  matchedOpportunities,
  projects,
  badgeMetrics,
  monthlyGoalINR,
}: StudentReportCertificateModalProps) {
  const [docMode, setDocMode] = useState<'report' | 'certificate'>(initialMode);
  const [showInrMetrics, setShowInrMetrics] = useState(true);
  const [copiedSerial, setCopiedSerial] = useState(false);
  const [pdfBusy, setPdfBusy] = useState<'download' | 'share' | null>(null);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  useEffect(() => {
    setDocMode(initialMode);
    setPdfNotice(null);
  }, [initialMode, isOpen]);

  useEffect(() => {
    const cleanup = () => {
      document.body.classList.remove('ks-printing-document');
      document.body.classList.remove('ks-printing-certificate');
    };
    window.addEventListener('afterprint', cleanup);
    return () => {
      window.removeEventListener('afterprint', cleanup);
      cleanup();
    };
  }, []);

  const enrichedSkills = useMemo(() => {
    return userSkills.map((us) => {
      const sk = getSkillDetails(us.skillId);
      const attempt = getLatestAttemptForSkill(us.skillId);
      const tier = normalizeProficiencyLevel(
        us.indicativeProficiency || attempt?.indicativeProficiency || us.proficiency
      );
      const score = us.latestScorePercentage ?? attempt?.quizScore?.percentage;
      return {
        id: us.skillId,
        name: sk?.name || us.skillId.replace(/_/g, ' '),
        category: sk?.category || 'Applied',
        tier,
        evidence: us.evidenceLevel || attempt?.evidenceLevel || 'Recorded',
        score,
        lastAssessed:
          us.lastAssessedDate || (attempt?.timestamp ? attempt.timestamp.slice(0, 10) : 'Recorded'),
      };
    });
  }, [userSkills, getSkillDetails, getLatestAttemptForSkill]);

  const domainBreakdown = useMemo(() => {
    const grouped = new Map<string, { count: number; scores: number[] }>();
    for (const sk of enrichedSkills) {
      const current = grouped.get(sk.category) || { count: 0, scores: [] };
      current.count += 1;
      if (typeof sk.score === 'number') {
        current.scores.push(sk.score);
      }
      grouped.set(sk.category, current);
    }

    const orderedKeys = [
      ...DOMAIN_ORDER.filter((domain) => grouped.has(domain)),
      ...Array.from(grouped.keys()).filter(
        (key) => !DOMAIN_ORDER.includes(key as (typeof DOMAIN_ORDER)[number])
      ),
    ];

    return orderedKeys.map((domain) => {
      const entry = grouped.get(domain)!;
      const avg =
        entry.scores.length > 0
          ? Math.round(entry.scores.reduce((sum, val) => sum + val, 0) / entry.scores.length)
          : null;
      return {
        domain,
        count: entry.count,
        avgScore: avg,
      };
    });
  }, [enrichedSkills]);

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

  const topSkills = enrichedSkills.slice(0, 12);
  const certificateSkills = enrichedSkills.slice(0, 6);
  const completedProjectsCount = projects.filter((p) => p.status === 'completed').length;
  const featuredProjects = projects.slice(0, 4);

  const leadingTrack =
    [...domainBreakdown].sort(
      (a, b) => (b.avgScore ?? 0) - (a.avgScore ?? 0) || b.count - a.count
    )[0]?.domain || 'Applied Skills';

  const buildTranscriptPayload = (): StudentTranscriptPdfOptions => ({
    studentName,
    studentCode,
    rollNumber,
    schoolName,
    gradeLabel,
    roleLabel: profile?.role || 'Student',
    issuedDate,
    verificationSerial,
    leadingTrack,
    showFinancialMetrics: showInrMetrics,
    monthlyBenchmarkINR: badgeMetrics.totalRevenueSum,
    monthlyTargetINR: monthlyGoalINR,
    activeSkillsCount: badgeMetrics.totalSkills,
    verifiedCount: badgeMetrics.verifiedCount,
    averageScore: badgeMetrics.averageScore || 0,
    projectsCompleted: completedProjectsCount,
    projectsTotal: projects.length,
    domains: domainBreakdown,
    skills: enrichedSkills.map((s) => ({
      name: s.name,
      category: s.category,
      tier: s.tier,
      evidence: s.evidence,
      lastAssessed: s.lastAssessed,
      score: s.score,
    })),
    pathways: matchedOpportunities.slice(0, 5).map((opp) => ({
      title: opp.title,
      subtitle: opp.solution || opp.problemProfile?.overview || '',
      badgeText: showInrMetrics && opp.compensationLabel ? opp.compensationLabel : 'Matched',
    })),
  });

  const handlePrint = () => {
    setPdfNotice(null);
    document.body.classList.add('ks-printing-document');
    if (docMode === 'certificate') {
      document.body.classList.add('ks-printing-certificate');
    } else {
      document.body.classList.remove('ks-printing-certificate');
    }
    // Wait two animation frames so print stylesheet settles cleanly without a premature timer stripping classes
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  const handlePdfExport = async (action: 'download' | 'share') => {
    setPdfBusy(action);
    setPdfNotice(null);
    try {
      const payload = buildTranscriptPayload();
      const pdf =
        docMode === 'certificate'
          ? await generateStudentCertificatePdf(payload)
          : await generateStudentSkillReportPdf(payload);

      if (action === 'download') {
        triggerPdfDownload(pdf);
        setPdfNotice(
          docMode === 'certificate'
            ? `Saved landscape Certificate PDF (${pdf.filename}). Open it anytime to print cleanly.`
            : `Saved official Skill Report PDF (${pdf.filename}).`
        );
        return;
      }

      const outcome = await shareOrDownloadPdf(
        pdf,
        docMode === 'certificate'
          ? `${studentName} — Kaushal Setu Certificate`
          : `${studentName} — Kaushal Setu Skill Report`,
        `Verified Kaushal Setu competency document for ${studentName} (${schoolName}).`
      );
      if (outcome === 'shared') {
        setPdfNotice('Shared PDF document successfully.');
      } else if (outcome === 'downloaded') {
        setPdfNotice(`Saved PDF (${pdf.filename}) to your device for sharing or printing.`);
      }
    } catch {
      setPdfNotice('Could not generate the PDF right now. Try "Print" or retry.');
    } finally {
      setPdfBusy(null);
    }
  };

  const handleCopySerial = async () => {
    try {
      await navigator.clipboard.writeText(verificationSerial);
      setCopiedSerial(true);
      window.setTimeout(() => setCopiedSerial(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return createPortal(
    <div
      className="print-portal-root fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex flex-col items-center justify-start p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Student Skill Report and Certificate"
    >
      {/* Top Toolbar (Hidden During Print) */}
      <div className="no-print w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-3 shadow-md sticky top-0 z-10">
        <div className="flex flex-wrap items-center gap-2">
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

          {docMode === 'report' && (
            <button
              type="button"
              onClick={() => setShowInrMetrics((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              {showInrMetrics ? (
                <Eye className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span>{showInrMetrics ? 'INR shown' : 'INR hidden'}</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySerial}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium whitespace-nowrap cursor-pointer"
          >
            {copiedSerial ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedSerial ? 'Copied ID' : verificationSerial}</span>
          </button>
          <button
            type="button"
            disabled={pdfBusy !== null}
            onClick={() => void handlePdfExport('download')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {pdfBusy === 'download'
                ? 'Creating PDF...'
                : docMode === 'certificate'
                ? 'Download Certificate PDF'
                : 'Download Report PDF'}
            </span>
          </button>
          <button
            type="button"
            disabled={pdfBusy !== null}
            onClick={() => void handlePdfExport('share')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-60 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {pdfBusy === 'share' ? 'Sharing...' : 'Share'}
            </span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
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

      {pdfNotice && (
        <div className="no-print w-full max-w-4xl mb-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold shadow-xs">
          {pdfNotice}
        </div>
      )}

      {/* Printable A4 Sheet */}
      <div
        className={cn(
          'print-sheet w-full bg-white border border-slate-200 rounded-2xl shadow-xl text-slate-900 mb-8',
          docMode === 'certificate'
            ? 'max-w-5xl p-5 sm:p-8'
            : 'max-w-4xl p-6 sm:p-10'
        )}
      >
        {docMode === 'report' ? (
          <div className="space-y-6">
            {/* Institutional Letterhead */}
            <div className="space-y-3">
              <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-slate-900 via-blue-600 to-indigo-600" />
              <header className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <img
                    src="/assets/favicon-96x96.png"
                    alt="Kaushal Setu logo"
                    className="w-12 h-12 rounded-lg border border-slate-200 object-contain shrink-0 bg-white p-0.5"
                  />
                  <div>
                    <div className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
                      Kaushal Setu · Official Student Skill Competency Transcript
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mt-0.5 leading-tight">
                      {studentName}
                    </h1>
                    <div className="text-xs text-slate-600 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-semibold text-slate-800">{schoolName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{gradeLabel}</span>
                      {studentCode && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-semibold text-blue-700">{studentCode}</span>
                        </>
                      )}
                      {rollNumber && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">Roll {rollNumber}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-left sm:text-right font-mono text-xs text-slate-600 space-y-0.5 tabular-nums shrink-0">
                  <div className="font-semibold text-slate-900">Issued: {issuedDate}</div>
                  <div>Dossier ID: {verificationSerial}</div>
                  <div className="text-[11px] text-slate-500">Leading Track: {leadingTrack}</div>
                </div>
              </header>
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
                <div className="text-xl font-bold font-mono tabular-nums text-blue-700 mt-1">
                  {badgeMetrics.verifiedCount}{' '}
                  <span className="text-xs font-semibold text-slate-600">
                    ({badgeMetrics.averageScore || 0}%)
                  </span>
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-semibold text-slate-500">
                  {showInrMetrics ? 'Monthly Benchmark' : 'Active Skill Tracks'}
                </div>
                <div
                  className={cn(
                    'text-xl font-bold font-mono tabular-nums mt-1',
                    showInrMetrics ? 'text-emerald-700' : 'text-slate-900'
                  )}
                >
                  {showInrMetrics
                    ? `₹${badgeMetrics.totalRevenueSum.toLocaleString('en-IN')}`
                    : `${domainBreakdown.length} / 5`}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-semibold text-slate-500">Portfolio Projects</div>
                <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  {completedProjectsCount} / {projects.length}
                </div>
              </div>
            </div>

            {/* 01. Track Competency Summary */}
            {domainBreakdown.length > 0 && (
              <section className="space-y-2.5 print-avoid-break">
                <h2 className="text-sm font-bold text-slate-900 font-display">
                  01. Track Competency Overview
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 rounded-xl border border-slate-200 p-4 bg-white">
                  {domainBreakdown.map((item) => {
                    const widthPct = item.avgScore !== null ? Math.max(8, item.avgScore) : 32;
                    return (
                      <div key={item.domain} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-900">{item.domain}</span>
                          <span className="font-mono tabular-nums text-slate-600 text-[11px]">
                            {item.count} {item.count === 1 ? 'skill' : 'skills'}
                            {item.avgScore !== null ? ` · ${item.avgScore}% avg` : ''}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-blue-600"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 02. Verified Skill Competency Matrix */}
            <section className="space-y-2.5 print-avoid-break">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 font-display">
                  02. Verified Skill Competency Matrix
                </h2>
                {showInrMetrics && (
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    Monthly Target: ₹{monthlyGoalINR.toLocaleString('en-IN')}
                  </span>
                )}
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
                      <th className="py-2 px-3 font-semibold">Track</th>
                      <th className="py-2 px-3 font-semibold">Proficiency</th>
                      <th className="py-2 px-3 font-semibold">Evidence</th>
                      <th className="py-2 px-3 font-semibold">Updated</th>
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
                        <td className="py-2 px-3 text-slate-500 font-mono text-[11px] tabular-nums">
                          {sk.lastAssessed}
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">
                          {sk.score !== undefined ? `${sk.score}%` : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            {/* 03. Top Matched Real-World Pathways */}
            {matchedOpportunities.length > 0 && (
              <section className="space-y-2.5 print-avoid-break">
                <h2 className="text-sm font-bold text-slate-900 font-display">
                  03. Top Matched Real-World Pathways
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matchedOpportunities.slice(0, 4).map((opp) => (
                    <div
                      key={opp.id}
                      className="p-3.5 rounded-xl border border-slate-200 space-y-1 bg-white"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-bold text-xs text-slate-900">{opp.title}</div>
                        {showInrMetrics && opp.compensationLabel && (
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
              </section>
            )}

            {/* 04. Portfolio Projects Summary */}
            {featuredProjects.length > 0 && (
              <section className="space-y-2.5 print-avoid-break">
                <h2 className="text-sm font-bold text-slate-900 font-display">
                  04. Portfolio Project Highlights
                </h2>
                <div className="rounded-xl border border-slate-200 divide-y divide-slate-200 text-xs">
                  {featuredProjects.map((project) => (
                    <div
                      key={project.id}
                      className="px-4 py-2.5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">{project.name}</div>
                        {project.targetOpportunityTitle && (
                          <div className="text-[11px] text-slate-500 truncate">
                            {project.targetOpportunityTitle}
                          </div>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap shrink-0">
                        {PROJECT_STATUS_LABELS[project.status] || project.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Formal Signatures & Stamp Footer */}
            <footer className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600 print-avoid-break">
              <div>
                <div className="font-semibold text-slate-800">Student</div>
                <div className="mt-8 border-t border-slate-300 pt-1.5 text-[11px]">
                  {studentName} · {gradeLabel}
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-800">Faculty Mentor / Principal</div>
                <div className="mt-8 border-t border-slate-300 pt-1.5 text-[11px]">
                  Signature &amp; School Stamp
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-800">Institutional Record</div>
                <div className="mt-8 border-t border-slate-300 pt-1.5 text-[11px] font-mono tabular-nums">
                  {verificationSerial} · {issuedDate}
                </div>
              </div>
            </footer>
          </div>
        ) : (
          /* OFFICIAL COMPETENCY CERTIFICATE (A4 Landscape-ready framed design) */
          <div className="relative border-[3px] border-slate-900 p-2 rounded-xl bg-white print-avoid-break">
            <div className="relative border border-blue-800/40 rounded-lg px-6 py-8 sm:px-12 sm:py-10 space-y-6 text-center overflow-hidden">
              {/* Subtle architectural corner marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-amber-500/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-amber-500/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-amber-500/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-amber-500/80"
              />

              {/* Brand Seal & Title */}
              <div className="space-y-2.5">
                <div className="flex flex-col items-center gap-2">
                  <img
                    src="/assets/favicon-96x96.png"
                    alt="Kaushal Setu seal"
                    className="w-14 h-14 rounded-xl border border-slate-200 bg-white p-1 object-contain"
                  />
                  <div className="text-xs font-semibold text-blue-700 tracking-wide">
                    <span
                      className="text-xl font-bold text-slate-900 mr-1.5"
                      style={{ fontFamily: "'Dancing Script', 'Caveat', cursive" }}
                    >
                      Kaushal <span className="text-blue-700">Setu</span>
                    </span>
                    <span aria-hidden="true">·</span>{' '}
                    <span>Applied Skills &amp; Career Pathways Program</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display tracking-tight pt-1">
                  Certificate of Vocational Competency
                </h1>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  Credential No. {verificationSerial} · www.kaushalsetu.in
                </p>
              </div>

              {/* Recipient Statement */}
              <div className="space-y-2 py-1">
                <p className="text-sm text-slate-600">This certificate is proudly awarded to</p>
                <div
                  className="font-bold text-slate-900 border-b-2 border-slate-900/20 pb-2 max-w-xl mx-auto px-4"
                  style={{
                    fontFamily: "'Dancing Script', 'Caveat', cursive",
                    fontSize: 'clamp(2.5rem, 5vw, 3.6rem)',
                    lineHeight: 1.15,
                  }}
                >
                  {studentName}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed pt-1">
                  of <strong className="text-slate-900">{schoolName}</strong> ({gradeLabel}), in
                  recognition of completing practical skill diagnostics, competency mapping, and
                  applied career pathway planning through Kaushal Setu.
                </p>
              </div>

              {/* 4-Metric Credential Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto py-4 border-y border-slate-200 text-center">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Verified Skills</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                    {badgeMetrics.verifiedCount || badgeMetrics.totalSkills}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Assessment Avg</div>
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
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Leading Track</div>
                  <div className="text-base font-bold text-slate-900 mt-1 truncate">
                    {leadingTrack}
                  </div>
                </div>
              </div>

              {/* Demonstrated Areas */}
              {certificateSkills.length > 0 && (
                <div className="space-y-1 max-w-2xl mx-auto">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Demonstrated Competency Areas
                  </div>
                  <div className="text-xs font-medium text-slate-800 leading-relaxed">
                    {certificateSkills.map((sk) => `${sk.name} (${sk.tier})`).join(' · ')}
                  </div>
                </div>
              )}

              {/* Formal 3-Column Signature Footer */}
              <div className="pt-8 grid grid-cols-3 gap-6 max-w-2xl mx-auto text-xs text-slate-600 items-end">
                <div className="pt-5 border-t border-slate-300">
                  <div className="font-semibold text-slate-900 truncate">{schoolName}</div>
                  <div className="text-[11px] text-slate-500">Principal / Lab Coordinator</div>
                </div>
                <div className="pt-5 border-t border-slate-300">
                  <div className="font-semibold text-slate-900 font-mono tabular-nums">
                    {issuedDate}
                  </div>
                  <div className="text-[11px] text-slate-500">Date of Issuance</div>
                </div>
                <div className="pt-5 border-t border-slate-300">
                  <div className="font-semibold text-slate-900 font-mono tabular-nums">
                    {verificationSerial}
                  </div>
                  <div className="text-[11px] text-slate-500">Credential Reference</div>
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
