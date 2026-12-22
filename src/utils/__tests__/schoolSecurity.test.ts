import { describe, it, expect } from 'vitest';
import {
  clampNumber,
  computeRollLockKey,
  computeSectionId,
  escapeCsvCell,
  formatPrivacyLabel,
  generateSchoolCode,
  generateStudentPin,
  getDaysSinceActive,
  isStudentInactive,
  isStudentLowProgress,
  isValidJoinCode,
  isValidPin,
  isValidRollNumber,
  matchesAttentionFilter,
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
});
