import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const WORKSPACE_TABLE = 'student_workspaces';

export interface StudentWorkspaceProfile {
  name: string;
  email: string;
  role: string;
  schoolOrOrg: string;
  academicGrade: string;
  interests: string;
  monthlyTargetINR: number;
  hasCompletedOnboarding: boolean;
  interestProfile?: Record<string, any> | null;
}

export interface StudentWorkspaceRoadmapState {
  targetOpportunityId: string;
  pathwayType: string;
  practicalGoal: string;
  actions: any[];
  projects: any[];
  experiences: any[];
}

export interface StudentWorkspaceCustomItems {
  customSkills: any[];
  customOpportunities: any[];
  goneRoleView: string;
}

export interface StudentWorkspaceArenaState {
  bonusXp: number;
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  streakShields: number;
  activeDaysHistory: string[];
  claimedQuestKeys: string[];
  lastShieldMessage: string | null;
  dailySignalsDate: string;
  dailySignals: {
    assessmentsCompleted: number;
    roadmapActionsCompleted: number;
    businessModelsCreated: number;
    opportunitiesExplored: number;
  };
}

export interface StudentWorkspaceDoc {
  ownerId: string;
  studentIdLabel: string;
  profile: StudentWorkspaceProfile;
  userSkills: any[];
  assessmentAttempts: any[];
  businessScenarios: any[];
  roadmapState: StudentWorkspaceRoadmapState;
  customItems: StudentWorkspaceCustomItems;
  arenaState?: StudentWorkspaceArenaState;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export function notifyLocalWorkspaceUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ks:local-data-changed'));
  }
}

export function notifyCloudWorkspaceHydrated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ks:cloud-hydrated'));
  }
}

function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

function readJsonArray(key: string): any[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readJsonObject(key: string): Record<string, any> | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function clampString(val: unknown, maxLen: number, fallback = ''): string {
  const s = typeof val === 'string' ? val : fallback;
  return s.slice(0, maxLen);
}

export function buildWorkspacePayloadFromLocal(
  ownerId: string,
  studentIdLabel: string
): StudentWorkspaceDoc {
  const rawProfile = readJsonObject('ks_profile') || {};
  const monthlyTarget =
    typeof rawProfile.monthlyTargetINR === 'number' && Number.isFinite(rawProfile.monthlyTargetINR)
      ? Math.max(0, Math.min(10000000, Math.round(rawProfile.monthlyTargetINR)))
      : 15000;

  const profile: StudentWorkspaceProfile = {
    name: clampString(rawProfile.name, 120, ''),
    email: clampString(rawProfile.email, 160, ''),
    role: clampString(rawProfile.role, 60, 'Student'),
    schoolOrOrg: clampString(rawProfile.schoolOrOrg, 160, ''),
    academicGrade: clampString(rawProfile.academicGrade, 60, 'Class 10'),
    interests: clampString(rawProfile.interests, 400, ''),
    monthlyTargetINR: monthlyTarget,
    hasCompletedOnboarding: localStorage.getItem('ks_onboarding_completed') === 'true',
    interestProfile: stripUndefinedDeep(readJsonObject('ks_interest_result_v1')),
  };

  const userSkills = stripUndefinedDeep(readJsonArray('ks_skills')).slice(0, 100);
  const assessmentAttempts = stripUndefinedDeep(readJsonArray('ks_assessment_attempts_v1')).slice(0, 150);
  const businessScenarios = stripUndefinedDeep(readJsonArray('ks_business_scenarios')).slice(0, 50);

  const roadmapState: StudentWorkspaceRoadmapState = {
    targetOpportunityId: clampString(localStorage.getItem('ks_roadmap_target'), 120, ''),
    pathwayType: clampString(localStorage.getItem('ks_roadmap_pathway'), 60, 'service'),
    practicalGoal: clampString(localStorage.getItem('ks_roadmap_goal'), 60, 'create_portfolio'),
    actions: stripUndefinedDeep(readJsonArray('ks_roadmap_actions')).slice(0, 100),
    projects: stripUndefinedDeep(readJsonArray('ks_roadmap_projects')).slice(0, 50),
    experiences: stripUndefinedDeep(readJsonArray('ks_roadmap_experiences')).slice(0, 50),
  };

  const customItems: StudentWorkspaceCustomItems = {
    customSkills: stripUndefinedDeep(readJsonArray('ks_custom_skills')).slice(0, 40),
    customOpportunities: stripUndefinedDeep(readJsonArray('ks_custom_opps')).slice(0, 40),
    goneRoleView: clampString(localStorage.getItem('ks_gone_role_view'), 40, 'student'),
  };

  const rawArena = readJsonObject('ks_arena_state_v1') || {};
  const todayStr = new Date().toISOString().slice(0, 10);
  const rawSig = rawArena.dailySignals && typeof rawArena.dailySignals === 'object' ? rawArena.dailySignals : {};
  const clampNum = (v: unknown, maxVal: number, fallback = 0) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(maxVal, Math.round(v))) : fallback;

  const arenaState: StudentWorkspaceArenaState = {
    bonusXp: clampNum(rawArena.bonusXp, 250000, 0),
    currentStreak: Math.max(1, clampNum(rawArena.currentStreak, 3650, 1)),
    bestStreak: Math.max(1, clampNum(rawArena.bestStreak, 3650, 1)),
    lastActiveDate: clampString(rawArena.lastActiveDate, 20, todayStr),
    streakShields: clampNum(rawArena.streakShields, 5, 1),
    activeDaysHistory: Array.isArray(rawArena.activeDaysHistory)
      ? rawArena.activeDaysHistory.filter((d): d is string => typeof d === 'string').slice(-30)
      : [todayStr],
    claimedQuestKeys: Array.isArray(rawArena.claimedQuestKeys)
      ? rawArena.claimedQuestKeys.filter((k): k is string => typeof k === 'string').slice(-100)
      : [],
    lastShieldMessage:
      typeof rawArena.lastShieldMessage === 'string'
        ? rawArena.lastShieldMessage.slice(0, 200)
        : null,
    dailySignalsDate: clampString(rawArena.dailySignalsDate, 20, todayStr),
    dailySignals: {
      assessmentsCompleted: clampNum(rawSig.assessmentsCompleted, 500, 0),
      roadmapActionsCompleted: clampNum(rawSig.roadmapActionsCompleted, 500, 0),
      businessModelsCreated: clampNum(rawSig.businessModelsCreated, 500, 0),
      opportunitiesExplored: clampNum(rawSig.opportunitiesExplored, 500, 0),
    },
  };

  return {
    ownerId,
    studentIdLabel: clampString(studentIdLabel, 120, 'student').padEnd(2, '_'),
    profile,
    userSkills,
    assessmentAttempts,
    businessScenarios,
    roadmapState,
    customItems,
    arenaState,
  };
}

export function hasSubstantialLocalData(): boolean {
  const rawProfile = readJsonObject('ks_profile');
  const skills = readJsonArray('ks_skills');
  const attempts = readJsonArray('ks_assessment_attempts_v1');
  const onboardingDone = localStorage.getItem('ks_onboarding_completed') === 'true';
  return Boolean(
    onboardingDone ||
      (rawProfile && typeof rawProfile.name === 'string' && rawProfile.name.trim().length > 0) ||
      skills.length > 0 ||
      attempts.length > 0
  );
}

export function applyCloudWorkspaceToLocal(docData: StudentWorkspaceDoc): void {
  const { profile, userSkills, assessmentAttempts, businessScenarios, roadmapState, customItems } =
    docData;

  if (profile) {
    localStorage.setItem(
      'ks_profile',
      JSON.stringify({
        name: profile.name || '',
        email: profile.email || '',
        role: profile.role || 'Student',
        schoolOrOrg: profile.schoolOrOrg || '',
        academicGrade: profile.academicGrade || 'Class 10',
        interests: profile.interests || '',
        monthlyTargetINR: profile.monthlyTargetINR || 15000,
      })
    );
    localStorage.setItem(
      'ks_onboarding_completed',
      profile.hasCompletedOnboarding ? 'true' : 'false'
    );
    if (profile.interestProfile && typeof profile.interestProfile === 'object') {
      localStorage.setItem('ks_interest_result_v1', JSON.stringify(profile.interestProfile));
    }
  }

  if (Array.isArray(userSkills)) {
    localStorage.setItem('ks_skills', JSON.stringify(userSkills));
  }
  if (Array.isArray(assessmentAttempts)) {
    localStorage.setItem('ks_assessment_attempts_v1', JSON.stringify(assessmentAttempts));
  }
  if (Array.isArray(businessScenarios)) {
    localStorage.setItem('ks_business_scenarios', JSON.stringify(businessScenarios));
  }
  if (roadmapState) {
    localStorage.setItem('ks_roadmap_target', roadmapState.targetOpportunityId || '');
    if (roadmapState.pathwayType) {
      localStorage.setItem('ks_roadmap_pathway', roadmapState.pathwayType);
    }
    if (roadmapState.practicalGoal) {
      localStorage.setItem('ks_roadmap_goal', roadmapState.practicalGoal);
    }
    if (Array.isArray(roadmapState.actions)) {
      localStorage.setItem('ks_roadmap_actions', JSON.stringify(roadmapState.actions));
    }
    if (Array.isArray(roadmapState.projects)) {
      localStorage.setItem('ks_roadmap_projects', JSON.stringify(roadmapState.projects));
    }
    if (Array.isArray(roadmapState.experiences)) {
      localStorage.setItem('ks_roadmap_experiences', JSON.stringify(roadmapState.experiences));
    }
  }
  if (customItems) {
    if (Array.isArray(customItems.customSkills)) {
      localStorage.setItem('ks_custom_skills', JSON.stringify(customItems.customSkills));
    }
    if (Array.isArray(customItems.customOpportunities)) {
      localStorage.setItem('ks_custom_opps', JSON.stringify(customItems.customOpportunities));
    }
    if (customItems.goneRoleView) {
      localStorage.setItem('ks_gone_role_view', customItems.goneRoleView);
    }
  }
  if (docData.arenaState && typeof docData.arenaState === 'object') {
    localStorage.setItem('ks_arena_state_v1', JSON.stringify(docData.arenaState));
  }

  notifyCloudWorkspaceHydrated();
}

export async function fetchCloudWorkspace(
  userId: string
): Promise<(StudentWorkspaceDoc & { createdAt?: unknown }) | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const { data, error } = await supabase
    .from(WORKSPACE_TABLE)
    .select(
      'user_id, student_id_label, profile, user_skills, assessment_attempts, business_scenarios, roadmap_state, custom_items, arena_state, created_at, updated_at'
    )
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!data) return null;

  return {
    ownerId: data.user_id,
    studentIdLabel: data.student_id_label,
    profile: data.profile as StudentWorkspaceProfile,
    userSkills: Array.isArray(data.user_skills) ? data.user_skills : [],
    assessmentAttempts: Array.isArray(data.assessment_attempts) ? data.assessment_attempts : [],
    businessScenarios: Array.isArray(data.business_scenarios) ? data.business_scenarios : [],
    roadmapState: data.roadmap_state as StudentWorkspaceRoadmapState,
    customItems: data.custom_items as StudentWorkspaceCustomItems,
    arenaState: data.arena_state as StudentWorkspaceArenaState | undefined,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

export async function pushCloudWorkspace(
  userId: string,
  studentIdLabel: string
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }

  const payload = buildWorkspacePayloadFromLocal(userId, studentIdLabel);
  const { error } = await supabase.from(WORKSPACE_TABLE).upsert(
    {
      user_id: userId,
      student_id_label: payload.studentIdLabel,
      profile: payload.profile,
      user_skills: payload.userSkills,
      assessment_attempts: payload.assessmentAttempts,
      business_scenarios: payload.businessScenarios,
      roadmap_state: payload.roadmapState,
      custom_items: payload.customItems,
      arena_state: payload.arenaState || {},
    },
    { onConflict: 'user_id' }
  );

  if (error) {
    throw error;
  }
}
