import { ValidGrade } from '../utils/schoolSecurity';

export type UserRoleType = 'student' | 'teacher' | 'principal' | 'admin';
export type AccountStatus = 'active' | 'pending' | 'disabled';

export type WorkspaceModuleKey =
  | 'profile'
  | 'skills'
  | 'assessments'
  | 'roadmap'
  | 'business'
  | 'arena'
  | 'gone'
  | 'interest';

export interface UserRoleDoc {
  uid: string;
  role: UserRoleType;
  schoolId: string;
  status: AccountStatus;
  displayLabel: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SchoolDoc {
  schoolId: string;
  schoolName: string;
  contactEmail: string;
  contactPhone: string;
  city?: string;
  board?: string;
  principalEmail?: string;
  enrollmentOpen: boolean;
  leaderboardEnabled?: boolean;
  ownerUid: string;
  updatedAt?: unknown;
}

export interface SchoolCodeLookupDoc {
  code: string;
  schoolId: string;
  schoolName: string;
  contactEmail: string;
  contactPhone?: string;
  city?: string;
  board?: string;
  enrollmentOpen: boolean;
  type: 'student' | 'teacher';
  active: boolean;
  updatedAt?: unknown;
}

export interface StudentLoginLookupDoc {
  studentCode: string;
  schoolId: string;
  sectionId: string;
  rollNumber: string;
  active: boolean;
  updatedAt?: unknown;
}

export interface PrincipalAssignmentDoc {
  emailKey: string;
  email: string;
  schoolId: string;
  schoolName: string;
  active: boolean;
  updatedAt?: unknown;
}

export interface SchoolSecretsDoc {
  studentJoinCode: string;
  teacherInviteCode: string;
  updatedAt?: unknown;
}

export interface SectionDoc {
  sectionId: string;
  schoolId: string;
  grade: ValidGrade;
  sectionName: string;
  label: string;
  active: boolean;
  teacherUids: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StaffMemberDoc {
  uid: string;
  schoolId: string;
  role: 'teacher' | 'principal' | 'admin';
  fullName: string;
  email: string;
  status: AccountStatus;
  assignedSectionIds: string[];
  inviteCodeUsed?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentRosterDoc {
  uid: string;
  schoolId: string;
  studentCode?: string;
  rollNumber: string;
  firstName: string;
  lastInitial: string;
  displayLabel: string;
  grade: ValidGrade;
  sectionId: string;
  classLabel: string;
  status: 'active' | 'disabled';
  onboardingCompleted: boolean;
  topDomain: string;
  skillsCount: number;
  verifiedAssessmentsCount: number;
  roadmapCompletedCount: number;
  roadmapTotalCount: number;
  businessScenariosCount: number;
  totalXp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  lastActiveDate: string;
  joinCode: string;
  consentAcknowledged: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LeaderboardEntryDoc {
  uid: string;
  schoolId: string;
  displayLabel: string;
  grade: ValidGrade;
  sectionId: string;
  classLabel: string;
  totalXp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  verifiedAssessmentsCount: number;
  updatedAt?: unknown;
}

export interface StudentSummaryUpdate {
  firstName: string;
  lastInitial: string;
  displayLabel: string;
  onboardingCompleted: boolean;
  topDomain: string;
  skillsCount: number;
  verifiedAssessmentsCount: number;
  roadmapCompletedCount: number;
  roadmapTotalCount: number;
  businessScenariosCount: number;
  totalXp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  lastActiveDate: string;
}

export interface StudentFeedbackNoteDoc {
  noteId: string;
  schoolId: string;
  studentUid: string;
  authorUid: string;
  authorName: string;
  authorRole: 'teacher' | 'principal';
  body: string;
  createdAt?: { toDate?: () => Date; seconds?: number } | unknown;
}

export interface BulkStudentRowResult {
  rowIndex: number;
  rollNumber: string;
  firstName: string;
  lastInitial: string;
  grade: ValidGrade;
  sectionName: string;
  classLabel: string;
  status: 'created' | 'skipped' | 'error';
  studentCode?: string;
  initialPin?: string;
  message: string;
}

