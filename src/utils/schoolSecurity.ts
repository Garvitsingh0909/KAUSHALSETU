export const DEFAULT_SCHOOL_ID = 'main-school';
export const SCHOOL_ID = DEFAULT_SCHOOL_ID;
export const SCHOOL_CONTACT = {
  email:
    (typeof import.meta !== 'undefined' &&
      (import.meta.env?.VITE_SUPPORT_EMAIL as string | undefined)?.trim()) ||
    'support@kaushalsetu.in',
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
  studentCodeMax: 32,
  studentCodePattern: /^[A-Z0-9-]+$/,
  schoolIdMax: 64,
  cityMax: 60,
  boardMax: 40,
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

export function computeSchoolId(schoolName: string): string {
  const base = slugifySafeId(schoolName).slice(0, 32) || 'school';
  const suffix = generateSchoolCode('', 4).toLowerCase();
  return `${base}-${suffix}`.replace(/-+/g, '-').slice(0, FIELD_LIMITS.schoolIdMax);
}

/**
 * Generates a Firestore-safe key for a normalized email address (letters, numbers, _, -).
 */
export function emailToAssignmentKey(email: string): string {
  return email
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 120);
}

/**
 * Derives a compact uppercase school prefix from a school name (e.g.,
 * "Kaushal Setu School" -> "KSS", "Delhi Public School" -> "DPS", "Greenwood" -> "GREE").
 */
export function deriveSchoolShortCode(schoolName: string): string {
  const words = schoolName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9\s]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'KS';
  if (words.length === 1) {
    return words[0].slice(0, 4) || 'KS';
  }
  return words
    .map((w) => w[0])
    .join('')
    .slice(0, 6) || 'KS';
}

/**
 * Generates N random uppercase letters without ambiguous characters (O/I).
 */
export function generateRandomLetters(len = 2): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const bytes = new Uint8Array(len);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < len; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let out = '';
  for (let i = 0; i < len; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

export function normalizeStudentCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
}

/**
 * Generates a unique, readable Student Login ID in the format:
 * SCHOOL-NAME-ROLLNO-XX (e.g., "KSS-AARAV-14-KM").
 */
export function generateStudentCode(params: {
  schoolName: string;
  firstName: string;
  rollNumber: string;
  suffixLen?: number;
}): string {
  const schoolPart = deriveSchoolShortCode(params.schoolName);
  const firstWord = params.firstName.trim().split(/\s+/)[0] || '';
  const namePart =
    firstWord
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 10) || 'STUDENT';
  const rollPart =
    normalizeRollNumber(params.rollNumber)
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 8) || '0';
  const suffixLen = Math.max(2, Math.min(4, params.suffixLen ?? 2));
  const suffix = generateRandomLetters(suffixLen);
  return `${schoolPart}-${namePart}-${rollPart}-${suffix}`.slice(0, FIELD_LIMITS.studentCodeMax);
}

export function isValidStudentCode(code: string): boolean {
  const clean = code.trim().toUpperCase();
  return (
    clean.length >= 4 &&
    clean.length <= FIELD_LIMITS.studentCodeMax &&
    FIELD_LIMITS.studentCodePattern.test(clean)
  );
}

/**
 * Generates a deterministic non-personal auth identifier for Firebase Email/Password
 * so children never need to provide a real email address or phone number.
 * Preserves legacy format for 'main-school' so existing student accounts keep working.
 */
export function toStudentAuthEmail(
  sectionId: string,
  rollNumber: string,
  schoolId: string = DEFAULT_SCHOOL_ID
): string {
  const sec = slugifySafeId(sectionId) || 'sec';
  const roll = slugifySafeId(normalizeRollNumber(rollNumber)) || '0';
  const cleanSchool = slugifySafeId(schoolId) || DEFAULT_SCHOOL_ID;
  if (cleanSchool === DEFAULT_SCHOOL_ID) {
    return `stu.${sec}.${roll}@students.kaushalsetu.app`;
  }
  return `stu.${cleanSchool}.${sec}.${roll}@students.kaushalsetu.app`;
}

export interface ParsedBulkStudentRow {
  rowIndex: number;
  rollNumber: string;
  firstName: string;
  lastInitial: string;
  grade: ValidGrade;
  sectionName: string;
  pin?: string;
  error?: string;
}

function normalizeBulkGrade(raw: string): ValidGrade | null {
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  if (cleaned === '8' || cleaned === 'class 8' || cleaned === 'viii') return 'Class 8';
  if (cleaned === '9' || cleaned === 'class 9' || cleaned === 'ix') return 'Class 9';
  if (cleaned === '10' || cleaned === 'class 10' || cleaned === 'x') return 'Class 10';
  if (cleaned === '11' || cleaned === 'class 11' || cleaned === 'xi') return 'Class 11';
  if (cleaned === '12' || cleaned === 'class 12' || cleaned === 'xii') return 'Class 12';
  return null;
}

/**
 * Parses CSV or tab-separated bulk student registration lines:
 * RollNumber, FirstName, LastInitial, Grade, Section, [Optional 6-digit PIN]
 */
export function parseBulkStudentsInput(
  rawText: string,
  defaultGrade: ValidGrade = 'Class 10',
  defaultSection = 'A'
): ParsedBulkStudentRow[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) return [];

  // Skip header row if detected
  const firstLower = lines[0].toLowerCase();
  const dataLines =
    firstLower.includes('roll') && (firstLower.includes('name') || firstLower.includes('first'))
      ? lines.slice(1)
      : lines;

  const seenKeys = new Set<string>();
  return dataLines.slice(0, 100).map((line, idx) => {
    const delimiter = line.includes('\t') ? '\t' : ',';
    const cells = line.split(delimiter).map((c) => c.replace(/^"|"$/g, '').trim());
    const rollRaw = cells[0] || '';
    const firstRaw = cells[1] || '';
    const lastInitRaw = cells[2] || '';
    const gradeRaw = cells[3] || defaultGrade;
    const sectionRaw = cells[4] || defaultSection;
    const pinRaw = cells[5] || '';

    const rollNumber = normalizeRollNumber(rollRaw);
    const firstName = firstRaw.slice(0, FIELD_LIMITS.firstNameMax);
    const lastInitial = lastInitRaw.replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase();
    const parsedGrade = normalizeBulkGrade(gradeRaw) || defaultGrade;
    const sectionName = sectionRaw.trim().toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, FIELD_LIMITS.sectionNameMax) || 'A';
    const pin = pinRaw.replace(/\D/g, '');

    let error: string | undefined;
    if (!isValidRollNumber(rollNumber)) {
      error = 'Invalid roll number';
    } else if (!firstName) {
      error = 'Missing first name';
    } else if (!normalizeBulkGrade(gradeRaw) && cells[3]) {
      error = 'Grade must be Class 8–12';
    } else if (pin && !isValidPin(pin)) {
      error = 'PIN must be 6 digits (or leave blank to auto-generate)';
    } else {
      const dedupeKey = `${computeSectionId(parsedGrade, sectionName)}::${rollNumber}`;
      if (seenKeys.has(dedupeKey)) {
        error = 'Duplicate roll number in list';
      } else {
        seenKeys.add(dedupeKey);
      }
    }

    return {
      rowIndex: idx + 1,
      rollNumber,
      firstName,
      lastInitial,
      grade: parsedGrade,
      sectionName,
      pin: pin || undefined,
      error,
    };
  });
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
 * Generates a readable, strong password for school Principal / staff provisioning.
 */
export function generateStaffPassword(len = 10): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnpqrstuvwxyz';
  const digits = '23456789';
  const all = `${upper}${lower}${digits}@#`;
  const targetLen = Math.max(8, Math.min(20, len));
  const bytes = new Uint8Array(targetLen);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < targetLen; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const chars = [
    upper[bytes[0] % upper.length],
    lower[bytes[1] % lower.length],
    digits[bytes[2] % digits.length],
    '@',
  ];
  for (let i = 4; i < targetLen; i++) {
    chars.push(all[bytes[i] % all.length]);
  }
  return chars.join('');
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
      ? 'Incorrect Student ID or 6-digit PIN. Please double-check and try again.'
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

