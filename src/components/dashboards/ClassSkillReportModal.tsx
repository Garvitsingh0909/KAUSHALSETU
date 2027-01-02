import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Download, FileBarChart2, Share2, X } from 'lucide-react';
import type { SectionDoc, StudentRosterDoc } from '../../types/school';
import { fetchStudentSkillsMap, type StudentSkillEntry } from '../../services/schoolService';
import { getSandboxSkillsMap } from '../../data/sandboxDemoData';
import { generateClassSkillReportPdf } from '../../utils/classSkillReportPdf';
import { shareOrDownloadPdf, triggerPdfDownload } from '../../utils/loginDetailsPdf';
import { VALID_GRADES } from '../../utils/schoolSecurity';
import { cn } from '../../lib/utils';

interface ClassSkillReportModalProps {
  open: boolean;
  onClose: () => void;
  role: 'principal' | 'teacher';
  preparedByName: string;
  schoolName: string;
  city?: string;
  board?: string;
  students: StudentRosterDoc[];
  sections: SectionDoc[];
  initialScope?: string;
  isSandbox?: boolean;
}

export function ClassSkillReportModal({
  open,
  onClose,
  role,
  preparedByName,
  schoolName,
  city,
  board,
  students,
  sections,
  initialScope = 'all',
  isSandbox = false,
}: ClassSkillReportModalProps) {
  const [selectedScope, setSelectedScope] = useState<string>(initialScope);
  const [includeDetailedSkills, setIncludeDetailedSkills] = useState(true);
  const [includeDisabled, setIncludeDisabled] = useState(false);
  const [busyMode, setBusyMode] = useState<'download' | 'share' | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const skillsCacheRef = useRef<Record<string, StudentSkillEntry[]>>({});

  useEffect(() => {
    if (!open) return;
    setSelectedScope(initialScope || 'all');
    setStatusMessage(null);
  }, [open, initialScope]);

  const scopeOptions = useMemo(() => {
    const opts: Array<{ value: string; label: string; group: 'summary' | 'grade' | 'section' }> = [
      {
        value: 'all',
        label: role === 'principal' ? 'All School Classes (Classes 8–12)' : 'All Assigned Sections',
        group: 'summary',
      },
    ];

    if (role === 'principal') {
      VALID_GRADES.forEach((grade) => {
        const hasAny =
          sections.some((s) => s.grade === grade) || students.some((st) => st.grade === grade);
        if (hasAny) {
          opts.push({
            value: `grade:${grade}`,
            label: `${grade} (All Sections)`,
            group: 'grade',
          });
        }
      });
    }

    const sortedSections = [...sections].sort((a, b) =>
      a.label.localeCompare(b.label, undefined, { numeric: true })
    );
    for (const sec of sortedSections) {
      opts.push({
        value: `sec:${sec.sectionId}`,
        label: sec.label,
        group: 'section',
      });
    }

    return opts;
  }, [role, sections, students]);

  const scopedStudents = useMemo(() => {
    let base = students;
    if (selectedScope.startsWith('grade:')) {
      const targetGrade = selectedScope.slice(6);
      base = base.filter((s) => s.grade === targetGrade);
    } else if (selectedScope.startsWith('sec:')) {
      const targetSec = selectedScope.slice(4);
      base = base.filter((s) => s.sectionId === targetSec);
    }
    if (!includeDisabled) {
      base = base.filter((s) => s.status === 'active');
    }
    return base;
  }, [students, selectedScope, includeDisabled]);

  const hasDisabledInClass = useMemo(() => {
    let base = students;
    if (selectedScope.startsWith('grade:')) {
      const targetGrade = selectedScope.slice(6);
      base = base.filter((s) => s.grade === targetGrade);
    } else if (selectedScope.startsWith('sec:')) {
      const targetSec = selectedScope.slice(4);
      base = base.filter((s) => s.sectionId === targetSec);
    }
    return base.some((s) => s.status !== 'active');
  }, [students, selectedScope]);

  const selectedLabel = useMemo(() => {
    const found = scopeOptions.find((o) => o.value === selectedScope);
    return found?.label || (role === 'principal' ? 'All School Classes' : 'Assigned Class');
  }, [scopeOptions, selectedScope, role]);

  const snapshot = useMemo(() => {
    const active = scopedStudents.filter((s) => s.status === 'active');
    const count = active.length;
    const diagDone = active.filter((s) => s.onboardingCompleted).length;
    const verified = active.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
    const avgXp =
      count > 0 ? Math.round(active.reduce((sum, s) => sum + s.totalXp, 0) / count) : 0;
    return {
      total: scopedStudents.length,
      diagPct: count > 0 ? Math.round((diagDone / count) * 100) : 0,
      verified,
      avgXp,
    };
  }, [scopedStudents]);

  if (!open) return null;

  const resolveSkillsMap = async (): Promise<Record<string, StudentSkillEntry[]>> => {
    if (!includeDetailedSkills || scopedStudents.length === 0) return {};

    if (isSandbox) {
      return getSandboxSkillsMap();
    }

    const missing = scopedStudents.filter((s) => !(s.uid in skillsCacheRef.current));
    if (missing.length > 0) {
      const fetched = await fetchStudentSkillsMap(missing);
      skillsCacheRef.current = { ...skillsCacheRef.current, ...fetched };
    }
    return skillsCacheRef.current;
  };

  const handleAction = async (mode: 'download' | 'share') => {
    if (scopedStudents.length === 0) {
      setStatusMessage({
        kind: 'error',
        text: 'No students exist in the selected class scope yet.',
      });
      return;
    }

    setBusyMode(mode);
    setStatusMessage(null);
    try {
      const skillsByStudent = await resolveSkillsMap();
      const pdf = await generateClassSkillReportPdf({
        schoolName,
        city,
        board,
        classLabel: selectedLabel,
        preparedByName,
        preparedByRole: role === 'principal' ? 'Principal' : 'Teacher',
        students: scopedStudents,
        skillsByStudent,
        includeDetailedSkills,
      });

      if (mode === 'download') {
        triggerPdfDownload(pdf);
        setStatusMessage({
          kind: 'success',
          text: `Saved ${pdf.filename}. Ready to share or archive for academic review.`,
        });
        return;
      }

      const outcome = await shareOrDownloadPdf(
        pdf,
        `${schoolName} — ${selectedLabel} Skill Report`,
        `Kaushal Setu Class Skill Report for ${selectedLabel} (${schoolName}).`
      );
      if (outcome === 'shared') {
        setStatusMessage({ kind: 'success', text: 'Class Skill Report PDF shared successfully.' });
      } else if (outcome === 'downloaded') {
        setStatusMessage({
          kind: 'success',
          text: `Direct sharing is not supported in this browser, so ${pdf.filename} was downloaded instead.`,
        });
      }
    } catch {
      setStatusMessage({
        kind: 'error',
        text: 'Could not generate the class skill report right now. Please try again.',
      });
    } finally {
      setBusyMode(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs print:hidden">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Create Class Skill Report PDF"
        className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
              <FileBarChart2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold font-display text-slate-900 dark:text-white truncate">
                Create Class Skill Report PDF
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {schoolName} · A4 readiness summary &amp; student skill sheet
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill report dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Class / Section Selector */}
          <div className="space-y-1.5">
            <label
              htmlFor="class-skill-report-scope"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Select Class / Section
            </label>
            <select
              id="class-skill-report-scope"
              value={selectedScope}
              onChange={(e) => {
                setSelectedScope(e.target.value);
                setStatusMessage(null);
              }}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {scopeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Live Snapshot Strip */}
          <div className="grid grid-cols-4 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
            <div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Students
              </div>
              <div className="text-sm font-bold font-mono tabular-nums mt-0.5 text-slate-900 dark:text-white">
                {snapshot.total}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Diagnostic
              </div>
              <div className="text-sm font-bold font-mono tabular-nums mt-0.5 text-indigo-600 dark:text-indigo-400">
                {snapshot.diagPct}%
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Verified
              </div>
              <div className="text-sm font-bold font-mono tabular-nums mt-0.5 text-emerald-600 dark:text-emerald-400">
                {snapshot.verified}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Avg XP
              </div>
              <div className="text-sm font-bold font-mono tabular-nums mt-0.5 text-blue-600 dark:text-blue-400">
                {snapshot.avgXp.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Include individual skill names &amp; quiz scores</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Lists each student&apos;s verified skills, proficiency, and assessment % in the PDF.
                </div>
              </div>
              <input
                type="checkbox"
                checked={includeDetailedSkills}
                onChange={(e) => setIncludeDetailedSkills(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 shrink-0"
              />
            </label>

            {hasDisabledInClass && (
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Include disabled student accounts
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    By default, only active students in the class are included.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeDisabled}
                  onChange={(e) => setIncludeDisabled(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 shrink-0"
                />
              </label>
            )}
          </div>

          {statusMessage && (
            <div
              className={cn(
                'p-3 rounded-xl border text-xs font-medium',
                statusMessage.kind === 'success'
                  ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              )}
            >
              {statusMessage.text}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              disabled={busyMode !== null || scopedStudents.length === 0}
              onClick={() => void handleAction('download')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold text-slate-900 dark:text-white cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{busyMode === 'download' ? 'Creating PDF...' : 'Download Skill Report PDF'}</span>
            </button>
            <button
              type="button"
              disabled={busyMode !== null || scopedStudents.length === 0}
              onClick={() => void handleAction('share')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-4 h-4" />
              <span>{busyMode === 'share' ? 'Opening Share...' : 'Share Report PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
