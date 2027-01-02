import {
  DocumentReference,
  collection,
  deleteDoc,
  deleteField,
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
  signOut,
  updatePassword,
  updateProfile,
} from 'firebase/auth';
import { auth, db, getSecondaryAuth, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  DEFAULT_SCHOOL_ID,
  DEFAULT_SECTIONS,
  FIELD_LIMITS,
  ParsedBulkStudentRow,
  SCHOOL_CONTACT,
  ValidGrade,
  clampNumber,
  computeRollLockKey,
  computeSchoolId,
  computeSectionId,
  emailToAssignmentKey,
  formatPrivacyLabel,
  generateSchoolCode,
  generateStudentCode,
  generateStudentPin,
  isValidJoinCode,
  isValidPin,
  isValidRollNumber,
  isValidStudentCode,
  normalizeJoinCode,
  normalizeRollNumber,
  normalizeStudentCode,
  sanitizeForFirestore,
  toStudentAuthEmail,
} from '../utils/schoolSecurity';
import {
  BulkStudentRowResult,
  LeaderboardEntryDoc,
  PrincipalAssignmentDoc,
  SchoolCodeLookupDoc,
  SchoolDoc,
  SchoolSecretsDoc,
  SectionDoc,
  StaffMemberDoc,
  StudentFeedbackNoteDoc,
  StudentLoginLookupDoc,
  StudentRosterDoc,
  StudentSummaryUpdate,
  UserRoleDoc,
  WorkspaceModuleKey,
} from '../types/school';

const schoolRef = (schoolId: string = DEFAULT_SCHOOL_ID) => doc(db, 'schools', schoolId);
const secretsRef = (schoolId: string = DEFAULT_SCHOOL_ID) =>
  doc(db, 'schools', schoolId, 'secrets', 'codes');
const joinGateRef = (schoolId: string, code: string) =>
  doc(db, 'schools', schoolId, 'joinGates', code);
const schoolCodeLookupRef = (code: string) => doc(db, 'schoolCodes', code);
const studentLoginLookupRef = (studentCode: string) => doc(db, 'studentLogins', studentCode);
const principalAssignmentRef = (emailKey: string) => doc(db, 'principalAssignments', emailKey);
const sectionRef = (schoolId: string, sectionId: string) =>
  doc(db, 'schools', schoolId, 'sections', sectionId);
const staffRef = (schoolId: string, uid: string) =>
  doc(db, 'schools', schoolId, 'staff', uid);
const studentRef = (schoolId: string, uid: string) =>
  doc(db, 'schools', schoolId, 'students', uid);
const rollLockRef = (schoolId: string, rollKey: string) =>
  doc(db, 'schools', schoolId, 'rollLocks', rollKey);
const studentIdLockRef = (schoolId: string, studentCode: string) =>
  doc(db, 'schools', schoolId, 'studentIdLocks', studentCode);
const leaderboardRef = (schoolId: string, uid: string) =>
  doc(db, 'schools', schoolId, 'leaderboard', uid);
const userRoleRef = (uid: string) => doc(db, 'users', uid);
const workspaceModuleRef = (
  schoolId: string,
  studentUid: string,
  moduleKey: WorkspaceModuleKey
) => doc(db, 'schools', schoolId, 'students', studentUid, 'workspace', moduleKey);
const studentNotesColRef = (schoolId: string, studentUid: string) =>
  collection(db, 'schools', schoolId, 'students', studentUid, 'notes');
const studentNoteRef = (schoolId: string, studentUid: string, noteId: string) =>
  doc(db, 'schools', schoolId, 'students', studentUid, 'notes', noteId);

function buildSchoolCodeMirror(
  code: string,
  type: 'student' | 'teacher',
  school: SchoolDoc,
  active: boolean
): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    code,
    schoolId: school.schoolId,
    schoolName: school.schoolName.trim().slice(0, FIELD_LIMITS.schoolNameMax) || 'Kaushal Setu School',
    contactEmail: school.contactEmail.trim().slice(0, FIELD_LIMITS.emailMax) || SCHOOL_CONTACT.email,
    enrollmentOpen: Boolean(school.enrollmentOpen),
    type,
    active,
    updatedAt: serverTimestamp(),
  };
  if (school.contactPhone && school.contactPhone !== 'Not provided') {
    payload.contactPhone = school.contactPhone.trim().slice(0, 24);
  }
  if (school.city?.trim()) {
    payload.city = school.city.trim().slice(0, FIELD_LIMITS.cityMax);
  }
  if (school.board?.trim()) {
    payload.board = school.board.trim().slice(0, FIELD_LIMITS.boardMax);
  }
  return payload;
}

/**
 * Exact lookup for a School Join Code or Teacher Invite Code.
 * Safe to call before login — returns only public school display info (no PII/roster).
 */
export async function lookupSchoolByCode(rawCode: string): Promise<SchoolCodeLookupDoc | null> {
  const cleanCode = normalizeJoinCode(rawCode);
  if (!isValidJoinCode(cleanCode)) return null;
  try {
    const snap = await getDoc(schoolCodeLookupRef(cleanCode));
    if (!snap.exists()) return null;
    return snap.data() as SchoolCodeLookupDoc;
  } catch {
    return null;
  }
}

/**
 * Exact lookup for a Student Login ID (SCHOOL-NAME-ROLLNO-XX).
 * Safe to call before login — returns only non-PII auth routing fields.
 */
export async function lookupStudentLoginByCode(
  rawCode: string
): Promise<StudentLoginLookupDoc | null> {
  const cleanCode = normalizeStudentCode(rawCode);
  if (!isValidStudentCode(cleanCode)) return null;
  try {
    const snap = await getDoc(studentLoginLookupRef(cleanCode));
    if (!snap.exists()) return null;
    return snap.data() as StudentLoginLookupDoc;
  } catch {
    return null;
  }
}

const mirroredStudentCodesSession = new Set<string>();

async function ensureStudentLoginMirrors(students: StudentRosterDoc[]): Promise<void> {
  const candidates = students.filter(
    (s) =>
      s.studentCode &&
      isValidStudentCode(s.studentCode) &&
      !mirroredStudentCodesSession.has(s.studentCode)
  );
  if (candidates.length === 0) return;
  try {
    const toCreate: StudentRosterDoc[] = [];
    for (const stu of candidates.slice(0, 100)) {
      const code = normalizeStudentCode(stu.studentCode || '');
      mirroredStudentCodesSession.add(code);
      const snap = await getDoc(studentLoginLookupRef(code));
      if (!snap.exists()) {
        toCreate.push(stu);
      }
    }
    if (toCreate.length === 0) return;
    const batch = writeBatch(db);
    const now = serverTimestamp();
    for (const stu of toCreate) {
      const code = normalizeStudentCode(stu.studentCode || '');
      batch.set(studentLoginLookupRef(code), {
        studentCode: code,
        schoolId: stu.schoolId,
        sectionId: stu.sectionId,
        rollNumber: stu.rollNumber,
        active: stu.status === 'active',
        updatedAt: now,
      });
    }
    await batch.commit();
  } catch {
    // Non-fatal mirror sync failure
  }
}

export async function fetchUserRole(uid: string): Promise<UserRoleDoc | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(userRoleRef(uid));
    return snap.exists() ? (snap.data() as UserRoleDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchPrincipalAssignment(
  email: string
): Promise<PrincipalAssignmentDoc | null> {
  const emailKey = emailToAssignmentKey(email);
  if (!emailKey) return null;
  try {
    const snap = await getDoc(principalAssignmentRef(emailKey));
    if (!snap.exists()) return null;
    const data = snap.data() as PrincipalAssignmentDoc;
    return data.active ? data : null;
  } catch {
    return null;
  }
}

export async function fetchSchoolDoc(schoolId: string = DEFAULT_SCHOOL_ID): Promise<SchoolDoc | null> {
  const path = `schools/${schoolId}`;
  try {
    const snap = await getDoc(schoolRef(schoolId));
    return snap.exists() ? (snap.data() as SchoolDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchStaffMember(
  uid: string,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<StaffMemberDoc | null> {
  const path = `schools/${schoolId}/staff/${uid}`;
  try {
    const snap = await getDoc(staffRef(schoolId, uid));
    return snap.exists() ? (snap.data() as StaffMemberDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchStudentRoster(
  uid: string,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<StudentRosterDoc | null> {
  const path = `schools/${schoolId}/students/${uid}`;
  try {
    const snap = await getDoc(studentRef(schoolId, uid));
    return snap.exists() ? (snap.data() as StudentRosterDoc) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchActiveSections(
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<SectionDoc[]> {
  const path = `schools/${schoolId}/sections`;
  try {
    const q = query(
      collection(db, path),
      where('schoolId', '==', schoolId),
      where('active', '==', true),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as SectionDoc).sort((a, b) => a.label.localeCompare(b.label));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

async function ensureSchoolCodeMirrors(school: SchoolDoc, secrets: SchoolSecretsDoc): Promise<void> {
  try {
    const [stuSnap, teachSnap] = await Promise.all([
      getDoc(schoolCodeLookupRef(secrets.studentJoinCode)),
      getDoc(schoolCodeLookupRef(secrets.teacherInviteCode)),
    ]);
    const batch = writeBatch(db);
    let dirty = false;
    if (!stuSnap.exists()) {
      batch.set(
        schoolCodeLookupRef(secrets.studentJoinCode),
        buildSchoolCodeMirror(secrets.studentJoinCode, 'student', school, true)
      );
      dirty = true;
    }
    if (!teachSnap.exists()) {
      batch.set(
        schoolCodeLookupRef(secrets.teacherInviteCode),
        buildSchoolCodeMirror(secrets.teacherInviteCode, 'teacher', school, true)
      );
      dirty = true;
    }
    if (dirty) {
      await batch.commit();
    }
  } catch {
    // Non-fatal mirror sync failure
  }
}

/**
 * Bootstraps the default primary school ('main-school'), default Class 8A–12A sections,
 * active student/teacher join codes, public lookup mirrors, and Platform Admin role docs.
 */
/**
 * Ensures the authorized Platform Admin has a minimal /users/{uid} role pointer
 * without recreating deleted test schools or setting principalEmail.
 */
export async function ensureAdminUserRoleInitialized(params: {
  uid: string;
  fullName?: string;
}): Promise<UserRoleDoc> {
  const { uid, fullName = 'Platform Admin' } = params;
  const ref = userRoleRef(uid);
  const existing = await getDoc(ref);
  if (existing.exists()) {
    const data = existing.data() as UserRoleDoc;
    if (data.role === 'admin' && data.status === 'active') {
      return data;
    }
  }
  const now = serverTimestamp();
  const payload = {
    uid,
    role: 'admin' as const,
    schoolId: DEFAULT_SCHOOL_ID,
    status: 'active' as const,
    displayLabel: fullName.trim().slice(0, 60) || 'Admin',
    createdAt: existing.exists() ? (existing.data() as Record<string, unknown>).createdAt || now : now,
    updatedAt: now,
  };
  await setDoc(ref, payload);
  return {
    uid,
    role: 'admin',
    schoolId: DEFAULT_SCHOOL_ID,
    status: 'active',
    displayLabel: payload.displayLabel,
  };
}

export async function ensureAdminAndDefaultSchoolInitialized(params: {
  uid: string;
  email: string;
  fullName?: string;
  schoolName?: string;
}): Promise<{ school: SchoolDoc; secrets: SchoolSecretsDoc }> {
  const {
    uid,
    email,
    fullName = 'Platform Admin',
    schoolName = 'Kaushal Setu School',
  } = params;

  const existingSchoolSnap = await getDoc(schoolRef(DEFAULT_SCHOOL_ID));
  const existingSecretsSnap = await getDoc(secretsRef(DEFAULT_SCHOOL_ID));
  const existingUserSnap = await getDoc(userRoleRef(uid));
  const existingStaffSnap = await getDoc(staffRef(DEFAULT_SCHOOL_ID, uid));

  const batch = writeBatch(db);
  const now = serverTimestamp();
  let hasWrites = false;

  let schoolData: SchoolDoc;
  if (!existingSchoolSnap.exists()) {
    schoolData = {
      schoolId: DEFAULT_SCHOOL_ID,
      schoolName: schoolName.trim().slice(0, FIELD_LIMITS.schoolNameMax) || 'Kaushal Setu School',
      contactEmail: SCHOOL_CONTACT.email,
      contactPhone: 'Not provided',
      principalEmail: email.trim().toLowerCase(),
      enrollmentOpen: true,
      leaderboardEnabled: true,
      ownerUid: uid,
    };
    batch.set(schoolRef(DEFAULT_SCHOOL_ID), { ...schoolData, updatedAt: now });
    hasWrites = true;
  } else {
    schoolData = existingSchoolSnap.data() as SchoolDoc;
  }

  let secretsData: SchoolSecretsDoc;
  if (!existingSecretsSnap.exists()) {
    const studentJoinCode = generateSchoolCode('KS', 6);
    const teacherInviteCode = generateSchoolCode('TC', 6);
    secretsData = { studentJoinCode, teacherInviteCode };
    batch.set(secretsRef(DEFAULT_SCHOOL_ID), { ...secretsData, updatedAt: now });
    batch.set(joinGateRef(DEFAULT_SCHOOL_ID, studentJoinCode), {
      code: studentJoinCode,
      schoolId: DEFAULT_SCHOOL_ID,
      type: 'student',
      active: true,
      updatedAt: now,
    });
    batch.set(joinGateRef(DEFAULT_SCHOOL_ID, teacherInviteCode), {
      code: teacherInviteCode,
      schoolId: DEFAULT_SCHOOL_ID,
      type: 'teacher',
      active: true,
      updatedAt: now,
    });
    batch.set(
      schoolCodeLookupRef(studentJoinCode),
      buildSchoolCodeMirror(studentJoinCode, 'student', schoolData, true)
    );
    batch.set(
      schoolCodeLookupRef(teacherInviteCode),
      buildSchoolCodeMirror(teacherInviteCode, 'teacher', schoolData, true)
    );
    hasWrites = true;
  } else {
    secretsData = existingSecretsSnap.data() as SchoolSecretsDoc;
  }

  if (!existingUserSnap.exists()) {
    batch.set(userRoleRef(uid), {
      uid,
      role: 'admin',
      schoolId: DEFAULT_SCHOOL_ID,
      status: 'active',
      displayLabel: fullName.trim().slice(0, 60) || 'Admin',
      createdAt: now,
      updatedAt: now,
    });
    hasWrites = true;
  }

  if (!existingStaffSnap.exists()) {
    batch.set(staffRef(DEFAULT_SCHOOL_ID, uid), {
      uid,
      schoolId: DEFAULT_SCHOOL_ID,
      role: 'admin',
      fullName: fullName.trim().slice(0, FIELD_LIMITS.fullNameMax) || 'Platform Admin',
      email: email.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax),
      status: 'active',
      assignedSectionIds: [],
      createdAt: now,
      updatedAt: now,
    });
    hasWrites = true;
  }

  if (!existingSchoolSnap.exists()) {
    for (const sec of DEFAULT_SECTIONS) {
      batch.set(sectionRef(DEFAULT_SCHOOL_ID, sec.sectionId), {
        sectionId: sec.sectionId,
        schoolId: DEFAULT_SCHOOL_ID,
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

  if (hasWrites) {
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `schools/${DEFAULT_SCHOOL_ID}`);
    }
  } else {
    await ensureSchoolCodeMirrors(schoolData, secretsData);
  }

  return { school: schoolData, secrets: secretsData };
}

/**
 * Allows a newly verified School Principal (assigned by Platform Admin) to claim
 * ONLY their single assigned school.
 */
export async function ensureAssignedPrincipalInitialized(params: {
  uid: string;
  email: string;
  schoolId: string;
  fullName?: string;
}): Promise<void> {
  const { uid, email, schoolId, fullName = 'School Principal' } = params;
  const [existingUserSnap, existingStaffSnap] = await Promise.all([
    getDoc(userRoleRef(uid)),
    getDoc(staffRef(schoolId, uid)),
  ]);

  const batch = writeBatch(db);
  const now = serverTimestamp();
  let hasWrites = false;

  if (!existingUserSnap.exists()) {
    batch.set(userRoleRef(uid), {
      uid,
      role: 'principal',
      schoolId,
      status: 'active',
      displayLabel: fullName.trim().slice(0, 60) || 'Principal',
      createdAt: now,
      updatedAt: now,
    });
    hasWrites = true;
  }

  if (!existingStaffSnap.exists()) {
    batch.set(staffRef(schoolId, uid), {
      uid,
      schoolId,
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

  if (hasWrites) {
    await batch.commit();
  }
}

export async function signInStudentWithStudentId(params: {
  studentCode: string;
  pin: string;
}): Promise<void> {
  const cleanCode = normalizeStudentCode(params.studentCode);
  if (!isValidStudentCode(cleanCode)) {
    throw new Error('Please enter your valid Student ID (e.g., KSS-AARAV-14-KM).');
  }
  if (!isValidPin(params.pin)) {
    throw new Error('Your PIN must be exactly 6 digits.');
  }

  const lookup = await lookupStudentLoginByCode(cleanCode);
  if (!lookup) {
    throw new Error(
      'Incorrect Student ID or 6-digit PIN. Please double-check your ID or ask your teacher.'
    );
  }
  if (!lookup.active) {
    throw new Error('This student account is currently disabled. Please contact your school principal.');
  }

  const syntheticEmail = toStudentAuthEmail(lookup.sectionId, lookup.rollNumber, lookup.schoolId);
  await signInWithEmailAndPassword(auth, syntheticEmail, params.pin.trim());
}

export async function signInStudentWithRollAndPin(params: {
  schoolCode?: string;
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

  let schoolId = DEFAULT_SCHOOL_ID;
  if (params.schoolCode && params.schoolCode.trim()) {
    const lookedUp = await lookupSchoolByCode(params.schoolCode);
    if (!lookedUp || !lookedUp.active || lookedUp.type !== 'student') {
      throw new Error('Invalid or inactive School Join Code. Please double-check with your teacher.');
    }
    schoolId = lookedUp.schoolId;
  }

  const sectionId = computeSectionId(params.grade, cleanSection);
  const syntheticEmail = toStudentAuthEmail(sectionId, cleanRoll, schoolId);
  await signInWithEmailAndPassword(auth, syntheticEmail, params.pin.trim());
}

async function allocateUniqueStudentCode(params: {
  schoolId: string;
  schoolName: string;
  firstName: string;
  rollNumber: string;
}): Promise<string> {
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = generateStudentCode({
      schoolName: params.schoolName,
      firstName: params.firstName,
      rollNumber: params.rollNumber,
      suffixLen: attempt < 6 ? 2 : 3,
    });
    try {
      const lookupSnap = await getDoc(studentLoginLookupRef(candidate));
      if (!lookupSnap.exists()) return candidate;
    } catch {
      // Proceed if lookup check is transiently unavailable
      return candidate;
    }
  }
  return generateStudentCode({
    schoolName: params.schoolName,
    firstName: params.firstName,
    rollNumber: params.rollNumber,
    suffixLen: 4,
  });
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
}): Promise<{ roster: StudentRosterDoc; schoolName: string; studentCode: string }> {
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

  // 1. Validate School Code BEFORE creating any Firebase Auth user (blocks wrong-school signups!)
  const codeLookup = await lookupSchoolByCode(cleanCode);
  if (!codeLookup || !codeLookup.active || codeLookup.type !== 'student') {
    throw new Error('That School Join Code is invalid or currently paused. Ask your teacher for the active code.');
  }
  if (!codeLookup.enrollmentOpen) {
    throw new Error(`Student enrollment for ${codeLookup.schoolName} is currently paused by the principal.`);
  }

  const schoolId = codeLookup.schoolId;
  const sectionId = computeSectionId(params.grade, cleanSection);
  const syntheticEmail = toStudentAuthEmail(sectionId, cleanRoll, schoolId);
  const studentCode = await allocateUniqueStudentCode({
    schoolId,
    schoolName: codeLookup.schoolName,
    firstName: cleanFirst,
    rollNumber: cleanRoll,
  });

  // Create Auth account (automatically blocks duplicate class+section+roll registrations!)
  const cred = await createUserWithEmailAndPassword(auth, syntheticEmail, cleanPin);
  const uid = cred.user.uid;

  try {
    // 2. Verify active joinGate & enrollment in authoritative school doc
    const [gateSnap, schSnap, secSnap] = await Promise.all([
      getDoc(joinGateRef(schoolId, cleanCode)),
      getDoc(schoolRef(schoolId)),
      getDoc(sectionRef(schoolId, sectionId)),
    ]);

    if (!gateSnap.exists() || !gateSnap.data()?.active || gateSnap.data()?.type !== 'student') {
      throw new Error('That School Join Code is invalid or currently paused. Ask your teacher for the active code.');
    }
    if (!schSnap.exists() || !schSnap.data()?.enrollmentOpen) {
      throw new Error('Student enrollment is currently paused by the school principal.');
    }
    if (!secSnap.exists() || !secSnap.data()?.active) {
      throw new Error(
        `Section "${params.grade} ${cleanSection}" is not set up in ${codeLookup.schoolName} yet. Ask your teacher which section to choose.`
      );
    }

    const secData = secSnap.data() as SectionDoc;
    const displayLabel = formatPrivacyLabel(cleanFirst, cleanLastInitial);
    const rollKey = computeRollLockKey(sectionId, cleanRoll);
    const todayIso = new Date().toISOString().slice(0, 10);
    const now = serverTimestamp();

    const rosterDoc: StudentRosterDoc = {
      uid,
      schoolId,
      studentCode,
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
      schoolId,
      status: 'active',
      displayLabel,
      createdAt: now,
      updatedAt: now,
    });
    batch.set(rollLockRef(schoolId, rollKey), {
      rollKey,
      schoolId,
      studentUid: uid,
      sectionId,
      rollNumber: cleanRoll,
      createdAt: now,
    });
    batch.set(studentIdLockRef(schoolId, studentCode), {
      studentCode,
      schoolId,
      studentUid: uid,
      createdAt: now,
    });
    batch.set(studentLoginLookupRef(studentCode), {
      studentCode,
      schoolId,
      sectionId,
      rollNumber: cleanRoll,
      active: true,
      updatedAt: now,
    });
    batch.set(studentRef(schoolId, uid), {
      ...rosterDoc,
      createdAt: now,
      updatedAt: now,
    });
    batch.set(leaderboardRef(schoolId, uid), {
      uid,
      schoolId,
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
    return {
      roster: rosterDoc,
      schoolName: (schSnap.data() as SchoolDoc).schoolName || codeLookup.schoolName,
      studentCode,
    };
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
}): Promise<{ isAdmin: boolean; isPrincipal: boolean; status: 'active' | 'pending'; needsEmailVerification: boolean }> {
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

  let resolvedSchoolId = DEFAULT_SCHOOL_ID;
  let hasValidInvite = false;

  if (cleanInvite) {
    if (!isValidJoinCode(cleanInvite)) {
      throw new Error('The Teacher Invite Code must be 6–12 letters/numbers.');
    }
    const lookedUp = await lookupSchoolByCode(cleanInvite);
    if (!lookedUp || !lookedUp.active || lookedUp.type !== 'teacher') {
      throw new Error('That Teacher Invite Code is invalid or paused. Leave it blank if you are a Principal.');
    }
    resolvedSchoolId = lookedUp.schoolId;
    hasValidInvite = true;
  }

  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, params.password);
  const uid = cred.user.uid;

  try {
    await sendEmailVerification(cred.user);
  } catch {
    // Non-fatal; staff can resend from the verification screen
  }

  // Admin and assigned School Principal accounts finish role initialization after email verification via server check

  // Assigned School Principal claims their school ONLY after verifying their email
  if (!hasValidInvite) {
    return {
      isAdmin: false,
      isPrincipal: false,
      status: 'pending',
      needsEmailVerification: !cred.user.emailVerified,
    };
  }

  try {
    const teacherStatus: 'active' = 'active';
    const now = serverTimestamp();
    const staffPayload: Record<string, unknown> = {
      uid,
      schoolId: resolvedSchoolId,
      role: 'teacher',
      fullName: cleanName,
      email: cleanEmail,
      status: teacherStatus,
      assignedSectionIds: [],
      inviteCodeUsed: cleanInvite,
      createdAt: now,
      updatedAt: now,
    };

    const batch = writeBatch(db);
    batch.set(userRoleRef(uid), {
      uid,
      role: 'teacher',
      schoolId: resolvedSchoolId,
      status: teacherStatus,
      displayLabel: cleanName.slice(0, 60),
      createdAt: now,
      updatedAt: now,
    });
    batch.set(staffRef(resolvedSchoolId, uid), staffPayload);
    await batch.commit();

    return {
      isAdmin: false,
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
// Platform Admin Actions (Multi-School Management)
// -----------------------------------------------------------------------------
export async function fetchAllSchoolsForAdmin(): Promise<SchoolDoc[]> {
  try {
    const snap = await getDocs(query(collection(db, 'schools'), limit(100)));
    return snap.docs
      .map((d) => d.data() as SchoolDoc)
      .sort((a, b) => a.schoolName.localeCompare(b.schoolName));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'schools');
  }
}

/**
 * Authoritatively checks whether the current signed-in user passes `isPlatformAdmin()`
 * directly on Google Cloud Firestore (`/schools` list is locked exclusively to the
 * verified Platform Admin email in firestore.rules). Never exposes the email in client JS.
 */
export async function verifyPlatformAdminViaFirestore(): Promise<boolean> {
  try {
    await getDocs(query(collection(db, 'schools'), limit(1)));
    return true;
  } catch {
    return false;
  }
}

export async function createSchoolAsAdmin(params: {
  ownerUid: string;
  schoolName: string;
  contactEmail: string;
  contactPhone: string;
  city?: string;
  board?: string;
  principalEmail?: string;
}): Promise<{ school: SchoolDoc; secrets: SchoolSecretsDoc }> {
  const cleanName = params.schoolName.trim().slice(0, FIELD_LIMITS.schoolNameMax);
  const cleanEmail = params.contactEmail.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax);
  const cleanPhone = params.contactPhone.trim().slice(0, 24) || 'Not provided';
  const cleanCity = params.city?.trim().slice(0, FIELD_LIMITS.cityMax) || '';
  const cleanBoard = params.board?.trim().slice(0, FIELD_LIMITS.boardMax) || '';
  const cleanPrincipalEmail = params.principalEmail?.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax) || '';

  if (cleanName.length < FIELD_LIMITS.schoolNameMin) {
    throw new Error('Please enter a valid school name.');
  }
  if (!cleanEmail.includes('@')) {
    throw new Error('Please enter a valid contact email for the school.');
  }

  const schoolId = computeSchoolId(cleanName);
  const studentJoinCode = generateSchoolCode('KS', 6);
  const teacherInviteCode = generateSchoolCode('TC', 6);
  const now = serverTimestamp();

  const schoolDoc: SchoolDoc = {
    schoolId,
    schoolName: cleanName,
    contactEmail: cleanEmail,
    contactPhone: cleanPhone.length >= 7 ? cleanPhone : 'Not provided',
    ...(cleanCity ? { city: cleanCity } : {}),
    ...(cleanBoard ? { board: cleanBoard } : {}),
    ...(cleanPrincipalEmail ? { principalEmail: cleanPrincipalEmail } : {}),
    enrollmentOpen: true,
    leaderboardEnabled: true,
    ownerUid: params.ownerUid,
  };

  const secretsDoc: SchoolSecretsDoc = {
    studentJoinCode,
    teacherInviteCode,
  };

  const batch = writeBatch(db);
  batch.set(schoolRef(schoolId), { ...schoolDoc, updatedAt: now });
  batch.set(secretsRef(schoolId), { ...secretsDoc, updatedAt: now });
  batch.set(joinGateRef(schoolId, studentJoinCode), {
    code: studentJoinCode,
    schoolId,
    type: 'student',
    active: true,
    updatedAt: now,
  });
  batch.set(joinGateRef(schoolId, teacherInviteCode), {
    code: teacherInviteCode,
    schoolId,
    type: 'teacher',
    active: true,
    updatedAt: now,
  });
  batch.set(
    schoolCodeLookupRef(studentJoinCode),
    buildSchoolCodeMirror(studentJoinCode, 'student', schoolDoc, true)
  );
  batch.set(
    schoolCodeLookupRef(teacherInviteCode),
    buildSchoolCodeMirror(teacherInviteCode, 'teacher', schoolDoc, true)
  );

  for (const sec of DEFAULT_SECTIONS) {
    batch.set(sectionRef(schoolId, sec.sectionId), {
      sectionId: sec.sectionId,
      schoolId,
      grade: sec.grade,
      sectionName: sec.sectionName,
      label: sec.label,
      active: true,
      teacherUids: [],
      createdAt: now,
      updatedAt: now,
    });
  }

  if (cleanPrincipalEmail && cleanPrincipalEmail.includes('@')) {
    const emailKey = emailToAssignmentKey(cleanPrincipalEmail);
    batch.set(principalAssignmentRef(emailKey), {
      emailKey,
      email: cleanPrincipalEmail,
      schoolId,
      schoolName: cleanName,
      active: true,
      updatedAt: now,
    });
  }

  try {
    await batch.commit();
    return { school: schoolDoc, secrets: secretsDoc };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `schools/${schoolId}`);
  }
}

export async function assignSchoolPrincipalEmail(params: {
  school: SchoolDoc;
  principalEmail: string;
}): Promise<void> {
  const cleanEmail = params.principalEmail.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax);
  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Please enter a valid Principal email address.');
  }
  const emailKey = emailToAssignmentKey(cleanEmail);
  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(schoolRef(params.school.schoolId), {
    principalEmail: cleanEmail,
    updatedAt: now,
  });
  batch.set(principalAssignmentRef(emailKey), {
    emailKey,
    email: cleanEmail,
    schoolId: params.school.schoolId,
    schoolName: params.school.schoolName,
    active: true,
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${params.school.schoolId}`);
  }
}

export interface PrincipalProvisionResult {
  status: 'created' | 'already-exists' | 'assigned-email-only';
  email: string;
  uid?: string;
  verificationSent?: boolean;
}

/**
 * Allows the Platform Admin to assign a School Principal and optionally create
 * their initial Email + Password login immediately without signing out the Admin.
 */
export async function provisionOrAssignPrincipalWithPassword(params: {
  school: SchoolDoc;
  principalEmail: string;
  fullName?: string;
  password?: string;
  currentAdminEmail?: string | null;
}): Promise<PrincipalProvisionResult> {
  const cleanEmail = params.principalEmail.trim().toLowerCase().slice(0, FIELD_LIMITS.emailMax);
  const cleanName = (params.fullName || 'School Principal').trim().slice(0, FIELD_LIMITS.fullNameMax) || 'School Principal';
  const password = params.password || '';

  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Please enter a valid Principal email address.');
  }
  if (params.currentAdminEmail && cleanEmail === params.currentAdminEmail.trim().toLowerCase()) {
    throw new Error('The Platform Admin email cannot be assigned as a School Principal login.');
  }

  if (!password) {
    await assignSchoolPrincipalEmail({ school: params.school, principalEmail: cleanEmail });
    return { status: 'assigned-email-only', email: cleanEmail };
  }

  if (password.length < 6) {
    throw new Error('Principal password must be at least 6 characters.');
  }

  const secondaryAuth = getSecondaryAuth();
  try {
    const cred = await createUserWithEmailAndPassword(secondaryAuth, cleanEmail, password);
    const uid = cred.user.uid;
    await updateProfile(cred.user, { displayName: cleanName }).catch(() => {});
    await sendEmailVerification(cred.user).catch(() => {});

    const emailKey = emailToAssignmentKey(cleanEmail);
    const batch = writeBatch(db);
    const now = serverTimestamp();

    batch.update(schoolRef(params.school.schoolId), {
      principalEmail: cleanEmail,
      updatedAt: now,
    });
    batch.set(principalAssignmentRef(emailKey), {
      emailKey,
      email: cleanEmail,
      schoolId: params.school.schoolId,
      schoolName: params.school.schoolName,
      active: true,
      updatedAt: now,
    });
    batch.set(userRoleRef(uid), {
      uid,
      role: 'principal',
      schoolId: params.school.schoolId,
      status: 'active',
      displayLabel: cleanName.slice(0, 60) || 'Principal',
      createdAt: now,
      updatedAt: now,
    });
    batch.set(staffRef(params.school.schoolId, uid), {
      uid,
      schoolId: params.school.schoolId,
      role: 'principal',
      fullName: cleanName,
      email: cleanEmail,
      status: 'active',
      assignedSectionIds: [],
      createdAt: now,
      updatedAt: now,
    });

    try {
      await batch.commit();
    } catch (dbErr) {
      await deleteUser(cred.user).catch(() => {});
      throw dbErr;
    }

    return {
      status: 'created',
      email: cleanEmail,
      uid,
      verificationSent: true,
    };
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err && 'code' in err ? String((err as { code?: unknown }).code) : '';
    if (code === 'auth/email-already-in-use') {
      await assignSchoolPrincipalEmail({ school: params.school, principalEmail: cleanEmail });
      return { status: 'already-exists', email: cleanEmail };
    }
    throw err;
  } finally {
    await signOut(secondaryAuth).catch(() => {});
  }
}

/**
 * Allows the Platform Admin to change an existing Principal's password directly
 * using secondary Firebase Auth so the Admin stays logged in.
 */
export async function changeSchoolPrincipalPassword(params: {
  email: string;
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  const cleanEmail = params.email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Please enter a valid Principal email address.');
  }
  if (!params.currentPassword || params.currentPassword.length < 6) {
    throw new Error('Please enter the Principal’s current password.');
  }
  if (!params.newPassword || params.newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters.');
  }
  if (params.currentPassword === params.newPassword) {
    throw new Error('New password must be different from the current password.');
  }

  const secondaryAuth = getSecondaryAuth();
  try {
    const cred = await signInWithEmailAndPassword(secondaryAuth, cleanEmail, params.currentPassword);
    await updatePassword(cred.user, params.newPassword);
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err && 'code' in err ? String((err as { code?: unknown }).code) : '';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      throw new Error(
        'Current password did not match that email. Double-check it or use "Send Reset Link" instead.'
      );
    }
    if (code === 'auth/weak-password') {
      throw new Error('New password is too weak. Please choose at least 6 characters.');
    }
    if (code === 'auth/too-many-requests') {
      throw new Error('Too many password attempts. Please wait a minute or send a reset link.');
    }
    throw err;
  } finally {
    await signOut(secondaryAuth).catch(() => {});
  }
}

/**
 * Unassigns and deletes a school's Principal assignment and Principal staff/user
 * Firestore records (preserving Admin accounts and school students/teachers).
 */
export async function removeSchoolPrincipalAccess(params: {
  school: SchoolDoc;
  currentAdminUid: string;
}): Promise<number> {
  const { school, currentAdminUid } = params;
  const refsToDelete: DocumentReference[] = [];

  if (school.principalEmail) {
    const key = emailToAssignmentKey(school.principalEmail);
    if (key) {
      const snap = await getDoc(principalAssignmentRef(key));
      if (snap.exists()) refsToDelete.push(snap.ref);
    }
  }

  const paSnap = await getDocs(
    query(collection(db, 'principalAssignments'), where('schoolId', '==', school.schoolId), limit(50))
  );
  paSnap.docs.forEach((d) => {
    if (!refsToDelete.some((existing) => existing.path === d.ref.path)) {
      refsToDelete.push(d.ref);
    }
  });

  const staffSnap = await getDocs(
    query(collection(db, 'schools', school.schoolId, 'staff'), where('schoolId', '==', school.schoolId), limit(100))
  );
  for (const sDoc of staffSnap.docs) {
    const data = sDoc.data() as StaffMemberDoc;
    if (data.role !== 'principal' || sDoc.id === currentAdminUid) continue;
    refsToDelete.push(sDoc.ref);
    const uSnap = await getDoc(userRoleRef(sDoc.id));
    if (uSnap.exists() && (uSnap.data() as UserRoleDoc).role !== 'admin') {
      refsToDelete.push(uSnap.ref);
    }
  }

  const deleted = await commitDeletesInChunks(refsToDelete);
  await updateDoc(schoolRef(school.schoolId), {
    principalEmail: deleteField(),
    updatedAt: serverTimestamp(),
  });
  return deleted;
}

// -----------------------------------------------------------------------------
// Principal Actions (Scoped strictly to ONE schoolId)
// -----------------------------------------------------------------------------
export async function fetchSchoolDashboardData(schoolId: string = DEFAULT_SCHOOL_ID): Promise<{
  school: SchoolDoc | null;
  secrets: SchoolSecretsDoc | null;
  sections: SectionDoc[];
  staff: StaffMemberDoc[];
  students: StudentRosterDoc[];
}> {
  try {
    const [schSnap, secSnap, sectionsSnap, staffSnap, studentsSnap] = await Promise.all([
      getDoc(schoolRef(schoolId)),
      getDoc(secretsRef(schoolId)),
      getDocs(
        query(collection(db, 'schools', schoolId, 'sections'), where('schoolId', '==', schoolId), limit(100))
      ),
      getDocs(
        query(collection(db, 'schools', schoolId, 'staff'), where('schoolId', '==', schoolId), limit(100))
      ),
      getDocs(
        query(collection(db, 'schools', schoolId, 'students'), where('schoolId', '==', schoolId), limit(500))
      ),
    ]);

    const school = schSnap.exists() ? (schSnap.data() as SchoolDoc) : null;
    const secrets = secSnap.exists() ? (secSnap.data() as SchoolSecretsDoc) : null;

    const students = studentsSnap.docs
      .map((d) => d.data() as StudentRosterDoc)
      .sort((a, b) => b.totalXp - a.totalXp);

    if (school && secrets) {
      void ensureSchoolCodeMirrors(school, secrets);
    }
    void ensureStudentLoginMirrors(students);

    return {
      school,
      secrets,
      sections: sectionsSnap.docs
        .map((d) => d.data() as SectionDoc)
        .sort((a, b) => a.label.localeCompare(b.label)),
      staff: staffSnap.docs
        .map((d) => d.data() as StaffMemberDoc)
        .sort((a, b) => a.fullName.localeCompare(b.fullName)),
      students,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `schools/${schoolId}`);
  }
}

export async function updateSchoolSettings(
  updates: {
    schoolName: string;
    enrollmentOpen: boolean;
    leaderboardEnabled?: boolean;
    contactPhone?: string;
    city?: string;
    board?: string;
    secrets?: SchoolSecretsDoc | null;
  },
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<void> {
  const path = `schools/${schoolId}`;
  const cleanName = updates.schoolName.trim().slice(0, FIELD_LIMITS.schoolNameMax) || 'Kaushal Setu School';
  const payload: Record<string, unknown> = {
    schoolName: cleanName,
    contactEmail: SCHOOL_CONTACT.email,
    enrollmentOpen: Boolean(updates.enrollmentOpen),
    updatedAt: serverTimestamp(),
  };
  if (typeof updates.contactPhone === 'string') {
    const cleanPhone = updates.contactPhone.trim().slice(0, 24);
    if (cleanPhone.length >= 7) payload.contactPhone = cleanPhone;
  }
  if (typeof updates.city === 'string') {
    payload.city = updates.city.trim().slice(0, FIELD_LIMITS.cityMax);
  }
  if (typeof updates.board === 'string') {
    payload.board = updates.board.trim().slice(0, FIELD_LIMITS.boardMax);
  }
  if (typeof updates.leaderboardEnabled === 'boolean') {
    payload.leaderboardEnabled = updates.leaderboardEnabled;
  }

  try {
    await updateDoc(schoolRef(schoolId), payload);
    if (updates.secrets) {
      const updatedSnap = await getDoc(schoolRef(schoolId));
      if (updatedSnap.exists()) {
        const latestSchool = updatedSnap.data() as SchoolDoc;
        const batch = writeBatch(db);
        batch.set(
          schoolCodeLookupRef(updates.secrets.studentJoinCode),
          buildSchoolCodeMirror(updates.secrets.studentJoinCode, 'student', latestSchool, true)
        );
        batch.set(
          schoolCodeLookupRef(updates.secrets.teacherInviteCode),
          buildSchoolCodeMirror(updates.secrets.teacherInviteCode, 'teacher', latestSchool, true)
        );
        await batch.commit();
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function rotateSchoolCode(params: {
  schoolId?: string;
  school: SchoolDoc;
  type: 'student' | 'teacher';
  currentSecrets: SchoolSecretsDoc;
}): Promise<SchoolSecretsDoc> {
  const schoolId = params.schoolId || params.school.schoolId || DEFAULT_SCHOOL_ID;
  const { type, currentSecrets, school } = params;
  const oldCode = type === 'student' ? currentSecrets.studentJoinCode : currentSecrets.teacherInviteCode;
  const newCode = generateSchoolCode(type === 'student' ? 'KS' : 'TC', 6);
  const now = serverTimestamp();

  const updatedSecrets: SchoolSecretsDoc = {
    studentJoinCode: type === 'student' ? newCode : currentSecrets.studentJoinCode,
    teacherInviteCode: type === 'teacher' ? newCode : currentSecrets.teacherInviteCode,
  };

  const batch = writeBatch(db);
  batch.set(joinGateRef(schoolId, newCode), {
    code: newCode,
    schoolId,
    type,
    active: true,
    updatedAt: now,
  });
  batch.set(
    schoolCodeLookupRef(newCode),
    buildSchoolCodeMirror(newCode, type, school, true)
  );
  if (oldCode && oldCode !== newCode) {
    batch.update(joinGateRef(schoolId, oldCode), { active: false, updatedAt: now });
    batch.set(
      schoolCodeLookupRef(oldCode),
      buildSchoolCodeMirror(oldCode, type, school, false)
    );
  }
  batch.update(secretsRef(schoolId), { ...updatedSecrets, updatedAt: now });

  try {
    await batch.commit();
    return updatedSecrets;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `schools/${schoolId}/secrets/codes`);
  }
}

export async function createSchoolSection(
  params: {
    grade: ValidGrade;
    sectionName: string;
  },
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<SectionDoc> {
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
    schoolId,
    grade: params.grade,
    sectionName: cleanSection,
    label,
    active: true,
    teacherUids: [],
  };

  try {
    await setDoc(sectionRef(schoolId, sectionId), { ...payload, createdAt: now, updatedAt: now });
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `schools/${schoolId}/sections/${sectionId}`);
  }
}

export async function toggleSectionActive(
  sectionId: string,
  active: boolean,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<void> {
  try {
    await updateDoc(sectionRef(schoolId, sectionId), { active, updatedAt: serverTimestamp() });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${schoolId}/sections/${sectionId}`);
  }
}

export async function updateTeacherStatusAndSections(
  params: {
    teacherUid: string;
    status: 'active' | 'pending' | 'disabled';
    assignedSectionIds: string[];
  },
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<void> {
  const boundedSections = params.assignedSectionIds.slice(0, 20);
  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(staffRef(schoolId, params.teacherUid), {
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
    handleFirestoreError(error, OperationType.UPDATE, `schools/${schoolId}/staff/${params.teacherUid}`);
  }
}

export async function updateStudentAccountStatus(
  studentUid: string,
  status: 'active' | 'disabled',
  schoolId: string = DEFAULT_SCHOOL_ID,
  studentCode?: string
): Promise<void> {
  const batch = writeBatch(db);
  const now = serverTimestamp();
  batch.update(studentRef(schoolId, studentUid), { status, updatedAt: now });
  batch.update(userRoleRef(studentUid), { status, updatedAt: now });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${schoolId}/students/${studentUid}`);
  }

  if (studentCode && isValidStudentCode(studentCode)) {
    const cleanCode = normalizeStudentCode(studentCode);
    try {
      const lookupSnap = await getDoc(studentLoginLookupRef(cleanCode));
      if (lookupSnap.exists()) {
        await updateDoc(studentLoginLookupRef(cleanCode), {
          active: status === 'active',
          updatedAt: serverTimestamp(),
        });
      }
    } catch {
      // Non-fatal if legacy student lacks a lookup mirror
    }
  }
}

// -----------------------------------------------------------------------------
// Principal: Bulk Student Registration (Secondary Auth keeps Principal signed in)
// -----------------------------------------------------------------------------
export async function bulkRegisterStudents(params: {
  schoolId: string;
  schoolName: string;
  joinCode: string;
  rows: ParsedBulkStudentRow[];
  existingSections: SectionDoc[];
  onProgress?: (completed: number, total: number) => void;
}): Promise<BulkStudentRowResult[]> {
  const { schoolId, schoolName, joinCode, rows, existingSections, onProgress } = params;
  const activeSecMap = new Map<string, SectionDoc>();
  existingSections.filter((s) => s.active).forEach((s) => activeSecMap.set(s.sectionId, s));

  const secondaryAuth = getSecondaryAuth();
  const results: BulkStudentRowResult[] = [];
  const todayIso = new Date().toISOString().slice(0, 10);

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const sectionId = computeSectionId(row.grade, row.sectionName);
    const fallbackLabel = `${row.grade}${row.sectionName.length === 1 ? row.sectionName : ` ${row.sectionName}`}`;

    if (row.error) {
      results.push({
        rowIndex: row.rowIndex,
        rollNumber: row.rollNumber,
        firstName: row.firstName,
        lastInitial: row.lastInitial,
        grade: row.grade,
        sectionName: row.sectionName,
        classLabel: fallbackLabel,
        status: 'skipped',
        message: row.error,
      });
      onProgress?.(i + 1, rows.length);
      continue;
    }

    const secData = activeSecMap.get(sectionId);
    if (!secData) {
      results.push({
        rowIndex: row.rowIndex,
        rollNumber: row.rollNumber,
        firstName: row.firstName,
        lastInitial: row.lastInitial,
        grade: row.grade,
        sectionName: row.sectionName,
        classLabel: fallbackLabel,
        status: 'skipped',
        message: `Section ${fallbackLabel} is not created or active yet`,
      });
      onProgress?.(i + 1, rows.length);
      continue;
    }

    const rollKey = computeRollLockKey(sectionId, row.rollNumber);
    try {
      const existingLock = await getDoc(rollLockRef(schoolId, rollKey));
      if (existingLock.exists()) {
        results.push({
          rowIndex: row.rowIndex,
          rollNumber: row.rollNumber,
          firstName: row.firstName,
          lastInitial: row.lastInitial,
          grade: row.grade,
          sectionName: row.sectionName,
          classLabel: secData.label,
          status: 'skipped',
          message: 'Already registered (duplicate Roll No in this class)',
        });
        onProgress?.(i + 1, rows.length);
        continue;
      }

      const initialPin = row.pin && isValidPin(row.pin) ? row.pin : generateStudentPin();
      const syntheticEmail = toStudentAuthEmail(sectionId, row.rollNumber, schoolId);
      const studentCode = await allocateUniqueStudentCode({
        schoolId,
        schoolName,
        firstName: row.firstName,
        rollNumber: row.rollNumber,
      });

      let cred;
      try {
        cred = await createUserWithEmailAndPassword(secondaryAuth, syntheticEmail, initialPin);
      } catch (authErr: unknown) {
        const code =
          typeof authErr === 'object' && authErr && 'code' in authErr
            ? String((authErr as { code?: unknown }).code)
            : '';
        if (code === 'auth/email-already-in-use') {
          results.push({
            rowIndex: row.rowIndex,
            rollNumber: row.rollNumber,
            firstName: row.firstName,
            lastInitial: row.lastInitial,
            grade: row.grade,
            sectionName: row.sectionName,
            classLabel: secData.label,
            status: 'skipped',
            message: 'Already registered (no repeat registration allowed)',
          });
          onProgress?.(i + 1, rows.length);
          continue;
        }
        throw authErr;
      }

      const uid = cred.user.uid;
      const displayLabel = formatPrivacyLabel(row.firstName, row.lastInitial);
      const now = serverTimestamp();

      const rosterDoc: StudentRosterDoc = {
        uid,
        schoolId,
        studentCode,
        rollNumber: row.rollNumber,
        firstName: row.firstName,
        lastInitial: row.lastInitial,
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
        joinCode,
        consentAcknowledged: true,
      };

      const batch = writeBatch(db);
      batch.set(userRoleRef(uid), {
        uid,
        role: 'student',
        schoolId,
        status: 'active',
        displayLabel,
        createdAt: now,
        updatedAt: now,
      });
      batch.set(rollLockRef(schoolId, rollKey), {
        rollKey,
        schoolId,
        studentUid: uid,
        sectionId,
        rollNumber: row.rollNumber,
        createdAt: now,
      });
      batch.set(studentIdLockRef(schoolId, studentCode), {
        studentCode,
        schoolId,
        studentUid: uid,
        createdAt: now,
      });
      batch.set(studentLoginLookupRef(studentCode), {
        studentCode,
        schoolId,
        sectionId,
        rollNumber: row.rollNumber,
        active: true,
        updatedAt: now,
      });
      batch.set(studentRef(schoolId, uid), {
        ...rosterDoc,
        createdAt: now,
        updatedAt: now,
      });
      batch.set(leaderboardRef(schoolId, uid), {
        uid,
        schoolId,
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

      try {
        await batch.commit();
      } catch (dbErr) {
        try {
          await deleteUser(cred.user);
        } catch {
          // Ignore cleanup errors
        }
        throw dbErr;
      } finally {
        try {
          await signOut(secondaryAuth);
        } catch {
          // Ignore sign-out errors on secondary app
        }
      }

      results.push({
        rowIndex: row.rowIndex,
        rollNumber: row.rollNumber,
        firstName: row.firstName,
        lastInitial: row.lastInitial,
        grade: secData.grade,
        sectionName: secData.sectionName,
        classLabel: secData.label,
        status: 'created',
        studentCode,
        initialPin,
        message: 'Registered successfully',
      });
    } catch (err) {
      results.push({
        rowIndex: row.rowIndex,
        rollNumber: row.rollNumber,
        firstName: row.firstName,
        lastInitial: row.lastInitial,
        grade: row.grade,
        sectionName: row.sectionName,
        classLabel: secData.label,
        status: 'error',
        message: err instanceof Error ? err.message : 'Failed to create account',
      });
    }

    onProgress?.(i + 1, rows.length);
  }

  return results;
}

// -----------------------------------------------------------------------------
// Teacher Dashboard & Detail Drawer Queries
// -----------------------------------------------------------------------------
export async function fetchStudentsForSections(
  sectionIds: string[],
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<StudentRosterDoc[]> {
  if (sectionIds.length === 0) return [];
  const path = `schools/${schoolId}/students`;
  try {
    const results: StudentRosterDoc[] = [];
    for (let i = 0; i < sectionIds.length; i += 10) {
      const chunk = sectionIds.slice(i, i + 10);
      const q = query(
        collection(db, path),
        where('schoolId', '==', schoolId),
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
  studentUid: string,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<Partial<Record<WorkspaceModuleKey, Record<string, unknown>>>> {
  const path = `schools/${schoolId}/students/${studentUid}/workspace`;
  try {
    const q = query(
      collection(db, path),
      where('schoolId', '==', schoolId),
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

export interface StudentSkillEntry {
  skillId: string;
  proficiency: string;
  evidenceLevel: string;
  latestScorePercentage?: number;
}

/**
 * Fetches only the `skills` workspace doc per student in bounded parallel batches
 * so generating a Class Skill Report PDF stays within Firestore quota limits.
 */
export async function fetchStudentSkillsMap(
  students: Pick<StudentRosterDoc, 'uid' | 'schoolId'>[],
  defaultSchoolId: string = DEFAULT_SCHOOL_ID
): Promise<Record<string, StudentSkillEntry[]>> {
  const result: Record<string, StudentSkillEntry[]> = {};
  const batchSize = 8;

  for (let i = 0; i < students.length; i += batchSize) {
    const chunk = students.slice(i, i + batchSize);
    await Promise.all(
      chunk.map(async (stu) => {
        const targetSchoolId = stu.schoolId || defaultSchoolId;
        try {
          const snap = await getDoc(workspaceModuleRef(targetSchoolId, stu.uid, 'skills'));
          if (!snap.exists()) {
            result[stu.uid] = [];
            return;
          }
          const data = snap.data() as { payload?: { userSkills?: unknown[] } };
          const rawSkills = Array.isArray(data?.payload?.userSkills)
            ? data.payload.userSkills
            : [];
          result[stu.uid] = rawSkills
            .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
            .map((item) => ({
              skillId: typeof item.skillId === 'string' ? item.skillId : 'skill',
              proficiency: typeof item.proficiency === 'string' ? item.proficiency : 'Beginner',
              evidenceLevel:
                typeof item.evidenceLevel === 'string' ? item.evidenceLevel : 'Self-Reported',
              latestScorePercentage:
                typeof item.latestScorePercentage === 'number'
                  ? item.latestScorePercentage
                  : undefined,
            }));
        } catch {
          result[stu.uid] = [];
        }
      })
    );
  }

  return result;
}

// -----------------------------------------------------------------------------
// Live Privacy-Safe Leaderboard
// -----------------------------------------------------------------------------
export async function fetchSchoolLeaderboard(
  maxItems = 100,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<LeaderboardEntryDoc[]> {
  const path = `schools/${schoolId}/leaderboard`;
  try {
    const q = query(
      collection(db, path),
      where('schoolId', '==', schoolId),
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
  payload: Record<string, unknown>,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<void> {
  const path = `schools/${schoolId}/students/${studentUid}/workspace/${moduleKey}`;
  const cleanPayload = sanitizeForFirestore(payload);
  try {
    await setDoc(workspaceModuleRef(schoolId, studentUid, moduleKey), {
      ownerUid: studentUid,
      schoolId,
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
  summary: StudentSummaryUpdate,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<void> {
  const now = serverTimestamp();
  const safeXp = clampNumber(summary.totalXp, 0, FIELD_LIMITS.maxXp);
  const safeLevel = clampNumber(summary.level, 1, FIELD_LIMITS.maxLevel);
  const safeStreak = clampNumber(summary.streakDays, 0, FIELD_LIMITS.maxStreak);
  const safeDisplay = summary.displayLabel.trim().slice(0, FIELD_LIMITS.displayLabelMax) || 'Student';
  const safeRank = summary.rankTitle.trim().slice(0, 30) || 'Explorer';
  const safeVerified = clampNumber(summary.verifiedAssessmentsCount, 0, 500);

  const batch = writeBatch(db);
  batch.update(studentRef(schoolId, studentUid), {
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

  batch.update(leaderboardRef(schoolId, studentUid), {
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
    handleFirestoreError(error, OperationType.WRITE, `schools/${schoolId}/students/${studentUid}`);
  }
}

// -----------------------------------------------------------------------------
// Principal: Move Student Between Sections (Atomic Roster + Leaderboard)
// -----------------------------------------------------------------------------
export async function moveStudentToSection(params: {
  schoolId?: string;
  studentUid: string;
  targetSection: Pick<SectionDoc, 'sectionId' | 'grade' | 'label'>;
}): Promise<void> {
  const schoolId = params.schoolId || DEFAULT_SCHOOL_ID;
  const { studentUid, targetSection } = params;
  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(studentRef(schoolId, studentUid), {
    grade: targetSection.grade,
    sectionId: targetSection.sectionId,
    classLabel: targetSection.label,
    updatedAt: now,
  });
  batch.update(leaderboardRef(schoolId, studentUid), {
    grade: targetSection.grade,
    sectionId: targetSection.sectionId,
    classLabel: targetSection.label,
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `schools/${schoolId}/students/${studentUid}`);
  }
}

// -----------------------------------------------------------------------------
// Staff Feedback Notes (Teachers & Principal)
// -----------------------------------------------------------------------------
export async function fetchStudentFeedbackNotes(
  studentUid: string,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<StudentFeedbackNoteDoc[]> {
  const path = `schools/${schoolId}/students/${studentUid}/notes`;
  try {
    const q = query(
      studentNotesColRef(schoolId, studentUid),
      where('schoolId', '==', schoolId),
      limit(50)
    );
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
  schoolId?: string;
  studentUid: string;
  authorUid: string;
  authorName: string;
  authorRole: 'teacher' | 'principal';
  body: string;
}): Promise<StudentFeedbackNoteDoc> {
  const schoolId = params.schoolId || DEFAULT_SCHOOL_ID;
  const cleanBody = params.body.trim().slice(0, FIELD_LIMITS.noteBodyMax);
  if (!cleanBody) {
    throw new Error('Please write a short feedback note before saving.');
  }
  const cleanAuthor = params.authorName.trim().slice(0, FIELD_LIMITS.fullNameMax) || 'Staff';
  const noteId = `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `schools/${schoolId}/students/${params.studentUid}/notes/${noteId}`;

  const docData: StudentFeedbackNoteDoc = {
    noteId,
    schoolId,
    studentUid: params.studentUid,
    authorUid: params.authorUid,
    authorName: cleanAuthor,
    authorRole: params.authorRole,
    body: cleanBody,
  };

  try {
    await setDoc(studentNoteRef(schoolId, params.studentUid, noteId), {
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

export async function deleteStudentFeedbackNote(
  studentUid: string,
  noteId: string,
  schoolId: string = DEFAULT_SCHOOL_ID
): Promise<void> {
  const path = `schools/${schoolId}/students/${studentUid}/notes/${noteId}`;
  try {
    await deleteDoc(studentNoteRef(schoolId, studentUid, noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// Platform Admin Cleanup (Strictly Preserves Admin Data)
// -----------------------------------------------------------------------------
export interface AdminCleanupSummary {
  schoolsDeleted: number;
  documentsDeleted: number;
  preservedAdmins: number;
}

const ADMIN_DELETE_BATCH_SIZE = 350;

async function commitDeletesInChunks(refs: DocumentReference[]): Promise<number> {
  if (refs.length === 0) return 0;
  let count = 0;
  for (let i = 0; i < refs.length; i += ADMIN_DELETE_BATCH_SIZE) {
    const chunk = refs.slice(i, i + ADMIN_DELETE_BATCH_SIZE);
    const batch = writeBatch(db);
    chunk.forEach((ref) => batch.delete(ref));
    await batch.commit();
    count += chunk.length;
  }
  return count;
}

async function deleteScopedSchoolSubcollection(
  schoolId: string,
  subcollectionPath: string,
  collectExtraRef?: (data: Record<string, unknown>) => DocumentReference | null
): Promise<number> {
  let deleted = 0;
  for (let page = 0; page < 20; page += 1) {
    const q = query(
      collection(db, subcollectionPath),
      where('schoolId', '==', schoolId),
      limit(250)
    );
    const snap = await getDocs(q);
    if (snap.empty) break;

    const refs: DocumentReference[] = [];
    for (const d of snap.docs) {
      if (collectExtraRef) {
        const extra = collectExtraRef(d.data() as Record<string, unknown>);
        if (extra) refs.push(extra);
      }
      refs.push(d.ref);
    }
    deleted += await commitDeletesInChunks(refs);
    if (snap.size < 250) break;
  }
  return deleted;
}

/**
 * Deletes a single school and all of its non-admin records/lookups.
 * Preserves any staff or user record with role === 'admin' or matching currentAdminUid.
 */
export async function deleteSchoolCompletelyAsAdmin(
  schoolId: string,
  currentAdminUid: string
): Promise<{ documentsDeleted: number; preservedAdmins: number }> {
  let documentsDeleted = 0;
  let preservedAdmins = 0;

  try {
    // 1. Delete students plus their nested workspace and notes subcollections
    const studentRefsToDelete: DocumentReference[] = [];
    const studentsSnap = await getDocs(
      query(
        collection(db, 'schools', schoolId, 'students'),
        where('schoolId', '==', schoolId),
        limit(500)
      )
    );
    for (const stuDoc of studentsSnap.docs) {
      const stuData = stuDoc.data() as Record<string, unknown>;
      documentsDeleted += await deleteScopedSchoolSubcollection(
        schoolId,
        `schools/${schoolId}/students/${stuDoc.id}/workspace`
      );
      documentsDeleted += await deleteScopedSchoolSubcollection(
        schoolId,
        `schools/${schoolId}/students/${stuDoc.id}/notes`
      );
      if (typeof stuData.studentCode === 'string' && stuData.studentCode.trim()) {
        studentRefsToDelete.push(studentLoginLookupRef(stuData.studentCode.trim()));
      }
      studentRefsToDelete.push(stuDoc.ref);
    }
    documentsDeleted += await commitDeletesInChunks(studentRefsToDelete);

    // 2. Delete school-scoped subcollections and matching public code lookups
    documentsDeleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/leaderboard`
    );
    documentsDeleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/rollLocks`
    );
    documentsDeleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/studentIdLocks`
    );
    documentsDeleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/joinGates`,
      (data) =>
        typeof data.code === 'string' && data.code.trim()
          ? schoolCodeLookupRef(data.code.trim())
          : null
    );
    documentsDeleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/sections`
    );

    // 3. Delete non-admin staff records inside this school (strictly keep Admin docs)
    const staffSnap = await getDocs(
      query(
        collection(db, 'schools', schoolId, 'staff'),
        where('schoolId', '==', schoolId),
        limit(250)
      )
    );
    const staffRefs: DocumentReference[] = [];
    for (const sDoc of staffSnap.docs) {
      const data = sDoc.data() as Record<string, unknown>;
      if (data.role === 'admin' || sDoc.id === currentAdminUid) {
        preservedAdmins += 1;
        continue;
      }
      staffRefs.push(sDoc.ref);
    }
    documentsDeleted += await commitDeletesInChunks(staffRefs);

    // 4. Delete secrets/codes and matching schoolCodes docs
    const secSnap = await getDoc(secretsRef(schoolId));
    const secretRefs: DocumentReference[] = [];
    if (secSnap.exists()) {
      const secData = secSnap.data() as Record<string, unknown>;
      if (typeof secData.studentJoinCode === 'string' && secData.studentJoinCode.trim()) {
        secretRefs.push(schoolCodeLookupRef(secData.studentJoinCode.trim()));
      }
      if (typeof secData.teacherInviteCode === 'string' && secData.teacherInviteCode.trim()) {
        secretRefs.push(schoolCodeLookupRef(secData.teacherInviteCode.trim()));
      }
      secretRefs.push(secSnap.ref);
    }
    documentsDeleted += await commitDeletesInChunks(secretRefs);

    // 5. Delete matching principal assignments and non-admin user role pointers
    const paSnap = await getDocs(
      query(collection(db, 'principalAssignments'), where('schoolId', '==', schoolId), limit(250))
    );
    documentsDeleted += await commitDeletesInChunks(paSnap.docs.map((d) => d.ref));

    const userSnap = await getDocs(
      query(collection(db, 'users'), where('schoolId', '==', schoolId), limit(500))
    );
    const userRefs: DocumentReference[] = [];
    for (const uDoc of userSnap.docs) {
      const data = uDoc.data() as Record<string, unknown>;
      if (data.role === 'admin' || uDoc.id === currentAdminUid) {
        preservedAdmins += 1;
        continue;
      }
      userRefs.push(uDoc.ref);
    }
    documentsDeleted += await commitDeletesInChunks(userRefs);

    // 6. Delete the school document itself
    await deleteDoc(schoolRef(schoolId));
    documentsDeleted += 1;

    return { documentsDeleted, preservedAdmins };
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `schools/${schoolId}`);
  }
}

/**
 * Purges ALL schools, students, teachers, principals, codes, and lookup docs from Firestore
 * while strictly preserving Admin role pointers and Admin staff records.
 */
export async function resetAllNonAdminTestDataAsAdmin(
  currentAdminUid: string
): Promise<AdminCleanupSummary> {
  let schoolsDeleted = 0;
  let documentsDeleted = 0;
  let preservedAdmins = 0;

  try {
    const schools = await fetchAllSchoolsForAdmin();
    for (const school of schools) {
      const res = await deleteSchoolCompletelyAsAdmin(school.schoolId, currentAdminUid);
      schoolsDeleted += 1;
      documentsDeleted += res.documentsDeleted;
      preservedAdmins += res.preservedAdmins;
    }

    // Sweep any orphaned top-level lookup collections
    for (const colName of ['studentLogins', 'schoolCodes', 'principalAssignments'] as const) {
      for (let page = 0; page < 20; page += 1) {
        const snap = await getDocs(query(collection(db, colName), limit(250)));
        if (snap.empty) break;
        documentsDeleted += await commitDeletesInChunks(snap.docs.map((d) => d.ref));
        if (snap.size < 250) break;
      }
    }

    // Sweep any remaining non-admin user role pointers (never delete Admin!)
    const usersSnap = await getDocs(query(collection(db, 'users'), limit(500)));
    const remainingUserRefs: DocumentReference[] = [];
    for (const uDoc of usersSnap.docs) {
      const data = uDoc.data() as Record<string, unknown>;
      if (data.role === 'admin' || uDoc.id === currentAdminUid) {
        preservedAdmins += 1;
        continue;
      }
      remainingUserRefs.push(uDoc.ref);
    }
    documentsDeleted += await commitDeletesInChunks(remainingUserRefs);

    return { schoolsDeleted, documentsDeleted, preservedAdmins };
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'schools');
  }
}

// -----------------------------------------------------------------------------
// Unwanted ID Deletion (Shared by School Principal & Platform Admin)
// -----------------------------------------------------------------------------

/**
 * Deletes a single student's Firestore records (workspace, notes, roster,
 * leaderboard, roll lock, Student ID lock, student login lookup, and role pointer).
 */
export async function deleteStudentAccountRecord(params: {
  schoolId: string;
  student: Pick<StudentRosterDoc, 'uid' | 'sectionId' | 'rollNumber' | 'studentCode'>;
  currentActorUid?: string;
}): Promise<number> {
  const { schoolId, student, currentActorUid } = params;
  if (!student.uid || student.uid === currentActorUid) {
    throw new Error('Cannot delete the currently signed-in account.');
  }

  let deleted = 0;
  try {
    deleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/students/${student.uid}/workspace`
    );
    deleted += await deleteScopedSchoolSubcollection(
      schoolId,
      `schools/${schoolId}/students/${student.uid}/notes`
    );

    const refs: DocumentReference[] = [];
    const rollKey = computeRollLockKey(student.sectionId, student.rollNumber);
    const cleanStudentCode = student.studentCode ? normalizeStudentCode(student.studentCode) : '';

    const checks: Promise<void>[] = [
      getDoc(studentRef(schoolId, student.uid)).then((s) => {
        if (s.exists()) refs.push(s.ref);
      }),
      getDoc(leaderboardRef(schoolId, student.uid)).then((s) => {
        if (s.exists()) refs.push(s.ref);
      }),
      getDoc(rollLockRef(schoolId, rollKey)).then((s) => {
        if (s.exists()) refs.push(s.ref);
      }),
      getDoc(userRoleRef(student.uid)).then((s) => {
        if (s.exists() && (s.data() as UserRoleDoc).role !== 'admin') {
          refs.push(s.ref);
        }
      }),
    ];

    if (cleanStudentCode && isValidStudentCode(cleanStudentCode)) {
      checks.push(
        getDoc(studentIdLockRef(schoolId, cleanStudentCode)).then((s) => {
          if (s.exists()) refs.push(s.ref);
        }),
        getDoc(studentLoginLookupRef(cleanStudentCode)).then((s) => {
          if (s.exists()) refs.push(s.ref);
        })
      );
    }

    await Promise.all(checks);
    deleted += await commitDeletesInChunks(refs);
    return deleted;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `schools/${schoolId}/students/${student.uid}`);
  }
}

export async function deleteStudentsBatch(params: {
  schoolId: string;
  students: Pick<StudentRosterDoc, 'uid' | 'sectionId' | 'rollNumber' | 'studentCode'>[];
  currentActorUid?: string;
  onProgress?: (completed: number, total: number) => void;
}): Promise<number> {
  const { schoolId, students, currentActorUid, onProgress } = params;
  let totalDeleted = 0;
  let done = 0;

  for (let i = 0; i < students.length; i += 5) {
    const chunk = students.slice(i, i + 5);
    const counts = await Promise.all(
      chunk.map((stu) =>
        deleteStudentAccountRecord({
          schoolId,
          student: stu,
          currentActorUid,
        })
      )
    );
    totalDeleted += counts.reduce((sum, n) => sum + n, 0);
    done += chunk.length;
    onProgress?.(done, students.length);
  }
  return totalDeleted;
}

/**
 * Deletes an unwanted teacher account record from a school (staff doc + role pointer).
 * Refuses to delete principal, admin, or the currently signed-in actor.
 */
export async function deleteTeacherAccountRecord(params: {
  schoolId: string;
  teacher: Pick<StaffMemberDoc, 'uid' | 'role'>;
  currentActorUid?: string;
}): Promise<void> {
  const { schoolId, teacher, currentActorUid } = params;
  if (teacher.role !== 'teacher') {
    throw new Error('Only teacher accounts can be deleted from the school Teachers list.');
  }
  if (teacher.uid === currentActorUid) {
    throw new Error('Cannot delete your own signed-in account.');
  }

  try {
    const refs: DocumentReference[] = [];
    const [sSnap, uSnap] = await Promise.all([
      getDoc(staffRef(schoolId, teacher.uid)),
      getDoc(userRoleRef(teacher.uid)),
    ]);
    if (sSnap.exists() && (sSnap.data() as StaffMemberDoc).role === 'teacher') {
      refs.push(sSnap.ref);
    }
    if (uSnap.exists() && (uSnap.data() as UserRoleDoc).role === 'teacher') {
      refs.push(uSnap.ref);
    }
    await commitDeletesInChunks(refs);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `schools/${schoolId}/staff/${teacher.uid}`);
  }
}

/**
 * Deletes an unwanted class section once it has no remaining students.
 */
export async function deleteSchoolSectionIfEmpty(params: {
  schoolId: string;
  section: SectionDoc;
}): Promise<void> {
  const { schoolId, section } = params;
  try {
    const existingStudents = await getDocs(
      query(
        collection(db, 'schools', schoolId, 'students'),
        where('schoolId', '==', schoolId),
        where('sectionId', '==', section.sectionId),
        limit(1)
      )
    );
    if (!existingStudents.empty) {
      throw new Error(
        `Move or delete the students in ${section.label} before deleting this class section.`
      );
    }
    await deleteDoc(sectionRef(schoolId, section.sectionId));
  } catch (error) {
    if (error instanceof Error && error.message.includes('Move or delete the students')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.DELETE, `schools/${schoolId}/sections/${section.sectionId}`);
  }
}

// -----------------------------------------------------------------------------
// Platform Admin: Cross-School Unwanted IDs Browser & Cleanup
// -----------------------------------------------------------------------------
export interface AdminIdDirectorySnapshot {
  studentLogins: StudentLoginLookupDoc[];
  principalAssignments: PrincipalAssignmentDoc[];
  users: UserRoleDoc[];
  schoolCodes: SchoolCodeLookupDoc[];
}

export async function fetchAdminIdDirectorySnapshot(
  currentAdminUid: string
): Promise<AdminIdDirectorySnapshot> {
  try {
    const [stuSnap, paSnap, usersSnap, codesSnap] = await Promise.all([
      getDocs(query(collection(db, 'studentLogins'), limit(250))),
      getDocs(query(collection(db, 'principalAssignments'), limit(250))),
      getDocs(query(collection(db, 'users'), limit(250))),
      getDocs(query(collection(db, 'schoolCodes'), limit(250))),
    ]);

    return {
      studentLogins: stuSnap.docs
        .map((d) => d.data() as StudentLoginLookupDoc)
        .sort((a, b) => a.studentCode.localeCompare(b.studentCode)),
      principalAssignments: paSnap.docs
        .map((d) => d.data() as PrincipalAssignmentDoc)
        .sort((a, b) => a.email.localeCompare(b.email)),
      users: usersSnap.docs
        .map((d) => d.data() as UserRoleDoc)
        .filter((u) => u.role !== 'admin' && u.uid !== currentAdminUid)
        .sort((a, b) => a.displayLabel.localeCompare(b.displayLabel)),
      schoolCodes: codesSnap.docs
        .map((d) => d.data() as SchoolCodeLookupDoc)
        .sort((a, b) => a.code.localeCompare(b.code)),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }
}

export async function deleteStudentLoginIdAsAdmin(params: {
  entry: StudentLoginLookupDoc;
  currentAdminUid: string;
}): Promise<number> {
  const { entry, currentAdminUid } = params;
  const cleanCode = normalizeStudentCode(entry.studentCode);

  const matchingSnap = await getDocs(
    query(
      collection(db, 'schools', entry.schoolId, 'students'),
      where('schoolId', '==', entry.schoolId),
      where('studentCode', '==', cleanCode),
      limit(5)
    )
  ).catch(() => null);

  if (matchingSnap && !matchingSnap.empty) {
    let total = 0;
    for (const sDoc of matchingSnap.docs) {
      total += await deleteStudentAccountRecord({
        schoolId: entry.schoolId,
        student: sDoc.data() as StudentRosterDoc,
        currentActorUid: currentAdminUid,
      });
    }
    return total;
  }

  // Fallback for orphaned lookup record
  const refs: DocumentReference[] = [];
  const [loginSnap, idLockSnap] = await Promise.all([
    getDoc(studentLoginLookupRef(cleanCode)),
    getDoc(studentIdLockRef(entry.schoolId, cleanCode)),
  ]);
  if (loginSnap.exists()) refs.push(loginSnap.ref);
  if (idLockSnap.exists()) refs.push(idLockSnap.ref);
  return commitDeletesInChunks(refs);
}

export async function deletePrincipalAssignmentAsAdmin(params: {
  assignment: PrincipalAssignmentDoc;
  currentAdminUid: string;
}): Promise<number> {
  const { assignment, currentAdminUid } = params;
  const refs: DocumentReference[] = [];

  const paSnap = await getDoc(principalAssignmentRef(assignment.emailKey));
  if (paSnap.exists()) refs.push(paSnap.ref);

  const schSnap = await getDoc(schoolRef(assignment.schoolId));
  if (schSnap.exists()) {
    const sch = schSnap.data() as SchoolDoc;
    if ((sch.principalEmail || '').toLowerCase() === assignment.email.toLowerCase()) {
      await updateDoc(schSnap.ref, {
        principalEmail: deleteField(),
        updatedAt: serverTimestamp(),
      });
    }
  }

  const staffSnap = await getDocs(
    query(
      collection(db, 'schools', assignment.schoolId, 'staff'),
      where('schoolId', '==', assignment.schoolId),
      limit(100)
    )
  ).catch(() => null);

  if (staffSnap) {
    for (const sDoc of staffSnap.docs) {
      const sData = sDoc.data() as StaffMemberDoc;
      if (
        sData.role === 'principal' &&
        sDoc.id !== currentAdminUid &&
        sData.email.toLowerCase() === assignment.email.toLowerCase()
      ) {
        refs.push(sDoc.ref);
        const uSnap = await getDoc(userRoleRef(sDoc.id));
        if (uSnap.exists() && (uSnap.data() as UserRoleDoc).role !== 'admin') {
          refs.push(uSnap.ref);
        }
      }
    }
  }

  return commitDeletesInChunks(refs);
}

export async function deleteNonAdminUserIdAsAdmin(params: {
  user: UserRoleDoc;
  currentAdminUid: string;
}): Promise<number> {
  const { user, currentAdminUid } = params;
  if (user.role === 'admin' || user.uid === currentAdminUid) {
    throw new Error('Admin accounts cannot be deleted.');
  }

  if (user.role === 'student') {
    const stuSnap = await getDoc(studentRef(user.schoolId, user.uid)).catch(() => null);
    if (stuSnap?.exists()) {
      return deleteStudentAccountRecord({
        schoolId: user.schoolId,
        student: stuSnap.data() as StudentRosterDoc,
        currentActorUid: currentAdminUid,
      });
    }
  }

  const refs: DocumentReference[] = [];
  const [sSnap, uSnap] = await Promise.all([
    getDoc(staffRef(user.schoolId, user.uid)).catch(() => null),
    getDoc(userRoleRef(user.uid)),
  ]);

  if (sSnap?.exists()) {
    const staffData = sSnap.data() as StaffMemberDoc;
    if (staffData.role === 'principal' && staffData.email) {
      const paKey = emailToAssignmentKey(staffData.email);
      if (paKey) {
        const paSnap = await getDoc(principalAssignmentRef(paKey)).catch(() => null);
        if (paSnap?.exists()) refs.push(paSnap.ref);
      }
      const schSnap = await getDoc(schoolRef(user.schoolId)).catch(() => null);
      if (schSnap?.exists()) {
        const sch = schSnap.data() as SchoolDoc;
        if ((sch.principalEmail || '').toLowerCase() === staffData.email.toLowerCase()) {
          await updateDoc(schSnap.ref, {
            principalEmail: deleteField(),
            updatedAt: serverTimestamp(),
          });
        }
      }
    }
    if (staffData.role !== 'admin') {
      refs.push(sSnap.ref);
    }
  }

  if (uSnap.exists() && (uSnap.data() as UserRoleDoc).role !== 'admin') {
    refs.push(uSnap.ref);
  }

  return commitDeletesInChunks(refs);
}

export async function deleteSchoolCodeAsAdmin(entry: SchoolCodeLookupDoc): Promise<void> {
  const refs: DocumentReference[] = [];
  const [codeSnap, gateSnap] = await Promise.all([
    getDoc(schoolCodeLookupRef(entry.code)),
    getDoc(joinGateRef(entry.schoolId, entry.code)).catch(() => null),
  ]);
  if (codeSnap.exists()) refs.push(codeSnap.ref);
  if (gateSnap?.exists()) refs.push(gateSnap.ref);
  await commitDeletesInChunks(refs);
}

