import React, { useEffect, useState } from 'react';
import { Download, FileText, Share2, ShieldCheck, X } from 'lucide-react';
import type { SectionDoc, StaffMemberDoc, StudentRosterDoc } from '../../types/school';
import {
  generateLoginDetailsPdf,
  shareOrDownloadPdf,
  triggerPdfDownload,
  type LoginPdfScope,
} from '../../utils/loginDetailsPdf';
import { cn } from '../../lib/utils';

interface ShareLoginPdfModalProps {
  open: boolean;
  onClose: () => void;
  defaultScope?: LoginPdfScope;
  schoolName: string;
  city?: string;
  board?: string;
  allStudents: StudentRosterDoc[];
  filteredStudents: StudentRosterDoc[];
  teachers: StaffMemberDoc[];
  sections: SectionDoc[];
  studentJoinCode?: string;
  teacherInviteCode?: string;
  initialPins?: Record<string, string>;
}

export function ShareLoginPdfModal({
  open,
  onClose,
  defaultScope = 'both',
  schoolName,
  city,
  board,
  allStudents,
  filteredStudents,
  teachers,
  sections,
  studentJoinCode,
  teacherInviteCode,
  initialPins,
}: ShareLoginPdfModalProps) {
  const [scope, setScope] = useState<LoginPdfScope>(defaultScope);
  const [includeStudentCode, setIncludeStudentCode] = useState(Boolean(studentJoinCode));
  const [includeTeacherCode, setIncludeTeacherCode] = useState(Boolean(teacherInviteCode));
  const [useFilteredStudents, setUseFilteredStudents] = useState(false);
  const [busyMode, setBusyMode] = useState<'download' | 'share' | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    setScope(defaultScope);
    setIncludeStudentCode(Boolean(studentJoinCode));
    setIncludeTeacherCode(Boolean(teacherInviteCode));
    setUseFilteredStudents(
      defaultScope === 'students' && filteredStudents.length !== allStudents.length
    );
    setStatusMessage(null);
  }, [open, defaultScope, studentJoinCode, teacherInviteCode, filteredStudents.length, allStudents.length]);

  if (!open) return null;

  const hasFilterDiff = filteredStudents.length !== allStudents.length;
  const studentsForPdf = useFilteredStudents && hasFilterDiff ? filteredStudents : allStudents;
  const includeStudentsSection = scope === 'students' || scope === 'both';
  const includeTeachersSection = scope === 'teachers' || scope === 'both';

  const handleAction = async (mode: 'download' | 'share') => {
    setBusyMode(mode);
    setStatusMessage(null);
    try {
      const pdf = await generateLoginDetailsPdf({
        scope,
        schoolName,
        city,
        board,
        students: studentsForPdf,
        teachers,
        sections,
        studentJoinCode,
        teacherInviteCode,
        includeStudentJoinCode: includeStudentCode,
        includeTeacherInviteCode: includeTeacherCode,
        initialPins,
      });

      if (mode === 'download') {
        triggerPdfDownload(pdf);
        setStatusMessage({
          kind: 'success',
          text: `Saved ${pdf.filename}. You can print it or attach it to WhatsApp or Email.`,
        });
        return;
      }

      const label =
        scope === 'both'
          ? 'Teacher & Student Login Details'
          : scope === 'teachers'
          ? 'Teacher Login Details'
          : 'Student Login Details';
      const outcome = await shareOrDownloadPdf(
        pdf,
        `${schoolName} — ${label}`,
        `Kaushal Setu login details sheet for ${schoolName}.`
      );
      if (outcome === 'shared') {
        setStatusMessage({ kind: 'success', text: 'PDF shared successfully.' });
      } else if (outcome === 'downloaded') {
        setStatusMessage({
          kind: 'success',
          text: `Your browser does not support direct file sharing, so ${pdf.filename} was downloaded instead.`,
        });
      }
    } catch {
      setStatusMessage({
        kind: 'error',
        text: 'Could not generate the PDF right now. Please try again.',
      });
    } finally {
      setBusyMode(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Share Login Details PDF"
        className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold font-display text-slate-900 dark:text-white truncate">
                Share Login Details PDF
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {schoolName} · Print-ready A4 sheets
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF share dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Scope Selector */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Choose what to include
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'students', label: 'Students', count: `${studentsForPdf.length}` },
                  { id: 'teachers', label: 'Teachers', count: `${teachers.length}` },
                  {
                    id: 'both',
                    label: 'Both (Pack)',
                    count: `${teachers.length + studentsForPdf.length}`,
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setScope(item.id);
                    setStatusMessage(null);
                  }}
                  className={cn(
                    'px-3 py-2.5 rounded-xl border text-center transition-colors cursor-pointer',
                    scope === item.id
                      ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-600 text-blue-700 dark:text-blue-300'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  )}
                >
                  <div className="text-xs font-semibold">{item.label}</div>
                  <div className="text-[11px] font-mono tabular-nums opacity-80">
                    {item.count} total
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2.5">
            {includeStudentsSection && studentJoinCode && (
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Include Student Join Code
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Code: <span className="font-mono font-semibold">{studentJoinCode}</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeStudentCode}
                  onChange={(e) => setIncludeStudentCode(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
              </label>
            )}

            {includeTeachersSection && teacherInviteCode && (
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Include Teacher Invite Code
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Code: <span className="font-mono font-semibold">{teacherInviteCode}</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeTeacherCode}
                  onChange={(e) => setIncludeTeacherCode(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
              </label>
            )}

            {includeStudentsSection && hasFilterDiff && (
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Only include current filtered students
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {filteredStudents.length} filtered out of {allStudents.length} total
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={useFilteredStudents}
                  onChange={(e) => setUseFilteredStudents(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
              </label>
            )}
          </div>

          {/* Privacy note */}
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 flex items-start gap-2.5 text-[11px] text-emerald-900 dark:text-emerald-200 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Teacher passwords and previously set student PINs stay private and are never included in the PDF. Students see blank PIN boxes (except newly imported accounts where initial PINs are available).
            </span>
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
              disabled={busyMode !== null}
              onClick={() => void handleAction('download')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold text-slate-900 dark:text-white cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{busyMode === 'download' ? 'Preparing PDF...' : 'Download PDF'}</span>
            </button>
            <button
              type="button"
              disabled={busyMode !== null}
              onClick={() => void handleAction('share')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-4 h-4" />
              <span>{busyMode === 'share' ? 'Opening Share...' : 'Share PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
