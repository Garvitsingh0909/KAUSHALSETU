import React, { useEffect, useState } from 'react';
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
  Mail,
  MapPin,
  Phone,
  Shield,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  lookupSchoolByCode,
  registerStaffWithEmail,
  registerStudentWithRollAndPin,
  sendStaffPasswordReset,
  signInStaffWithEmail,
  signInStudentWithRollAndPin,
  signInStudentWithStudentId,
} from '../../services/schoolService';
import {
  VALID_GRADES,
  ValidGrade,
  deriveSchoolShortCode,
  generateStudentPin,
  isValidJoinCode,
  mapFirebaseAuthError,
  normalizeJoinCode,
  normalizeRollNumber,
  normalizeStudentCode,
} from '../../utils/schoolSecurity';
import type { SchoolCodeLookupDoc } from '../../types/school';
import { resolveTestSandboxRole } from '../../data/sandboxDemoData';
import { cn } from '../../lib/utils';

export type RoleTab = 'student' | 'staff' | 'admin';
export type AuthAction = 'signin' | 'register';

const LAST_SCHOOL_CODE_KEY = 'ks_last_school_code';
const LAST_STUDENT_ID_KEY = 'ks_last_student_id';

interface AuthPortalCardProps {
  roleTab: RoleTab;
  authAction: AuthAction;
  onRoleTabChange: (role: RoleTab) => void;
  onAuthActionChange: (action: AuthAction) => void;
  firstInputRef: React.RefObject<HTMLInputElement | null>;
}

function SchoolLookupPreview({
  code,
  info,
  loading,
  expectedType,
}: {
  code: string;
  info: SchoolCodeLookupDoc | null;
  loading: boolean;
  expectedType: 'student' | 'teacher';
}) {
  const clean = normalizeJoinCode(code);
  if (clean.length < 6) return null;

  if (loading) {
    return (
      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        Checking school details for <span className="font-mono font-semibold">{clean}</span>...
      </div>
    );
  }

  if (!info || !info.active || info.type !== expectedType) {
    return (
      <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>
          {expectedType === 'student'
            ? 'No active school found for this Join Code. Double-check with your teacher.'
            : 'No active school found for this Teacher Invite Code.'}
        </span>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-lg bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 text-xs space-y-1.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white min-w-0">
          <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="truncate">{info.schoolName}</span>
        </div>
        {expectedType === 'student' && (
          <span
            className={cn(
              'text-[11px] font-semibold shrink-0 whitespace-nowrap',
              info.enrollmentOpen
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-700 dark:text-amber-400'
            )}
          >
            {info.enrollmentOpen ? 'Enrollment Open' : 'Paused'}
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300 pl-6">
        {(info.city || info.board) && (
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span>{[info.city, info.board].filter(Boolean).join(' · ')}</span>
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Mail className="w-3 h-3 text-slate-400" />
          <span>{info.contactEmail}</span>
        </span>
        {info.contactPhone && info.contactPhone !== 'Not provided' && (
          <span className="inline-flex items-center gap-1">
            <Phone className="w-3 h-3 text-slate-400" />
            <span>{info.contactPhone}</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function AuthPortalCard({
  roleTab,
  authAction,
  onRoleTabChange,
  onAuthActionChange,
  firstInputRef,
}: AuthPortalCardProps) {
  const {
    refreshAuthProfile,
    setSelectedPortal,
    enterTestSandbox,
    authError,
    beginAuthAction,
    endAuthAction,
  } = useAuth();

  // Student form fields
  const [studentIdInput, setStudentIdInput] = useState(() => {
    try {
      return localStorage.getItem(LAST_STUDENT_ID_KEY) || '';
    } catch {
      return '';
    }
  });
  const [useLegacyRollLogin, setUseLegacyRollLogin] = useState(false);
  const [grade, setGrade] = useState<ValidGrade>('Class 10');
  const [sectionName, setSectionName] = useState('A');
  const [rollNumber, setRollNumber] = useState('');
  const [pin, setPin] = useState('');
  const [joinCode, setJoinCode] = useState(() => {
    try {
      return localStorage.getItem(LAST_SCHOOL_CODE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [firstName, setFirstName] = useState('');
  const [lastInitial, setLastInitial] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);

  // Staff form fields
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [teacherInviteCode, setTeacherInviteCode] = useState('');

  // Admin form fields (never hardcode admin email or password)
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  // Live school lookup previews
  const [studentSchoolPreview, setStudentSchoolPreview] = useState<SchoolCodeLookupDoc | null>(null);
  const [studentLookupLoading, setStudentLookupLoading] = useState(false);
  const [teacherSchoolPreview, setTeacherSchoolPreview] = useState<SchoolCodeLookupDoc | null>(null);
  const [teacherLookupLoading, setTeacherLookupLoading] = useState(false);

  // Newly registered student confirmation
  const [registeredStudentInfo, setRegisteredStudentInfo] = useState<{
    studentCode: string;
    schoolName: string;
    classLabel: string;
    rollNumber: string;
    displayLabel: string;
  } | null>(null);
  const [copiedStudentId, setCopiedStudentId] = useState(false);

  // Shared UI states
  const [showSecret, setShowSecret] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);

  useEffect(() => {
    const clean = normalizeJoinCode(joinCode);
    if (!isValidJoinCode(clean)) {
      setStudentSchoolPreview(null);
      setStudentLookupLoading(false);
      return;
    }
    let cancelled = false;
    setStudentLookupLoading(true);
    const timer = window.setTimeout(() => {
      void lookupSchoolByCode(clean)
        .then((res) => {
          if (!cancelled) setStudentSchoolPreview(res);
        })
        .finally(() => {
          if (!cancelled) setStudentLookupLoading(false);
        });
    }, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [joinCode]);

  useEffect(() => {
    const clean = normalizeJoinCode(teacherInviteCode);
    if (!isValidJoinCode(clean)) {
      setTeacherSchoolPreview(null);
      setTeacherLookupLoading(false);
      return;
    }
    let cancelled = false;
    setTeacherLookupLoading(true);
    const timer = window.setTimeout(() => {
      void lookupSchoolByCode(clean)
        .then((res) => {
          if (!cancelled) setTeacherSchoolPreview(res);
        })
        .finally(() => {
          if (!cancelled) setTeacherLookupLoading(false);
        });
    }, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [teacherInviteCode]);

  const clearFeedback = () => {
    setLocalError(null);
    setInfoNotice(null);
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    setIsSubmitting(true);
    try {
      const cleanCode = normalizeJoinCode(joinCode);
      if (authAction === 'signin') {
        setSelectedPortal('student');
        if (!useLegacyRollLogin) {
          if (studentIdInput.trim().toUpperCase() === 'TEST') {
            const sandboxRole = resolveTestSandboxRole(studentIdInput, pin);
            if (!sandboxRole) {
              setLocalError('Invalid Student ID or 6-digit PIN. Please check and try again.');
              return;
            }
            enterTestSandbox(sandboxRole);
            return;
          }
          const cleanId = normalizeStudentCode(studentIdInput);
          beginAuthAction();
          await signInStudentWithStudentId({
            studentCode: cleanId,
            pin,
          });
          try {
            localStorage.setItem(LAST_STUDENT_ID_KEY, cleanId);
          } catch {
            // Ignore storage errors
          }
        } else {
          beginAuthAction();
          await signInStudentWithRollAndPin({
            grade,
            sectionName,
            rollNumber,
            pin,
          });
        }
        endAuthAction();
        await refreshAuthProfile('student');
      } else {
        setSelectedPortal('student');
        beginAuthAction();
        const result = await registerStudentWithRollAndPin({
          joinCode: cleanCode,
          grade,
          sectionName,
          rollNumber,
          firstName,
          lastInitial,
          pin,
          consentAcknowledged: consentChecked,
        });
        try {
          localStorage.setItem(LAST_SCHOOL_CODE_KEY, cleanCode);
          localStorage.setItem(LAST_STUDENT_ID_KEY, result.studentCode);
        } catch {
          // Ignore storage errors
        }
        setRegisteredStudentInfo({
          studentCode: result.studentCode,
          schoolName: result.schoolName,
          classLabel: result.roster.classLabel,
          rollNumber: result.roster.rollNumber,
          displayLabel: result.roster.displayLabel,
        });
      }
    } catch (error) {
      endAuthAction();
      setLocalError(
        mapFirebaseAuthError(error, authAction === 'signin' ? 'student-login' : 'student-join')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEnterAfterRegistration = async () => {
    setIsSubmitting(true);
    try {
      setSelectedPortal('student');
      endAuthAction();
      await refreshAuthProfile('student');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStaffSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    setIsSubmitting(true);
    try {
      setSelectedPortal('staff');
      beginAuthAction();
      if (authAction === 'signin') {
        await signInStaffWithEmail(staffEmail, staffPassword);
      } else {
        const res = await registerStaffWithEmail({
          fullName: staffName,
          email: staffEmail,
          password: staffPassword,
          inviteCode: teacherInviteCode,
        });
        if (res.needsEmailVerification) {
          setInfoNotice(
            'Account created. Please check your email inbox and click the verification link to continue.'
          );
        }
      }
      endAuthAction();
      await refreshAuthProfile('staff');
    } catch (error) {
      setLocalError(mapFirebaseAuthError(error, 'staff'));
    } finally {
      endAuthAction();
      setIsSubmitting(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    const cleanEmail = adminEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter your admin email address.');
      return;
    }
    setIsSubmitting(true);
    try {
      setSelectedPortal('admin');
      beginAuthAction();
      await signInStaffWithEmail(cleanEmail, adminPassword);
      endAuthAction();
      await refreshAuthProfile('admin');
    } catch (error) {
      setLocalError(mapFirebaseAuthError(error, 'staff'));
    } finally {
      endAuthAction();
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="portal-login"
      className="scroll-mt-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5 h-full flex flex-col justify-between"
    >
      {registeredStudentInfo ? (
        <div className="space-y-5 text-center py-4 my-auto">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
              Welcome, {registeredStudentInfo.displayLabel}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Your unique Student ID is ready and linked to your school workspace.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Your Unique Student ID
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold font-mono tracking-wider text-blue-700 dark:text-blue-400 select-all">
                {registeredStudentInfo.studentCode}
              </span>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(registeredStudentInfo.studentCode);
                  setCopiedStudentId(true);
                  window.setTimeout(() => setCopiedStudentId(false), 2000);
                }}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 cursor-pointer"
                title="Copy Student ID"
                aria-label="Copy Student ID"
              >
                {copiedStudentId ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <div className="text-slate-400">School</div>
                <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {registeredStudentInfo.schoolName}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Class</div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">
                  {registeredStudentInfo.classLabel}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Roll No</div>
                <div className="font-semibold font-mono tabular-nums text-slate-800 dark:text-slate-200">
                  {registeredStudentInfo.rollNumber}
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Save this ID. Use it with your 6-digit PIN to sign in next time without needing the school code.
          </p>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => void handleEnterAfterRegistration()}
            className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>{isSubmitting ? 'Opening Workspace...' : 'Enter Workspace'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-0.5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                  {roleTab === 'admin'
                    ? 'Admin Sign In'
                    : authAction === 'signin'
                    ? 'Portal Sign In'
                    : roleTab === 'student'
                    ? 'Join Your School'
                    : 'Create Staff Account'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {roleTab === 'student'
                    ? 'Use your Student ID and 6-digit PIN.'
                    : roleTab === 'staff'
                    ? 'For verified teachers and principals.'
                    : 'Restricted platform management console.'}
                </p>
              </div>

              <div className="inline-flex items-center gap-0.5 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    onRoleTabChange('student');
                    clearFeedback();
                  }}
                  className={cn(
                    'px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    roleTab === 'student'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRoleTabChange('staff');
                    clearFeedback();
                  }}
                  className={cn(
                    'px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    roleTab === 'staff'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  Staff
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRoleTabChange('admin');
                    onAuthActionChange('signin');
                    clearFeedback();
                  }}
                  className={cn(
                    'px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    roleTab === 'admin'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  Admin
                </button>
              </div>
            </div>

            {roleTab !== 'admin' && (
              <div className="flex items-center border-b border-slate-200 dark:border-slate-800 gap-6 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    onAuthActionChange('signin');
                    clearFeedback();
                  }}
                  className={cn(
                    'pb-2.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    authAction === 'signin'
                      ? 'border-blue-600 text-blue-700 dark:text-blue-400'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  )}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAuthActionChange('register');
                    clearFeedback();
                  }}
                  className={cn(
                    'pb-2.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    authAction === 'register'
                      ? 'border-blue-600 text-blue-700 dark:text-blue-400'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  )}
                >
                  {roleTab === 'student' ? 'First Time? Join School' : 'Register as Staff'}
                </button>
              </div>
            )}

            {(localError || authError) && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-medium flex items-start gap-2 leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{localError || authError}</span>
              </div>
            )}

            {infoNotice && (
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-medium leading-relaxed">
                {infoNotice}
              </div>
            )}

            {/* STUDENT FORM */}
            {roleTab === 'student' ? (
              <form onSubmit={handleStudentSubmit} className="space-y-4">
                {authAction === 'signin' && !useLegacyRollLogin ? (
                  <>
                    <div>
                      <label
                        htmlFor="student-login-id"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Student ID <span className="text-rose-600">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          ref={firstInputRef}
                          id="student-login-id"
                          type="text"
                          required
                          maxLength={32}
                          value={studentIdInput}
                          onChange={(e) => {
                            setStudentIdInput(normalizeStudentCode(e.target.value));
                            clearFeedback();
                          }}
                          placeholder="e.g. KSS-AARAV-14-KM"
                          autoComplete="username"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="student-pin"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        6-Digit PIN <span className="text-rose-600">*</span>
                      </label>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="student-pin"
                          type={showSecret ? 'text' : 'password'}
                          inputMode="numeric"
                          pattern="\d{6}"
                          maxLength={6}
                          required
                          value={pin}
                          onChange={(e) => {
                            setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                            clearFeedback();
                          }}
                          placeholder="••••••"
                          className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono tracking-widest tabular-nums text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSecret((prev) => !prev)}
                          aria-label={showSecret ? 'Hide PIN' : 'Show PIN'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                        >
                          {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {authAction === 'register' && (
                      <div className="space-y-2">
                        <label
                          htmlFor="school-join-code"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          School Join Code <span className="text-rose-600">*</span>
                        </label>
                        <input
                          ref={firstInputRef}
                          id="school-join-code"
                          type="text"
                          required
                          maxLength={12}
                          value={joinCode}
                          onChange={(e) => {
                            setJoinCode(e.target.value.toUpperCase());
                            clearFeedback();
                          }}
                          placeholder="Enter code (e.g. KS7A2B9C)"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <SchoolLookupPreview
                          code={joinCode}
                          info={studentSchoolPreview}
                          loading={studentLookupLoading}
                          expectedType="student"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="student-grade"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Class <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="student-grade"
                          value={grade}
                          onChange={(e) => setGrade(e.target.value as ValidGrade)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          {VALID_GRADES.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="student-section"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Section <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="student-section"
                          type="text"
                          required
                          maxLength={12}
                          value={sectionName}
                          onChange={(e) => {
                            setSectionName(e.target.value.toUpperCase());
                            clearFeedback();
                          }}
                          placeholder="A"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    </div>

                    {authAction === 'register' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="student-first-name"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            First Name <span className="text-rose-600">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              id="student-first-name"
                              type="text"
                              required
                              maxLength={40}
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              placeholder="Aarav"
                              className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="student-last-initial"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Last Initial
                          </label>
                          <input
                            id="student-last-initial"
                            type="text"
                            maxLength={1}
                            value={lastInitial}
                            onChange={(e) =>
                              setLastInitial(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())
                            }
                            placeholder="S"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="student-roll"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Roll Number <span className="text-rose-600">*</span>
                        </label>
                        <input
                          ref={authAction === 'signin' ? firstInputRef : undefined}
                          id="student-roll"
                          type="text"
                          required
                          maxLength={20}
                          value={rollNumber}
                          onChange={(e) => {
                            setRollNumber(e.target.value);
                            clearFeedback();
                          }}
                          placeholder="e.g. 14"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono tabular-nums text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label
                            htmlFor="student-pin"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            6-Digit PIN <span className="text-rose-600">*</span>
                          </label>
                          {authAction === 'register' && (
                            <button
                              type="button"
                              onClick={() => {
                                setPin(generateStudentPin());
                                setShowSecret(true);
                                clearFeedback();
                              }}
                              className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Generate
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            id="student-pin"
                            type={showSecret ? 'text' : 'password'}
                            inputMode="numeric"
                            pattern="\d{6}"
                            maxLength={6}
                            required
                            value={pin}
                            onChange={(e) => {
                              setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                              clearFeedback();
                            }}
                            placeholder="••••••"
                            className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono tracking-widest tabular-nums text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                          <button
                            type="button"
                            onClick={() => setShowSecret((prev) => !prev)}
                            aria-label={showSecret ? 'Hide PIN' : 'Show PIN'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                          >
                            {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {authAction === 'register' &&
                      studentSchoolPreview?.active &&
                      firstName.trim() &&
                      rollNumber.trim() && (
                        <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between gap-2">
                          <span>Login ID format:</span>
                          <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                            {`${deriveSchoolShortCode(studentSchoolPreview.schoolName)}-${
                              firstName
                                .trim()
                                .split(/\s+/)[0]
                                .toUpperCase()
                                .replace(/[^A-Z0-9]/g, '')
                                .slice(0, 10) || 'NAME'
                            }-${
                              normalizeRollNumber(rollNumber).replace(/[^A-Z0-9]/g, '').slice(0, 8) || '0'
                            }-XX`}
                          </span>
                        </div>
                      )}

                    {authAction === 'register' && (
                      <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer leading-relaxed">
                        <input
                          type="checkbox"
                          checked={consentChecked}
                          onChange={(e) => setConsentChecked(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                        />
                        <span>
                          I am joining through my school with teacher or parent awareness. Only my first name, last initial, and class appear on the leaderboard.
                        </span>
                      </label>
                    )}
                  </>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {isSubmitting
                      ? 'Please wait...'
                      : authAction === 'signin'
                      ? 'Sign In to Workspace'
                      : 'Create Account & Enter'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {authAction === 'signin' && (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setUseLegacyRollLogin((prev) => !prev);
                        clearFeedback();
                      }}
                      className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline cursor-pointer"
                    >
                      {useLegacyRollLogin
                        ? 'Sign in with Student ID instead'
                        : 'Registered earlier? Sign in with Class & Roll No'}
                    </button>
                  </div>
                )}
              </form>
            ) : roleTab === 'staff' ? (
              <form onSubmit={handleStaffSubmit} className="space-y-4">
                {authAction === 'register' && (
                  <div>
                    <label
                      htmlFor="staff-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        ref={firstInputRef}
                        id="staff-name"
                        type="text"
                        required
                        maxLength={80}
                        value={staffName}
                        onChange={(e) => setStaffName(e.target.value)}
                        placeholder="Teacher or Principal Name"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="staff-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      ref={authAction === 'signin' ? firstInputRef : undefined}
                      id="staff-email"
                      type="email"
                      required
                      maxLength={120}
                      value={staffEmail}
                      onChange={(e) => {
                        setStaffEmail(e.target.value);
                        clearFeedback();
                      }}
                      placeholder="name@school.edu"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="staff-password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Password <span className="text-rose-600">*</span>
                    </label>
                    {authAction === 'signin' && (
                      <button
                        type="button"
                        onClick={async () => {
                          clearFeedback();
                          try {
                            await sendStaffPasswordReset(staffEmail);
                            setInfoNotice(
                              `If an account exists for ${staffEmail.trim()}, a password reset link has been sent. Please check your inbox and spam folder.`
                            );
                          } catch (err) {
                            setLocalError(mapFirebaseAuthError(err, 'staff'));
                          }
                        }}
                        className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="staff-password"
                      type={showSecret ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={staffPassword}
                      onChange={(e) => {
                        setStaffPassword(e.target.value);
                        clearFeedback();
                      }}
                      placeholder="At least 6 characters"
                      className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSecret((prev) => !prev)}
                      aria-label={showSecret ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                    >
                      {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {authAction === 'register' && (
                  <div className="space-y-2">
                    <label
                      htmlFor="teacher-invite-code"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Teacher Invite Code (Optional)
                    </label>
                    <input
                      id="teacher-invite-code"
                      type="text"
                      maxLength={12}
                      value={teacherInviteCode}
                      onChange={(e) => setTeacherInviteCode(e.target.value.toUpperCase())}
                      placeholder="Leave blank if assigned as Principal"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <SchoolLookupPreview
                      code={teacherInviteCode}
                      info={teacherSchoolPreview}
                      loading={teacherLookupLoading}
                      expectedType="teacher"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {isSubmitting
                      ? 'Please wait...'
                      : authAction === 'signin'
                      ? 'Open Staff Dashboard'
                      : 'Create Staff Account'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      ref={firstInputRef}
                      id="admin-email"
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => {
                        setAdminEmail(e.target.value);
                        clearFeedback();
                      }}
                      placeholder="Email address"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="admin-password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Password <span className="text-rose-600">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={async () => {
                        clearFeedback();
                        try {
                          await sendStaffPasswordReset(adminEmail);
                          setInfoNotice(
                            `If an account exists for ${adminEmail.trim()}, a password reset link has been sent.`
                          );
                        } catch (err) {
                          setLocalError(mapFirebaseAuthError(err, 'staff'));
                        }
                      }}
                      className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="admin-password"
                      type={showSecret ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={adminPassword}
                      onChange={(e) => {
                        setAdminPassword(e.target.value);
                        clearFeedback();
                      }}
                      placeholder="Password"
                      className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSecret((prev) => !prev)}
                      aria-label={showSecret ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                    >
                      {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shield className="w-4 h-4" />
                  <span>{isSubmitting ? 'Verifying...' : 'Open Admin Console'}</span>
                </button>
              </form>
            )}
          </div>

          <p className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 text-center">
            No personal student email required · School-isolated secure workspace
          </p>
        </>
      )}
    </div>
  );
}
