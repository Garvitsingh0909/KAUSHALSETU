import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  LogOut,
  Mail,
  MapPin,
  Moon,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sun,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  assignSchoolPrincipalEmail,
  createSchoolAsAdmin,
  deleteSchoolCompletelyAsAdmin,
  fetchAllSchoolsForAdmin,
  resetAllNonAdminTestDataAsAdmin,
} from '../services/schoolService';
import { SCHOOL_CONTACT } from '../utils/schoolSecurity';
import { SchoolDoc, SchoolSecretsDoc } from '../types/school';
import { cn } from '../lib/utils';

export default function AdminDashboard() {
  const { firebaseUser, signOutAndClear, setAdminSelectedSchoolId } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [schools, setSchools] = useState<SchoolDoc[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Create School form
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [schoolName, setSchoolName] = useState('');
  const [city, setCity] = useState('');
  const [board, setBoard] = useState('CBSE');
  const [contactEmail, setContactEmail] = useState(SCHOOL_CONTACT.email);
  const [contactPhone, setContactPhone] = useState('');
  const [principalEmail, setPrincipalEmail] = useState('');
  const [createdBanner, setCreatedBanner] = useState<{
    school: SchoolDoc;
    secrets: SchoolSecretsDoc;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Assign Principal Modal
  const [editingSchool, setEditingSchool] = useState<SchoolDoc | null>(null);
  const [assignEmail, setAssignEmail] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);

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

  useEffect(() => {
    void loadSchools();
  }, [loadSchools]);

  const filteredSchools = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return schools;
    return schools.filter(
      (s) =>
        s.schoolName.toLowerCase().includes(q) ||
        s.schoolId.toLowerCase().includes(q) ||
        (s.city || '').toLowerCase().includes(q) ||
        (s.principalEmail || '').toLowerCase().includes(q)
    );
  }, [schools, searchTerm]);

  const stats = useMemo(() => {
    return {
      total: schools.length,
      enrollmentOpen: schools.filter((s) => s.enrollmentOpen).length,
      principalsAssigned: schools.filter((s) => Boolean(s.principalEmail)).length,
    };
  }, [schools]);

  const handleCopy = (label: string, value: string) => {
    void navigator.clipboard?.writeText(value);
    setCopiedKey(label);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleCreateSchool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setError(null);
    setNotice(null);
    setIsCreating(true);
    try {
      const res = await createSchoolAsAdmin({
        ownerUid: firebaseUser.uid,
        schoolName,
        city,
        board,
        contactEmail,
        contactPhone,
        principalEmail,
      });
      setCreatedBanner(res);
      setSchools((prev) =>
        [...prev, res.school].sort((a, b) => a.schoolName.localeCompare(b.schoolName))
      );
      setSchoolName('');
      setCity('');
      setContactPhone('');
      setPrincipalEmail('');
      setShowCreateForm(false);
      setNotice(`Created "${res.school.schoolName}" with active join codes.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create school.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleAssignPrincipal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSchool) return;
    setError(null);
    setNotice(null);
    setIsAssigning(true);
    try {
      const cleanEmail = assignEmail.trim().toLowerCase();
      await assignSchoolPrincipalEmail({
        school: editingSchool,
        principalEmail: cleanEmail,
      });
      setSchools((prev) =>
        prev.map((s) =>
          s.schoolId === editingSchool.schoolId ? { ...s, principalEmail: cleanEmail } : s
        )
      );
      setNotice(
        `Assigned ${cleanEmail} as Principal for ${editingSchool.schoolName}. They will access only this school once they verify their email.`
      );
      setEditingSchool(null);
      setAssignEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not assign principal email.');
    } finally {
      setIsAssigning(false);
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold font-display truncate">
                  Platform Admin Console
                </h1>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {firebaseUser?.email} · Multi-School Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadSchools()}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 cursor-pointer"
              title="Refresh schools"
              aria-label="Refresh schools"
            >
              <RefreshCw className={cn('w-4 h-4', isLoading && 'animate-spin')} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 cursor-pointer"
              title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => void signOutAndClear()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        {notice && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}

        {/* Newly Created School Codes Banner */}
        {createdBanner && (
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  {createdBanner.school.schoolName} is ready!
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Share these codes with the school. Entering either code on the login page will automatically display the school&apos;s details.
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
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Student Join Code</div>
                  <div className="text-lg font-bold font-mono tracking-wider text-blue-700 dark:text-blue-400">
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

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Teacher Invite Code</div>
                  <div className="text-lg font-bold font-mono tracking-wider text-indigo-700 dark:text-indigo-400">
                    {createdBanner.secrets.teacherInviteCode}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('tch', createdBanner.secrets.teacherInviteCode)}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {copiedKey === 'tch' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* KPI Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Schools</div>
            <div className="text-2xl font-bold font-display tabular-nums mt-1">{stats.total}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Enrollment Open</div>
            <div className="text-2xl font-bold font-display tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.enrollmentOpen}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Principals Assigned</div>
            <div className="text-2xl font-bold font-display tabular-nums text-blue-600 dark:text-blue-400 mt-1">
              {stats.principalsAssigned}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search schools by name, ID, city, or principal email..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setResetConfirmText('');
                setShowResetModal(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 text-rose-700 dark:text-rose-300 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset All Test Data</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCreateForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>{showCreateForm ? 'Close Form' : 'Add New School'}</span>
            </button>
          </div>
        </div>

        {/* Create School Form */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateSchool}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <div>
              <h2 className="text-base font-bold font-display">Register a New School</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Each school gets its own isolated student roster, classes (8A–12A starter), leaderboard, and join codes.
              </p>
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Board</label>
                <select
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Assign Principal Email</label>
                <input
                  type="email"
                  value={principalEmail}
                  onChange={(e) => setPrincipalEmail(e.target.value)}
                  placeholder="principal@school.edu (optional)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isCreating}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
              >
                {isCreating ? 'Creating School...' : 'Create School & Generate Codes'}
              </button>
            </div>
          </form>
        )}

        {/* Schools List */}
        {isLoading ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center text-xs text-slate-500">
            Loading schools...
          </div>
        ) : filteredSchools.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center text-xs text-slate-500">
            No schools match your search. Click &ldquo;Add New School&rdquo; to onboard one.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSchools.map((school) => (
              <div
                key={school.schoolId}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold font-display truncate">
                          {school.schoolName}
                        </h3>
                        <p className="text-[11px] font-mono text-slate-500 truncate">
                          ID: {school.schoolId}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 whitespace-nowrap',
                        school.enrollmentOpen
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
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
                        <span>{school.contactPhone}</span>
                      </span>
                    )}
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <UserCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span className="text-slate-500 shrink-0">Principal:</span>
                      <span className="font-semibold truncate text-slate-800 dark:text-slate-200">
                        {school.principalEmail || 'Not assigned'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSchool(school);
                        setAssignEmail(school.principalEmail || '');
                      }}
                      className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0 cursor-pointer"
                    >
                      {school.principalEmail ? 'Change' : 'Assign'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setDeletingSchool(school)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminSelectedSchoolId(school.schoolId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span>Manage School</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Assign Principal Modal */}
      {editingSchool && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleAssignPrincipal}
            className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold font-display">Assign School Principal</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {editingSchool.schoolName}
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

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              This email will strictly access <strong>only</strong> {editingSchool.schoolName} after creating a Staff account and verifying their email link.
            </p>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Principal Email Address <span className="text-rose-600">*</span>
              </label>
              <input
                type="email"
                required
                value={assignEmail}
                onChange={(e) => setAssignEmail(e.target.value)}
                placeholder="principal@school.edu"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSchool(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isAssigning}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
              >
                {isAssigning ? 'Saving...' : 'Save Assignment'}
              </button>
            </div>
          </form>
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
    </div>
  );
}
