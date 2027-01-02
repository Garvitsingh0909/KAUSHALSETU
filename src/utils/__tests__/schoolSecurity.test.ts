import { describe, it, expect } from 'vitest';
import {
  clampNumber,
  computeRollLockKey,
  computeSchoolId,
  computeSectionId,
  deriveSchoolShortCode,
  emailToAssignmentKey,
  escapeCsvCell,
  formatPrivacyLabel,
  generateSchoolCode,
  generateStaffPassword,
  generateStudentCode,
  generateStudentPin,
  getDaysSinceActive,
  isStudentInactive,
  isStudentLowProgress,
  isValidJoinCode,
  isValidPin,
  isValidRollNumber,
  isValidStudentCode,
  matchesAttentionFilter,
  normalizeStudentCode,
  parseBulkStudentsInput,
  sanitizeForFirestore,
  toStudentAuthEmail,
} from '../schoolSecurity';

describe('schoolSecurity helpers', () => {
  it('validates 6-digit student PINs strictly', () => {
    expect(isValidPin('123456')).toBe(true);
    expect(isValidPin('000000')).toBe(true);
    expect(isValidPin('12345')).toBe(false);
    expect(isValidPin('1234567')).toBe(false);
    expect(isValidPin('12ab56')).toBe(false);
    expect(isValidPin('')).toBe(false);
  });

  it('validates roll numbers and blocks unsafe characters', () => {
    expect(isValidRollNumber('14')).toBe(true);
    expect(isValidRollNumber('10A-07')).toBe(true);
    expect(isValidRollNumber('')).toBe(false);
    expect(isValidRollNumber('14/../admin')).toBe(false);
    expect(isValidRollNumber('A'.repeat(25))).toBe(false);
  });

  it('validates school join codes', () => {
    expect(isValidJoinCode('KS7A2B9C')).toBe(true);
    expect(isValidJoinCode('ks7a2b')).toBe(true);
    expect(isValidJoinCode('SHORT')).toBe(false);
    expect(isValidJoinCode('TOOLONG1234567')).toBe(false);
  });

  it('builds privacy-safe leaderboard labels with first name + last initial only', () => {
    expect(formatPrivacyLabel('Aarav', 'Sharma')).toBe('Aarav S.');
    expect(formatPrivacyLabel('Aarav Kumar', 'verma')).toBe('Aarav V.');
    expect(formatPrivacyLabel('Priya')).toBe('Priya');
  });

  it('generates deterministic non-personal auth identifiers and safe lock keys', () => {
    const secId = computeSectionId('Class 10', 'A');
    expect(secId).toBe('class-10-a');
    expect(toStudentAuthEmail(secId, '14')).toBe('stu.class-10-a.14@students.kaushalsetu.app');
    expect(computeRollLockKey(secId, '10/14')).toBe('class-10-a_10-14');
  });

  it('escapes dangerous CSV formula injection prefixes', () => {
    expect(escapeCsvCell('=CMD("calc")')).toBe('"\'=CMD(""calc"")"');
    expect(escapeCsvCell('+1234')).toBe('"\'+1234"');
    expect(escapeCsvCell('@SUM(A1:A5)')).toBe('"\'@SUM(A1:A5)"');
    expect(escapeCsvCell('Aarav S.')).toBe('"Aarav S."');
  });

  it('sanitizes nested payloads for Firestore by removing undefined and non-finite numbers', () => {
    const raw = { a: 1, b: undefined, c: Number.NaN, d: [1, undefined, { x: 'ok', y: undefined }] };
    expect(sanitizeForFirestore(raw)).toEqual({ a: 1, c: 0, d: [1, { x: 'ok' }] });
  });

  it('generates valid codes, strong 6-digit PINs, and clamps XP numbers safely', () => {
    const code = generateSchoolCode('KS', 6);
    expect(isValidJoinCode(code)).toBe(true);
    const pin = generateStudentPin();
    expect(isValidPin(pin)).toBe(true);
    expect(pin).not.toBe('123456');
    expect(clampNumber(-50, 0, 500000)).toBe(0);
    expect(clampNumber(9999999, 0, 500000)).toBe(500000);
    expect(clampNumber(Number.POSITIVE_INFINITY, 0, 500000)).toBe(0);
  });

  it('classifies inactive and low-progress students accurately', () => {
    const refNow = new Date('2026-12-22T10:00:00Z');
    expect(getDaysSinceActive('2026-12-22', refNow)).toBe(0);
    expect(getDaysSinceActive('2026-12-14', refNow)).toBe(8);
    expect(getDaysSinceActive('', refNow)).toBeNull();

    expect(isStudentInactive('2026-12-15', 7, refNow)).toBe(true);
    expect(isStudentInactive('2026-12-18', 7, refNow)).toBe(false);
    expect(isStudentInactive('', 7, refNow)).toBe(true);

    expect(
      isStudentLowProgress({ onboardingCompleted: true, verifiedAssessmentsCount: 2, totalXp: 350 })
    ).toBe(false);
    expect(
      isStudentLowProgress({ onboardingCompleted: false, verifiedAssessmentsCount: 1, totalXp: 200 })
    ).toBe(true);
    expect(
      isStudentLowProgress({ onboardingCompleted: true, verifiedAssessmentsCount: 0, totalXp: 500 })
    ).toBe(true);

    const activeInactive = {
      status: 'active' as const,
      lastActiveDate: '2026-12-01',
      onboardingCompleted: true,
      verifiedAssessmentsCount: 2,
      totalXp: 400,
    };
    const disabledStudent = {
      status: 'disabled' as const,
      lastActiveDate: '2026-12-01',
      onboardingCompleted: false,
      verifiedAssessmentsCount: 0,
      totalXp: 0,
    };
    expect(matchesAttentionFilter(activeInactive, 'inactive', refNow)).toBe(true);
    expect(matchesAttentionFilter(activeInactive, 'no-diagnostic', refNow)).toBe(false);
    expect(matchesAttentionFilter(disabledStudent, 'inactive', refNow)).toBe(false);
    expect(matchesAttentionFilter(disabledStudent, 'disabled', refNow)).toBe(true);
  });

  it('generates and validates unique Student IDs using school-name-rollno-XX letters formula', () => {
    expect(deriveSchoolShortCode('Kaushal Setu School')).toBe('KSS');
    expect(deriveSchoolShortCode('Delhi Public School')).toBe('DPS');
    expect(deriveSchoolShortCode('Greenwood')).toBe('GREE');

    const code = generateStudentCode({
      schoolName: 'Kaushal Setu School',
      firstName: 'Aarav Kumar',
      rollNumber: '14',
    });
    expect(code).toMatch(/^KSS-AARAV-14-[A-Z]{2}$/);
    expect(isValidStudentCode(code)).toBe(true);

    const singleWord = generateStudentCode({
      schoolName: 'Greenwood',
      firstName: 'Diya',
      rollNumber: '10A-07',
    });
    expect(singleWord).toMatch(/^GREE-DIYA-10A07-[A-Z]{2}$/);
    expect(isValidStudentCode(singleWord)).toBe(true);

    expect(normalizeStudentCode('  kss-aarav-14-km! ')).toBe('KSS-AARAV-14-KM');
    expect(isValidStudentCode('bad code!')).toBe(false);
    expect(isValidStudentCode('A')).toBe(false);
  });

  it('scopes multi-school auth emails while preserving legacy main-school format', () => {
    const secId = computeSectionId('Class 10', 'A');
    expect(toStudentAuthEmail(secId, '14', 'main-school')).toBe(
      'stu.class-10-a.14@students.kaushalsetu.app'
    );
    expect(toStudentAuthEmail(secId, '14', 'dps-jaipur-ab12')).toBe(
      'stu.dps-jaipur-ab12.class-10-a.14@students.kaushalsetu.app'
    );

    const schId = computeSchoolId('Delhi Public School!');
    expect(schId).toMatch(/^delhi-public-school-[a-z0-9]{4}$/);
    expect(emailToAssignmentKey('Principal.One@School.EDU')).toBe('principal_one_school_edu');
  });

  it('parses bulk student CSV input and catches duplicates & invalid rows', () => {
    const csv = [
      'RollNo,FirstName,LastInitial,Grade,Section,PIN',
      '1,Aarav,S,Class 10,A,',
      '2,Priya,M,10,A,482913',
      '2,Duplicate,R,Class 10,A,',
      '3,BadPin,K,Class 10,A,123',
      ',MissingRoll,T,Class 10,A,',
      '4,WrongGrade,P,Class 5,A,',
    ].join('\n');

    const rows = parseBulkStudentsInput(csv, 'Class 10', 'A');
    expect(rows).toHaveLength(6);
    expect(rows[0].error).toBeUndefined();
    expect(rows[0].pin).toBeUndefined();
    expect(rows[1].error).toBeUndefined();
    expect(rows[1].grade).toBe('Class 10');
    expect(rows[1].pin).toBe('482913');
    expect(rows[2].error).toMatch(/Duplicate/i);
    expect(rows[3].error).toMatch(/PIN/i);
    expect(rows[4].error).toMatch(/roll/i);
    expect(rows[5].error).toMatch(/Grade/i);
  });

  it('generates strong random staff passwords respecting requested length and character classes', () => {
    const p1 = generateStaffPassword();
    const p2 = generateStaffPassword(12);
    expect(p1).toHaveLength(10);
    expect(p2).toHaveLength(12);
    expect(p1).not.toBe(p2);
    expect(/[A-Z]/.test(p1) && /[a-z]/.test(p1) && /[0-9]/.test(p1)).toBe(true);
    expect(generateStaffPassword(4)).toHaveLength(8);
  });
});
