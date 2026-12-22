import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth, testConnection } from '../lib/firebase';
import {
  ensurePrincipalSchoolInitialized,
  fetchStaffMember,
  fetchStudentRoster,
  fetchStudentWorkspaceModules,
  fetchUserRole,
} from '../services/schoolService';
import { PRINCIPAL_EMAIL } from '../utils/schoolSecurity';
import { resetAllStudentSessionData } from '../utils/backupStorage';
import {
  StaffMemberDoc,
  StudentRosterDoc,
  UserRoleDoc,
  WorkspaceModuleKey,
} from '../types/school';

export type AuthStage =
  | 'loading'
  | 'unauthenticated'
  | 'verify-email'
  | 'pending-teacher'
  | 'disabled'
  | 'student-ready'
  | 'teacher-ready'
  | 'principal-ready';

interface AuthContextType {
  firebaseUser: User | null;
  userRole: UserRoleDoc | null;
  studentRoster: StudentRosterDoc | null;
  staffProfile: StaffMemberDoc | null;
  authStage: AuthStage;
  workspaceHydrated: boolean;
  authError: string | null;
  refreshAuthProfile: () => Promise<void>;
  signOutAndClear: () => Promise<void>;
  beginAuthAction: () => void;
  endAuthAction: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Hydrates the authenticated student's private Firestore workspace docs into
 * localStorage BEFORE mounting the student study contexts, guaranteeing zero
 * stale data bleed across students on shared school lab PCs.
 */
function applyWorkspaceModulesToLocalStorage(
  roster: StudentRosterDoc,
  modules: Partial<Record<WorkspaceModuleKey, Record<string, unknown>>>
): void {
  resetAllStudentSessionData();

  if (modules.profile) {
    const p = modules.profile;
    if (p.profile) localStorage.setItem('ks_profile', JSON.stringify(p.profile));
    if (p.onboardingCompleted !== undefined) {
      localStorage.setItem('ks_onboarding_completed', p.onboardingCompleted ? 'true' : 'false');
    }
    if (p.viewMode) localStorage.setItem('kaushal_setu_view_mode', String(p.viewMode));
  } else {
    localStorage.setItem(
      'ks_profile',
      JSON.stringify({
        name: roster.displayLabel,
        email: '',
        role: 'Student',
        schoolOrOrg: 'Kaushal Setu School',
        academicGrade: roster.grade,
        interests: '',
        monthlyTargetINR: 15000,
      })
    );
    localStorage.setItem('ks_onboarding_completed', roster.onboardingCompleted ? 'true' : 'false');
  }

  if (modules.interest?.result) {
    localStorage.setItem('ks_interest_result_v1', JSON.stringify(modules.interest.result));
  }
  if (modules.skills) {
    if (modules.skills.userSkills) localStorage.setItem('ks_skills', JSON.stringify(modules.skills.userSkills));
    if (modules.skills.customSkills) localStorage.setItem('ks_custom_skills', JSON.stringify(modules.skills.customSkills));
    if (modules.skills.customOpportunities) {
      localStorage.setItem('ks_custom_opps', JSON.stringify(modules.skills.customOpportunities));
    }
  }
  if (modules.assessments) {
    if (modules.assessments.attempts) {
      localStorage.setItem('ks_assessment_attempts_v1', JSON.stringify(modules.assessments.attempts));
    }
    if (modules.assessments.profiles) {
      localStorage.setItem('ks_assessment_profiles_v1', JSON.stringify(modules.assessments.profiles));
    }
  }
  if (modules.roadmap) {
    const r = modules.roadmap;
    if (r.actions) localStorage.setItem('ks_roadmap_actions', JSON.stringify(r.actions));
    if (typeof r.targetOpportunityId === 'string') localStorage.setItem('ks_roadmap_target', r.targetOpportunityId);
    if (typeof r.pathwayType === 'string') localStorage.setItem('ks_roadmap_pathway', r.pathwayType);
    if (r.practicalGoal) localStorage.setItem('ks_roadmap_goal', JSON.stringify(r.practicalGoal));
    if (r.projects) localStorage.setItem('ks_roadmap_projects', JSON.stringify(r.projects));
    if (r.experiences) localStorage.setItem('ks_roadmap_experiences', JSON.stringify(r.experiences));
  }
  if (modules.business?.scenarios) {
    localStorage.setItem('ks_business_scenarios', JSON.stringify(modules.business.scenarios));
  }
  if (modules.arena?.state) {
    localStorage.setItem('ks_arena_state_v1', JSON.stringify(modules.arena.state));
  }
  if (modules.gone) {
    if (typeof modules.gone.roleView === 'string') localStorage.setItem('ks_gone_role_view', modules.gone.roleView);
    if (modules.gone.history) localStorage.setItem('ks_gone_answers_history_v6', JSON.stringify(modules.gone.history));
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<UserRoleDoc | null>(null);
  const [studentRoster, setStudentRoster] = useState<StudentRosterDoc | null>(null);
  const [staffProfile, setStaffProfile] = useState<StaffMemberDoc | null>(null);
  const [authStage, setAuthStage] = useState<AuthStage>('loading');
  const [workspaceHydrated, setWorkspaceHydrated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const suppressAuthListenerRef = useRef(false);

  const beginAuthAction = useCallback(() => {
    suppressAuthListenerRef.current = true;
  }, []);

  const endAuthAction = useCallback(() => {
    suppressAuthListenerRef.current = false;
  }, []);

  const loadAccountState = useCallback(async (user: User | null) => {
    setAuthError(null);
    setWorkspaceHydrated(false);

    if (!user) {
      setFirebaseUser(null);
      setUserRole(null);
      setStudentRoster(null);
      setStaffProfile(null);
      setAuthStage('unauthenticated');
      return;
    }

    setFirebaseUser(user);
    setAuthStage('loading');

    try {
      const email = (user.email || '').toLowerCase();

      // Special bootstrap path for the designated Principal account
      if (email === PRINCIPAL_EMAIL) {
        if (!user.emailVerified) {
          setAuthStage('verify-email');
          return;
        }
        // Force fresh ID token so Firestore rules immediately see email_verified == true
        try {
          await user.getIdToken(true);
        } catch {
          // Proceed with cached token if refresh fails transiently
        }
        await ensurePrincipalSchoolInitialized({
          uid: user.uid,
          email,
          fullName: user.displayName || 'School Principal',
        });
        const [roleDoc, staffDoc] = await Promise.all([
          fetchUserRole(user.uid),
          fetchStaffMember(user.uid),
        ]);
        setUserRole(roleDoc);
        setStaffProfile(staffDoc);
        setStudentRoster(null);
        setWorkspaceHydrated(true);
        setAuthStage('principal-ready');
        return;
      }

      const roleDoc = await fetchUserRole(user.uid);
      if (!roleDoc) {
        // User just signed up and is still committing batch OR incomplete signup
        setAuthStage('unauthenticated');
        return;
      }

      setUserRole(roleDoc);

      if (roleDoc.status === 'disabled') {
        setAuthStage('disabled');
        return;
      }

      if (roleDoc.role === 'teacher') {
        const staffDoc = await fetchStaffMember(user.uid);
        setStaffProfile(staffDoc);
        setStudentRoster(null);
        if (roleDoc.status === 'pending' || staffDoc?.status === 'pending') {
          setAuthStage('pending-teacher');
          return;
        }
        if (staffDoc?.status === 'disabled') {
          setAuthStage('disabled');
          return;
        }
        setWorkspaceHydrated(true);
        setAuthStage('teacher-ready');
        return;
      }

      if (roleDoc.role === 'principal') {
        if (!user.emailVerified) {
          setAuthStage('verify-email');
          return;
        }
        const staffDoc = await fetchStaffMember(user.uid);
        setStaffProfile(staffDoc);
        setStudentRoster(null);
        setWorkspaceHydrated(true);
        setAuthStage('principal-ready');
        return;
      }

      // Student path: hydrate private Firestore modules into localStorage before rendering study shell
      const [roster, modules] = await Promise.all([
        fetchStudentRoster(user.uid),
        fetchStudentWorkspaceModules(user.uid),
      ]);

      if (!roster || roster.status === 'disabled') {
        setAuthStage('disabled');
        return;
      }

      applyWorkspaceModulesToLocalStorage(roster, modules);
      setStudentRoster(roster);
      setStaffProfile(null);
      setWorkspaceHydrated(true);
      setAuthStage('student-ready');
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      setAuthError(msg);
      setAuthStage('unauthenticated');
    }
  }, []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (user) => {
      if (suppressAuthListenerRef.current) return;
      void loadAccountState(user);
    });
    return () => unsub();
  }, [loadAccountState]);

  const refreshAuthProfile = useCallback(async () => {
    if (auth.currentUser) {
      try {
        await auth.currentUser.reload();
        // Refresh cached JWT so updated claims (like email_verified) reach Firestore rules immediately
        await auth.currentUser.getIdToken(true);
      } catch {
        // Ignore reload/token network failure
      }
      await loadAccountState(auth.currentUser);
    }
  }, [loadAccountState]);

  const signOutAndClear = useCallback(async () => {
    try {
      await signOut(auth);
    } catch {
      // Clear local state regardless
    }
    resetAllStudentSessionData();
    sessionStorage.removeItem('ks_portal_unlocked');
    setFirebaseUser(null);
    setUserRole(null);
    setStudentRoster(null);
    setStaffProfile(null);
    setWorkspaceHydrated(false);
    setAuthError(null);
    setAuthStage('unauthenticated');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        userRole,
        studentRoster,
        staffProfile,
        authStage,
        workspaceHydrated,
        authError,
        refreshAuthProfile,
        signOutAndClear,
        beginAuthAction,
        endAuthAction,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
