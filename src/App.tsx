import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Mail, Clock, ShieldAlert, LogOut, RefreshCw } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { PortalEntryHero } from './components/PortalEntryHero';
import { resendStaffVerificationEmail } from './services/schoolService';
import { SCHOOL_CONTACT } from './utils/schoolSecurity';

const TeacherDashboard = lazy(() => import('./pages/TeacherDashboard'));
const PrincipalDashboard = lazy(() => import('./pages/PrincipalDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const StudentWorkspace = lazy(() => import('./components/StudentWorkspace'));

function LoadingScreen({ label }: { label: string }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
      <RefreshCw className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
      <span>{label}</span>
    </div>
  );
}

function StatusCard({
  icon,
  title,
  message,
  primaryAction,
  secondaryAction,
  notice,
}: {
  icon: React.ReactNode;
  title: string;
  message: string;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
  notice?: string | null;
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mx-auto">
          {icon}
        </div>
        <h1 className="text-xl font-bold font-display">{title}</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{message}</p>
        {notice && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
            {notice}
          </div>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          {primaryAction && (
            <button
              type="button"
              onClick={primaryAction.onClick}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              {primaryAction.label}
            </button>
          )}
          {secondaryAction && (
            <button
              type="button"
              onClick={secondaryAction.onClick}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{secondaryAction.label}</span>
            </button>
          )}
        </div>
        <p className="text-[11px] text-slate-400 pt-2">
          Support: {SCHOOL_CONTACT.email}
        </p>
      </div>
    </div>
  );
}

function AppGate() {
  const {
    authStage,
    firebaseUser,
    workspaceHydrated,
    isSandbox,
    refreshAuthProfile,
    enterTestSandbox,
    signOutAndClear,
    adminSelectedSchoolId,
    setAdminSelectedSchoolId,
  } = useAuth();
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleLock = () => {
      void signOutAndClear();
    };
    window.addEventListener('ks:lock-portal', handleLock);
    return () => window.removeEventListener('ks:lock-portal', handleLock);
  }, [signOutAndClear]);

  if (authStage === 'loading') {
    return <LoadingScreen label="Loading Kaushal Setu workspace..." />;
  }

  if (authStage === 'unauthenticated') {
    return <PortalEntryHero />;
  }

  if (authStage === 'verify-email') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mx-auto">
            <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-xl font-bold font-display">Verify Your Email</h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            We sent a verification link to {firebaseUser?.email || 'your email'}. Please click it once, then press the button below to open your dashboard.
          </p>
          {statusNotice && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
              {statusNotice}
            </div>
          )}
          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setStatusNotice(null);
                void refreshAuthProfile();
              }}
              className="w-full px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
            >
              I&apos;ve Verified — Continue
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await resendStaffVerificationEmail();
                    setStatusNotice('Verification email sent again. Please check your inbox and spam folder.');
                  } catch {
                    setStatusNotice('Please wait a moment before requesting another verification email.');
                  }
                }}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                Resend Link
              </button>
              <button
                type="button"
                onClick={() => void signOutAndClear()}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 pt-2">
            Support: {SCHOOL_CONTACT.email}
          </p>
        </div>
      </div>
    );
  }

  if (authStage === 'pending-teacher') {
    return (
      <StatusCard
        icon={<Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />}
        title="Waiting for Principal Approval"
        message="Your teacher account is registered. Once the Principal approves your account and assigns your class section(s), you will be able to open the Teacher Dashboard."
        primaryAction={{
          label: 'Check Status',
          onClick: () => void refreshAuthProfile(),
        }}
        secondaryAction={{
          label: 'Log Out',
          onClick: () => void signOutAndClear(),
        }}
      />
    );
  }

  if (authStage === 'disabled') {
    return (
      <StatusCard
        icon={<ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400" />}
        title="Account Paused"
        message="This account is currently paused by your school Principal. Please reach out to your teacher or school support to reactivate it."
        secondaryAction={{
          label: 'Log Out',
          onClick: () => void signOutAndClear(),
        }}
      />
    );
  }

  if (authStage === 'admin-ready') {
    return (
      <Suspense fallback={<LoadingScreen label="Loading admin console..." />}>
        {adminSelectedSchoolId ? (
          <PrincipalDashboard
            schoolIdOverride={adminSelectedSchoolId}
            onBackToAdmin={() => setAdminSelectedSchoolId(null)}
          />
        ) : (
          <AdminDashboard />
        )}
      </Suspense>
    );
  }

  const renderSandboxBar = (currentRole: 'student' | 'teacher' | 'principal') => {
    if (!isSandbox) return null;
    return (
      <div className="no-print w-full bg-amber-50 dark:bg-amber-950/60 border-b border-amber-200 dark:border-amber-900/70 px-4 py-2 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
        <div className="font-medium">
          Test mode (<span className="font-mono font-semibold">ID: Test</span>) — isolated sample data only
        </div>
        <div className="flex items-center gap-2">
          {(['student', 'teacher', 'principal'] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => enterTestSandbox(role)}
              className={
                role === currentRole
                  ? 'px-2.5 py-1 rounded-md bg-amber-900 dark:bg-amber-200 text-white dark:text-slate-950 font-semibold capitalize cursor-pointer'
                  : 'px-2.5 py-1 rounded-md border border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/60 font-medium capitalize cursor-pointer'
              }
            >
              {role}
            </button>
          ))}
          <button
            type="button"
            onClick={() => void signOutAndClear()}
            className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-slate-800 font-semibold cursor-pointer inline-flex items-center gap-1"
          >
            <LogOut className="w-3 h-3" />
            <span>Exit</span>
          </button>
        </div>
      </div>
    );
  };

  if (authStage === 'principal-ready') {
    return (
      <div className="min-h-screen flex flex-col">
        {renderSandboxBar('principal')}
        <div className="flex-1">
          <Suspense fallback={<LoadingScreen label="Loading principal dashboard..." />}>
            <PrincipalDashboard />
          </Suspense>
        </div>
      </div>
    );
  }

  if (authStage === 'teacher-ready') {
    return (
      <div className="min-h-screen flex flex-col">
        {renderSandboxBar('teacher')}
        <div className="flex-1">
          <Suspense fallback={<LoadingScreen label="Loading teacher dashboard..." />}>
            <TeacherDashboard />
          </Suspense>
        </div>
      </div>
    );
  }

  // Wait until private student Firestore modules have hydrated into localStorage before mounting study contexts
  if (!workspaceHydrated) {
    return <LoadingScreen label="Preparing your personal workspace..." />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {renderSandboxBar('student')}
      <div className="flex-1">
        <Suspense fallback={<LoadingScreen label="Opening your student dashboard..." />}>
          <StudentWorkspace key={isSandbox ? 'sandbox-student' : firebaseUser?.uid || 'student'} />
        </Suspense>
      </div>
    </div>
  );
}

// Re-export helper so verification resend stays available cleanly
export { resendStaffVerificationEmail };

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AppGate />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
