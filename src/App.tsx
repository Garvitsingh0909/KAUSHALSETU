import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Mail, Clock, ShieldAlert, LogOut, RefreshCw } from 'lucide-react';
import { KnowledgeBaseProvider } from './context/KnowledgeBaseContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProfileProvider, useProfile } from './context/ProfileContext';
import { AssessmentProvider } from './context/AssessmentContext';
import { BusinessProvider } from './context/BusinessContext';
import { RoadmapProvider } from './context/RoadmapContext';
import { GOneProvider } from './context/GOneContext';
import { ViewModeProvider } from './context/ViewModeContext';
import { ArenaProvider } from './context/ArenaContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Arena from './pages/Arena';
import Profile from './pages/Profile';
import Skills from './pages/Skills';
import SkillDNA from './pages/SkillDNA';
import { SkillAssessment } from './pages/SkillAssessment';
import OpportunityExplorer from './pages/OpportunityExplorer';
import OpportunityDetail from './pages/OpportunityDetail';
import WhatCanIBuild from './pages/WhatCanIBuild';
import CompareOpportunities from './pages/CompareOpportunities';
import { BusinessBuilder } from './pages/BusinessBuilder';
import { MyRoadmap } from './pages/MyRoadmap';
import { MyProjects } from './pages/MyProjects';
import { GOneInsights } from './pages/GOneInsights';
import { SkillToIncomeMap } from './pages/SkillToIncomeMap';
import TeacherDashboard from './pages/TeacherDashboard';
import PrincipalDashboard from './pages/PrincipalDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { PortalEntryHero } from './components/PortalEntryHero';
import { StudentOnboardingFlow } from './components/StudentOnboardingFlow';
import { WorkspaceSyncBridge } from './components/WorkspaceSyncBridge';
import { resendStaffVerificationEmail } from './services/schoolService';
import { SCHOOL_CONTACT } from './utils/schoolSecurity';

function StudentGate({ children }: { children: React.ReactNode }) {
  const { hasCompletedOnboarding, isRetakingInterestTest } = useProfile();

  if (!hasCompletedOnboarding || isRetakingInterestTest) {
    return <StudentOnboardingFlow isRetake={isRetakingInterestTest} />;
  }

  return <>{children}</>;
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
    refreshAuthProfile,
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
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
        <RefreshCw className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
        <span>Loading Kaushal Setu workspace...</span>
      </div>
    );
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
    if (adminSelectedSchoolId) {
      return (
        <PrincipalDashboard
          schoolIdOverride={adminSelectedSchoolId}
          onBackToAdmin={() => setAdminSelectedSchoolId(null)}
        />
      );
    }
    return <AdminDashboard />;
  }

  if (authStage === 'principal-ready') {
    return <PrincipalDashboard />;
  }

  if (authStage === 'teacher-ready') {
    return <TeacherDashboard />;
  }

  // Wait until private student Firestore modules have hydrated into localStorage before mounting study contexts
  if (!workspaceHydrated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
        <RefreshCw className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
        <span>Preparing your personal workspace...</span>
      </div>
    );
  }

  return (
    <React.Fragment key={firebaseUser?.uid || 'student'}>
      <KnowledgeBaseProvider>
        <ProfileProvider>
        <AssessmentProvider>
          <BusinessProvider>
            <RoadmapProvider>
              <ArenaProvider>
                <GOneProvider>
                  <ViewModeProvider>
                    <WorkspaceSyncBridge />
                    <StudentGate>
                      <BrowserRouter>
                        <Routes>
                          <Route path="/" element={<Layout />}>
                            <Route index element={<Dashboard />} />
                            <Route path="arena" element={<Arena />} />
                            <Route path="insights" element={<GOneInsights />} />
                            <Route path="skill-to-income" element={<SkillToIncomeMap />} />
                            <Route path="profile" element={<Profile />} />
                            <Route path="skills" element={<Skills />} />
                            <Route path="assessment" element={<SkillAssessment />} />
                            <Route path="assessment/:skillId" element={<SkillAssessment />} />
                            <Route path="dna" element={<SkillDNA />} />
                            <Route path="opportunities" element={<OpportunityExplorer />} />
                            <Route path="opportunities/:id" element={<OpportunityDetail />} />
                            <Route path="build" element={<WhatCanIBuild />} />
                            <Route path="compare" element={<CompareOpportunities />} />
                            <Route path="business-builder" element={<BusinessBuilder />} />
                            <Route path="business" element={<BusinessBuilder />} />
                            <Route path="simulator" element={<BusinessBuilder />} />
                            <Route path="roadmap" element={<MyRoadmap />} />
                            <Route path="projects" element={<MyProjects />} />
                          </Route>

                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                      </BrowserRouter>
                    </StudentGate>
                  </ViewModeProvider>
                </GOneProvider>
              </ArenaProvider>
            </RoadmapProvider>
          </BusinessProvider>
        </AssessmentProvider>
        </ProfileProvider>
      </KnowledgeBaseProvider>
    </React.Fragment>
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
