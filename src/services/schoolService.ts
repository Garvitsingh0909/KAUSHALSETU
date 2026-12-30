import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  deleteUser,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  DEFAULT_SECTIONS,
  FIELD_LIMITS,
  PRINCIPAL_EMAIL,
  SCHOOL_CONTACT,
  SCHOOL_ID,
  ValidGrade,
  clampNumber,
  computeRollLockKey,
  computeSectionId,
  formatPrivacyLabel,
  generateSchoolCode,
  isValidJoinCode,
  isValidPin,
  isValidRollNumber,
  normalizeJoinCode,
  normalizeRollNumber,
  sanitizeForFirestore,
  toStudentAuthEmail,
} from '../utils/schoolSecurity';
import {
  LeaderboardEntryDoc,
  SchoolDoc,
  SchoolSecretsDoc,
  SectionDoc,
  StaffMemberDoc,
  StudentFeedbackNoteDoc,
  StudentRosterDoc,
  StudentSummaryUpdate,
  UserRoleDoc,
  WorkspaceModuleKey,
} from '../types/school';

const schoolRef = () => doc(db, 'schools', SCHOOL_ID);
const secretsRef = () => doc(db, 'schools', SCHOOL_ID, 'secrets', 'codes');
const joinGateRef = (code: string) => doc(db, 'schools', SCHOOL_ID, 'joinGates', code);
const sectionRef = (sectionId: string) => doc(db, 'schools', SCHOOL_ID, 'sections', sectionId);
const staffRef = (uid: string) => doc(db, 'schools', SCHOOL_ID, 'staff', uid);
const studentRef = (uid: string) => doc(db, 'schools', SCHOOL_ID, 'students', uid);
const rollLockRef = (rollKey: string) => doc(db, 'schools', SCHOOL_ID, 'rollLocks', rollKey);
const leaderboardRef = (uid: string) => doc(db, 'schools', SCHOOL_ID, 'leaderboard', uid);
const userRoleRef = (uid: string) => doc(db, 'users', uid);
const workspaceModuleRef = (studentUid: string, moduleKey: WorkspaceModuleKey) =>
  doc(db, 'schools', SCHOOL_ID, 'students', studentUid, 'workspace', moduleKey);
const studentNotesColRef = (studentUid: string) =>
  collection(db, 'schools', SCHOOL_ID, 'students', studentUid, 'notes');
const studentNoteRef = (studentUid: string, noteId: string) =>
  doc(db, 'schools', SCHOOL_ID, 'students', studentUid, 'notes', noteId);

export async function fetchUserRole(uid: string): Promise<UserRoleDoc | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(userRoleRef(uid));
    return snap.exists() ? (snap.data() as UserRoleDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchSchoolDoc(): Promise<SchoolDoc | null> {
  const path = `schools/${SCHOOL_ID}`;
  try {
    const snap = await getDoc(schoolRef());
    return snap.exists() ? (snap.data() as SchoolDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchStaffMember(uid: string): Promise<StaffMemberDoc | null> {
  const path = `schools/${SCHOOL_ID}/staff/${uid}`;
  try {
    const snap = await getDoc(staffRef(uid));
    return snap.exists() ? (snap.data() as StaffMemberDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchStudentRoster(uid: string): Promise<StudentRosterDoc | null> {
  const path = `schools/${SCHOOL_ID}/students/${uid}`;
  try {
    const snap = await getDoc(studentRef(uid));
    return snap.exists() ? (snap.data() as StudentRosterDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchActiveSections(): Promise<SectionDoc[]> {
  const path = `schools/${SCHOOL_ID}/sections`;
  try {
    const q = query(
      collection(db, path),
      where('schoolId', '==', SCHOOL_ID),
      where('active', '==', true),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as SectionDoc).sort((a, b) => a.label.localeCompare(b.label));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/**
 * Bootstraps the single school workspace, default Class 8A–12A sections,
 * active student join code, teacher invite code, and Principal role docs.
 */
export async function ensurePrincipalSchoolInitialized(params: {
  uid: string;
  email: string;
  fullName?: string;
  schoolName?: string;
}): Promise<{ school: SchoolDoc; secrets: SchoolSecretsDoc }> {
  const { uid, email, fullName = 'School Principal', schoolName = 'Kaushal Setu School' } = params;

  const existingSchoolSnap = await getDoc(schoolRef());
  const existingSecretsSnap = await getDoc(secretsRef());
  const existingUserSnap = await getDoc(userRoleRef(uid));
  const existingStaffSnap = await getDoc(staffRef(uid));

  const batch = writeBatch(db);
  const now = serverTimestamp();
  let hasWrites = false;

  let schoolData: SchoolDoc;
  if (!existingSchoolSnap.exists()) {
    schoolData = {
      schoolId: SCHOOL_ID,
      schoolName: schoolName.trim().slice(0, FIELD_LIMITS.schoolNameMax) || 'Kaushal Setu School',
      contactEmail: SCHOOL_CONTACT.email,
      contactPhone: 'Not provided',
      enrollmentOpen: true,
      leaderboardEnabled: true,
      ownerUid: uid,
    };
    batch.set(schoolRef(), { ...schoolData, updatedAt: now });
    hasWrites = true;
  } else {
    schoolData = existingSchoolSnap.data() as SchoolDoc;
  }

  let secretsData: SchoolSecretsDoc;
  if (!existingSecretsSnap.exists()) {
    const studentJoinCode = generateSchoolCode('KS', 6);
    const teacherInviteCode = generateSchoolCode('TC', 6);
    secretsData = { studentJoinCode, teacherInviteCode };
    batch.set(secretsRef(), { ...secretsData, updatedAt: now });
    batch.set(joinGateRef(studentJoinCode), {
      code: studentJoinCode,
      schoolId: SCHOOL_ID,
      type: 'student',
      active: true,
      updatedAt: now,
    });
    batch.set(joinGateRef(teacherInviteCode), {
      code: teacherInviteCode,
      schoolId: SCHOOL_ID,
      type: 'teacher',
      active: true,
      updatedAt: now,
    });
    hasWrites = true;
  } else {
    secretsData = existingSecretsSnap.data() as SchoolSecretsDoc;
  }

  if (!existingUserSnap.exists()) {
    batch.set(userRoleRef(uid), {
      uid,
      role: 'principal',
      schoolId: SCHOOL_ID,
      status: 'active',
      displayLabel: fullName.trim().slice(0, 60) || 'Principal',
      createdAt: now,
      updatedAt: now,
    });
    hasWrites = true;
  }

  if (!existingStaffSnap.exists()) {
    batch.set(staffRef(uid), {
      uid,
      schoolId: SCHOOL_ID,
      role: 'principal',
      fullName: fullName.trim().slice(0, FIELD_LIMITS.fullNameMax) || 'School Principal',
      email: email.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax),
      status: 'active',
      assignedSectionIds: [],
      createdAt: now,
      updatedAt: now,
    });
    hasWrites = true;
  }

  // Seed default Class 8A–12A sections only if the school is being created for the first time
  if (!existingSchoolSnap.exists()) {
    for (const sec of DEFAULT_SECTIONS) {
      batch.set(sectionRef(sec.sectionId), {
        sectionId: sec.sectionId,
        schoolId: SCHOOL_ID,
        grade: sec.grade,
        sectionName: sec.sectionName,
        label: sec.label,
        active: true,
        teacherUids: [],
        createdAt: now,
        updatedAt: now,
      });
    }
    hasWrites = true;
  }

  if (!hasWrites) {
    return { school: schoolData, secrets: secretsData };
  }

  try {
    await batch.commit();
    return { school: schoolData, secrets: secretsData };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `schools/${SCHOOL_ID}`);
  }
}

export async function signInStudentWithRollAndPin(params: {
  grade: ValidGrade;
  sectionName: string;
  rollNumber: string;
  pin: string;
}): Promise<void> {
  const cleanRoll = normalizeRollNumber(params.rollNumber);
  const cleanSection = params.sectionName.trim().toUpperCase() || 'A';
  if (!isValidRollNumber(cleanRoll)) {
    throw new Error('Please enter a valid Roll Number (letters, numbers, or dashes only).');
  }
  if (!isValidPin(params.pin)) {
    throw new Error('Your PIN must be exactly 6 digits.');
  }

  const sectionId = computeSectionId(params.grade, cleanSection);
  const syntheticEmail = toStudentAuthEmail(sectionId, cleanRoll);
  await signInWithEmailAndPassword(auth, syntheticEmail, params.pin.trim());
}

export async function registerStudentWithRollAndPin(params: {
  joinCode: string;
  grade: ValidGrade;
  sectionName: string;
  rollNumber: string;
  firstName: string;
  lastInitial: string;
  pin: string;
  consentAcknowledged: boolean;
}): Promise<StudentRosterDoc> {
  const cleanCode = normalizeJoinCode(params.joinCode);
  const cleanRoll = normalizeRollNumber(params.rollNumber);
  const cleanSection = params.sectionName.trim().toUpperCase() || 'A';
  const cleanFirst = params.firstName.trim().slice(0, FIELD_LIMITS.firstNameMax);
  const cleanLastInitial = params.lastInitial.trim().replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase();
  const cleanPin = params.pin.trim();

  if (!isValidJoinCode(cleanCode)) {
    throw new Error('Please enter the valid 6–12 character School Join Code from your teacher.');
  }
  if (!FIELD_LIMITS.sectionNamePattern.test(cleanSection) || cleanSection.length > FIELD_LIMITS.sectionNameMax) {
    throw new Error('Please enter a valid section name (e.g., A, B, or C).');
  }
  if (!isValidRollNumber(cleanRoll)) {
    throw new Error('Please enter a valid Roll Number (1–20 letters, numbers, or dashes).');
  }
  if (!cleanFirst) {
    throw new Error('Please enter your first name.');
  }
  if (!isValidPin(cleanPin)) {
    throw new Error('Your PIN must be exactly 6 digits.');
  }
  if (!params.consentAcknowledged) {
    throw new Error('Please confirm the school & privacy acknowledgment to continue.');
  }

  const sectionId = computeSectionId(params.grade, cleanSection);
  const syntheticEmail = toStudentAuthEmail(sectionId, cleanRoll);

  // Create Firebase Auth user first so Firestore rules can verify the join gate and section safely
  const cred = await createUserWithEmailAndPassword(auth, syntheticEmail, cleanPin);
  const uid = cred.user.uid;

  try {
    // 1. Validate School Join Gate
    const gateSnap = await getDoc(joinGateRef(cleanCode));
    if (!gateSnap.exists() || !gateSnap.data()?.active || gateSnap.data()?.type !== 'student') {
      throw new Error('That School Join Code is invalid or currently paused. Ask your teacher for the active code.');
    }

    // 2. Validate school enrollment status
    const schSnap = await getDoc(schoolRef());
    if (!schSnap.exists() || !schSnap.data()?.enrollmentOpen) {
      throw new Error('Student enrollment is currently paused by the school principal.');
    }

    // 3. Validate active Section
    const secSnap = await getDoc(sectionRef(sectionId));
    if (!secSnap.exists() || !secSnap.data()?.active) {
      throw new Error(
        `Section "${params.grade} ${cleanSection}" is not set up yet. Ask your teacher or principal which section to choose.`
      );
    }

    const secData = secSnap.data() as SectionDoc;
    const displayLabel = formatPrivacyLabel(cleanFirst, cleanLastInitial);
    const rollKey = computeRollLockKey(sectionId, cleanRoll);
    const todayIso = new Date().toISOString().slice(0, 10);
    const now = serverTimestamp();

    const rosterDoc: StudentRosterDoc = {
      uid,
      schoolId: SCHOOL_ID,
      rollNumber: cleanRoll,
      firstName: cleanFirst,
      lastInitial: cleanLastInitial,
      displayLabel,
      grade: secData.grade,
      sectionId,
      classLabel: secData.label,
      status: 'active',
      onboardingCompleted: false,
      topDomain: '',
      skillsCount: 0,
      verifiedAssessmentsCount: 0,
      roadmapCompletedCount: 0,
      roadmapTotalCount: 0,
      businessScenariosCount: 0,
      totalXp: 0,
      level: 1,
      rankTitle: 'Explorer',
      streakDays: 1,
      lastActiveDate: todayIso,
      joinCode: cleanCode,
      consentAcknowledged: true,
    };

    const batch = writeBatch(db);
    batch.set(userRoleRef(uid), {
      uid,
      role: 'student',
      schoolId: SCHOOL_ID,
      status: 'active',
      displayLabel,
      createdAt: now,
      updatedAt: now,
    });
    batch.set(rollLockRef(rollKey), {
      rollKey,
      schoolId: SCHOOL_ID,
      studentUid: uid,
      sectionId,
      rollNumber: cleanRoll,
      createdAt: now,
    });
    batch.set(studentRef(uid), {
      ...rosterDoc,
      createdAt: now,
      updatedAt: now,
    });
    batch.set(leaderboardRef(uid), {
      uid,
      schoolId: SCHOOL_ID,
      displayLabel,
      grade: secData.grade,
      sectionId,
      classLabel: secData.label,
      totalXp: 0,
      level: 1,
      rankTitle: 'Explorer',
      streakDays: 1,
      verifiedAssessmentsCount: 0,
      updatedAt: now,
    });

    await batch.commit();
    return rosterDoc;
  } catch (error) {
    // Clean up newly created Auth user so failed joins never leave orphaned accounts
    try {
      await deleteUser(cred.user);
    } catch {
      // Ignore cleanup errors
    }
    throw error;
  }
}

export async function signInStaffWithEmail(email: string, password: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    throw new Error('Please enter both your email and password.');
  }
  await signInWithEmailAndPassword(auth, cleanEmail, password);
}

export async function registerStaffWithEmail(params: {
  fullName: string;
  email: string;
  password: string;
  inviteCode?: string;
}): Promise<{ isPrincipal: boolean; status: 'active' | 'pending'; needsEmailVerification: boolean }> {
  const cleanName = params.fullName.trim().slice(0, FIELD_LIMITS.fullNameMax);
  const cleanEmail = params.email.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax);
  const cleanInvite = params.inviteCode ? normalizeJoinCode(params.inviteCode) : '';

  if (cleanName.length < FIELD_LIMITS.fullNameMin) {
    throw new Error('Please enter your full name.');
  }
  if (!cleanEmail.includes('@')) {
    throw new Error('Please enter a valid school email address.');
  }
  if (params.password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, params.password);
  const uid = cred.user.uid;
  const isPrincipalEmail = cleanEmail === PRINCIPAL_EMAIL;

  try {
    // Always trigger email verification for staff accounts (required for verified principal security rules)
    await sendEmailVerification(cred.user);
  } catch {
    // Non-fatal; staff can resend from the verification screen
  }

  if (isPrincipalEmail) {
    return { isPrincipal: true, status: 'pending', needsEmailVerification: !cred.user.emailVerified };
  }

  try {
    let teacherStatus: 'active' | 'pending' = 'pending';
    let verifiedInvite: string | undefined;

    if (cleanInvite && isValidJoinCode(cleanInvite)) {
      const gateSnap = await getDoc(joinGateRef(cleanInvite));
      if (gateSnap.exists() && gateSnap.data()?.active && gateSnap.data()?.type === 'teacher') {
        teacherStatus = 'active';
        verifiedInvite = cleanInvite;
      } else {
        throw new Error('The Teacher Invite Code is invalid or paused. Leave it blank to request manual approval.');
      }
    }

    const now = serverTimestamp();
    const staffPayload: Record<string, unknown> = {
      uid,
      schoolId: SCHOOL_ID,
      role: 'teacher',
      fullName: cleanName,
      email: cleanEmail,
      status: teacherStatus,
      assignedSectionIds: [],
      createdAt: now,
      updatedAt: now,
    };
    if (verifiedInvite) {
      staffPayload.inviteCodeUsed = verifiedInvite;
    }

    const batch = writeBatch(db);
    batch.set(userRoleRef(uid), {
      uid,
      role: 'teacher',
      schoolId: SCHOOL_ID,
      status: teacherStatus,
      displayLabel: cleanName.slice(0, 60),
      createdAt: now,
      updatedAt: now,
    });
    batch.set(staffRef(uid), staffPayload);
    await batch.commit();

    return {
      isPrincipal: false,
      status: teacherStatus,
      needsEmailVerification: !cred.user.emailVerified,
    };
  } catch (error) {
    try {
      await deleteUser(cred.user);
    } catch {
      // Ignore cleanup errors
    }
    throw error;
  }
}

export async function resendStaffVerificationEmail(): Promise<void> {
  if (!auth.currentUser) throw new Error('Please sign in first.');
  await sendEmailVerification(auth.currentUser);
}

export async function sendStaffPasswordReset(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Please enter your email address first to receive a password reset link.');
  }
  await sendPasswordResetEmail(auth, cleanEmail);
}

// -----------------------------------------------------------------------------
// Principal Actions
// -----------------------------------------------------------------------------
export async function fetchSchoolDashboardData(): Promise<{
  school: SchoolDoc | null;
  secrets: SchoolSecretsDoc | null;
  sections: SectionDoc[];
  staff: StaffMemberDoc[];
  students: StudentRosterDoc[];
}> {
  try {
    const [schSnap, secSnap, sectionsSnap, staffSnap, studentsSnap] = await Promise.all([
      getDoc(schoolRef()),
      getDoc(secretsRef()),
      getDocs(
        query(collection(db, 'schools', SCHOOL_ID, 'sections'), where('schoolId', '==', SCHOOL_ID), limit(100))
      ),
      getDocs(
        query(collection(db, 'schools', SCHOOL_ID, 'staff'), where('schoolId', '==', SCHOOL_ID), limit(100))
      ),
      getDocs(
        query(collection(db, 'schools', SCHOOL_ID, 'students'), where('schoolId', '==', SCHOOL_ID), limit(500))
      ),
    ]);

    return {
      school: schSnap.exists() ? (schSnap.data() as SchoolDoc) : null,
      secrets: secSnap.exists() ? (secSnap.data() as SchoolSecretsDoc) : null,
      sections: sectionsSnap.docs
        .map((d) => d.data() as SectionDoc)
        .sort((a, b) => a.label.localeCompare(b.label)),
      staff: staffSnap.docs
        .map((d) => d.data() as StaffMemberDoc)
        .sort((a, b) => a.fullName.localeCompare(b.fullName)),
      students: studentsSnap.docs
        .map((d) => d.data() as StudentRosterDoc)
        .sort((a, b) => b.totalXp - a.totalXp),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `schools/${SCHOOL_ID}`);
  }
}

export async function updateSchoolSettings(updates: {
  schoolName: string;
  enrollmentOpen: boolean;
  leaderboardEnabled?: boolean;
  contactPhone?: string;
}): Promise<void> {
  const path = `schools/${SCHOOL_ID}`;
  const payload: Record<string, unknown> = {
    schoolName: updates.schoolName.trim().slice(0, FIELD_LIMITS.schoolNameMax) || 'Kaushal Setu School',
    contactEmail: SCHOOL_CONTACT.email,
    enrollmentOpen: Boolean(updates.enrollmentOpen),
    updatedAt: serverTimestamp(),
  };
  if (typeof updates.contactPhone === 'string') {
    const cleanPhone = updates.contactPhone.trim().slice(0, 24);
    if (cleanPhone.length >= 7) {
      payload.contactPhone = cleanPhone;
    }
  }
  if (typeof updates.leaderboardEnabled === 'boolean') {
    payload.leaderboardEnabled = updates.leaderboardEnabled;
  }
  try {
    await updateDoc(schoolRef(), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function rotateSchoolCode(params: {
  type: 'student' | 'teacher';
  currentSecrets: SchoolSecretsDoc;
}): Promise<SchoolSecretsDoc> {
  const { type, currentSecrets } = params;
  const oldCode = type === 'student' ? currentSecrets.studentJoinCode : currentSecrets.teacherInviteCode;
  const newCode = generateSchoolCode(type === 'student' ? 'KS' : 'TC', 6);
  const now = serverTimestamp();

  const updatedSecrets: SchoolSecretsDoc = {
    studentJoinCode: type === 'student' ? newCode : currentSecrets.studentJoinCode,
    teacherInviteCode: type === 'teacher' ? newCode : currentSecrets.teacherInviteCode,
  };

  const batch = writeBatch(db);
  batch.set(joinGateRef(newCode), {
    code: newCode,
    schoolId: SCHOOL_ID,
    type,
    active: true,
    updatedAt: now,
  });
  if (oldCode && oldCode !== newCode) {
    batch.update(joinGateRef(oldCode), { active: false, updatedAt: now });
  }
  batch.update(secretsRef(), { ...updatedSecrets, updatedAt: now });

  try {
    await batch.commit();
    return updatedSecrets;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `schools/${SCHOOL_ID}/secrets/codes`);
  }
}

export async function createSchoolSection(params: {
  grade: ValidGrade;
  sectionName: string;
}): Promise<SectionDoc> {
  const cleanSection = params.sectionName.trim().toUpperCase().replace(/\s+/g, ' ');
  if (!cleanSection || !FIELD_LIMITS.sectionNamePattern.test(cleanSection) || cleanSection.length > FIELD_LIMITS.sectionNameMax) {
    throw new Error('Section name must be 1–12 letters or numbers (e.g., A, B, Science).');
  }
  const sectionId = computeSectionId(params.grade, cleanSection);
  const label = `${params.grade}${cleanSection.length === 1 ? cleanSection : ` ${cleanSection}`}`.slice(
    0,
    FIELD_LIMITS.classLabelMax
  );
  const now = serverTimestamp();
  const payload: SectionDoc = {
    sectionId,
    schoolId: SCHOOL_ID,
    grade: params.grade,
    sectionName: cleanSection,
    label,
    active: true,
    teacherUids: [],
  };

  try {
    await setDoc(sectionRef(sectionId), { ...payload, createdAt: now, updatedAt: now });
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `schools/${SCHOOL_ID}/sections/${sectionId}`);
  }
}

export async function toggleSectionActive(sectionId: string, active: boolean): Promise<void> {
  try {
    await updateDoc(sectionRef(sectionId), { active, updatedAt: serverTimestamp() });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${SCHOOL_ID}/sections/${sectionId}`);
  }
}

export async function updateTeacherStatusAndSections(params: {
  teacherUid: string;
  status: 'active' | 'pending' | 'disabled';
  assignedSectionIds: string[];
}): Promise<void> {
  const boundedSections = params.assignedSectionIds.slice(0, 20);
  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(staffRef(params.teacherUid), {
    status: params.status,
    assignedSectionIds: boundedSections,
    updatedAt: now,
  });
  batch.update(userRoleRef(params.teacherUid), {
    status: params.status,
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${SCHOOL_ID}/staff/${params.teacherUid}`);
  }
}

export async function updateStudentAccountStatus(
  studentUid: string,
  status: 'active' | 'disabled'
): Promise<void> {
  const batch = writeBatch(db);
  const now = serverTimestamp();
  batch.update(studentRef(studentUid), { status, updatedAt: now });
  batch.update(userRoleRef(studentUid), { status, updatedAt: now });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${SCHOOL_ID}/students/${studentUid}`);
  }
}

// -----------------------------------------------------------------------------
// Teacher Dashboard & Detail Drawer Queries
// -----------------------------------------------------------------------------
export async function fetchStudentsForSections(sectionIds: string[]): Promise<StudentRosterDoc[]> {
  if (sectionIds.length === 0) return [];
  const path = `schools/${SCHOOL_ID}/students`;
  try {
    const results: StudentRosterDoc[] = [];
    // Chunk in batches of 10 for Firestore `in` operator limit
    for (let i = 0; i < sectionIds.length; i += 10) {
      const chunk = sectionIds.slice(i, i + 10);
      const q = query(
        collection(db, path),
        where('schoolId', '==', SCHOOL_ID),
        where('sectionId', 'in', chunk),
        limit(200)
      );
      const snap = await getDocs(q);
      snap.docs.forEach((d) => results.push(d.data() as StudentRosterDoc));
    }
    return results.sort((a, b) => b.totalXp - a.totalXp);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchStudentWorkspaceModules(
  studentUid: string
): Promise<Partial<Record<WorkspaceModuleKey, Record<string, unknown>>>> {
  const path = `schools/${SCHOOL_ID}/students/${studentUid}/workspace`;
  try {
    const q = query(
      collection(db, path),
      where('schoolId', '==', SCHOOL_ID),
      where('ownerUid', '==', studentUid),
      limit(20)
    );
    const snap = await getDocs(q);
    const out: Partial<Record<WorkspaceModuleKey, Record<string, unknown>>> = {};
    snap.docs.forEach((d) => {
      const data = d.data() as { moduleKey?: WorkspaceModuleKey; payload?: Record<string, unknown> };
      if (data.moduleKey && data.payload && typeof data.payload === 'object') {
        out[data.moduleKey] = data.payload;
      }
    });
    return out;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// -----------------------------------------------------------------------------
// Live Privacy-Safe Leaderboard
// -----------------------------------------------------------------------------
export async function fetchSchoolLeaderboard(maxItems = 100): Promise<LeaderboardEntryDoc[]> {
  const path = `schools/${SCHOOL_ID}/leaderboard`;
  try {
    // Sort client-side for single-school size (<=200) so no composite index is required
    const q = query(
      collection(db, path),
      where('schoolId', '==', SCHOOL_ID),
      limit(Math.min(200, maxItems))
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as LeaderboardEntryDoc)
      .sort((a, b) => b.totalXp - a.totalXp);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// -----------------------------------------------------------------------------
// Student Workspace Cloud Sync
// -----------------------------------------------------------------------------
export async function saveStudentWorkspaceModule(
  studentUid: string,
  moduleKey: WorkspaceModuleKey,
  payload: Record<string, unknown>
): Promise<void> {
  const path = `schools/${SCHOOL_ID}/students/${studentUid}/workspace/${moduleKey}`;
  const cleanPayload = sanitizeForFirestore(payload);
  try {
    await setDoc(workspaceModuleRef(studentUid, moduleKey), {
      ownerUid: studentUid,
      schoolId: SCHOOL_ID,
      moduleKey,
      payload: cleanPayload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncStudentSummaryAndLeaderboard(
  studentUid: string,
  summary: StudentSummaryUpdate
): Promise<void> {
  const now = serverTimestamp();
  const safeXp = clampNumber(summary.totalXp, 0, FIELD_LIMITS.maxXp);
  const safeLevel = clampNumber(summary.level, 1, FIELD_LIMITS.maxLevel);
  const safeStreak = clampNumber(summary.streakDays, 0, FIELD_LIMITS.maxStreak);
  const safeDisplay = summary.displayLabel.trim().slice(0, FIELD_LIMITS.displayLabelMax) || 'Student';
  const safeRank = summary.rankTitle.trim().slice(0, 30) || 'Explorer';
  const safeVerified = clampNumber(summary.verifiedAssessmentsCount, 0, 500);

  const batch = writeBatch(db);
  batch.update(studentRef(studentUid), {
    firstName: summary.firstName.trim().slice(0, FIELD_LIMITS.firstNameMax) || 'Student',
    lastInitial: summary.lastInitial.trim().slice(0, FIELD_LIMITS.lastInitialMax),
    displayLabel: safeDisplay,
    onboardingCompleted: Boolean(summary.onboardingCompleted),
    topDomain: summary.topDomain.trim().slice(0, 40),
    skillsCount: clampNumber(summary.skillsCount, 0, 500),
    verifiedAssessmentsCount: safeVerified,
    roadmapCompletedCount: clampNumber(summary.roadmapCompletedCount, 0, 500),
    roadmapTotalCount: clampNumber(summary.roadmapTotalCount, 0, 500),
    businessScenariosCount: clampNumber(summary.businessScenariosCount, 0, 200),
    totalXp: safeXp,
    level: safeLevel,
    rankTitle: safeRank,
    streakDays: safeStreak,
    lastActiveDate: summary.lastActiveDate.trim().slice(0, 20),
    updatedAt: now,
  });

  // Update only student-mutable fields so Principal section moves never cause permission-denied
  batch.update(leaderboardRef(studentUid), {
    displayLabel: safeDisplay,
    totalXp: safeXp,
    level: safeLevel,
    rankTitle: safeRank,
    streakDays: safeStreak,
    verifiedAssessmentsCount: safeVerified,
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `schools/${SCHOOL_ID}/students/${studentUid}`);
  }
}

// -----------------------------------------------------------------------------
// Principal: Move Student Between Sections (Atomic Roster + Leaderboard)
// -----------------------------------------------------------------------------
export async function moveStudentToSection(params: {
  studentUid: string;
  targetSection: Pick<SectionDoc, 'sectionId' | 'grade' | 'label'>;
}): Promise<void> {
  const { studentUid, targetSection } = params;
  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(studentRef(studentUid), {
    grade: targetSection.grade,
    sectionId: targetSection.sectionId,
    classLabel: targetSection.label,
    updatedAt: now,
  });
  batch.update(leaderboardRef(studentUid), {
    grade: targetSection.grade,
    sectionId: targetSection.sectionId,
    classLabel: targetSection.label,
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${SCHOOL_ID}/students/${studentUid}`);
  }
}

// -----------------------------------------------------------------------------
// Staff Feedback Notes (Teachers & Principal)
// -----------------------------------------------------------------------------
export async function fetchStudentFeedbackNotes(
  studentUid: string
): Promise<StudentFeedbackNoteDoc[]> {
  const path = `schools/${SCHOOL_ID}/students/${studentUid}/notes`;
  try {
    const q = query(studentNotesColRef(studentUid), where('schoolId', '==', SCHOOL_ID), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as StudentFeedbackNoteDoc)
      .sort((a, b) => {
        const aSec = (a.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        const bSec = (b.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        return bSec - aSec;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addStudentFeedbackNote(params: {
  studentUid: string;
  authorUid: string;
  authorName: string;
  authorRole: 'teacher' | 'principal';
  body: string;
}): Promise<StudentFeedbackNoteDoc> {
  const cleanBody = params.body.trim().slice(0, FIELD_LIMITS.noteBodyMax);
  if (!cleanBody) {
    throw new Error('Please write a short feedback note before saving.');
  }
  const cleanAuthor = params.authorName.trim().slice(0, FIELD_LIMITS.fullNameMax) || 'Staff';
  const noteId = `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `schools/${SCHOOL_ID}/students/${params.studentUid}/notes/${noteId}`;

  const docData: StudentFeedbackNoteDoc = {
    noteId,
    schoolId: SCHOOL_ID,
    studentUid: params.studentUid,
    authorUid: params.authorUid,
    authorName: cleanAuthor,
    authorRole: params.authorRole,
    body: cleanBody,
  };

  try {
    await setDoc(studentNoteRef(params.studentUid, noteId), {
      ...docData,
      createdAt: serverTimestamp(),
    });
    return {
      ...docData,
      createdAt: { seconds: Math.floor(Date.now() / 1000) },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteStudentFeedbackNote(studentUid: string, noteId: string): Promise<void> {
  const path = `schools/${SCHOOL_ID}/students/${studentUid}/notes/${noteId}`;
  try {
    await deleteDoc(studentNoteRef(studentUid, noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

