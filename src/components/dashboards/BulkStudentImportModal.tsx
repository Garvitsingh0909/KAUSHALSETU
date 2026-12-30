import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Printer,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { bulkRegisterStudents } from '../../services/schoolService';
import {
  VALID_GRADES,
  ValidGrade,
  computeSectionId,
  parseBulkStudentsInput,
} from '../../utils/schoolSecurity';
import { BulkStudentRowResult, SectionDoc, StudentRosterDoc } from '../../types/school';
import { cn } from '../../lib/utils';

interface BulkStudentImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  schoolId: string;
  schoolName: string;
  joinCode: string;
  sections: SectionDoc[];
  onComplete: () => void;
  onPrintSlips: (students: StudentRosterDoc[], initialPins: Record<string, string>) => void;
}

const SAMPLE_CSV = `RollNo,FirstName,LastInitial,Grade,Section,PIN
1,Aarav,S,Class 10,A,
2,Priya,M,Class 10,A,482913
3,Rohan,K,Class 10,A,`;

function csvCell(value: unknown): string {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function BulkStudentImportModal({
  isOpen,
  onClose,
  schoolId,
  schoolName,
  joinCode,
  sections,
  onComplete,
  onPrintSlips,
}: BulkStudentImportModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<'input' | 'running' | 'done'>('input');
  const [rawText, setRawText] = useState('');
  const [defaultGrade, setDefaultGrade] = useState<ValidGrade>('Class 10');
  const [defaultSection, setDefaultSection] = useState('A');
  const [progress, setProgress] = useState({ completed: 0, total: 0 });
  const [results, setResults] = useState<BulkStudentRowResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const activeSectionIds = useMemo(() => {
    const set = new Set<string>();
    sections.filter((s) => s.active).forEach((s) => set.add(s.sectionId));
    return set;
  }, [sections]);

  const parsedRows = useMemo(() => {
    if (!rawText.trim()) return [];
    return parseBulkStudentsInput(rawText, defaultGrade, defaultSection);
  }, [rawText, defaultGrade, defaultSection]);

  const previewRows = useMemo(() => {
    return parsedRows.map((row) => {
      const sectionId = computeSectionId(row.grade, row.sectionName);
      const sectionMissing = !row.error && !activeSectionIds.has(sectionId);
      return {
        ...row,
        sectionMissing,
        ready: !row.error && !sectionMissing,
      };
    });
  }, [parsedRows, activeSectionIds]);

  const readyCount = previewRows.filter((r) => r.ready).length;

  const summary = useMemo(() => {
    return {
      created: results.filter((r) => r.status === 'created').length,
      skipped: results.filter((r) => r.status === 'skipped').length,
      errors: results.filter((r) => r.status === 'error').length,
    };
  }, [results]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (step === 'running') return;
    setStep('input');
    setRawText('');
    setResults([]);
    setError(null);
    setProgress({ completed: 0, total: 0 });
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawText(reader.result);
      }
    };
    reader.onerror = () => setError('Could not read that file. Please upload a plain .csv or .txt file.');
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kaushal-setu-bulk-students-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStartImport = async () => {
    const validToRun = previewRows.filter((r) => !r.error);
    if (validToRun.length === 0) {
      setError('No valid rows found to register. Please fix the highlighted errors first.');
      return;
    }
    setError(null);
    setStep('running');
    setProgress({ completed: 0, total: validToRun.length });
    try {
      const batchResults = await bulkRegisterStudents({
        schoolId,
        schoolName,
        joinCode,
        rows: validToRun,
        existingSections: sections,
        onProgress: (completed, total) => setProgress({ completed, total }),
      });
      setResults(batchResults);
      setStep('done');
      onComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bulk registration stopped unexpectedly.');
      setStep('input');
    }
  };

  const handleDownloadCredentialsCsv = () => {
    const header = ['Student ID', 'Roll No', 'First Name', 'Last Initial', 'Class', 'Initial PIN', 'Status', 'Notes'];
    const lines = [
      header.map(csvCell).join(','),
      ...results.map((r) =>
        [
          r.studentCode || '',
          r.rollNumber,
          r.firstName,
          r.lastInitial,
          r.classLabel,
          r.initialPin || '',
          r.status,
          r.message,
        ]
          .map(csvCell)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${schoolId}-bulk-student-credentials.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintCreatedSlips = () => {
    const created = results.filter((r) => r.status === 'created');
    const pinMap: Record<string, string> = {};
    const fakeRoster: StudentRosterDoc[] = created.map((r) => {
      const uid = r.studentCode || `${r.classLabel}-${r.rollNumber}`;
      if (r.initialPin) pinMap[uid] = r.initialPin;
      return {
        uid,
        schoolId,
        studentCode: r.studentCode,
        rollNumber: r.rollNumber,
        firstName: r.firstName,
        lastInitial: r.lastInitial,
        displayLabel: r.lastInitial ? `${r.firstName} ${r.lastInitial}.` : r.firstName,
        grade: r.grade,
        sectionId: computeSectionId(r.grade, r.sectionName),
        classLabel: r.classLabel,
        status: 'active',
        onboardingCompleted: false,
        topDomain: '',
        skillsCount: 0,
        verifiedAssessmentsCount: 0,
        roadmapCompletedCount: 0,
        roadmapTotalCount: 0,
        businessScenariosCount: 0,
        totalXp: 0,
        level: 1,
        rankTitle: 'Explorer',
        streakDays: 1,
        lastActiveDate: new Date().toISOString().slice(0, 10),
        joinCode,
        consentAcknowledged: true,
      };
    });
    onPrintSlips(fakeRoster, pinMap);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="max-w-4xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold font-display truncate">
                Bulk Student Registration
              </h2>
              <p className="text-[11px] text-slate-500 truncate">
                {schoolName} · Auto-generates unique Student IDs &amp; blocks duplicates
              </p>
            </div>
          </div>
          {step !== 'running' && (
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Close bulk registration modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {step === 'input' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.tsv,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Download Template</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500">Defaults:</span>
                  <select
                    value={defaultGrade}
                    onChange={(e) => setDefaultGrade(e.target.value as ValidGrade)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                  >
                    {VALID_GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    maxLength={12}
                    value={defaultSection}
                    onChange={(e) => setDefaultSection(e.target.value.toUpperCase())}
                    placeholder="A"
                    className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Paste CSV or Excel rows (max 100 per batch)
                </label>
                <textarea
                  rows={6}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder={SAMPLE_CSV}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Columns: <span className="font-mono">RollNo, FirstName, LastInitial, Grade, Section, PIN</span>. Leave PIN blank to auto-generate a secure 6-digit PIN. Existing students in the same class &amp; roll number are automatically skipped.
                </p>
              </div>

              {previewRows.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Preview ({previewRows.length} rows parsed)</span>
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {readyCount} ready to register
                    </span>
                  </div>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto max-h-60">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 sticky top-0">
                        <tr>
                          <th className="py-2 px-3">Roll</th>
                          <th className="py-2 px-3">Name</th>
                          <th className="py-2 px-3">Class</th>
                          <th className="py-2 px-3">PIN</th>
                          <th className="py-2 px-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {previewRows.map((row) => (
                          <tr key={`${row.rowIndex}-${row.rollNumber}`}>
                            <td className="py-2 px-3 font-mono">{row.rollNumber || '—'}</td>
                            <td className="py-2 px-3">
                              {row.firstName} {row.lastInitial ? `${row.lastInitial}.` : ''}
                            </td>
                            <td className="py-2 px-3 whitespace-nowrap">
                              {row.grade} {row.sectionName}
                            </td>
                            <td className="py-2 px-3 font-mono text-slate-500">
                              {row.pin || 'Auto'}
                            </td>
                            <td className="py-2 px-3">
                              {row.ready ? (
                                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                  Ready
                                </span>
                              ) : row.sectionMissing ? (
                                <span className="text-amber-700 dark:text-amber-400 font-semibold">
                                  Create section first
                                </span>
                              ) : (
                                <span className="text-rose-700 dark:text-rose-400 font-semibold">
                                  {row.error}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

          {step === 'running' && (
            <div className="py-10 text-center space-y-4">
              <div className="text-sm font-bold font-display">
                Registering students &amp; generating unique Student IDs...
              </div>
              <p className="text-xs text-slate-500">
                Please keep this window open. Your Principal session will remain signed in.
              </p>
              <div className="max-w-md mx-auto space-y-2">
                <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{
                      width: `${progress.total ? Math.round((progress.completed / progress.total) * 100) : 0}%`,
                    }}
                  />
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                  {progress.completed} / {progress.total} processed
                </div>
              </div>
            </div>
          )}

          {step === 'done' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                <strong>Important:</strong> Initial 6-digit PINs are shown <strong>only once right now</strong> and are never saved in readable form. Please download the credentials CSV or print login slips before closing this window.
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">Created</div>
                  <div className="text-xl font-bold font-mono text-emerald-800 dark:text-emerald-200">
                    {summary.created}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                  <div className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">Skipped / Duplicate</div>
                  <div className="text-xl font-bold font-mono text-amber-800 dark:text-amber-200">
                    {summary.skipped}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                  <div className="text-[11px] text-rose-700 dark:text-rose-300 font-medium">Errors</div>
                  <div className="text-xl font-bold font-mono text-rose-800 dark:text-rose-200">
                    {summary.errors}
                  </div>
                </div>
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto max-h-72">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 sticky top-0">
                    <tr>
                      <th className="py-2 px-3">Student ID</th>
                      <th className="py-2 px-3">Roll</th>
                      <th className="py-2 px-3">Name</th>
                      <th className="py-2 px-3">Class</th>
                      <th className="py-2 px-3">Initial PIN</th>
                      <th className="py-2 px-3">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {results.map((r) => (
                      <tr key={`${r.rowIndex}-${r.rollNumber}`}>
                        <td className="py-2 px-3 font-mono font-bold text-blue-700 dark:text-blue-400">
                          {r.studentCode || '—'}
                        </td>
                        <td className="py-2 px-3 font-mono">{r.rollNumber}</td>
                        <td className="py-2 px-3">
                          {r.firstName} {r.lastInitial ? `${r.lastInitial}.` : ''}
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap">{r.classLabel}</td>
                        <td className="py-2 px-3 font-mono font-semibold">{r.initialPin || '—'}</td>
                        <td className="py-2 px-3">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 font-semibold',
                              r.status === 'created'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : r.status === 'skipped'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-rose-700 dark:text-rose-400'
                            )}
                          >
                            {r.status === 'created' && <CheckCircle2 className="w-3.5 h-3.5" />}
                            <span>{r.message}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-end gap-2 shrink-0">
          {step === 'input' && (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={readyCount === 0}
                onClick={() => void handleStartImport()}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
              >
                Register {readyCount} Student{readyCount === 1 ? '' : 's'}
              </button>
            </>
          )}
          {step === 'done' && (
            <>
              <button
                type="button"
                onClick={handleDownloadCredentialsCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Credentials CSV</span>
              </button>
              {summary.created > 0 && (
                <button
                  type="button"
                  onClick={handlePrintCreatedSlips}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Login Slips</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
