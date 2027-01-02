import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileBarChart2,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  Plus,
  Printer,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  createSchoolSection,
  deleteSchoolSectionIfEmpty,
  deleteStudentAccountRecord,
  deleteStudentsBatch,
  deleteTeacherAccountRecord,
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
import { DashboardShell, DashboardNavGroup } from '../components/dashboards/DashboardShell';
import { StudentDetailDrawer } from '../components/dashboards/StudentDetailDrawer';
import { ProgressCharts } from '../components/dashboards/ProgressCharts';
import { LoginSlipsPrintView } from '../components/dashboards/LoginSlipsPrintView';
import { BulkStudentImportModal } from '../components/dashboards/BulkStudentImportModal';
import { ShareLoginPdfModal } from '../components/dashboards/ShareLoginPdfModal';
import { ClassSkillReportModal } from '../components/dashboards/ClassSkillReportModal';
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
type StudentSortKey = 'roll' | 'xp' | 'verified' | 'name';
type TeacherFilter = 'all' | 'pending' | 'active' | 'disabled';

interface PrincipalDashboardProps {
  schoolIdOverride?: string;
  onBackToAdmin?: () => void;
}

export default function PrincipalDashboard({
  schoolIdOverride,
  onBackToAdmin,
}: PrincipalDashboardProps = {}) {
  const { firebaseUser, signOutAndClear, staffProfile, isSandbox } = useAuth();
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
  const [studentSort, setStudentSort] = useState<StudentSortKey>('roll');
  const [teacherFilter, setTeacherFilter] = useState<TeacherFilter>('all');
  const [activeStudent, setActiveStudent] = useState<StudentRosterDoc | null>(null);
  const [movingStudent, setMovingStudent] = useState<StudentRosterDoc | null>(null);
  const [targetSectionId, setTargetSectionId] = useState('');
  const [selectedStudentUids, setSelectedStudentUids] = useState<Set<string>>(() => new Set());
  const [deleteConfirm, setDeleteConfirm] = useState<
    | null
    | { kind: 'students'; targets: StudentRosterDoc[] }
    | { kind: 'teacher'; target: StaffMemberDoc }
    | { kind: 'section'; target: SectionDoc }
  >(null);
  const [isDeletingTarget, setIsDeletingTarget] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [slipModal, setSlipModal] = useState<
    | null
    | { mode: 'roster' }
    | { mode: 'blank'; classLabel: string }
    | { mode: 'bulk'; students: StudentRosterDoc[]; initialPins: Record<string, string> }
  >(null);
  const [pdfModalScope, setPdfModalScope] = useState<LoginPdfScope | null>(null);
  const [skillReportScope, setSkillReportScope] = useState<string | null>(null);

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

  const filteredTeachers = useMemo(() => {
    if (teacherFilter === 'all') return teachers;
    return teachers.filter((t) => t.status === teacherFilter);
  }, [teachers, teacherFilter]);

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

  const schoolWideAlerts = useMemo(() => {
    return {
      inactive: students.filter((s) => matchesAttentionFilter(s, 'inactive')).length,
      noDiag: students.filter((s) => matchesAttentionFilter(s, 'no-diagnostic')).length,
    };
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    const list = gradeScopedStudents.filter((s) => {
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

    return [...list].sort((a, b) => {
      if (studentSort === 'xp') return b.totalXp - a.totalXp;
      if (studentSort === 'verified') return b.verifiedAssessmentsCount - a.verifiedAssessmentsCount;
      if (studentSort === 'name') return a.displayLabel.localeCompare(b.displayLabel);
      return a.rollNumber.localeCompare(b.rollNumber, undefined, { numeric: true });
    });
  }, [gradeScopedStudents, attentionFilter, studentSearch, studentSort]);

  const schoolKpis = useMemo(() => {
    const activeStudents = students.filter((s) => s.status === 'active');
    const total = activeStudents.length;
    const diagDone = activeStudents.filter((s) => s.onboardingCompleted).length;
    const verified = activeStudents.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
    const avgXp = total > 0 ? Math.round(activeStudents.reduce((sum, s) => sum + s.totalXp, 0) / total) : 0;
    const disabledCount = students.length - total;
    return {
      totalStudents: total,
      disabledCount,
      diagDone,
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
      const verified = list.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
      return {
        grade: g,
        count: list.length,
        diagPct: list.length > 0 ? Math.round((diagDone / list.length) * 100) : 0,
        avgXp: list.length > 0 ? Math.round(totalXp / list.length) : 0,
        verified,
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

  const toggleStudentSelection = (uid: string) => {
    setSelectedStudentUids((prev) => {
      const next = new Set(prev);
      if (next.has(uid)) {
        next.delete(uid);
      } else {
        next.add(uid);
      }
      return next;
    });
  };

  const toggleSelectAllFiltered = () => {
    const shownUids = filteredStudents.map((s) => s.uid);
    const allSelected =
      shownUids.length > 0 && shownUids.every((uid) => selectedStudentUids.has(uid));
    setSelectedStudentUids((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        shownUids.forEach((uid) => next.delete(uid));
      } else {
        shownUids.forEach((uid) => next.add(uid));
      }
      return next;
    });
  };

  const handleConfirmDeleteTarget = async () => {
    if (!deleteConfirm) return;
    setError(null);

    if (isSandbox) {
      if (deleteConfirm.kind === 'students') {
        const uidSet = new Set(deleteConfirm.targets.map((s) => s.uid));
        setStudents((prev) => prev.filter((s) => !uidSet.has(s.uid)));
        setSelectedStudentUids((prev) => {
          const next = new Set(prev);
          uidSet.forEach((uid) => next.delete(uid));
          return next;
        });
      } else if (deleteConfirm.kind === 'teacher') {
        setStaff((prev) => prev.filter((m) => m.uid !== deleteConfirm.target.uid));
      } else if (deleteConfirm.kind === 'section') {
        const count = students.filter(
          (s) => s.sectionId === deleteConfirm.target.sectionId
        ).length;
        if (count > 0) {
          setError(
            `Move or delete the ${count} student(s) in ${deleteConfirm.target.label} before deleting this class section.`
          );
          setDeleteConfirm(null);
          return;
        }
        setSections((prev) =>
          prev.filter((sec) => sec.sectionId !== deleteConfirm.target.sectionId)
        );
      }
      setDeleteConfirm(null);
      showNotice(SANDBOX_NOTICE);
      return;
    }

    setIsDeletingTarget(true);
    try {
      if (deleteConfirm.kind === 'students') {
        const targets = deleteConfirm.targets;
        if (targets.length === 1) {
          await deleteStudentAccountRecord({
            schoolId: activeSchoolId,
            student: targets[0],
            currentActorUid: firebaseUser?.uid,
          });
        } else {
          await deleteStudentsBatch({
            schoolId: activeSchoolId,
            students: targets,
            currentActorUid: firebaseUser?.uid,
          });
        }
        const deletedUids = new Set(targets.map((s) => s.uid));
        setStudents((prev) => prev.filter((s) => !deletedUids.has(s.uid)));
        setSelectedStudentUids((prev) => {
          const next = new Set(prev);
          deletedUids.forEach((uid) => next.delete(uid));
          return next;
        });
        if (activeStudent && deletedUids.has(activeStudent.uid)) {
          setActiveStudent(null);
        }
        showNotice(
          targets.length === 1
            ? `Deleted unwanted ID ${targets[0].studentCode || targets[0].displayLabel}.`
            : `Deleted ${targets.length} unwanted student IDs cleanly.`
        );
      } else if (deleteConfirm.kind === 'teacher') {
        await deleteTeacherAccountRecord({
          schoolId: activeSchoolId,
          teacher: deleteConfirm.target,
          currentActorUid: firebaseUser?.uid,
        });
        setStaff((prev) => prev.filter((m) => m.uid !== deleteConfirm.target.uid));
        showNotice(`Deleted teacher account for ${deleteConfirm.target.fullName}.`);
      } else if (deleteConfirm.kind === 'section') {
        await deleteSchoolSectionIfEmpty({
          schoolId: activeSchoolId,
          section: deleteConfirm.target,
        });
        setSections((prev) =>
          prev.filter((sec) => sec.sectionId !== deleteConfirm.target.sectionId)
        );
        showNotice(`Deleted empty class section ${deleteConfirm.target.label}.`);
      }
      setDeleteConfirm(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not complete deletion right now.');
    } finally {
      setIsDeletingTarget(false);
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

  const navGroups: DashboardNavGroup[] = [
    {
      label: 'School Pulse',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        {
          id: 'students',
          label: 'Students',
          icon: GraduationCap,
          count: students.length,
        },
        {
          id: 'teachers',
          label: 'Teachers',
          icon: UserCheck,
          count: teachers.length,
          alertCount: pendingTeachersCount,
        },
      ],
    },
    {
      label: 'Operations',
      items: [
        {
          id: 'sections',
          label: 'Classes 8–12',
          icon: BookOpen,
          count: activeSections.length,
        },
        {
          id: 'settings',
          label: 'Codes & Privacy',
          icon: Settings,
        },
      ],
    },
  ];

  const tabMeta: Record<PrincipalTab, { title: string; subtitle: string }> = {
    overview: {
      title: `School Overview · ${school?.schoolName || 'Kaushal Setu School'}`,
      subtitle: `${school?.contactEmail || SCHOOL_CONTACT.email} · Enrollment ${
        school?.enrollmentOpen ? 'Open' : 'Paused'
      } · Leaderboard ${school?.leaderboardEnabled === false ? 'Off' : 'On'}`,
    },
    students: {
      title: 'Student Roster & Progress',
      subtitle: `${filteredStudents.length} of ${students.length} students shown · Click View for full record & notes`,
    },
    teachers: {
      title: 'Teacher Accounts & Class Assignments',
      subtitle: `${teachers.length} registered · ${pendingTeachersCount} pending approval`,
    },
    sections: {
      title: 'Classes 8–12 & Section Setup',
      subtitle: `${activeSections.length} active section${activeSections.length === 1 ? '' : 's'} across Classes 8–12`,
    },
    settings: {
      title: 'Join Codes, School Profile & Child Privacy',
      subtitle: 'Manage student enrollment, leaderboard visibility, and rotating access codes',
    },
  };

  const jumpToStudentAttention = (filter: StudentAttentionFilter) => {
    setGradeFilter('all');
    setAttentionFilter(filter);
    setTab('students');
  };

  return (
    <DashboardShell
      portalLabel="Principal Workspace"
      pageTitle={tabMeta[tab].title}
      pageSubtitle={tabMeta[tab].subtitle}
      navGroups={navGroups}
      activeNavId={tab}
      onSelectNav={(id) => setTab(id as PrincipalTab)}
      onRefresh={() => void loadAll()}
      isRefreshing={loading}
      onSignOut={() => void signOutAndClear()}
      footerText={`Kaushal Setu Principal Console · Support: ${SCHOOL_CONTACT.email}`}
      sidebarTopSlot={
        school ? (
          <div className="space-y-1 text-xs">
            <div className="font-semibold text-slate-900 dark:text-white truncate">
              {school.schoolName}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {[school.city, school.board].filter(Boolean).join(' · ') || school.schoolId}
            </div>
          </div>
        ) : null
      }
      sidebarFooterSlot={
        onBackToAdmin ? (
          <button
            type="button"
            onClick={onBackToAdmin}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Schools</span>
          </button>
        ) : null
      }
      headerLeftSlot={
        onBackToAdmin ? (
          <button
            type="button"
            onClick={onBackToAdmin}
            className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Schools</span>
          </button>
        ) : null
      }
      headerActionsSlot={
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={students.length === 0}
            onClick={() => setSkillReportScope(gradeFilter === 'all' ? 'all' : `grade:${gradeFilter}`)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileBarChart2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">Skill Report PDF</span>
            <span className="sm:hidden">Skills PDF</span>
          </button>
          <button
            type="button"
            onClick={() => setPdfModalScope('both')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share Login PDF</span>
            <span className="sm:hidden">Login PDF</span>
          </button>
        </div>
      }
      printArea={
        <>
          {/* Delete Unwanted Student / Teacher / Section Confirmation Modal */}
          {deleteConfirm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs print:hidden">
              <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold font-display text-rose-700 dark:text-rose-400">
                      {deleteConfirm.kind === 'students'
                        ? deleteConfirm.targets.length === 1
                          ? `Delete Student ID (${deleteConfirm.targets[0].studentCode || deleteConfirm.targets[0].displayLabel})`
                          : `Delete ${deleteConfirm.targets.length} Selected Student IDs`
                        : deleteConfirm.kind === 'teacher'
                        ? `Delete Teacher (${deleteConfirm.target.fullName})`
                        : `Delete Class Section (${deleteConfirm.target.label})`}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {school?.schoolName || 'Kaushal Setu School'}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isDeletingTarget}
                    onClick={() => setDeleteConfirm(null)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {deleteConfirm.kind === 'students'
                    ? 'This removes the selected student record(s), login ID lookup, leaderboard entry, and saved modules from your school roster immediately. Re-registering the exact same Roll No. + Section may require picking a new roll number if its synthetic login already exists.'
                    : deleteConfirm.kind === 'teacher'
                    ? `This deletes ${deleteConfirm.target.email} from your school teacher directory and clears their section access immediately.`
                    : `This permanently deletes empty class section ${deleteConfirm.target.label} from your school setup.`}
                </p>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={isDeletingTarget}
                    onClick={() => setDeleteConfirm(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isDeletingTarget}
                    onClick={() => void handleConfirmDeleteTarget()}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isDeletingTarget ? 'Deleting...' : 'Delete Permanently'}
                  </button>
                </div>
              </div>
            </div>
          )}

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

          <ClassSkillReportModal
            open={skillReportScope !== null}
            onClose={() => setSkillReportScope(null)}
            role="principal"
            preparedByName={staffProfile?.fullName || 'Principal'}
            schoolName={school?.schoolName || 'Kaushal Setu School'}
            city={school?.city}
            board={school?.board}
            students={students}
            sections={sections}
            initialScope={skillReportScope ?? 'all'}
            isSandbox={isSandbox}
          />
        </>
      }
    >
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="h-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl animate-pulse" />
        </div>
      ) : (
        <>
          {/* OVERVIEW TAB */}
          {tab === 'overview' && (
            <div className="space-y-6">
              {/* Primary KPI Strip */}
              <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Active Students</span>
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">
                    {schoolKpis.totalStudents}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    {activeSections.length} sections · {schoolKpis.disabledCount} disabled
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Diagnostic Done</span>
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">
                    {schoolKpis.diagPct}%
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    {schoolKpis.diagDone} of {schoolKpis.totalStudents} active completed
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Verified Skills</span>
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">
                    {schoolKpis.verifiedAssessments}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    Across {teachers.filter((t) => t.status === 'active').length} active teachers
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>School Avg XP</span>
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">
                    {schoolKpis.avgXp.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Active student mean
                  </div>
                </div>
              </section>

              {/* Action Needed Strip */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setTeacherFilter(pendingTeachersCount > 0 ? 'pending' : 'all');
                    setTab('teachers');
                  }}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Teachers Pending Approval
                    </div>
                    <div
                      className={cn(
                        'text-xl font-bold font-mono tabular-nums mt-0.5',
                        pendingTeachersCount > 0
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-900 dark:text-white'
                      )}
                    >
                      {pendingTeachersCount}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0 whitespace-nowrap">
                    <span>Review</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => jumpToStudentAttention('inactive')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Inactive 7+ Days
                    </div>
                    <div
                      className={cn(
                        'text-xl font-bold font-mono tabular-nums mt-0.5',
                        schoolWideAlerts.inactive > 0
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-900 dark:text-white'
                      )}
                    >
                      {schoolWideAlerts.inactive}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0 whitespace-nowrap">
                    <span>View Roster</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => jumpToStudentAttention('no-diagnostic')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Diagnostic Pending
                    </div>
                    <div className="text-xl font-bold font-mono tabular-nums mt-0.5 text-slate-900 dark:text-white">
                      {schoolWideAlerts.noDiag}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0 whitespace-nowrap">
                    <span>Follow Up</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </section>

              {/* Active Join Code & Quick Onboarding */}
              {secrets && (
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Active Student Join Code · Teacher Invite: </span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {secrets.teacherInviteCode}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Share credentials cleanly using PDF packs or bulk register an entire class roster at once.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono font-bold tracking-widest text-sm tabular-nums">
                      {secrets.studentJoinCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopy('student-code', secrets.studentJoinCode)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {copiedKey === 'student-code' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'student-code' ? 'Copied' : 'Copy Code'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={!secrets.studentJoinCode || activeSections.length === 0}
                      onClick={() => {
                        if (isSandbox) {
                          showNotice(SANDBOX_NOTICE);
                          return;
                        }
                        setShowBulkModal(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Bulk Register</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdfModalScope('both')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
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
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold font-display">Class 8–12 Participation</h2>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Click any class row to filter the student roster
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <tr>
                        <th className="py-2.5 px-5 font-semibold">Grade</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Active Students</th>
                        <th className="py-2.5 px-4 font-semibold">Diagnostic Completion</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Verified Skills</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Avg XP</th>
                        <th className="py-2.5 px-5 font-semibold text-right">Roster</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {gradeSummary.map((row) => (
                        <tr key={row.grade} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="py-2.5 px-5 font-semibold">{row.grade}</td>
                          <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.count}</td>
                          <td className="py-2.5 px-4">
                            <div className="flex items-center gap-2.5 max-w-[180px]">
                              <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full"
                                  style={{ width: `${row.diagPct}%` }}
                                />
                              </div>
                              <span className="font-mono tabular-nums w-9 text-right">
                                {row.diagPct}%
                              </span>
                            </div>
                          </td>
                          <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.verified}</td>
                          <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                            {row.avgXp.toLocaleString('en-IN')}
                          </td>
                          <td className="py-2.5 px-5 text-right">
                            <div className="inline-flex items-center gap-3">
                              <button
                                type="button"
                                disabled={row.count === 0}
                                onClick={() => setSkillReportScope(`grade:${row.grade}`)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                              >
                                <FileBarChart2 className="w-3 h-3" />
                                <span>Skill PDF</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setGradeFilter(row.grade);
                                  setAttentionFilter('all');
                                  setTab('students');
                                }}
                                className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                              >
                                View Class
                              </button>
                            </div>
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
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder="Search student, ID, roll no, class..."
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
                  <select
                    aria-label="Sort students"
                    value={studentSort}
                    onChange={(e) => setStudentSort(e.target.value as StudentSortKey)}
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="roll">Sort: Roll No.</option>
                    <option value="xp">Sort: Highest XP</option>
                    <option value="verified">Sort: Verified Skills</option>
                    <option value="name">Sort: Name A–Z</option>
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
                    <span>Print Slips</span>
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
                    disabled={students.length === 0}
                    onClick={() => setSkillReportScope(gradeFilter === 'all' ? 'all' : `grade:${gradeFilter}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <FileBarChart2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Skill Report PDF</span>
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

              {selectedStudentUids.size > 0 && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-rose-900 dark:text-rose-200">
                    {selectedStudentUids.size} student ID{selectedStudentUids.size === 1 ? '' : 's'} selected
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedStudentUids(new Set())}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const targets = students.filter((s) => selectedStudentUids.has(s.uid));
                        if (targets.length > 0) {
                          setDeleteConfirm({ kind: 'students', targets });
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Selected</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                {filteredStudents.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      No students match this filter
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Clear filters or bulk-register students using your Student Join Code.
                    </p>
                    {(studentSearch || gradeFilter !== 'all' || attentionFilter !== 'all') && (
                      <button
                        type="button"
                        onClick={() => {
                          setStudentSearch('');
                          setGradeFilter('all');
                          setAttentionFilter('all');
                        }}
                        className="mt-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                        <tr>
                          <th className="py-2.5 pl-4 pr-2 w-8">
                            <input
                              type="checkbox"
                              aria-label="Select all shown students"
                              checked={
                                filteredStudents.length > 0 &&
                                filteredStudents.every((s) => selectedStudentUids.has(s.uid))
                              }
                              onChange={toggleSelectAllFiltered}
                              className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
                            />
                          </th>
                          <th className="py-2.5 px-3 font-semibold">Roll</th>
                          <th className="py-2.5 px-4 font-semibold">Student</th>
                          <th className="py-2.5 px-4 font-semibold">Class</th>
                          <th className="py-2.5 px-4 font-semibold">Domain</th>
                          <th className="py-2.5 px-4 font-semibold">Status</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Verified</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Roadmap</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Total XP</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredStudents.map((s) => {
                          const daysInactive = getDaysSinceActive(s.lastActiveDate);
                          const inactiveFlag = s.status === 'active' && isStudentInactive(s.lastActiveDate, 7);
                          const isChecked = selectedStudentUids.has(s.uid);
                          return (
                            <tr
                              key={s.uid}
                              className={cn(
                                'hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors',
                                isChecked && 'bg-rose-50/40 dark:bg-rose-950/20'
                              )}
                            >
                              <td className="py-2.5 pl-4 pr-2">
                                <input
                                  type="checkbox"
                                  aria-label={`Select ${s.displayLabel}`}
                                  checked={isChecked}
                                  onChange={() => toggleStudentSelection(s.uid)}
                                  className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
                                />
                              </td>
                              <td className="py-2.5 px-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                                {s.rollNumber}
                              </td>
                              <td className="py-2.5 px-4">
                                <div className="font-semibold text-slate-900 dark:text-white">
                                  {s.displayLabel}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500 dark:text-slate-400">
                                  {s.studentCode && (
                                    <span className="font-mono text-blue-600 dark:text-blue-400">
                                      {s.studentCode}
                                    </span>
                                  )}
                                  {(inactiveFlag || (!s.onboardingCompleted && s.status === 'active')) && (
                                    <span className="text-amber-700 dark:text-amber-400 font-medium">
                                      {inactiveFlag
                                        ? daysInactive === null
                                          ? 'Not active yet'
                                          : `Inactive ${daysInactive}d`
                                        : 'Diagnostic pending'}
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-2.5 px-4 whitespace-nowrap">{s.classLabel}</td>
                              <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                                {s.topDomain || (s.onboardingCompleted ? 'General' : 'Pending')}
                              </td>
                              <td className="py-2.5 px-4 whitespace-nowrap">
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
                              <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                                {s.roadmapCompletedCount}/{s.roadmapTotalCount}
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
                                  <button
                                    type="button"
                                    onClick={() => setDeleteConfirm({ kind: 'students', targets: [s] })}
                                    aria-label={`Delete ${s.displayLabel}`}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>Delete</span>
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
                <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
                  {(
                    [
                      { id: 'all', label: `All (${teachers.length})` },
                      { id: 'pending', label: `Pending (${pendingTeachersCount})` },
                      { id: 'active', label: `Active (${teachers.filter((t) => t.status === 'active').length})` },
                      { id: 'disabled', label: `Disabled (${teachers.filter((t) => t.status === 'disabled').length})` },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTeacherFilter(item.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-md cursor-pointer transition-colors whitespace-nowrap',
                        teacherFilter === item.id
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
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

              {filteredTeachers.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
                  <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto" />
                  <h2 className="text-sm font-bold font-display">
                    {teachers.length === 0 ? 'No teachers registered yet' : 'No teachers in this view'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    {teachers.length === 0
                      ? 'Share your Teacher Invite Code using the PDF button above or from Codes & Privacy so teachers can register and access assigned sections.'
                      : 'Switch filter tabs above to view all registered teachers.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredTeachers.map((t) => (
                    <div
                      key={t.uid}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {t.fullName}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {t.email} · Status:{' '}
                            <span
                              className={cn(
                                'font-semibold capitalize',
                                t.status === 'active'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : t.status === 'pending'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-rose-700 dark:text-rose-400'
                              )}
                            >
                              {t.status}
                            </span>
                            {' · '}
                            <span className="font-mono tabular-nums">
                              {t.assignedSectionIds.length} section{t.assignedSectionIds.length === 1 ? '' : 's'} assigned
                            </span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {t.status !== 'active' && (
                            <button
                              type="button"
                              disabled={busyId === t.uid}
                              onClick={() => void handleTeacherStatus(t, 'active')}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                            >
                              Approve
                            </button>
                          )}
                          {t.status !== 'disabled' && (
                            <button
                              type="button"
                              disabled={busyId === t.uid}
                              onClick={() => void handleTeacherStatus(t, 'disabled')}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap"
                            >
                              Disable
                            </button>
                          )}
                          {t.role === 'teacher' && (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirm({ kind: 'teacher', target: t })}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-semibold cursor-pointer whitespace-nowrap"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2">
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Assigned Sections (click to toggle access)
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

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <tr>
                        <th className="py-2.5 px-5 font-semibold">Section</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Students</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Diagnostic %</th>
                        <th className="py-2.5 px-4 font-semibold">Status</th>
                        <th className="py-2.5 px-5 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {sections.map((sec) => {
                        const secStudents = students.filter((s) => s.sectionId === sec.sectionId);
                        const activeInSec = secStudents.filter((s) => s.status === 'active');
                        const diagPct =
                          activeInSec.length > 0
                            ? Math.round(
                                (activeInSec.filter((s) => s.onboardingCompleted).length /
                                  activeInSec.length) *
                                  100
                              )
                            : 0;
                        return (
                          <tr key={sec.sectionId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="py-3 px-5 font-semibold text-slate-900 dark:text-white">
                              {sec.label}
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums">
                              {secStudents.length}
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums">
                              {diagPct}%
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={
                                  sec.active
                                    ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                    : 'text-slate-500 dark:text-slate-400 font-medium'
                                }
                              >
                                {sec.active ? 'Active' : 'Archived'}
                              </span>
                            </td>
                            <td className="py-3 px-5 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={secStudents.length === 0}
                                  onClick={() => setSkillReportScope(`sec:${sec.sectionId}`)}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  <FileBarChart2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                  <span>Skill PDF</span>
                                </button>
                                {sec.active && (
                                  <button
                                    type="button"
                                    onClick={() => setSlipModal({ mode: 'blank', classLabel: sec.label })}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer whitespace-nowrap"
                                  >
                                    <Printer className="w-3.5 h-3.5" />
                                    <span>Blank Slips</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  disabled={busyId === sec.sectionId}
                                  onClick={() => void handleToggleSection(sec)}
                                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer disabled:opacity-50"
                                >
                                  {sec.active ? 'Archive' : 'Activate'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (secStudents.length > 0) {
                                      setError(
                                        `Move or delete the ${secStudents.length} student(s) in ${sec.label} before deleting this class section.`
                                      );
                                      return;
                                    }
                                    setDeleteConfirm({ kind: 'section', target: sec });
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-semibold cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS, CODES & PRIVACY TAB */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleSaveSchoolSettings}
                className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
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
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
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
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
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

              <div className="lg:col-span-5 space-y-5">
                {secrets && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold font-display">Access Codes</h2>
                      <button
                        type="button"
                        onClick={() => setPdfModalScope('both')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share PDF</span>
                      </button>
                    </div>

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
                          Rotate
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
                          Rotate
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
            </div>
          )}
        </>
      )}
    </DashboardShell>
  );
}
