import type {
  SchoolDoc,
  SchoolSecretsDoc,
  SectionDoc,
  StaffMemberDoc,
  StudentFeedbackNoteDoc,
  StudentRosterDoc,
  UserRoleDoc,
  WorkspaceModuleKey,
} from '../types/school';
import { resetAllStudentSessionData } from '../utils/backupStorage';

export type SandboxRole = 'student' | 'teacher' | 'principal';

export const SANDBOX_SCHOOL_ID = 'sandbox-demo-school';

const SANDBOX_PIN_TO_ROLE: Record<string, SandboxRole> = {
  '123456': 'student',
  '654321': 'principal',
  '111111': 'teacher',
};

/**
 * Resolves the local preview role when someone enters ID "TEST" (case-insensitive)
 * with one of the three preview PINs. Never grants access to real school data or
 * Firebase Authentication — strictly opens an isolated sample workspace.
 */
export function resolveTestSandboxRole(rawId: string, rawPin: string): SandboxRole | null {
  const cleanId = rawId.trim().toUpperCase();
  const cleanPin = rawPin.trim();
  if (cleanId !== 'TEST') return null;
  return SANDBOX_PIN_TO_ROLE[cleanPin] ?? null;
}

const todayIso = new Date().toISOString().slice(0, 10);
const daysAgoIso = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};

export const SANDBOX_SCHOOL: SchoolDoc = {
  schoolId: SANDBOX_SCHOOL_ID,
  schoolName: 'Kaushal Setu Demo School',
  contactEmail: 'support@kaushalsetu.in',
  contactPhone: 'Not provided',
  city: 'Jaipur',
  board: 'CBSE',
  principalEmail: 'demo-principal@example.com',
  enrollmentOpen: true,
  leaderboardEnabled: true,
  ownerUid: 'sandbox-principal',
};

export const SANDBOX_SECRETS: SchoolSecretsDoc = {
  studentJoinCode: 'DEMO2027',
  teacherInviteCode: 'TCHRDEMO',
};

export const SANDBOX_SECTIONS: SectionDoc[] = [
  {
    sectionId: 'sandbox-sec-10a',
    schoolId: SANDBOX_SCHOOL_ID,
    grade: 'Class 10',
    sectionName: 'A',
    label: 'Class 10-A',
    active: true,
    teacherUids: ['sandbox-teacher'],
  },
  {
    sectionId: 'sandbox-sec-11a',
    schoolId: SANDBOX_SCHOOL_ID,
    grade: 'Class 11',
    sectionName: 'A',
    label: 'Class 11-A',
    active: true,
    teacherUids: ['sandbox-teacher'],
  },
];

export const SANDBOX_PRINCIPAL_PROFILE: StaffMemberDoc = {
  uid: 'sandbox-principal',
  schoolId: SANDBOX_SCHOOL_ID,
  role: 'principal',
  fullName: 'Test Principal',
  email: 'demo-principal@example.com',
  status: 'active',
  assignedSectionIds: ['sandbox-sec-10a', 'sandbox-sec-11a'],
};

export const SANDBOX_TEACHER_PROFILE: StaffMemberDoc = {
  uid: 'sandbox-teacher',
  schoolId: SANDBOX_SCHOOL_ID,
  role: 'teacher',
  fullName: 'Test Teacher',
  email: 'demo-teacher@example.com',
  status: 'active',
  assignedSectionIds: ['sandbox-sec-10a', 'sandbox-sec-11a'],
};

export const SANDBOX_STAFF: StaffMemberDoc[] = [
  SANDBOX_PRINCIPAL_PROFILE,
  SANDBOX_TEACHER_PROFILE,
];

export const SANDBOX_STUDENTS: StudentRosterDoc[] = [
  {
    uid: 'sandbox-student',
    schoolId: SANDBOX_SCHOOL_ID,
    studentCode: 'TEST',
    rollNumber: '01',
    firstName: 'Test',
    lastInitial: 'S',
    displayLabel: 'Test Student',
    grade: 'Class 10',
    sectionId: 'sandbox-sec-10a',
    classLabel: 'Class 10-A',
    status: 'active',
    onboardingCompleted: true,
    topDomain: 'Technical',
    skillsCount: 4,
    verifiedAssessmentsCount: 2,
    roadmapCompletedCount: 3,
    roadmapTotalCount: 6,
    businessScenariosCount: 1,
    totalXp: 1420,
    level: 5,
    rankTitle: 'Pathfinder',
    streakDays: 6,
    lastActiveDate: todayIso,
    joinCode: 'DEMO2027',
    consentAcknowledged: true,
  },
  {
    uid: 'sandbox-stu-2',
    schoolId: SANDBOX_SCHOOL_ID,
    studentCode: 'DEMO-ANANYA-04-KS',
    rollNumber: '04',
    firstName: 'Ananya',
    lastInitial: 'M',
    displayLabel: 'Ananya M.',
    grade: 'Class 10',
    sectionId: 'sandbox-sec-10a',
    classLabel: 'Class 10-A',
    status: 'active',
    onboardingCompleted: true,
    topDomain: 'Design',
    skillsCount: 5,
    verifiedAssessmentsCount: 3,
    roadmapCompletedCount: 4,
    roadmapTotalCount: 6,
    businessScenariosCount: 2,
    totalXp: 1850,
    level: 6,
    rankTitle: 'Builder',
    streakDays: 9,
    lastActiveDate: daysAgoIso(1),
    joinCode: 'DEMO2027',
    consentAcknowledged: true,
  },
  {
    uid: 'sandbox-stu-3',
    schoolId: SANDBOX_SCHOOL_ID,
    studentCode: 'DEMO-ROHAN-11-KS',
    rollNumber: '11',
    firstName: 'Rohan',
    lastInitial: 'K',
    displayLabel: 'Rohan K.',
    grade: 'Class 11',
    sectionId: 'sandbox-sec-11a',
    classLabel: 'Class 11-A',
    status: 'active',
    onboardingCompleted: true,
    topDomain: 'Business',
    skillsCount: 3,
    verifiedAssessmentsCount: 1,
    roadmapCompletedCount: 2,
    roadmapTotalCount: 6,
    businessScenariosCount: 1,
    totalXp: 890,
    level: 3,
    rankTitle: 'Explorer',
    streakDays: 3,
    lastActiveDate: daysAgoIso(4),
    joinCode: 'DEMO2027',
    consentAcknowledged: true,
  },
  {
    uid: 'sandbox-stu-4',
    schoolId: SANDBOX_SCHOOL_ID,
    studentCode: 'DEMO-MEERA-08-KS',
    rollNumber: '08',
    firstName: 'Meera',
    lastInitial: 'S',
    displayLabel: 'Meera S.',
    grade: 'Class 11',
    sectionId: 'sandbox-sec-11a',
    classLabel: 'Class 11-A',
    status: 'active',
    onboardingCompleted: false,
    topDomain: 'Creative',
    skillsCount: 2,
    verifiedAssessmentsCount: 0,
    roadmapCompletedCount: 0,
    roadmapTotalCount: 6,
    businessScenariosCount: 0,
    totalXp: 260,
    level: 1,
    rankTitle: 'Starter',
    streakDays: 1,
    lastActiveDate: daysAgoIso(12),
    joinCode: 'DEMO2027',
    consentAcknowledged: true,
  },
];

export const SANDBOX_STUDENT_ROSTER = SANDBOX_STUDENTS[0];

export function buildSandboxUserRole(role: SandboxRole): UserRoleDoc {
  const labelMap: Record<SandboxRole, string> = {
    student: 'Test Student',
    teacher: 'Test Teacher',
    principal: 'Test Principal',
  };
  return {
    uid: `sandbox-${role}`,
    role,
    schoolId: SANDBOX_SCHOOL_ID,
    status: 'active',
    displayLabel: labelMap[role],
  };
}

export function getSandboxStudentModules(): Partial<
  Record<WorkspaceModuleKey, Record<string, unknown>>
> {
  return {
    skills: {
      userSkills: [
        {
          skillId: 'coding',
          proficiency: 'Intermediate',
          latestScorePercentage: 84,
          indicativeProficiency: 'Intermediate',
          evidenceLevel: 'Quiz Verified',
          lastAssessedDate: daysAgoIso(2),
        },
        {
          skillId: 'graphic_design',
          proficiency: 'Intermediate',
          latestScorePercentage: 78,
          indicativeProficiency: 'Intermediate',
          evidenceLevel: 'Quiz Verified',
          lastAssessedDate: daysAgoIso(5),
        },
        {
          skillId: 'data_analysis',
          proficiency: 'Beginner',
          indicativeProficiency: 'Beginner',
          evidenceLevel: 'Self-Reported',
          lastAssessedDate: daysAgoIso(9),
        },
      ],
    },
    roadmap: {
      projects: [
        {
          id: 'sandbox-proj-1',
          name: 'School Study Schedule Web App',
          targetOpportunityTitle: 'Freelance Web Page Builder',
          status: 'completed',
        },
        {
          id: 'sandbox-proj-2',
          name: 'Annual Fest Poster & Ticket Pack',
          targetOpportunityTitle: 'Campus Design Studio',
          status: 'in_progress',
        },
      ],
    },
  };
}

export function getSandboxFeedbackNotes(): StudentFeedbackNoteDoc[] {
  return [
    {
      noteId: 'sandbox-note-1',
      schoolId: SANDBOX_SCHOOL_ID,
      studentUid: 'sandbox-student',
      authorUid: 'sandbox-teacher',
      authorName: 'Test Teacher',
      authorRole: 'teacher',
      body: 'Sample mentor note: Strong progress on coding fundamentals. Ready for a mini portfolio project.',
      createdAt: { seconds: Math.floor(Date.now() / 1000) - 86400 },
    },
  ];
}

export function getSandboxSkillsMap(): Record<
  string,
  Array<{
    skillId: string;
    proficiency: string;
    evidenceLevel: string;
    latestScorePercentage?: number;
  }>
> {
  return {
    'sandbox-student': [
      { skillId: 'coding', proficiency: 'Intermediate', evidenceLevel: 'Quiz Verified', latestScorePercentage: 84 },
      { skillId: 'graphic_design', proficiency: 'Intermediate', evidenceLevel: 'Quiz Verified', latestScorePercentage: 78 },
      { skillId: 'data_analysis', proficiency: 'Beginner', evidenceLevel: 'Self-Reported' },
    ],
    'sandbox-stu-2': [
      { skillId: 'graphic_design', proficiency: 'Advanced', evidenceLevel: 'Quiz Verified', latestScorePercentage: 92 },
      { skillId: 'ui_ux', proficiency: 'Intermediate', evidenceLevel: 'Quiz Verified', latestScorePercentage: 86 },
      { skillId: 'communication', proficiency: 'Intermediate', evidenceLevel: 'Quiz Verified', latestScorePercentage: 81 },
    ],
    'sandbox-stu-3': [
      { skillId: 'financial_literacy', proficiency: 'Intermediate', evidenceLevel: 'Quiz Verified', latestScorePercentage: 75 },
      { skillId: 'marketing', proficiency: 'Beginner', evidenceLevel: 'Self-Reported' },
    ],
    'sandbox-stu-4': [
      { skillId: 'creative_writing', proficiency: 'Beginner', evidenceLevel: 'Self-Reported' },
    ],
  };
}

export function seedSandboxStudentLocalStorage(): void {
  resetAllStudentSessionData();

  localStorage.setItem('ks_onboarding_completed', 'true');
  localStorage.setItem(
    'ks_profile',
    JSON.stringify({
      name: 'Test Student',
      email: '',
      role: 'Student',
      schoolOrOrg: SANDBOX_SCHOOL.schoolName,
      academicGrade: 'Class 10',
      interests: 'Web development, design, and campus micro-ventures',
      monthlyTargetINR: 15000,
    })
  );

  localStorage.setItem(
    'ks_skills',
    JSON.stringify([
      {
        skillId: 'coding',
        proficiency: 'Intermediate',
        indicativeProficiency: 'Intermediate',
        latestScorePercentage: 84,
        evidenceLevel: 'Quiz Verified',
        lastAssessedDate: daysAgoIso(2),
      },
      {
        skillId: 'graphic_design',
        proficiency: 'Intermediate',
        indicativeProficiency: 'Intermediate',
        latestScorePercentage: 78,
        evidenceLevel: 'Quiz Verified',
        lastAssessedDate: daysAgoIso(5),
      },
      {
        skillId: 'data_analysis',
        proficiency: 'Beginner',
        indicativeProficiency: 'Beginner',
        evidenceLevel: 'Self-Reported',
        lastAssessedDate: daysAgoIso(9),
      },
      {
        skillId: 'digital_literacy',
        proficiency: 'Intermediate',
        indicativeProficiency: 'Intermediate',
        latestScorePercentage: 90,
        evidenceLevel: 'Quiz Verified',
        lastAssessedDate: daysAgoIso(4),
      },
    ])
  );

  localStorage.setItem(
    'ks_roadmap_projects',
    JSON.stringify([
      {
        id: 'sandbox-proj-1',
        name: 'School Study Schedule Web App',
        targetOpportunityId: 'web_builder',
        targetOpportunityTitle: 'School Website & Utility Builder',
        skillsUsed: ['coding', 'digital_literacy'],
        problemSolved: 'Students missed club timetable updates spread across paper notices.',
        whatICreated: 'A responsive timetable page with dark mode and printable view.',
        deliverables: [],
        date: daysAgoIso(6),
        status: 'completed',
      },
      {
        id: 'sandbox-proj-2',
        name: 'Annual Fest Poster & Ticket Pack',
        targetOpportunityId: 'design_studio',
        targetOpportunityTitle: 'Campus Graphics & Social Kit',
        skillsUsed: ['graphic_design'],
        problemSolved: 'Event teams needed consistent posters across classes.',
        whatICreated: 'Editable A4 poster templates and digital pass layouts.',
        deliverables: [],
        date: daysAgoIso(1),
        status: 'in_progress',
      },
    ])
  );
}
