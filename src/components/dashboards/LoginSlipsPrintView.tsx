import React, { useState } from 'react';
import { Printer, X } from 'lucide-react';
import { StudentRosterDoc } from '../../types/school';
import { SCHOOL_CONTACT } from '../../utils/schoolSecurity';

interface SlipItem {
  key: string;
  classLabel: string;
  displayLabel: string | null;
  rollNumber: string | null;
  studentCode: string | null;
  initialPin: string | null;
}

interface LoginSlipsPrintViewProps {
  open: boolean;
  onClose: () => void;
  schoolName: string;
  mode: 'roster' | 'blank';
  students?: StudentRosterDoc[];
  blankClassLabel?: string;
  blankCount?: number;
  joinCode?: string;
  allowIncludeJoinCode?: boolean;
  initialPins?: Record<string, string>;
}

export function LoginSlipsPrintView({
  open,
  onClose,
  schoolName,
  mode,
  students = [],
  blankClassLabel = 'Class',
  blankCount = 8,
  joinCode,
  allowIncludeJoinCode = false,
  initialPins,
}: LoginSlipsPrintViewProps) {
  const [includeJoinCode, setIncludeJoinCode] = useState(Boolean(joinCode && allowIncludeJoinCode));

  if (!open) return null;

  const siteUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://kaushalsetu.app';

  const slips: SlipItem[] =
    mode === 'blank'
      ? Array.from({ length: blankCount }, (_, i) => ({
          key: `blank-${i}`,
          classLabel: blankClassLabel,
          displayLabel: null,
          rollNumber: null,
          studentCode: null,
          initialPin: null,
        }))
      : students.map((s) => ({
          key: s.uid,
          classLabel: s.classLabel,
          displayLabel: s.displayLabel,
          rollNumber: s.rollNumber,
          studentCode: s.studentCode || null,
          initialPin: initialPins?.[s.uid] || (s.studentCode ? initialPins?.[s.studentCode] : null) || null,
        }));

  const showJoinCode = allowIncludeJoinCode && includeJoinCode && Boolean(joinCode);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/60 backdrop-blur-xs overflow-y-auto print:static print:inset-auto print:bg-white print:backdrop-blur-none print:overflow-visible">
      {/* Screen-only toolbar */}
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="min-w-0">
          <h2 className="text-sm sm:text-base font-bold font-display text-slate-900 dark:text-white truncate">
            {mode === 'blank'
              ? `Blank Onboarding Slips · ${blankClassLabel}`
              : `Student Login Slips (${slips.length})`}
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            All slips include a blank 6-digit PIN box so students write their own PIN privately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {allowIncludeJoinCode && joinCode && (
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={includeJoinCode}
                onChange={(e) => setIncludeJoinCode(e.target.checked)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              <span>Include Join Code ({joinCode})</span>
            </label>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Slips</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close login slips preview"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Printable slip sheet */}
      <div className="flex-1 p-4 sm:p-8 print:p-2">
        <div className="max-w-4xl mx-auto bg-white text-slate-900 rounded-xl shadow-xl p-6 print:max-w-none print:rounded-none print:shadow-none print:p-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 print:grid-cols-2 print:gap-3">
            {slips.map((slip) => (
              <div
                key={slip.key}
                className="border-2 border-dashed border-slate-400 rounded-xl p-4 space-y-2.5 bg-white text-slate-900 break-inside-avoid"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Kaushal Setu · Student Login Slip
                    </div>
                    <div className="text-sm font-bold text-slate-900 truncate">{schoolName}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-slate-300 text-[11px] font-semibold text-slate-800 whitespace-nowrap shrink-0">
                    {slip.classLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wide">Student Name</div>
                    {slip.displayLabel ? (
                      <div className="font-semibold text-slate-900 truncate">{slip.displayLabel}</div>
                    ) : (
                      <div className="border-b border-slate-400 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wide">Roll Number</div>
                    {slip.rollNumber ? (
                      <div className="font-mono font-bold text-slate-900">{slip.rollNumber}</div>
                    ) : (
                      <div className="border-b border-slate-400 h-5" />
                    )}
                  </div>
                </div>

                {slip.studentCode && (
                  <div className="flex items-center justify-between gap-2 text-xs bg-blue-50 border border-blue-200 rounded-md px-2.5 py-1">
                    <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wide">
                      Login ID (Student ID)
                    </span>
                    <span className="font-mono font-bold tracking-wider text-blue-900">
                      {slip.studentCode}
                    </span>
                  </div>
                )}

                <div className="space-y-1">
                  <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                    {slip.initialPin
                      ? 'Initial 6-Digit PIN (keep private)'
                      : 'My 6-Digit PIN (write & keep private)'}
                  </div>
                  <div className="grid grid-cols-6 gap-1.5 max-w-[216px]">
                    {[0, 1, 2, 3, 4, 5].map((box) => (
                      <div
                        key={box}
                        className="h-8 border-2 border-slate-700 rounded-md bg-white flex items-center justify-center font-mono font-bold text-sm text-slate-900"
                      >
                        {slip.initialPin ? slip.initialPin[box] || '' : ''}
                      </div>
                    ))}
                  </div>
                </div>

                {showJoinCode && (
                  <div className="flex items-center justify-between gap-2 text-xs bg-slate-100 border border-slate-300 rounded-md px-2.5 py-1.5">
                    <span className="text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                      First-Time School Join Code
                    </span>
                    <span className="font-mono font-bold tracking-widest text-slate-900">
                      {joinCode}
                    </span>
                  </div>
                )}

                <div className="pt-1 border-t border-slate-200 text-[10px] text-slate-600 flex flex-wrap items-center justify-between gap-1">
                  <span className="truncate font-medium">Website: {siteUrl}</span>
                  <span>
                    Help: {SCHOOL_CONTACT.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
