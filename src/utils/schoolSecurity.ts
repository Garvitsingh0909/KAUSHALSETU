export const SCHOOL_ID = 'main-school';
export const PRINCIPAL_EMAIL = 'devansh0547@gmail.com';
export const SCHOOL_CONTACT = {
  email: 'devansh0547@gmail.com',
  phone: '9873348148',
};

export const VALID_GRADES = [
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
] as const;

export type ValidGrade = (typeof VALID_GRADES)[number];

export const FIELD_LIMITS = {
  idMax: 128,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  rollMin: 1,
  rollMax: 20,
  rollPattern: /^[a-zA-Z0-9-]+$/,
  pinPattern: /^\d{6}$/,
  joinCodeMin: 6,
  joinCodeMax: 12,
  joinCodePattern: /^[A-Z0-9]+$/,
  firstNameMin: 1,
  firstNameMax: 40,
  lastInitialMax: 5,
  displayLabelMax: 48,
  fullNameMin: 2,
  fullNameMax: 80,
  emailMax: 120,
  schoolNameMin: 2,
  schoolNameMax: 120,
  sectionNameMin: 1,
  sectionNameMax: 12,
  sectionNamePattern: /^[a-zA-Z0-9 ]+$/,
  classLabelMax: 32,
  maxXp: 500000,
  maxLevel: 100,
  maxStreak: 3650,
  noteBodyMax: 500,
} as const;

export const DEFAULT_SECTIONS = [
  { sectionId: 'class-8-a', grade: 'Class 8' as ValidGrade, sectionName: 'A', label: 'Class 8A' },
  { sectionId: 'class-9-a', grade: 'Class 9' as ValidGrade, sectionName: 'A', label: 'Class 9A' },
  { sectionId: 'class-10-a', grade: 'Class 10' as ValidGrade, sectionName: 'A', label: 'Class 10A' },
  { sectionId: 'class-11-a', grade: 'Class 11' as ValidGrade, sectionName: 'A', label: 'Class 11A' },
  { sectionId: 'class-12-a', grade: 'Class 12' as ValidGrade, sectionName: 'A', label: 'Class 12A' },
];

export function slugifySafeId(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function normalizeRollNumber(roll: string): string {
  return roll.trim().toUpperCase().replace(/\s+/g, '-');
}

export function normalizeJoinCode(code: string): string {
  return code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function isValidPin(pin: string): boolean {
  return FIELD_LIMITS.pinPattern.test(pin.trim());
}

export function isValidRollNumber(roll: string): boolean {
  const normalized = normalizeRollNumber(roll);
  return (
    normalized.length >= FIELD_LIMITS.rollMin &&
    normalized.length <= FIELD_LIMITS.rollMax &&
    FIELD_LIMITS.rollPattern.test(normalized)
  );
}

export function isValidJoinCode(code: string): boolean {
  const normalized = normalizeJoinCode(code);
  return (
    normalized.length >= FIELD_LIMITS.joinCodeMin &&
    normalized.length <= FIELD_LIMITS.joinCodeMax &&
    FIELD_LIMITS.joinCodePattern.test(normalized)
  );
}

export function computeSectionId(grade: string, sectionName: string): string {
  const gradeSlug = slugifySafeId(grade) || 'class';
  const sectionSlug = slugifySafeId(sectionName) || 'a';
  return `${gradeSlug}-${sectionSlug}`.slice(0, 64);
}

export function computeRollLockKey(sectionId: string, rollNumber: string): string {
  const sec = slugifySafeId(sectionId) || 'sec';
  const roll = slugifySafeId(normalizeRollNumber(rollNumber)) || '0';
  return `${sec}_${roll}`.slice(0, 100);
}

/**
 * Generates a deterministic non-personal auth identifier for Firebase Email/Password
 * so children never need to provide a real email address or phone number.
 */
export function toStudentAuthEmail(sectionId: string, rollNumber: string): string {
  const sec = slugifySafeId(sectionId) || 'sec';
  const roll = slugifySafeId(normalizeRollNumber(rollNumber)) || '0';
  return `stu.${sec}.${roll}@students.kaushalsetu.app`;
}

/**
 * Privacy-safe leaderboard label: First name + Last initial (e.g., "Aarav S.").
 */
export function formatPrivacyLabel(firstName: string, lastInitial?: string): string {
  const cleanFirst = firstName.trim().split(/\s+/)[0]?.slice(0, FIELD_LIMITS.firstNameMax) || 'Student';
  const rawInitial = (lastInitial || '').trim().replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase();
  const label = rawInitial ? `${cleanFirst} ${rawInitial}.` : cleanFirst;
  return label.slice(0, FIELD_LIMITS.displayLabelMax);
}

/**
 * Splits a full name string into safe firstName and single-letter lastInitial.
 */
export function splitSafeName(fullName: string): { firstName: string; lastInitial: string; displayLabel: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const firstName = (parts[0] || 'Student').slice(0, FIELD_LIMITS.firstNameMax);
  const lastInitial = parts.length > 1 ? parts[parts.length - 1].replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase() : '';
  return {
    firstName,
    lastInitial,
    displayLabel: formatPrivacyLabel(firstName, lastInitial),
  };
}

/**
 * Generates a readable random join/invite code without ambiguous characters (0/O, 1/I).
 */
export function generateSchoolCode(prefix: string, randomLen = 6): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(randomLen);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < randomLen; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let suffix = '';
  for (let i = 0; i < randomLen; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  const cleanPrefix = prefix.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  return `${cleanPrefix}${suffix}`.slice(0, FIELD_LIMITS.joinCodeMax);
}

/**
 * Generates a random 6-digit numeric student PIN (avoids repeating single-digit patterns).
 */
export function generateStudentPin(): string {
  for (let attempt = 0; attempt < 5; attempt++) {
    const bytes = new Uint8Array(6);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < 6; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    const pin = Array.from(bytes, (b) => String(b % 10)).join('');
    if (!/^(\d)\1{5}$/.test(pin) && pin !== '123456' && pin !== '654321') {
      return pin;
    }
  }
  return '482915';
}

/**
 * Escapes CSV cell values to prevent spreadsheet formula injection (=, +, -, @, tab, CR).
 */
export function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  const dangerousPrefix = /^[=+\-@\t\r]/;
  const neutralized = dangerousPrefix.test(str) ? `'${str}` : str;
  const escaped = neutralized.replace(/"/g, '""');
  return `"${escaped}"`;
}

/**
 * Recursively strips undefined values and non-finite numbers so Firestore accepts native maps/lists.
 */
export function sanitizeForFirestore<T>(value: T): T {
  if (value === null || value === undefined) {
    return null as unknown as T;
  }
  if (typeof value === 'number') {
    return (Number.isFinite(value) ? value : 0) as unknown as T;
  }
  if (typeof value === 'string' || typeof value === 'boolean') {
    return value;
  }
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => sanitizeForFirestore(item)) as unknown as T;
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = sanitizeForFirestore(v);
      }
    }
    return out as T;
  }
  return null as unknown as T;
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function mapFirebaseAuthError(error: unknown, mode: 'student-login' | 'student-join' | 'staff'): string {
  const code =
    typeof error === 'object' && error && 'code' in error ? String((error as { code?: unknown }).code) : '';
  const msg = error instanceof Error ? error.message : String(error);

  if (code === 'auth/operation-not-allowed') {
    return 'Email/Password sign-in needs to be enabled in Firebase Console (Authentication → Sign-in method → Email/Password).';
  }
  if (code === 'auth/network-request-failed' || msg.includes('offline')) {
    return 'Network connection looks slow or offline. Please check school Wi-Fi and try again.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts right now. Please wait a minute and try again.';
  }
  if (code === 'auth/email-already-in-use') {
    return mode === 'student-join'
      ? 'This Roll Number is already registered for the selected class. Please switch to Sign In.'
      : 'An account with this email already exists. Please switch to Sign In.';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return mode === 'student-login'
      ? 'Incorrect class, Roll Number, or 6-digit PIN. Please double-check and try again.'
      : 'Incorrect email or password. Please check your details and try again.';
  }
  if (code === 'auth/weak-password') {
    return mode === 'staff'
      ? 'Password must be at least 6 characters long.'
      : 'PIN must be exactly 6 digits.';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid email address.';
  }
  return msg || 'Something went wrong. Please try again.';
}

export type StudentAttentionFilter =
  | 'all'
  | 'inactive'
  | 'no-diagnostic'
  | 'low-progress'
  | 'disabled';

/**
 * Returns whole days since an ISO date string (YYYY-MM-DD), or null if unavailable.
 */
export function getDaysSinceActive(lastActiveDate?: string | null, now: Date = new Date()): number | null {
  if (!lastActiveDate) return null;
  const parsed = Date.parse(`${lastActiveDate.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(parsed)) return null;
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.max(0, Math.floor((todayUtc - parsed) / 86400000));
}

export function isStudentInactive(
  lastActiveDate?: string | null,
  thresholdDays = 7,
  now: Date = new Date()
): boolean {
  const days = getDaysSinceActive(lastActiveDate, now);
  return days === null || days >= thresholdDays;
}

export function isStudentLowProgress(student: {
  onboardingCompleted: boolean;
  verifiedAssessmentsCount: number;
  totalXp: number;
}): boolean {
  return !student.onboardingCompleted || student.verifiedAssessmentsCount === 0 || student.totalXp < 100;
}

export function matchesAttentionFilter(
  student: {
    status: 'active' | 'disabled';
    lastActiveDate?: string | null;
    onboardingCompleted: boolean;
    verifiedAssessmentsCount: number;
    totalXp: number;
  },
  filter: StudentAttentionFilter,
  now: Date = new Date()
): boolean {
  if (filter === 'all') return true;
  if (filter === 'disabled') return student.status === 'disabled';
  if (student.status !== 'active') return false;
  if (filter === 'inactive') return isStudentInactive(student.lastActiveDate, 7, now);
  if (filter === 'no-diagnostic') return !student.onboardingCompleted;
  if (filter === 'low-progress') return isStudentLowProgress(student);
  return true;
}

