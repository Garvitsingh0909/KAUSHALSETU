import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  PauseCircle,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  AdminIdDirectorySnapshot,
  changeSchoolPrincipalPassword,
  createSchoolAsAdmin,
  deleteNonAdminUserIdAsAdmin,
  deletePrincipalAssignmentAsAdmin,
  deleteSchoolCodeAsAdmin,
  deleteSchoolCompletelyAsAdmin,
  deleteStudentLoginIdAsAdmin,
  fetchAdminIdDirectorySnapshot,
  fetchAllSchoolsForAdmin,
  provisionOrAssignPrincipalWithPassword,
  removeSchoolPrincipalAccess,
  resetAllNonAdminTestDataAsAdmin,
  sendStaffPasswordReset,
} from '../services/schoolService';
import {
  generateStaffPassword,
  mapFirebaseAuthError,
  SCHOOL_CONTACT,
} from '../utils/schoolSecurity';
import {
  PrincipalAssignmentDoc,
  SchoolCodeLookupDoc,
  SchoolDoc,
  SchoolSecretsDoc,
  StudentLoginLookupDoc,
  UserRoleDoc,
} from '../types/school';
import { DashboardShell, DashboardNavGroup } from '../components/dashboards/DashboardShell';
import { cn } from '../lib/utils';

type AdminFilterView = 'all' | 'needs-principal' | 'paused' | 'ids';
type AdminDisplayMode = 'table' | 'cards';
type PrincipalModalMode = 'assign' | 'password' | 'remove';
type IdCategoryFilter = 'students' | 'principals' | 'users' | 'codes';
type PendingIdDeletion =
  | { kind: 'student'; label: string; sub: string; item: StudentLoginLookupDoc }
  | { kind: 'principal'; label: string; sub: string; item: PrincipalAssignmentDoc }
  | { kind: 'user'; label: string; sub: string; item: UserRoleDoc }
  | { kind: 'code'; label: string; sub: string; item: SchoolCodeLookupDoc };

export default function AdminDashboard() {
  const { firebaseUser, signOutAndClear, setAdminSelectedSchoolId } = useAuth();

  const [schools, setSchools] = useState<SchoolDoc[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterView, setFilterView] = useState<AdminFilterView>('all');
  const [displayMode, setDisplayMode] = useState<AdminDisplayMode>('table');

  // Create School form
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [schoolName, setSchoolName] = useState('');
  const [city, setCity] = useState('');
  const [board, setBoard] = useState('CBSE');
  const [contactEmail, setContactEmail] = useState(SCHOOL_CONTACT.email);
  const [contactPhone, setContactPhone] = useState('');
  const [principalEmail, setPrincipalEmail] = useState('');
  const [principalNameDraft, setPrincipalNameDraft] = useState('');
  const [principalPasswordDraft, setPrincipalPasswordDraft] = useState('');
  const [showCreatePrincipalPassword, setShowCreatePrincipalPassword] = useState(false);
  const [createdBanner, setCreatedBanner] = useState<{
    school: SchoolDoc;
    secrets: SchoolSecretsDoc;
    principalCredential?: { email: string; password: string; note: string };
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Manage Principal & Password Modal
  const [editingSchool, setEditingSchool] = useState<SchoolDoc | null>(null);
  const [principalModalMode, setPrincipalModalMode] = useState<PrincipalModalMode>('assign');
  const [assignEmail, setAssignEmail] = useState('');
  const [assignFullName, setAssignFullName] = useState('');
  const [assignPassword, setAssignPassword] = useState('');
  const [showAssignPassword, setShowAssignPassword] = useState(false);
  const [currentPrincipalPass, setCurrentPrincipalPass] = useState('');
  const [newPrincipalPass, setNewPrincipalPass] = useState('');
  const [showChangePasswords, setShowChangePasswords] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [isSendingReset, setIsSendingReset] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [principalResultBanner, setPrincipalResultBanner] = useState<{
    email: string;
    password: string;
    note: string;
  } | null>(null);

  // Cross-school Unwanted IDs Cleanup View
  const [idDirectory, setIdDirectory] = useState<AdminIdDirectorySnapshot | null>(null);
  const [isLoadingIds, setIsLoadingIds] = useState(false);
  const [idCategory, setIdCategory] = useState<IdCategoryFilter>('students');
  const [idSearchTerm, setIdSearchTerm] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<PendingIdDeletion | null>(null);
  const [isDeletingId, setIsDeletingId] = useState(false);

  // Cleanup Modals (Strictly preserves Admin data)
  const [deletingSchool, setDeletingSchool] = useState<SchoolDoc | null>(null);
  const [isDeletingSchool, setIsDeletingSchool] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetConfirmText, setResetConfirmText] = useState('');
  const [isResettingAll, setIsResettingAll] = useState(false);

  const loadSchools = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const list = await fetchAllSchoolsForAdmin();
      setSchools(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load schools list.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadIdDirectory = useCallback(async () => {
    if (!firebaseUser) return;
    setIsLoadingIds(true);
    setError(null);
    try {
      const snap = await fetchAdminIdDirectorySnapshot(firebaseUser.uid);
      setIdDirectory(snap);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load registered IDs directory.');
    } finally {
      setIsLoadingIds(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    void loadSchools();
  }, [loadSchools]);

  useEffect(() => {
    if (filterView === 'ids' && idDirectory === null && !isLoadingIds) {
      void loadIdDirectory();
    }
  }, [filterView, idDirectory, isLoadingIds, loadIdDirectory]);

  const stats = useMemo(() => {
    const enrollmentOpen = schools.filter((s) => s.enrollmentOpen).length;
    const principalsAssigned = schools.filter((s) => Boolean(s.principalEmail)).length;
    return {
      total: schools.length,
      enrollmentOpen,
      pausedEnrollment: schools.length - enrollmentOpen,
      principalsAssigned,
      unassignedPrincipals: schools.length - principalsAssigned,
    };
  }, [schools]);

  const filteredSchools = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return schools.filter((s) => {
      if (filterView === 'needs-principal' && s.principalEmail) return false;
      if (filterView === 'paused' && s.enrollmentOpen) return false;
      if (!q) return true;
      return (
        s.schoolName.toLowerCase().includes(q) ||
        s.schoolId.toLowerCase().includes(q) ||
        (s.city || '').toLowerCase().includes(q) ||
        (s.board || '').toLowerCase().includes(q) ||
        (s.principalEmail || '').toLowerCase().includes(q)
      );
    });
  }, [schools, searchTerm, filterView]);

  const totalIdDirectoryCount = useMemo(() => {
    if (!idDirectory) return 0;
    return (
      idDirectory.studentLogins.length +
      idDirectory.principalAssignments.length +
      idDirectory.users.length +
      idDirectory.schoolCodes.length
    );
  }, [idDirectory]);

  const schoolNameById = useMemo(
    () => new Map(schools.map((s) => [s.schoolId, s.schoolName])),
    [schools]
  );

  const filteredDirectoryItems = useMemo(() => {
    if (!idDirectory) return [];
    const q = idSearchTerm.trim().toLowerCase();
    if (idCategory === 'students') {
      return idDirectory.studentLogins.filter((item) => {
        const schoolName = schoolNameById.get(item.schoolId) || '';
        return (
          !q ||
          item.studentCode.toLowerCase().includes(q) ||
          item.rollNumber.toLowerCase().includes(q) ||
          item.schoolId.toLowerCase().includes(q) ||
          schoolName.toLowerCase().includes(q)
        );
      });
    }
    if (idCategory === 'principals') {
      return idDirectory.principalAssignments.filter(
        (item) =>
          !q ||
          item.email.toLowerCase().includes(q) ||
          item.schoolId.toLowerCase().includes(q) ||
          (item.schoolName || '').toLowerCase().includes(q)
      );
    }
    if (idCategory === 'users') {
      return idDirectory.users.filter((item) => {
        const schoolName = schoolNameById.get(item.schoolId) || '';
        return (
          !q ||
          item.displayLabel.toLowerCase().includes(q) ||
          item.uid.toLowerCase().includes(q) ||
          item.schoolId.toLowerCase().includes(q) ||
          schoolName.toLowerCase().includes(q) ||
          item.role.toLowerCase().includes(q)
        );
      });
    }
    return idDirectory.schoolCodes.filter(
      (item) =>
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.schoolId.toLowerCase().includes(q) ||
        (item.schoolName || '').toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [idDirectory, idCategory, idSearchTerm, schoolNameById]);

  const handleCopy = (label: string, value: string) => {
    void navigator.clipboard?.writeText(value);
    setCopiedKey(label);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const openManagePrincipalModal = (school: SchoolDoc, mode?: PrincipalModalMode) => {
    setEditingSchool(school);
    setAssignEmail(school.principalEmail || '');
    setAssignFullName('');
    setAssignPassword('');
    setShowAssignPassword(false);
    setCurrentPrincipalPass('');
    setNewPrincipalPass('');
    setShowChangePasswords(false);
    setModalError(null);
    setPrincipalResultBanner(null);
    setPrincipalModalMode(mode || (school.principalEmail ? 'password' : 'assign'));
  };

  const handleCreateSchool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setError(null);
    setNotice(null);

    const cleanPrincipalEmail = principalEmail.trim().toLowerCase();
    const cleanPassword = principalPasswordDraft.trim();
    if (cleanPassword && !cleanPrincipalEmail) {
      setError('Enter a Principal email address to attach the initial Principal password.');
      return;
    }
    if (cleanPassword && cleanPassword.length < 6) {
      setError('Initial Principal password must be at least 6 characters.');
      return;
    }

    setIsCreating(true);
    try {
      const res = await createSchoolAsAdmin({
        ownerUid: firebaseUser.uid,
        schoolName,
        city,
        board,
        contactEmail,
        contactPhone,
        principalEmail: cleanPrincipalEmail,
      });

      let principalCredential: { email: string; password: string; note: string } | undefined;
      if (cleanPrincipalEmail && cleanPassword) {
        try {
          const prov = await provisionOrAssignPrincipalWithPassword({
            school: res.school,
            principalEmail: cleanPrincipalEmail,
            fullName: principalNameDraft.trim() || 'School Principal',
            password: cleanPassword,
            currentAdminEmail: firebaseUser.email,
          });
          if (prov.status === 'created') {
            principalCredential = {
              email: prov.email,
              password: cleanPassword,
              note: 'Principal login created & verification email sent. Copy and share these credentials securely.',
            };
          } else if (prov.status === 'already-exists') {
            principalCredential = {
              email: prov.email,
              password: '(existing account)',
              note: 'Email already had an account; assigned as Principal for this school. Use Manage Principal → Change Password or Reset Link if needed.',
            };
          }
        } catch (provErr) {
          setError(
            `School created, but Principal login could not be set: ${mapFirebaseAuthError(
              provErr,
              'staff'
            )}`
          );
        }
      }

      setCreatedBanner({
        ...res,
        principalCredential,
      });
      setSchools((prev) =>
        [...prev, res.school].sort((a, b) => a.schoolName.localeCompare(b.schoolName))
      );
      setSchoolName('');
      setCity('');
      setContactPhone('');
      setPrincipalEmail('');
      setPrincipalNameDraft('');
      setPrincipalPasswordDraft('');
      setShowCreatePrincipalPassword(false);
      setShowCreateForm(false);
      setIdDirectory(null);
      setNotice(`Created "${res.school.schoolName}" with active join codes.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create school.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleAssignOrMakePrincipal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSchool || !firebaseUser) return;
    setModalError(null);
    setPrincipalResultBanner(null);
    setNotice(null);
    setIsAssigning(true);
    try {
      const cleanEmail = assignEmail.trim().toLowerCase();
      const rawPassword = assignPassword.trim();
      const res = await provisionOrAssignPrincipalWithPassword({
        school: editingSchool,
        principalEmail: cleanEmail,
        fullName: assignFullName.trim() || 'School Principal',
        password: rawPassword || undefined,
        currentAdminEmail: firebaseUser.email,
      });

      const updatedSchool: SchoolDoc = { ...editingSchool, principalEmail: res.email };
      setEditingSchool(updatedSchool);
      setSchools((prev) =>
        prev.map((s) => (s.schoolId === editingSchool.schoolId ? updatedSchool : s))
      );
      setIdDirectory(null);

      if (res.status === 'created') {
        setPrincipalResultBanner({
          email: res.email,
          password: rawPassword,
          note: 'Principal login created & verification email sent. Share these login details securely.',
        });
        setAssignPassword('');
        setNotice(`Created Principal login for ${res.email} (${editingSchool.schoolName}).`);
      } else if (res.status === 'already-exists') {
        setModalError(
          `${res.email} already has an existing login and is now assigned to ${editingSchool.schoolName}. Switch to Change Password to update their password or send a reset link.`
        );
        setPrincipalModalMode('password');
      } else {
        setNotice(
          `Assigned ${res.email} to ${editingSchool.schoolName}. Add a password anytime or let them sign up on the Principal portal.`
        );
        setEditingSchool(null);
        setAssignEmail('');
      }
    } catch (err) {
      setModalError(mapFirebaseAuthError(err, 'staff'));
    } finally {
      setIsAssigning(false);
    }
  };

  const handleChangePrincipalPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSchool) return;
    const cleanEmail = (assignEmail || editingSchool.principalEmail || '').trim().toLowerCase();
    setModalError(null);
    setPrincipalResultBanner(null);
    setNotice(null);
    setIsAssigning(true);
    try {
      await changeSchoolPrincipalPassword({
        email: cleanEmail,
        currentPassword: currentPrincipalPass,
        newPassword: newPrincipalPass,
      });
      setPrincipalResultBanner({
        email: cleanEmail,
        password: newPrincipalPass,
        note: 'Principal password updated successfully. Share the new password securely.',
      });
      setCurrentPrincipalPass('');
      setNewPrincipalPass('');
      setNotice(`Updated Principal password for ${cleanEmail}.`);
    } catch (err) {
      setModalError(mapFirebaseAuthError(err, 'staff'));
    } finally {
      setIsAssigning(false);
    }
  };

  const handleSendPrincipalResetLink = async () => {
    const cleanEmail = (assignEmail || editingSchool?.principalEmail || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setModalError('Enter a valid Principal email address first.');
      return;
    }
    setModalError(null);
    setIsSendingReset(true);
    try {
      await sendStaffPasswordReset(cleanEmail);
      setNotice(`Password reset link emailed to ${cleanEmail}.`);
    } catch (err) {
      setModalError(mapFirebaseAuthError(err, 'staff'));
    } finally {
      setIsSendingReset(false);
    }
  };

  const handleRemovePrincipalAccess = async () => {
    if (!editingSchool || !firebaseUser) return;
    setModalError(null);
    setIsAssigning(true);
    try {
      await removeSchoolPrincipalAccess({
        school: editingSchool,
        currentAdminUid: firebaseUser.uid,
      });
      setSchools((prev) =>
        prev.map((s) =>
          s.schoolId === editingSchool.schoolId ? { ...s, principalEmail: undefined } : s
        )
      );
      setIdDirectory(null);
      setNotice(`Removed Principal assignment and access for ${editingSchool.schoolName}.`);
      setEditingSchool(null);
      setAssignEmail('');
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Could not remove Principal access.');
    } finally {
      setIsAssigning(false);
    }
  };

  const handleConfirmDeleteId = async () => {
    if (!pendingDeleteId || !firebaseUser) return;
    setError(null);
    setNotice(null);
    setIsDeletingId(true);
    try {
      if (pendingDeleteId.kind === 'student') {
        await deleteStudentLoginIdAsAdmin({
          entry: pendingDeleteId.item,
          currentAdminUid: firebaseUser.uid,
        });
        setIdDirectory((prev) =>
          prev
            ? {
                ...prev,
                studentLogins: prev.studentLogins.filter(
                  (x) => x.studentCode !== pendingDeleteId.item.studentCode
                ),
              }
            : prev
        );
      } else if (pendingDeleteId.kind === 'principal') {
        await deletePrincipalAssignmentAsAdmin({
          assignment: pendingDeleteId.item,
          currentAdminUid: firebaseUser.uid,
        });
        setIdDirectory((prev) =>
          prev
            ? {
                ...prev,
                principalAssignments: prev.principalAssignments.filter(
                  (x) => x.emailKey !== pendingDeleteId.item.emailKey
                ),
              }
            : prev
        );
        void loadSchools();
      } else if (pendingDeleteId.kind === 'user') {
        await deleteNonAdminUserIdAsAdmin({
          user: pendingDeleteId.item,
          currentAdminUid: firebaseUser.uid,
        });
        setIdDirectory((prev) =>
          prev
            ? {
                ...prev,
                users: prev.users.filter((x) => x.uid !== pendingDeleteId.item.uid),
              }
            : prev
        );
        void loadSchools();
      } else if (pendingDeleteId.kind === 'code') {
        await deleteSchoolCodeAsAdmin(pendingDeleteId.item);
        setIdDirectory((prev) =>
          prev
            ? {
                ...prev,
                schoolCodes: prev.schoolCodes.filter((x) => x.code !== pendingDeleteId.item.code),
              }
            : prev
        );
      }
      setNotice(`Removed unwanted ID "${pendingDeleteId.label}" cleanly (Admin data kept safe).`);
      setPendingDeleteId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete that ID right now.');
    } finally {
      setIsDeletingId(false);
    }
  };

  const handleDeleteSingleSchool = async () => {
    if (!deletingSchool || !firebaseUser) return;
    setError(null);
    setNotice(null);
    setIsDeletingSchool(true);
    try {
      const res = await deleteSchoolCompletelyAsAdmin(deletingSchool.schoolId, firebaseUser.uid);
      setSchools((prev) => prev.filter((s) => s.schoolId !== deletingSchool.schoolId));
      setNotice(
        `Deleted "${deletingSchool.schoolName}" (${res.documentsDeleted} records removed, ${res.preservedAdmins} admin record${res.preservedAdmins === 1 ? '' : 's'} kept safe).`
      );
      setDeletingSchool(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete school right now.');
    } finally {
      setIsDeletingSchool(false);
    }
  };

  const handleResetAllTestData = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || resetConfirmText.trim().toUpperCase() !== 'RESET') return;
    setError(null);
    setNotice(null);
    setIsResettingAll(true);
    try {
      const res = await resetAllNonAdminTestDataAsAdmin(firebaseUser.uid);
      setSchools([]);
      setCreatedBanner(null);
      setShowResetModal(false);
      setResetConfirmText('');
      setNotice(
        `Ready for fresh data: removed ${res.schoolsDeleted} school${res.schoolsDeleted === 1 ? '' : 's'} and ${res.documentsDeleted} records. Preserved Admin data safely.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not clear test data right now.');
    } finally {
      setIsResettingAll(false);
    }
  };

  const navGroups: DashboardNavGroup[] = [
    {
      label: 'Schools Directory',
      items: [
        {
          id: 'all',
          label: 'All Schools',
          icon: Building2,
          count: stats.total,
        },
        {
          id: 'needs-principal',
          label: 'Needs Principal',
          icon: UserPlus,
          count: stats.unassignedPrincipals,
          alertCount: stats.unassignedPrincipals,
        },
        {
          id: 'paused',
          label: 'Enrollment Paused',
          icon: PauseCircle,
          count: stats.pausedEnrollment,
        },
      ],
    },
    {
      label: 'Identity Governance',
      items: [
        {
          id: 'ids',
          label: 'Unwanted IDs',
          icon: UserX,
          count: idDirectory ? totalIdDirectoryCount : undefined,
        },
      ],
    },
  ];

  const viewLabels: Record<AdminFilterView, { title: string; subtitle: string }> = {
    all: {
      title: 'Platform Admin Console',
      subtitle: `${firebaseUser?.email || 'Platform Admin'} · Multi-school onboarding & governance`,
    },
    'needs-principal': {
      title: 'Schools Awaiting Principal Assignment',
      subtitle: 'Assign a verified staff email so each Principal can manage their own school',
    },
    paused: {
      title: 'Schools With Enrollment Paused',
      subtitle: 'Student self-registration is currently paused for these schools',
    },
    ids: {
      title: 'Unwanted IDs & Account Cleanup',
      subtitle: 'Search and delete stale student IDs, principal links, user records, or join codes (Admin preserved)',
    },
  };

  return (
    <DashboardShell
      portalLabel="Platform Console"
      pageTitle={viewLabels[filterView].title}
      pageSubtitle={viewLabels[filterView].subtitle}
      navGroups={navGroups}
      activeNavId={filterView}
      onSelectNav={(id) => setFilterView(id as AdminFilterView)}
      onRefresh={() => (filterView === 'ids' ? void loadIdDirectory() : void loadSchools())}
      isRefreshing={filterView === 'ids' ? isLoadingIds : isLoading}
      onSignOut={() => void signOutAndClear()}
      footerText={`Kaushal Setu Platform Console · Support: ${SCHOOL_CONTACT.email}`}
      sidebarTopSlot={
        <div className="flex items-center gap-2 text-xs">
          <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <div className="min-w-0">
            <div className="font-semibold text-slate-900 dark:text-white truncate">
              Platform Administrator
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {firebaseUser?.email}
            </div>
          </div>
        </div>
      }
      sidebarFooterSlot={
        <button
          type="button"
          onClick={() => {
            setResetConfirmText('');
            setShowResetModal(true);
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 text-rose-700 dark:text-rose-300 text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset All Test Data</span>
        </button>
      }
      headerActionsSlot={
        <button
          type="button"
          onClick={() => setShowCreateForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{showCreateForm ? 'Close Form' : 'Add New School'}</span>
        </button>
      }
      printArea={
        <>
          {/* Manage Principal & Password Modal */}
          {editingSchool && (
            <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="max-w-lg w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold font-display flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>Manage Principal &amp; Password</span>
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {editingSchool.schoolName} ({editingSchool.schoolId})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingSchool(null)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Mode Tabs */}
                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setPrincipalModalMode('assign');
                      setModalError(null);
                    }}
                    className={cn(
                      'flex-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap',
                      principalModalMode === 'assign'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    Make / Assign ID
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPrincipalModalMode('password');
                      setModalError(null);
                    }}
                    className={cn(
                      'flex-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap',
                      principalModalMode === 'password'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    Change Password
                  </button>
                  <button
                    type="button"
                    disabled={!editingSchool.principalEmail}
                    onClick={() => {
                      setPrincipalModalMode('remove');
                      setModalError(null);
                    }}
                    className={cn(
                      'flex-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-40',
                      principalModalMode === 'remove'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                    )}
                  >
                    Remove ID
                  </button>
                </div>

                {modalError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{modalError}</span>
                  </div>
                )}

                {principalResultBanner && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs space-y-2">
                    <div className="font-semibold text-emerald-900 dark:text-emerald-200">
                      {principalResultBanner.note}
                    </div>
                    <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="min-w-0">
                        <div className="truncate">Email: {principalResultBanner.email}</div>
                        <div>Password: {principalResultBanner.password}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            'prin-cred',
                            `Principal Login (${editingSchool.schoolName})\nEmail: ${principalResultBanner.email}\nPassword: ${principalResultBanner.password}`
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-sans font-semibold cursor-pointer shrink-0"
                      >
                        {copiedKey === 'prin-cred' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey === 'prin-cred' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {principalModalMode === 'assign' && (
                  <form onSubmit={handleAssignOrMakePrincipal} className="space-y-3.5">
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Enter the Principal&apos;s email and set an initial password to create their account right away (they stay scoped strictly to <strong>{editingSchool.schoolName}</strong>).
                    </p>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Principal Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={assignEmail}
                        onChange={(e) => setAssignEmail(e.target.value)}
                        placeholder="principal@school.edu"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Principal Full Name</label>
                        <input
                          type="text"
                          maxLength={80}
                          value={assignFullName}
                          onChange={(e) => setAssignFullName(e.target.value)}
                          placeholder="e.g. Dr. Ananya Verma"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Make Password (min 6 chars)
                        </label>
                        <div className="relative flex items-center gap-1.5">
                          <input
                            type={showAssignPassword ? 'text' : 'password'}
                            minLength={6}
                            value={assignPassword}
                            onChange={(e) => setAssignPassword(e.target.value)}
                            placeholder="Leave blank to email-assign"
                            className="w-full pl-3 pr-9 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                          <button
                            type="button"
                            onClick={() => setShowAssignPassword((v) => !v)}
                            aria-label="Toggle password visibility"
                            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer shrink-0"
                          >
                            {showAssignPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAssignPassword(generateStaffPassword(10));
                              setShowAssignPassword(true);
                            }}
                            title="Generate strong password"
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer shrink-0"
                          >
                            <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                            <span>Gen</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingSchool(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Close
                      </button>
                      <button
                        type="submit"
                        disabled={isAssigning}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                      >
                        {isAssigning
                          ? 'Saving...'
                          : assignPassword.trim()
                          ? 'Create Login & Assign'
                          : 'Save Principal Email'}
                      </button>
                    </div>
                  </form>
                )}

                {principalModalMode === 'password' && (
                  <div className="space-y-4">
                    <form onSubmit={handleChangePrincipalPassword} className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Principal Email</label>
                        <input
                          type="email"
                          required
                          value={assignEmail}
                          onChange={(e) => setAssignEmail(e.target.value)}
                          placeholder="principal@school.edu"
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            Current Password
                          </label>
                          <input
                            type={showChangePasswords ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={currentPrincipalPass}
                            onChange={(e) => setCurrentPrincipalPass(e.target.value)}
                            placeholder="Existing password"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">New Password</label>
                          <div className="flex items-center gap-1">
                            <input
                              type={showChangePasswords ? 'text' : 'password'}
                              required
                              minLength={6}
                              value={newPrincipalPass}
                              onChange={(e) => setNewPrincipalPass(e.target.value)}
                              placeholder="Min 6 characters"
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setNewPrincipalPass(generateStaffPassword(10));
                                setShowChangePasswords(true);
                              }}
                              className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer shrink-0"
                            >
                              Gen
                            </button>
                          </div>
                        </div>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={showChangePasswords}
                          onChange={(e) => setShowChangePasswords(e.target.checked)}
                          className="rounded border-slate-300 text-blue-600"
                        />
                        <span>Show passwords</span>
                      </label>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          disabled={isSendingReset}
                          onClick={() => void handleSendPrincipalResetLink()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer disabled:opacity-60"
                        >
                          <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          <span>
                            {isSendingReset ? 'Sending Email...' : 'Send Reset Link Instead'}
                          </span>
                        </button>
                        <button
                          type="submit"
                          disabled={isAssigning}
                          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                        >
                          {isAssigning ? 'Updating...' : 'Update Password'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {principalModalMode === 'remove' && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-800 dark:text-rose-200 leading-relaxed">
                      This removes <strong>{editingSchool.principalEmail}</strong> as Principal of{' '}
                      <strong>{editingSchool.schoolName}</strong> and deletes their Principal staff/role records immediately. Teachers, students, and Admin records remain untouched.
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setPrincipalModalMode('assign')}
                        className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        disabled={isAssigning}
                        onClick={() => void handleRemovePrincipalAccess()}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                      >
                        {isAssigning ? 'Removing...' : 'Confirm Remove Principal ID'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Delete Single Unwanted ID Modal */}
          {pendingDeleteId && (
            <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold font-display text-rose-700 dark:text-rose-400">
                      Delete Unwanted ID
                    </h2>
                    <p className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-0.5 break-all">
                      {pendingDeleteId.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isDeletingId}
                    onClick={() => setPendingDeleteId(null)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pendingDeleteId.sub} — Deleting removes this ID from school rosters and login lookups immediately while preserving Platform Admin records.
                </p>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={isDeletingId}
                    onClick={() => setPendingDeleteId(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isDeletingId}
                    onClick={() => void handleConfirmDeleteId()}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isDeletingId ? 'Deleting...' : 'Delete ID Permanently'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Delete Single School Modal */}
          {deletingSchool && (
            <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold font-display text-rose-700 dark:text-rose-400">
                      Delete School &amp; Its Records
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {deletingSchool.schoolName} ({deletingSchool.schoolId})
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isDeletingSchool}
                    onClick={() => setDeletingSchool(null)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  This permanently removes this school&apos;s classes, students, progress modules, notes, teachers, principal assignment, leaderboard, and join codes from Firestore. Admin records are kept untouched.
                </p>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={isDeletingSchool}
                    onClick={() => setDeletingSchool(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isDeletingSchool}
                    onClick={() => void handleDeleteSingleSchool()}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isDeletingSchool ? 'Deleting...' : 'Delete Permanently'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Reset All Non-Admin Test Data Modal */}
          {showResetModal && (
            <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
              <form
                onSubmit={handleResetAllTestData}
                className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold font-display text-rose-700 dark:text-rose-400">
                      Reset All Test Data
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Admin data stays strictly preserved
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isResettingAll}
                    onClick={() => setShowResetModal(false)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed">
                  <p>
                    This permanently clears <strong>every school, student, teacher, principal, class section, join code, leaderboard entry, and login lookup</strong> from Firestore so your database is clean for new data.
                  </p>
                  <p className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200">
                    Your Admin account and Admin role record are locked in Firestore rules and cannot be deleted.
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Note: If you also want to remove old Firebase Authentication email/student logins, delete them in the Firebase Console → Authentication.
                  </p>
                </div>

                <div>
                  <label htmlFor="reset-confirm-input" className="block text-xs font-semibold mb-1.5">
                    Type <span className="font-mono">RESET</span> to confirm
                  </label>
                  <input
                    id="reset-confirm-input"
                    type="text"
                    autoComplete="off"
                    value={resetConfirmText}
                    onChange={(e) => setResetConfirmText(e.target.value)}
                    placeholder="RESET"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-rose-600"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={isResettingAll}
                    onClick={() => setShowResetModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isResettingAll || resetConfirmText.trim().toUpperCase() !== 'RESET'}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isResettingAll ? 'Clearing Data...' : 'Clear Non-Admin Data'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </>
      }
    >
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}

      {/* Newly Created School Codes Banner */}
      {createdBanner && (
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {createdBanner.school.schoolName} is ready
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Share these codes with the school. Entering either code on the login page automatically verifies the school.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCreatedBanner(null)}
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Student Join Code</div>
                <div className="text-lg font-bold font-mono tracking-wider text-blue-700 dark:text-blue-400 tabular-nums">
                  {createdBanner.secrets.studentJoinCode}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('stu', createdBanner.secrets.studentJoinCode)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                {copiedKey === 'stu' ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Teacher Invite Code</div>
                <div className="text-lg font-bold font-mono tracking-wider text-indigo-700 dark:text-indigo-400 tabular-nums">
                  {createdBanner.secrets.teacherInviteCode}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('tc', createdBanner.secrets.teacherInviteCode)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                {copiedKey === 'tc' ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {createdBanner.principalCredential && (
            <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs space-y-0.5 min-w-0">
                <div className="font-bold text-emerald-800 dark:text-emerald-300">
                  Principal Account Provisioned
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  {createdBanner.principalCredential.note}
                </div>
                <div className="font-mono text-[11px] text-slate-900 dark:text-white pt-0.5">
                  Email: {createdBanner.principalCredential.email} · Password:{' '}
                  {createdBanner.principalCredential.password}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'created-prin',
                    `Principal Login (${createdBanner.school.schoolName})\nEmail: ${createdBanner.principalCredential?.email}\nPassword: ${createdBanner.principalCredential?.password}`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer shrink-0"
              >
                {copiedKey === 'created-prin' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === 'created-prin' ? 'Copied' : 'Copy Principal Login'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Schools</div>
          <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">{stats.total}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Isolated school tenants
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Enrollment Open</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400 mt-1.5">
            {stats.enrollmentOpen}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            {stats.pausedEnrollment} paused
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Principals Assigned</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-blue-600 dark:text-blue-400 mt-1.5">
            {stats.principalsAssigned}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Verified principal links
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Needs Principal</div>
          <div
            className={cn(
              'text-2xl font-bold font-mono tabular-nums mt-1.5',
              stats.unassignedPrincipals > 0
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-slate-900 dark:text-white'
            )}
          >
            {stats.unassignedPrincipals}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Pending email assignment
          </div>
        </div>
      </section>

      {/* Create School Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateSchool}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold font-display">Register a New School</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Each school gets its own isolated student roster, classes (8A–12A starter), leaderboard, and join codes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Close form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1">
                School Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={80}
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="e.g. Delhi Public Academy"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">City</label>
              <input
                type="text"
                maxLength={60}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Jaipur"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Board</label>
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="State Board">State Board</option>
                <option value="IB">IB</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                School Contact Email <span className="text-rose-600">*</span>
              </label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="office@school.edu"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Contact Phone</label>
              <input
                type="text"
                maxLength={24}
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="Optional school phone"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Assign Principal Email</label>
              <input
                type="email"
                value={principalEmail}
                onChange={(e) => setPrincipalEmail(e.target.value)}
                placeholder="principal@school.edu (optional)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Principal Full Name</label>
              <input
                type="text"
                maxLength={80}
                value={principalNameDraft}
                onChange={(e) => setPrincipalNameDraft(e.target.value)}
                placeholder="e.g. Mrs. Meera Sharma"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Initial Principal Password
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type={showCreatePrincipalPassword ? 'text' : 'password'}
                  minLength={6}
                  value={principalPasswordDraft}
                  onChange={(e) => setPrincipalPasswordDraft(e.target.value)}
                  placeholder="Optional (min 6 chars)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowCreatePrincipalPassword((v) => !v)}
                  aria-label="Toggle initial password visibility"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
                >
                  {showCreatePrincipalPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPrincipalPasswordDraft(generateStaffPassword(10));
                    setShowCreatePrincipalPassword(true);
                  }}
                  className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer shrink-0"
                >
                  Gen
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
            >
              {isCreating ? 'Creating School...' : 'Create School & Generate Codes'}
            </button>
          </div>
        </form>
      )}

      {filterView === 'ids' ? (
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
              {(
                [
                  {
                    id: 'students',
                    label: `Student IDs (${idDirectory?.studentLogins.length ?? 0})`,
                  },
                  {
                    id: 'principals',
                    label: `Principal Assignments (${idDirectory?.principalAssignments.length ?? 0})`,
                  },
                  {
                    id: 'users',
                    label: `Users & Teachers (${idDirectory?.users.length ?? 0})`,
                  },
                  {
                    id: 'codes',
                    label: `Join Codes (${idDirectory?.schoolCodes.length ?? 0})`,
                  },
                ] as const
              ).map((tabItem) => (
                <button
                  key={tabItem.id}
                  type="button"
                  onClick={() => setIdCategory(tabItem.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap',
                    idCategory === tabItem.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  {tabItem.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={idSearchTerm}
                  onChange={(e) => setIdSearchTerm(e.target.value)}
                  placeholder="Search ID, email, school ID, or code..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                type="button"
                disabled={isLoadingIds}
                onClick={() => void loadIdDirectory()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={cn('w-3.5 h-3.5', isLoadingIds && 'animate-spin')} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {isLoadingIds ? (
              <div className="p-6 space-y-2.5">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-11 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse"
                  />
                ))}
              </div>
            ) : filteredDirectoryItems.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <UserX className="w-6 h-6 text-slate-400 mx-auto" />
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  No IDs found in this category
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Switch tabs above or adjust your search query. Admin accounts are always protected.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Identifier / Label</th>
                      <th className="py-2.5 px-4 font-semibold">School</th>
                      <th className="py-2.5 px-4 font-semibold">Role / Status</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {idCategory === 'students' &&
                      (filteredDirectoryItems as StudentLoginLookupDoc[]).map((entry) => {
                        const resolvedSchool = schoolNameById.get(entry.schoolId) || entry.schoolId;
                        return (
                          <tr
                            key={entry.studentCode}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                          >
                            <td className="py-2.5 px-4">
                              <div className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                                {entry.studentCode}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                Roll {entry.rollNumber}
                              </div>
                            </td>
                            <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                              {resolvedSchool}{' '}
                              <span className="text-[11px] font-mono text-slate-400">
                                ({entry.schoolId})
                              </span>
                            </td>
                            <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                              Student · {entry.active ? 'Active' : 'Inactive'}
                            </td>
                            <td className="py-2.5 px-4 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingDeleteId({
                                    kind: 'student',
                                    label: entry.studentCode,
                                    sub: `${resolvedSchool} · Student login ID (Roll ${entry.rollNumber})`,
                                    item: entry,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Delete ID</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}

                    {idCategory === 'principals' &&
                      (filteredDirectoryItems as PrincipalAssignmentDoc[]).map((pa) => (
                        <tr
                          key={pa.emailKey}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        >
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                            {pa.email}
                          </td>
                          <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                            {pa.schoolName || pa.schoolId}{' '}
                            <span className="text-[11px] font-mono text-slate-400">
                              ({pa.schoolId})
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                            Principal · {pa.active ? 'Active' : 'Inactive'}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                setPendingDeleteId({
                                  kind: 'principal',
                                  label: pa.email,
                                  sub: `${pa.schoolName || pa.schoolId} · Principal assignment`,
                                  item: pa,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Delete ID</span>
                            </button>
                          </td>
                        </tr>
                      ))}

                    {idCategory === 'users' &&
                      (filteredDirectoryItems as UserRoleDoc[]).map((u) => (
                        <tr key={u.uid} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="py-2.5 px-4">
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {u.displayLabel}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400">{u.uid}</div>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-slate-600 dark:text-slate-300">
                            {u.schoolId}
                          </td>
                          <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300 capitalize">
                            {u.role} · {u.status}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                setPendingDeleteId({
                                  kind: 'user',
                                  label: `${u.displayLabel} (${u.uid})`,
                                  sub: `${u.role} account in ${u.schoolId}`,
                                  item: u,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Delete ID</span>
                            </button>
                          </td>
                        </tr>
                      ))}

                    {idCategory === 'codes' &&
                      (filteredDirectoryItems as SchoolCodeLookupDoc[]).map((c) => (
                        <tr key={c.code} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="py-2.5 px-4 font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                            {c.code}
                          </td>
                          <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                            {c.schoolName || c.schoolId}{' '}
                            <span className="text-[11px] font-mono text-slate-400">
                              ({c.schoolId})
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300 capitalize">
                            {c.type} · {c.active ? 'Active' : 'Inactive'}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                setPendingDeleteId({
                                  kind: 'code',
                                  label: c.code,
                                  sub: `${c.type} join code for ${c.schoolName || c.schoolId}`,
                                  item: c,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Delete ID</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Search & Display Mode Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search schools by name, ID, city, board, or principal..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setDisplayMode('table')}
              className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md cursor-pointer transition-colors whitespace-nowrap',
                displayMode === 'table'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              <List className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('cards')}
              className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md cursor-pointer transition-colors whitespace-nowrap',
                displayMode === 'cards'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Cards</span>
            </button>
          </div>
        </div>
      </div>

      {/* Schools Directory */}
      {isLoading ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-12 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : filteredSchools.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <Building2 className="w-6 h-6 text-slate-400 mx-auto" />
          <div className="text-sm font-semibold text-slate-900 dark:text-white">
            {schools.length === 0 ? 'No schools registered yet' : 'No schools match this filter'}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {schools.length === 0
              ? 'Click "Add New School" in the header to create a school with isolated join codes.'
              : 'Clear your search query or switch directory views on the left.'}
          </p>
        </div>
      ) : displayMode === 'table' ? (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">School</th>
                  <th className="py-2.5 px-4 font-semibold">City / Board</th>
                  <th className="py-2.5 px-4 font-semibold">Principal Email</th>
                  <th className="py-2.5 px-4 font-semibold">Enrollment</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredSchools.map((school) => (
                  <tr
                    key={school.schoolId}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {school.schoolName}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {school.schoolId} · {school.contactEmail}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      {[school.city, school.board].filter(Boolean).join(' · ') || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'font-medium truncate max-w-[200px]',
                            school.principalEmail
                              ? 'text-slate-800 dark:text-slate-200'
                              : 'text-amber-600 dark:text-amber-400'
                          )}
                        >
                          {school.principalEmail || 'Not assigned'}
                        </span>
                        <button
                          type="button"
                          onClick={() => openManagePrincipalModal(school)}
                          className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer shrink-0"
                        >
                          {school.principalEmail ? 'Manage / Pass' : 'Make / Assign'}
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={
                          school.enrollmentOpen
                            ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                            : 'text-amber-700 dark:text-amber-400 font-semibold'
                        }
                      >
                        {school.enrollmentOpen ? 'Open' : 'Paused'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setAdminSelectedSchoolId(school.schoolId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <span>Manage</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingSchool(school)}
                          aria-label={`Delete ${school.schoolName}`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSchools.map((school) => (
            <div
              key={school.schoolId}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold font-display truncate">
                      {school.schoolName}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-500 truncate mt-0.5">
                      ID: {school.schoolId}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'text-xs font-semibold shrink-0 whitespace-nowrap',
                      school.enrollmentOpen
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    )}
                  >
                    {school.enrollmentOpen ? 'Open' : 'Paused'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {(school.city || school.board) && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{[school.city, school.board].filter(Boolean).join(' · ')}</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{school.contactEmail}</span>
                  </span>
                  {school.contactPhone && school.contactPhone !== 'Not provided' && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-mono tabular-nums">{school.contactPhone}</span>
                    </span>
                  )}
                </div>

                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <UserCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="text-slate-500 shrink-0">Principal:</span>
                    <span
                      className={cn(
                        'font-semibold truncate',
                        school.principalEmail
                          ? 'text-slate-800 dark:text-slate-200'
                          : 'text-amber-600 dark:text-amber-400'
                      )}
                    >
                      {school.principalEmail || 'Not assigned'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openManagePrincipalModal(school)}
                    className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0 cursor-pointer"
                  >
                    {school.principalEmail ? 'Manage / Pass' : 'Make / Assign'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeletingSchool(school)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAdminSelectedSchoolId(school.schoolId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span>Manage School</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
        </>
      )}
    </DashboardShell>
  );
}
