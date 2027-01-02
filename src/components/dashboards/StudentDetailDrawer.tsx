import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Award,
  Compass,
  Flame,
  Zap,
  Layers,
  AlertCircle,
  Printer,
  MessageSquare,
  Trash2,
  Send,
  Download,
} from 'lucide-react';
import {
  StudentFeedbackNoteDoc,
  StudentRosterDoc,
  WorkspaceModuleKey,
} from '../../types/school';
import {
  addStudentFeedbackNote,
  deleteStudentFeedbackNote,
  fetchStudentFeedbackNotes,
  fetchStudentWorkspaceModules,
} from '../../services/schoolService';
import { useAuth } from '../../context/AuthContext';
import {
  getSandboxFeedbackNotes,
  getSandboxStudentModules,
} from '../../data/sandboxDemoData';
import { FIELD_LIMITS, SCHOOL_CONTACT } from '../../utils/schoolSecurity';
import { generateStudentSkillReportPdf } from '../../utils/studentTranscriptPdf';
import { triggerPdfDownload } from '../../utils/loginDetailsPdf';

interface StudentDetailDrawerProps {
  student: StudentRosterDoc | null;
  schoolName?: string;
  onClose: () => void;
}

interface StoredSkillRow {
  skillId?: string;
  proficiency?: string;
  evidenceLevel?: string;
  latestScorePercentage?: number;
}

interface StoredActionRow {
  title?: string;
  status?: string;
}

function formatNoteDate(createdAt: unknown): string {
  if (!createdAt || typeof createdAt !== 'object') return 'Just now';
  const obj = createdAt as { toDate?: () => Date; seconds?: number };
  if (typeof obj.toDate === 'function') {
    return obj.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  if (typeof obj.seconds === 'number') {
    return new Date(obj.seconds * 1000).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }
  return 'Just now';
}

export function StudentDetailDrawer({
  student,
  schoolName = 'Kaushal Setu School',
  onClose,
}: StudentDetailDrawerProps) {
  const { firebaseUser, userRole, staffProfile, isSandbox } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modules, setModules] = useState<Partial<Record<WorkspaceModuleKey, Record<string, unknown>>>>({});

  const [notes, setNotes] = useState<StudentFeedbackNoteDoc[]>([]);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteError, setNoteError] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);
  const [deletingNoteId, setDeletingNoteId] = useState<string | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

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

  useEffect(() => {
    if (!student) return;
    let active = true;
    setLoading(true);
    setError(null);
    setNoteError(null);
    setNoteDraft('');
    setModules({});
    setNotes([]);

    if (isSandbox) {
      setModules(getSandboxStudentModules());
      setNotes(getSandboxFeedbackNotes());
      setLoading(false);
      return;
    }

    Promise.all([
      fetchStudentWorkspaceModules(student.uid, student.schoolId),
      fetchStudentFeedbackNotes(student.uid, student.schoolId).catch(() => [] as StudentFeedbackNoteDoc[]),
    ])
      .then(([modData, noteRows]) => {
        if (!active) return;
        setModules(modData);
        setNotes(noteRows);
      })
      .catch(() => {
        if (active) setError('Could not load detailed module progress right now. Please try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [student, isSandbox]);

  if (!student) return null;

  const canWriteNotes =
    Boolean(firebaseUser) &&
    (userRole?.role === 'principal' || userRole?.role === 'teacher' || userRole?.role === 'admin');

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !canWriteNotes) return;
    const clean = noteDraft.trim();
    if (!clean) return;
    setSavingNote(true);
    setNoteError(null);
    try {
      const created = await addStudentFeedbackNote({
        schoolId: student.schoolId,
        studentUid: student.uid,
        authorUid: firebaseUser.uid,
        authorName:
          staffProfile?.fullName ||
          (userRole?.role === 'teacher' ? 'Teacher' : 'Principal'),
        authorRole: userRole?.role === 'teacher' ? 'teacher' : 'principal',
        body: clean,
      });
      setNotes((prev) => [created, ...prev]);
      setNoteDraft('');
    } catch {
      setNoteError('Could not save feedback note right now. Please try again.');
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (isSandbox || !firebaseUser) return;
    setDeletingNoteId(noteId);
    setNoteError(null);
    try {
      await deleteStudentFeedbackNote(student.uid, noteId, student.schoolId);
      setNotes((prev) => prev.filter((n) => n.noteId !== noteId));
    } catch {
      setNoteError('Could not remove that feedback note.');
    } finally {
      setDeletingNoteId(null);
    }
  };

  const interestResult = modules.interest?.result as
    | { summaryLabel?: string; topDomains?: string[]; domainPercentages?: Record<string, number> }
    | null
    | undefined;
  const userSkills = (Array.isArray(modules.skills?.userSkills) ? modules.skills?.userSkills : []) as StoredSkillRow[];
  const roadmapActions = (
    Array.isArray(modules.roadmap?.actions) ? modules.roadmap?.actions : []
  ) as StoredActionRow[];

  const completedPct =
    student.roadmapTotalCount > 0
      ? Math.round((student.roadmapCompletedCount / student.roadmapTotalCount) * 100)
      : 0;
  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handlePrintStudentReport = () => {
    document.body.classList.remove('ks-printing-certificate');
    document.body.classList.add('ks-printing-document');
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  const handleDownloadStudentPdf = async () => {
    setDownloadingPdf(true);
    try {
      const scoredList = userSkills
        .map((s) => s.latestScorePercentage)
        .filter((v): v is number => typeof v === 'number');
      const avgScore =
        scoredList.length > 0
          ? Math.round(scoredList.reduce((sum, v) => sum + v, 0) / scoredList.length)
          : 0;

      const domains = interestResult?.domainPercentages
        ? Object.entries(interestResult.domainPercentages).map(([domain, pct]) => ({
            domain,
            count: 1,
            avgScore: Math.round(Number(pct) || 0),
          }))
        : student.topDomain
        ? [{ domain: student.topDomain, count: userSkills.length || 1, avgScore: avgScore || null }]
        : [];

      const serial = `KS-${student.studentCode || student.rollNumber}-${new Date().getFullYear()}`;
      const pdf = await generateStudentSkillReportPdf({
        studentName: student.displayLabel,
        studentCode: student.studentCode,
        rollNumber: student.rollNumber,
        schoolName,
        gradeLabel: student.classLabel,
        verificationSerial: serial,
        leadingTrack: student.topDomain || 'Applied Skills',
        activeSkillsCount: userSkills.length || student.skillsCount,
        verifiedCount: student.verifiedAssessmentsCount,
        averageScore: avgScore,
        projectsCompleted: student.roadmapCompletedCount,
        projectsTotal: student.roadmapTotalCount,
        totalXp: student.totalXp,
        streakDays: student.streakDays,
        roadmapPct: completedPct,
        domains,
        skills: userSkills.map((s) => ({
          name: (s.skillId || 'skill')
            .replace(/_/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase()),
          category: student.topDomain || 'Applied',
          tier: s.proficiency || 'Developing',
          evidence: s.evidenceLevel || 'Recorded',
          lastAssessed: todayFormatted,
          score: typeof s.latestScorePercentage === 'number' ? Math.round(s.latestScorePercentage) : undefined,
        })),
        pathways: roadmapActions.slice(0, 8).map((act) => ({
          title: act.title || 'Action step',
          subtitle: 'Personal Career Roadmap Milestone',
          badgeText:
            act.status === 'completed'
              ? 'Completed'
              : act.status === 'in-progress'
              ? 'In Progress'
              : 'Pending',
        })),
        notes: notes.map((n) => ({
          authorName: n.authorName,
          authorRole: n.authorRole === 'principal' ? 'Principal' : 'Teacher',
          dateLabel: formatNoteDate(n.createdAt),
          body: n.body,
        })),
        preparedByLabel: `Reviewed by ${
          staffProfile?.fullName || (userRole?.role === 'teacher' ? 'Teacher' : 'Principal')
        }`,
      });

      triggerPdfDownload(pdf);
    } finally {
      setDownloadingPdf(false);
    }
  };

  return createPortal(
    <div className="print-portal-root fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${student.displayLabel} progress details`}
        className="print-sheet w-full max-w-lg bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full overflow-y-auto flex flex-col shadow-2xl"
      >
        {/* Print-only Formal Report Card Header */}
        <div className="hidden print:block px-6 pt-6 pb-4 border-b-2 border-slate-900 space-y-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Kaushal Setu · Student Competency Report Card
              </p>
              <h1 className="text-2xl font-bold text-slate-900 font-display">{schoolName}</h1>
            </div>
            <div className="text-right text-xs text-slate-600">
              <div>Generated: {todayFormatted}</div>
              <div>{SCHOOL_CONTACT.email}</div>
            </div>
          </div>
          <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-800">
            <div>
              <span className="text-slate-500">Student:</span>{' '}
              <span className="font-semibold">{student.displayLabel}</span>
            </div>
            <div>
              <span className="text-slate-500">Student ID:</span>{' '}
              <span className="font-semibold font-mono">{student.studentCode || '—'}</span>
            </div>
            <div>
              <span className="text-slate-500">Class:</span>{' '}
              <span className="font-semibold">{student.classLabel}</span>
            </div>
            <div>
              <span className="text-slate-500">Roll No:</span>{' '}
              <span className="font-semibold font-mono">{student.rollNumber}</span>
            </div>
          </div>
        </div>

        {/* Screen Drawer Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between gap-3 print:hidden">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display truncate">
              {student.displayLabel}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {student.studentCode ? (
                <>
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                    {student.studentCode}
                  </span>
                  {' · '}
                </>
              ) : null}
              {student.classLabel} · Roll No.{' '}
              <span className="font-mono tabular-nums">{student.rollNumber}</span>
              {' · '}
              {student.status === 'active' ? 'Active' : 'Disabled'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={loading || downloadingPdf}
              onClick={() => void handleDownloadStudentPdf()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloadingPdf ? 'Creating PDF...' : 'Skill Report PDF'}</span>
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handlePrintStudentReport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close student details"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6 flex-1">
          {/* Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-5">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Total XP</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900 mt-0.5">
                {student.totalXp.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Streak</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900 mt-0.5">
                {student.streakDays}d
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Verified</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900 mt-0.5">
                {student.verifiedAssessmentsCount}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Roadmap</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900 mt-0.5">
                {completedPct}%
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2 print:hidden">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="space-y-3 print:hidden">
              <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
              <div className="h-16 w-full bg-slate-100 dark:bg-slate-800/70 rounded-xl animate-pulse" />
              <div className="h-24 w-full bg-slate-100 dark:bg-slate-800/70 rounded-xl animate-pulse" />
            </div>
          ) : (
            <>
              {/* Interest Profile */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white print:text-slate-900 font-display flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Interest Diagnostic</span>
                </h3>
                {interestResult?.summaryLabel ? (
                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 print:text-slate-700">
                    <p className="font-semibold text-slate-900 dark:text-white print:text-slate-900">
                      {interestResult.summaryLabel}
                    </p>
                    {Array.isArray(interestResult.topDomains) && interestResult.topDomains.length > 0 && (
                      <p>Top domains: {interestResult.topDomains.join(' · ')}</p>
                    )}
                    {interestResult.domainPercentages && (
                      <div className="space-y-1.5 pt-1">
                        {Object.entries(interestResult.domainPercentages).map(([domain, pct]) => (
                          <div key={domain} className="space-y-1">
                            <div className="flex justify-between text-[11px]">
                              <span>{domain}</span>
                              <span className="font-mono tabular-nums">
                                {Math.round(Number(pct) || 0)}%
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 print:bg-slate-200 overflow-hidden">
                              <div
                                className="h-full bg-blue-600 dark:bg-blue-500 rounded-full"
                                style={{ width: `${Math.min(100, Math.max(0, Number(pct) || 0))}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    {student.onboardingCompleted
                      ? 'Interest profile summary is not synced yet.'
                      : 'Student has not completed the 20-question diagnostic yet.'}
                  </p>
                )}
              </section>

              {/* Skills Breakdown (Automatic quiz verification only) */}
              <section className="space-y-2 border-t border-slate-200 dark:border-slate-800 print:border-slate-300 pt-5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white print:text-slate-900 font-display">
                  Skills &amp; Assessments ({userSkills.length})
                </h3>
                {userSkills.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    No skills added yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 print:divide-slate-200 border border-slate-200 dark:border-slate-800 print:border-slate-300 rounded-xl overflow-hidden">
                    {userSkills.slice(0, 15).map((s, idx) => (
                      <div
                        key={s.skillId || idx}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-slate-900 dark:text-white print:text-slate-900 truncate capitalize">
                            {(s.skillId || 'skill').replace(/_/g, ' ')}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600">
                            {s.proficiency || 'Beginner'} · {s.evidenceLevel || 'Unverified'}
                          </div>
                        </div>
                        {typeof s.latestScorePercentage === 'number' && (
                          <span className="font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400 shrink-0">
                            {Math.round(s.latestScorePercentage)}%
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Roadmap Snapshot */}
              <section className="space-y-2 border-t border-slate-200 dark:border-slate-800 print:border-slate-300 pt-5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white print:text-slate-900 font-display">
                  Roadmap Actions ({student.roadmapCompletedCount}/{student.roadmapTotalCount})
                </h3>
                {roadmapActions.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    No roadmap action items created yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {roadmapActions.slice(0, 10).map((act, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-slate-100 dark:border-slate-800/80 print:border-slate-200 last:border-0"
                      >
                        <span className="text-slate-700 dark:text-slate-200 print:text-slate-800 truncate">
                          {act.title || 'Action step'}
                        </span>
                        <span
                          className={
                            act.status === 'completed'
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold shrink-0'
                              : 'text-slate-500 dark:text-slate-400 shrink-0'
                          }
                        >
                          {act.status === 'completed'
                            ? 'Done'
                            : act.status === 'in-progress'
                            ? 'In progress'
                            : 'Pending'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Teacher & Principal Feedback Notes */}
              <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 print:border-slate-300 pt-5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white print:text-slate-900 font-display flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Teacher &amp; Principal Remarks ({notes.length})</span>
                </h3>

                {noteError && (
                  <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 print:hidden">
                    {noteError}
                  </div>
                )}

                {canWriteNotes && (
                  <form onSubmit={handleAddNote} className="space-y-2 print:hidden">
                    <textarea
                      rows={2}
                      maxLength={FIELD_LIMITS.noteBodyMax}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder="Add a brief encouragement, observation, or follow-up remark..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400 font-mono tabular-nums">
                        {noteDraft.length}/{FIELD_LIMITS.noteBodyMax}
                      </span>
                      <button
                        type="submit"
                        disabled={savingNote || !noteDraft.trim()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Send className="w-3 h-3" />
                        <span>{savingNote ? 'Saving...' : 'Add Note'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {notes.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                    No staff remarks recorded yet.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {notes.map((n) => {
                      const canDelete =
                        !isSandbox &&
                        Boolean(firebaseUser) &&
                        (userRole?.role === 'principal' ||
                          userRole?.role === 'admin' ||
                          n.authorUid === firebaseUser?.uid);
                      return (
                        <div
                          key={n.noteId}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 print:bg-slate-50 border border-slate-200 dark:border-slate-800 print:border-slate-300 space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-900 dark:text-white print:text-slate-900">
                              {n.authorName}{' '}
                              <span className="font-normal text-slate-500 dark:text-slate-400">
                                ({n.authorRole === 'principal' ? 'Principal' : 'Teacher'}) ·{' '}
                                {formatNoteDate(n.createdAt)}
                              </span>
                            </span>
                            {canDelete && (
                              <button
                                type="button"
                                disabled={deletingNoteId === n.noteId}
                                onClick={() => void handleDeleteNote(n.noteId)}
                                aria-label="Delete feedback note"
                                className="p-1 rounded text-slate-400 hover:text-rose-600 cursor-pointer print:hidden disabled:opacity-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <p className="text-slate-700 dark:text-slate-200 print:text-slate-800 leading-relaxed whitespace-pre-wrap">
                            {n.body}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Print-only Signature Footer */}
              <div className="hidden print:grid grid-cols-2 gap-8 pt-10 mt-6 border-t border-slate-300 text-xs text-slate-700">
                <div>
                  <div className="border-b border-slate-400 h-8 mb-1" />
                  <div>Class Teacher Signature</div>
                </div>
                <div>
                  <div className="border-b border-slate-400 h-8 mb-1" />
                  <div>Principal Signature</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 dark:text-slate-500 pt-2 print:hidden">
                Quiz scores and verification badges update automatically from student assessments.
              </p>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
