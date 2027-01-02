import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  Eye,
  KeyRound,
  LogOut,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Sun,
  Upload,
  Users,
  Award,
  Zap,
  GraduationCap,
  Printer,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  createSchoolSection,
  fetchSchoolDashboardData,
  moveStudentToSection,
  rotateSchoolCode,
  toggleSectionActive,
  updateSchoolSettings,
  updateStudentAccountStatus,
  updateTeacherStatusAndSections,
} from '../services/schoolService';
import {
  SchoolDoc,
  SchoolSecretsDoc,
  SectionDoc,
  StaffMemberDoc,
  StudentRosterDoc,
} from '../types/school';
import {
  DEFAULT_SCHOOL_ID,
  escapeCsvCell,
  getDaysSinceActive,
  isStudentInactive,
  matchesAttentionFilter,
  SCHOOL_CONTACT,
  StudentAttentionFilter,
  VALID_GRADES,
  ValidGrade,
} from '../utils/schoolSecurity';
import { StudentDetailDrawer } from '../components/dashboards/StudentDetailDrawer';
import { ProgressCharts } from '../components/dashboards/ProgressCharts';
import { LoginSlipsPrintView } from '../components/dashboards/LoginSlipsPrintView';
import { BulkStudentImportModal } from '../components/dashboards/BulkStudentImportModal';
import { ShareLoginPdfModal } from '../components/dashboards/ShareLoginPdfModal';
import type { LoginPdfScope } from '../utils/loginDetailsPdf';
import {
  SANDBOX_SCHOOL,
  SANDBOX_SECRETS,
  SANDBOX_SECTIONS,
  SANDBOX_STAFF,
  SANDBOX_STUDENTS,
} from '../data/sandboxDemoData';
import { cn } from '../lib/utils';

const SANDBOX_NOTICE = 'Test mode — sample data only; changes are not saved.';

type PrincipalTab = 'overview' | 'students' | 'teachers' | 'sections' | 'settings';

interface PrincipalDashboardProps {
  schoolIdOverride?: string;
  onBackToAdmin?: () => void;
}

export default function PrincipalDashboard({
  schoolIdOverride,
  onBackToAdmin,
}: PrincipalDashboardProps = {}) {
  const { signOutAndClear, staffProfile, isSandbox } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const activeSchoolId = schoolIdOverride || staffProfile?.schoolId || DEFAULT_SCHOOL_ID;

  const [tab, setTab] = useState<PrincipalTab>('overview');
  const [school, setSchool] = useState<SchoolDoc | null>(null);
  const [secrets, setSecrets] = useState<SchoolSecretsDoc | null>(null);
  const [sections, setSections] = useState<SectionDoc[]>([]);
  const [staff, setStaff] = useState<StaffMemberDoc[]>([]);
  const [students, setStudents] = useState<StudentRosterDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Filters & Modals
  const [studentSearch, setStudentSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | ValidGrade>('all');
  const [attentionFilter, setAttentionFilter] = useState<StudentAttentionFilter>('all');
  const [activeStudent, setActiveStudent] = useState<StudentRosterDoc | null>(null);
  const [movingStudent, setMovingStudent] = useState<StudentRosterDoc | null>(null);
  const [targetSectionId, setTargetSectionId] = useState('');
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [slipModal, setSlipModal] = useState<
    | null
    | { mode: 'roster' }
    | { mode: 'blank'; classLabel: string }
    | { mode: 'bulk'; students: StudentRosterDoc[]; initialPins: Record<string, string> }
  >(null);
  const [pdfModalScope, setPdfModalScope] = useState<LoginPdfScope | null>(null);

  // Forms
  const [newGrade, setNewGrade] = useState<ValidGrade>('Class 8');
  const [newSectionName, setNewSectionName] = useState('');
  const [schoolNameDraft, setSchoolNameDraft] = useState('');
  const [contactPhoneDraft, setContactPhoneDraft] = useState('');
  const [cityDraft, setCityDraft] = useState('');
  const [boardDraft, setBoardDraft] = useState('');

  const showNotice = (msg: string) => {
    setNotice(msg);
    setError(null);
    window.setTimeout(() => setNotice(null), 3500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (isSandbox) {
      setSchool(SANDBOX_SCHOOL);
      setSchoolNameDraft(SANDBOX_SCHOOL.schoolName);
      setCityDraft(SANDBOX_SCHOOL.city || '');
      setBoardDraft(SANDBOX_SCHOOL.board || '');
      setContactPhoneDraft('');
      setSecrets(SANDBOX_SECRETS);
      setSections(SANDBOX_SECTIONS);
      setStaff(SANDBOX_STAFF);
      setStudents(SANDBOX_STUDENTS);
      setLoading(false);
      return;
    }
    try {
      const data = await fetchSchoolDashboardData(activeSchoolId);
      setSchool(data.school);
      setSchoolNameDraft(data.school?.schoolName || 'Kaushal Setu School');
      setCityDraft(data.school?.city || '');
      setBoardDraft(data.school?.board || '');
      setContactPhoneDraft(
        data.school?.contactPhone && data.school.contactPhone !== 'Not provided'
          ? data.school.contactPhone
          : ''
      );
      setSecrets(data.secrets);
      setSections(data.sections);
      setStaff(data.staff);
      setStudents(data.students);
    } catch {
      setError('Could not load school records right now. Please check your connection and retry.');
    } finally {
      setLoading(false);
    }
  }, [activeSchoolId, isSandbox]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const activeSections = useMemo(() => sections.filter((s) => s.active), [sections]);
  const teachers = useMemo(() => staff.filter((m) => m.role === 'teacher'), [staff]);
  const pendingTeachersCount = useMemo(
    () => teachers.filter((t) => t.status === 'pending').length,
    [teachers]
  );

  const gradeScopedStudents = useMemo(() => {
    if (gradeFilter === 'all') return students;
    return students.filter((s) => s.grade === gradeFilter);
  }, [students, gradeFilter]);

  const attentionCounts = useMemo(() => {
    return {
      inactive: gradeScopedStudents.filter((s) => matchesAttentionFilter(s, 'inactive')).length,
      noDiag: gradeScopedStudents.filter((s) => matchesAttentionFilter(s, 'no-diagnostic')).length,
      lowProgress: gradeScopedStudents.filter((s) => matchesAttentionFilter(s, 'low-progress')).length,
      disabled: gradeScopedStudents.filter((s) => matchesAttentionFilter(s, 'disabled')).length,
    };
  }, [gradeScopedStudents]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return gradeScopedStudents.filter((s) => {
      if (!matchesAttentionFilter(s, attentionFilter)) return false;
      if (!q) return true;
      return (
        s.displayLabel.toLowerCase().includes(q) ||
        (s.studentCode || '').toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.classLabel.toLowerCase().includes(q) ||
        s.topDomain.toLowerCase().includes(q)
      );
    });
  }, [gradeScopedStudents, attentionFilter, studentSearch]);

  const schoolKpis = useMemo(() => {
    const activeStudents = students.filter((s) => s.status === 'active');
    const total = activeStudents.length;
    const diagDone = activeStudents.filter((s) => s.onboardingCompleted).length;
    const verified = activeStudents.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
    const avgXp = total > 0 ? Math.round(activeStudents.reduce((sum, s) => sum + s.totalXp, 0) / total) : 0;
    return {
      totalStudents: total,
      diagPct: total > 0 ? Math.round((diagDone / total) * 100) : 0,
      verifiedAssessments: verified,
      avgXp,
    };
  }, [students]);

  const gradeSummary = useMemo(() => {
    return VALID_GRADES.map((g) => {
      const list = students.filter((s) => s.grade === g && s.status === 'active');
      const diagDone = list.filter((s) => s.onboardingCompleted).length;
      const totalXp = list.reduce((sum, s) => sum + s.totalXp, 0);
      return {
        grade: g,
        count: list.length,
        diagPct: list.length > 0 ? Math.round((diagDone / list.length) * 100) : 0,
        avgXp: list.length > 0 ? Math.round(totalXp / list.length) : 0,
      };
    });
  }, [students]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setError('Could not copy automatically. Please highlight and copy the code.');
    }
  };

  const handleRotateCode = async (type: 'student' | 'teacher') => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    if (!secrets || !school) return;
    setBusyId(`rotate-${type}`);
    setError(null);
    try {
      const next = await rotateSchoolCode({
        schoolId: activeSchoolId,
        school,
        type,
        currentSecrets: secrets,
      });
      setSecrets(next);
      showNotice(
        type === 'student'
          ? 'New Student Join Code generated. Previous code is now disabled.'
          : 'New Teacher Invite Code generated. Previous code is now disabled.'
      );
    } catch {
      setError('Failed to rotate code. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveSchoolSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    if (!school) return;
    setBusyId('school-settings');
    setError(null);
    try {
      const trimmedPhone = contactPhoneDraft.trim();
      await updateSchoolSettings(
        {
          schoolName: schoolNameDraft,
          enrollmentOpen: school.enrollmentOpen,
          leaderboardEnabled: school.leaderboardEnabled !== false,
          contactPhone: trimmedPhone.length >= 7 ? trimmedPhone : undefined,
          city: cityDraft,
          board: boardDraft,
          secrets,
        },
        activeSchoolId
      );
      setSchool((prev) =>
        prev
          ? {
              ...prev,
              schoolName: schoolNameDraft.trim() || prev.schoolName,
              city: cityDraft.trim(),
              board: boardDraft.trim(),
              contactPhone: trimmedPhone.length >= 7 ? trimmedPhone : prev.contactPhone,
            }
          : prev
      );
      showNotice('School settings saved.');
    } catch {
      setError('Could not save school settings.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleEnrollment = async () => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    if (!school) return;
    setBusyId('enrollment-toggle');
    setError(null);
    try {
      const nextOpen = !school.enrollmentOpen;
      await updateSchoolSettings(
        {
          schoolName: school.schoolName,
          enrollmentOpen: nextOpen,
          leaderboardEnabled: school.leaderboardEnabled !== false,
          secrets,
        },
        activeSchoolId
      );
      setSchool((prev) => (prev ? { ...prev, enrollmentOpen: nextOpen } : prev));
      showNotice(nextOpen ? 'Student enrollment reopened.' : 'Student enrollment paused.');
    } catch {
      setError('Could not update enrollment status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleLeaderboard = async () => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    if (!school) return;
    setBusyId('leaderboard-toggle');
    setError(null);
    try {
      const nextEnabled = school.leaderboardEnabled === false;
      await updateSchoolSettings(
        {
          schoolName: school.schoolName,
          enrollmentOpen: school.enrollmentOpen,
          leaderboardEnabled: nextEnabled,
          secrets,
        },
        activeSchoolId
      );
      setSchool((prev) => (prev ? { ...prev, leaderboardEnabled: nextEnabled } : prev));
      showNotice(
        nextEnabled
          ? 'School leaderboard is now visible to students.'
          : 'School leaderboard is now hidden. Student quests and trophies stay active.'
      );
    } catch {
      setError('Could not update leaderboard visibility.');
    } finally {
      setBusyId(null);
    }
  };

  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    setBusyId('add-section');
    setError(null);
    try {
      const created = await createSchoolSection(
        { grade: newGrade, sectionName: newSectionName },
        activeSchoolId
      );
      setSections((prev) => {
        const filtered = prev.filter((s) => s.sectionId !== created.sectionId);
        return [...filtered, created].sort((a, b) => a.label.localeCompare(b.label));
      });
      setNewSectionName('');
      showNotice(`Added section ${created.label}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add section.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleSection = async (sec: SectionDoc) => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    setBusyId(sec.sectionId);
    setError(null);
    try {
      await toggleSectionActive(sec.sectionId, !sec.active, activeSchoolId);
      setSections((prev) =>
        prev.map((s) => (s.sectionId === sec.sectionId ? { ...s, active: !s.active } : s))
      );
      showNotice(`${sec.label} ${!sec.active ? 'reactivated' : 'archived'}.`);
    } catch {
      setError('Could not update section status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleTeacherStatus = async (
    teacher: StaffMemberDoc,
    status: 'active' | 'pending' | 'disabled'
  ) => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    setBusyId(teacher.uid);
    setError(null);
    try {
      await updateTeacherStatusAndSections(
        {
          teacherUid: teacher.uid,
          status,
          assignedSectionIds: teacher.assignedSectionIds,
        },
        activeSchoolId
      );
      setStaff((prev) => prev.map((m) => (m.uid === teacher.uid ? { ...m, status } : m)));
      showNotice(`${teacher.fullName} is now ${status}.`);
    } catch {
      setError('Could not update teacher status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleTeacherSection = async (teacher: StaffMemberDoc, sectionId: string) => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    const exists = teacher.assignedSectionIds.includes(sectionId);
    const nextIds = exists
      ? teacher.assignedSectionIds.filter((id) => id !== sectionId)
      : [...teacher.assignedSectionIds, sectionId];

    setBusyId(`${teacher.uid}-${sectionId}`);
    setError(null);
    try {
      await updateTeacherStatusAndSections(
        {
          teacherUid: teacher.uid,
          status: teacher.status,
          assignedSectionIds: nextIds,
        },
        activeSchoolId
      );
      setStaff((prev) =>
        prev.map((m) => (m.uid === teacher.uid ? { ...m, assignedSectionIds: nextIds } : m))
      );
    } catch {
      setError('Could not update assigned section.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleStudentStatus = async (student: StudentRosterDoc) => {
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      return;
    }
    const nextStatus = student.status === 'active' ? 'disabled' : 'active';
    setBusyId(student.uid);
    setError(null);
    try {
      await updateStudentAccountStatus(
        student.uid,
        nextStatus,
        activeSchoolId,
        student.studentCode
      );
      setStudents((prev) =>
        prev.map((s) => (s.uid === student.uid ? { ...s, status: nextStatus } : s))
      );
      showNotice(`${student.displayLabel} marked as ${nextStatus}.`);
    } catch {
      setError('Could not update student account status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmMoveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSandbox) {
      showNotice(SANDBOX_NOTICE);
      setMovingStudent(null);
      setTargetSectionId('');
      return;
    }
    if (!movingStudent || !targetSectionId) return;
    const sec = activeSections.find((s) => s.sectionId === targetSectionId);
    if (!sec) return;
    setBusyId(`move-${movingStudent.uid}`);
    setError(null);
    try {
      await moveStudentToSection({
        schoolId: activeSchoolId,
        studentUid: movingStudent.uid,
        targetSection: { sectionId: sec.sectionId, grade: sec.grade, label: sec.label },
      });
      setStudents((prev) =>
        prev.map((s) =>
          s.uid === movingStudent.uid
            ? { ...s, grade: sec.grade, sectionId: sec.sectionId, classLabel: sec.label }
            : s
        )
      );
      showNotice(`Moved ${movingStudent.displayLabel} to ${sec.label}.`);
      setMovingStudent(null);
      setTargetSectionId('');
    } catch {
      setError('Could not move student to the selected section. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const handleExportSchoolCsv = () => {
    const header = [
      'Student ID',
      'Roll Number',
      'Student',
      'Class',
      'Status',
      'Diagnostic Done',
      'Top Domain',
      'Skills',
      'Verified Assessments',
      'Roadmap Done',
      'Total XP',
      'Level',
      'Streak Days',
      'Last Active',
    ];
    const rows = filteredStudents.map((s) => [
      s.studentCode || '-',
      s.rollNumber,
      s.displayLabel,
      s.classLabel,
      s.status,
      s.onboardingCompleted ? 'Yes' : 'No',
      s.topDomain || '-',
      s.skillsCount,
      s.verifiedAssessmentsCount,
      `${s.roadmapCompletedCount}/${s.roadmapTotalCount}`,
      s.totalXp,
      s.level,
      s.streakDays,
      s.lastActiveDate || '-',
    ]);
    const csv = [header, ...rows]
      .map((line) => line.map((c) => escapeCsvCell(c)).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${activeSchoolId}-school-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3.5 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {onBackToAdmin && (
              <button
                type="button"
                onClick={onBackToAdmin}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer shrink-0 whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Schools</span>
              </button>
            )}
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white truncate">
                Principal Dashboard · {school?.schoolName || 'Kaushal Setu School'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {school?.contactEmail || SCHOOL_CONTACT.email} · Enrollment:{' '}
                {school?.enrollmentOpen ? 'Open' : 'Paused'} · Leaderboard:{' '}
                {school?.leaderboardEnabled === false ? 'Off' : 'On'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadAll()}
              aria-label="Refresh school data"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => void signOutAndClear()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6 flex-1 print:hidden">
        {/* Tabs */}
        <nav className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'students', label: `Students (${students.length})` },
              {
                id: 'teachers',
                label: pendingTeachersCount > 0 ? `Teachers (${pendingTeachersCount} pending)` : `Teachers (${teachers.length})`,
              },
              { id: 'sections', label: `Classes 8–12 (${activeSections.length})` },
              { id: 'settings', label: 'Codes & Privacy' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                'px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                tab === item.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {notice && (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 font-medium">
            {notice}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {tab === 'overview' && (
              <div className="space-y-6">
                <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>Active Students</span>
                    </div>
                    <div className="text-2xl font-bold font-mono tabular-nums mt-1">
                      {schoolKpis.totalStudents}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>Diagnostic Done</span>
                    </div>
                    <div className="text-2xl font-bold font-mono tabular-nums mt-1">
                      {schoolKpis.diagPct}%
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Verified Skills</span>
                    </div>
                    <div className="text-2xl font-bold font-mono tabular-nums mt-1">
                      {schoolKpis.verifiedAssessments}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>School Avg XP</span>
                    </div>
                    <div className="text-2xl font-bold font-mono tabular-nums mt-1">
                      {schoolKpis.avgXp.toLocaleString('en-IN')}
                    </div>
                  </div>
                </section>

                {/* Active Join Code Banner */}
                {secrets && (
                  <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>Active Student School Join Code</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Share this code with students during onboarding week so they can join with their Roll Number + 6-digit PIN.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono font-bold tracking-widest text-sm tabular-nums">
                        {secrets.studentJoinCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopy('student-code', secrets.studentJoinCode)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === 'student-code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === 'student-code' ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPdfModalScope('both')}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share Login PDF</span>
                      </button>
                    </div>
                  </section>
                )}

                {/* Grade & Domain Visual Charts */}
                <ProgressCharts
                  students={students}
                  groupBy="grade"
                  title="Class 8–12 Progress"
                />

                {/* Grade-by-Grade Comparison */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                  <h2 className="text-sm font-bold font-display">Class 8–12 Participation</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                        <tr>
                          <th className="py-2 pr-4 font-semibold">Grade</th>
                          <th className="py-2 px-4 font-semibold text-right">Students</th>
                          <th className="py-2 px-4 font-semibold text-right">Diagnostic %</th>
                          <th className="py-2 pl-4 font-semibold text-right">Avg XP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {gradeSummary.map((row) => (
                          <tr key={row.grade}>
                            <td className="py-2.5 pr-4 font-semibold">{row.grade}</td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.count}</td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.diagPct}%</td>
                            <td className="py-2.5 pl-4 text-right font-mono tabular-nums text-blue-700 dark:text-blue-400">
                              {row.avgXp.toLocaleString('en-IN')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            {/* STUDENTS TAB */}
            {tab === 'students' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                        placeholder="Search student, roll no, class..."
                        className="pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs w-60 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <select
                      aria-label="Filter by grade"
                      value={gradeFilter}
                      onChange={(e) => setGradeFilter(e.target.value as 'all' | ValidGrade)}
                      className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="all">All Classes</option>
                      {VALID_GRADES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter students needing attention"
                      value={attentionFilter}
                      onChange={(e) => setAttentionFilter(e.target.value as StudentAttentionFilter)}
                      className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="all">All students ({gradeScopedStudents.length})</option>
                      <option value="inactive">Inactive 7+ days ({attentionCounts.inactive})</option>
                      <option value="no-diagnostic">Diagnostic pending ({attentionCounts.noDiag})</option>
                      <option value="low-progress">Needs attention ({attentionCounts.lowProgress})</option>
                      <option value="disabled">Disabled ({attentionCounts.disabled})</option>
                    </select>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={!secrets?.studentJoinCode || activeSections.length === 0}
                      onClick={() => {
                        if (isSandbox) {
                          showNotice(SANDBOX_NOTICE);
                          return;
                        }
                        setShowBulkModal(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Bulk Register</span>
                    </button>
                    <button
                      type="button"
                      disabled={filteredStudents.length === 0}
                      onClick={() => setSlipModal({ mode: 'roster' })}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Login Slips</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdfModalScope('students')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share PDF</span>
                    </button>
                    <button
                      type="button"
                      disabled={filteredStudents.length === 0}
                      onClick={handleExportSchoolCsv}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  {filteredStudents.length === 0 ? (
                    <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                      No students match this filter yet.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                          <tr>
                            <th className="py-3 px-4 font-semibold">Roll</th>
                            <th className="py-3 px-4 font-semibold">Student</th>
                            <th className="py-3 px-4 font-semibold">Class</th>
                            <th className="py-3 px-4 font-semibold">Status</th>
                            <th className="py-3 px-4 font-semibold text-right">Verified</th>
                            <th className="py-3 px-4 font-semibold text-right">Total XP</th>
                            <th className="py-3 px-4 font-semibold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {filteredStudents.map((s) => {
                            const daysInactive = getDaysSinceActive(s.lastActiveDate);
                            const inactiveFlag = s.status === 'active' && isStudentInactive(s.lastActiveDate, 7);
                            return (
                            <tr key={s.uid} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                              <td className="py-2.5 px-4 font-mono tabular-nums">{s.rollNumber}</td>
                              <td className="py-2.5 px-4">
                                <div className="font-semibold">{s.displayLabel}</div>
                                {s.studentCode && (
                                  <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400">
                                    {s.studentCode}
                                  </div>
                                )}
                                {(inactiveFlag || (!s.onboardingCompleted && s.status === 'active')) && (
                                  <div className="text-[11px] text-amber-700 dark:text-amber-400">
                                    {inactiveFlag
                                      ? daysInactive === null
                                        ? 'Not active yet'
                                        : `Inactive ${daysInactive}d`
                                      : 'Diagnostic pending'}
                                  </div>
                                )}
                              </td>
                              <td className="py-2.5 px-4">{s.classLabel}</td>
                              <td className="py-2.5 px-4">
                                <span
                                  className={
                                    s.status === 'active'
                                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                      : 'text-rose-700 dark:text-rose-400 font-semibold'
                                  }
                                >
                                  {s.status === 'active' ? 'Active' : 'Disabled'}
                                </span>
                              </td>
                              <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                                {s.verifiedAssessmentsCount}
                              </td>
                              <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                                {s.totalXp.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setActiveStudent(s)}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer"
                                  >
                                    <Eye className="w-3 h-3" />
                                    <span>View</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMovingStudent(s);
                                      setTargetSectionId(s.sectionId);
                                    }}
                                    className="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                                  >
                                    Move
                                  </button>
                                  <button
                                    type="button"
                                    disabled={busyId === s.uid}
                                    onClick={() => void handleToggleStudentStatus(s)}
                                    className="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                                  >
                                    {s.status === 'active' ? 'Disable' : 'Enable'}
                                  </button>
                                </div>
                              </td>
                            </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TEACHERS TAB */}
            {tab === 'teachers' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Share teacher login emails, class assignments, and your active Teacher Invite Code as a PDF.
                  </div>
                  <button
                    type="button"
                    onClick={() => setPdfModalScope('teachers')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share Teacher PDF</span>
                  </button>
                </div>

                {teachers.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
                    <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto" />
                    <h2 className="text-sm font-bold font-display">No teachers registered yet</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      Share your Teacher Invite Code using the PDF button above or from the Codes &amp; Privacy tab so teachers can register and access assigned sections.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {teachers.map((t) => (
                      <div
                        key={t.uid}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                              {t.fullName}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {t.email} · Status:{' '}
                              <span
                                className={cn(
                                  'font-semibold',
                                  t.status === 'active'
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : t.status === 'pending'
                                    ? 'text-amber-700 dark:text-amber-400'
                                    : 'text-rose-700 dark:text-rose-400'
                                )}
                              >
                                {t.status}
                              </span>
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {t.status !== 'active' && (
                              <button
                                type="button"
                                disabled={busyId === t.uid}
                                onClick={() => void handleTeacherStatus(t, 'active')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                            {t.status !== 'disabled' && (
                              <button
                                type="button"
                                disabled={busyId === t.uid}
                                onClick={() => void handleTeacherStatus(t, 'disabled')}
                                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
                              >
                                Disable
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2">
                          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            Assigned Sections (click to toggle)
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {activeSections.map((sec) => {
                              const assigned = t.assignedSectionIds.includes(sec.sectionId);
                              return (
                                <button
                                  key={sec.sectionId}
                                  type="button"
                                  disabled={busyId === `${t.uid}-${sec.sectionId}`}
                                  onClick={() => void handleToggleTeacherSection(t, sec.sectionId)}
                                  className={cn(
                                    'px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap',
                                    assigned
                                      ? 'bg-blue-600 text-white border-blue-600'
                                      : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-500'
                                  )}
                                >
                                  {sec.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SECTIONS TAB */}
            {tab === 'sections' && (
              <div className="space-y-5">
                <form
                  onSubmit={handleAddSection}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-end gap-3"
                >
                  <div className="flex-1 min-w-[140px]">
                    <label className="block text-xs font-semibold mb-1.5">Grade</label>
                    <select
                      value={newGrade}
                      onChange={(e) => setNewGrade(e.target.value as ValidGrade)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                    >
                      {VALID_GRADES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex-1 min-w-[140px]">
                    <label className="block text-xs font-semibold mb-1.5">Section Name</label>
                    <input
                      type="text"
                      required
                      maxLength={12}
                      value={newSectionName}
                      onChange={(e) => setNewSectionName(e.target.value.toUpperCase())}
                      placeholder="e.g. B or Science"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busyId === 'add-section'}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Section</span>
                  </button>
                </form>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
                  {sections.map((sec) => {
                    const count = students.filter((s) => s.sectionId === sec.sectionId).length;
                    return (
                      <div
                        key={sec.sectionId}
                        className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{sec.label}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="font-mono tabular-nums">{count}</span> student{count === 1 ? '' : 's'} · {sec.active ? 'Active' : 'Archived'}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {sec.active && (
                            <button
                              type="button"
                              onClick={() => setSlipModal({ mode: 'blank', classLabel: sec.label })}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer whitespace-nowrap"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Blank Slips</span>
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={busyId === sec.sectionId}
                            onClick={() => void handleToggleSection(sec)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer disabled:opacity-50"
                          >
                            {sec.active ? 'Archive' : 'Activate'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SETTINGS, CODES & PRIVACY TAB */}
            {tab === 'settings' && (
              <div className="space-y-5 max-w-2xl">
                <form
                  onSubmit={handleSaveSchoolSettings}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
                >
                  <h2 className="text-sm font-bold font-display">School Profile &amp; Enrollment</h2>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">School Display Name</label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={schoolNameDraft}
                      onChange={(e) => setSchoolNameDraft(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">City</label>
                      <input
                        type="text"
                        maxLength={60}
                        value={cityDraft}
                        onChange={(e) => setCityDraft(e.target.value)}
                        placeholder="Shown after School Code entry"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Board</label>
                      <input
                        type="text"
                        maxLength={40}
                        value={boardDraft}
                        onChange={(e) => setBoardDraft(e.target.value)}
                        placeholder="e.g. CBSE, ICSE, State Board"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Principal Contact Phone (database only)
                    </label>
                    <input
                      type="tel"
                      maxLength={24}
                      value={contactPhoneDraft}
                      onChange={(e) => setContactPhoneDraft(e.target.value)}
                      placeholder="Stored only in your Principal database record"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="text-xs font-semibold">Student Enrollment</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Pause enrollment anytime after onboarding week to block new sign-ups.
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busyId === 'enrollment-toggle'}
                      onClick={() => void handleToggleEnrollment()}
                      className={cn(
                        'px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap',
                        school?.enrollmentOpen
                          ? 'bg-amber-600 hover:bg-amber-700 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      )}
                    >
                      {school?.enrollmentOpen ? 'Pause Enrollment' : 'Reopen Enrollment'}
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="text-xs font-semibold">School Leaderboard</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {school?.leaderboardEnabled === false
                          ? 'Hidden from students. Personal quests and trophies remain active.'
                          : 'Visible to students using first name, last initial, and class only.'}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busyId === 'leaderboard-toggle'}
                      onClick={() => void handleToggleLeaderboard()}
                      className={cn(
                        'px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap disabled:opacity-50',
                        school?.leaderboardEnabled === false
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900'
                      )}
                    >
                      {school?.leaderboardEnabled === false ? 'Turn On Leaderboard' : 'Turn Off Leaderboard'}
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={busyId === 'school-settings'}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Changes
                  </button>
                </form>

                {secrets && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                    <h2 className="text-sm font-bold font-display">Access Codes</h2>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="text-xs font-semibold">Student Join Code</div>
                        <div className="font-mono font-bold tracking-widest text-sm mt-0.5 tabular-nums">
                          {secrets.studentJoinCode}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCopy('sc2', secrets.studentJoinCode)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          {copiedKey === 'sc2' ? 'Copied' : 'Copy'}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === 'rotate-student'}
                          onClick={() => void handleRotateCode('student')}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          Rotate Code
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold">Teacher Invite Code</div>
                        <div className="font-mono font-bold tracking-widest text-sm mt-0.5 tabular-nums">
                          {secrets.teacherInviteCode}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCopy('tc2', secrets.teacherInviteCode)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          {copiedKey === 'tc2' ? 'Copied' : 'Copy'}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === 'rotate-teacher'}
                          onClick={() => void handleRotateCode('teacher')}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          Rotate Code
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <h2 className="text-sm font-bold font-display text-slate-900 dark:text-white">
                    Child Privacy &amp; Official Contact
                  </h2>
                  <p>
                    Students sign in using Roll Number + 6-digit PIN — no personal student emails or phone numbers are collected. Only first name, last initial, and class appear on the school leaderboard.
                  </p>
                  <p className="pt-1 text-slate-900 dark:text-white font-semibold">
                    {school?.contactEmail || SCHOOL_CONTACT.email}
                    {school?.contactPhone ? (
                      <>
                        {' · '}
                        <span className="font-mono tabular-nums">{school.contactPhone}</span>
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Move Student Section Modal */}
      {movingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs print:hidden">
          <form
            onSubmit={handleConfirmMoveStudent}
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
                Move {movingStudent.displayLabel}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Currently in <span className="font-semibold">{movingStudent.classLabel}</span> (Roll No.{' '}
                <span className="font-mono tabular-nums">{movingStudent.rollNumber}</span>). Updating the section updates dashboards and leaderboard; their sign-in Roll No. stays the same.
              </p>
            </div>
            <div>
              <label htmlFor="move-section-select" className="block text-xs font-semibold mb-1.5">
                Target Section
              </label>
              <select
                id="move-section-select"
                required
                value={targetSectionId}
                onChange={(e) => setTargetSectionId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {activeSections.map((sec) => (
                  <option key={sec.sectionId} value={sec.sectionId}>
                    {sec.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMovingStudent(null);
                  setTargetSectionId('');
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busyId === `move-${movingStudent.uid}` || targetSectionId === movingStudent.sectionId}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
              >
                {busyId === `move-${movingStudent.uid}` ? 'Moving...' : 'Save Move'}
              </button>
            </div>
          </form>
        </div>
      )}

      <StudentDetailDrawer
        student={activeStudent}
        schoolName={school?.schoolName || 'Kaushal Setu School'}
        onClose={() => setActiveStudent(null)}
      />

      <LoginSlipsPrintView
        open={slipModal !== null}
        onClose={() => setSlipModal(null)}
        schoolName={school?.schoolName || 'Kaushal Setu School'}
        mode={slipModal?.mode === 'blank' ? 'blank' : 'roster'}
        students={slipModal?.mode === 'bulk' ? slipModal.students : filteredStudents}
        blankClassLabel={slipModal?.mode === 'blank' ? slipModal.classLabel : 'Class'}
        blankCount={8}
        joinCode={secrets?.studentJoinCode}
        allowIncludeJoinCode={Boolean(secrets?.studentJoinCode)}
        initialPins={slipModal?.mode === 'bulk' ? slipModal.initialPins : undefined}
      />

      <BulkStudentImportModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        schoolId={activeSchoolId}
        schoolName={school?.schoolName || 'Kaushal Setu School'}
        joinCode={secrets?.studentJoinCode || ''}
        sections={sections}
        onComplete={() => {
          void loadAll();
        }}
        onPrintSlips={(bulkStudents, initialPins) => {
          setShowBulkModal(false);
          setSlipModal({ mode: 'bulk', students: bulkStudents, initialPins });
        }}
      />

      <ShareLoginPdfModal
        open={pdfModalScope !== null}
        onClose={() => setPdfModalScope(null)}
        defaultScope={pdfModalScope ?? 'both'}
        schoolName={school?.schoolName || 'Kaushal Setu School'}
        city={school?.city}
        board={school?.board}
        allStudents={students}
        filteredStudents={filteredStudents}
        teachers={teachers}
        sections={sections}
        studentJoinCode={secrets?.studentJoinCode}
        teacherInviteCode={secrets?.teacherInviteCode}
        initialPins={slipModal?.mode === 'bulk' ? slipModal.initialPins : undefined}
      />
    </div>
  );
}
