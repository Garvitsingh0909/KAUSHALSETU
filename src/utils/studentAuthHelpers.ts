export const STUDENT_EMAIL_DOMAIN = 'student.kaushalsetu.app';

export function normalizeStudentIdentifier(rawInput: string): {
  email: string;
  displayLabel: string;
} {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Please enter a Student ID or email address.');
  }

  if (trimmed.includes('@')) {
    const email = trimmed.toLowerCase();
    const isBasicEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isBasicEmail) {
      throw new Error('Please enter a valid email address or simple Student ID (letters and numbers).');
    }
    const displayLabel = email.endsWith(`@${STUDENT_EMAIL_DOMAIN}`)
      ? email.slice(0, -(STUDENT_EMAIL_DOMAIN.length + 1))
      : email;
    return { email, displayLabel };
  }

  const sanitizedId = trimmed
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '.')
    .replace(/^\.+|\.+$/g, '');

  if (sanitizedId.length < 2) {
    throw new Error('Student ID must be at least 2 letters or numbers (e.g. aarav10a).');
  }

  return {
    email: `${sanitizedId}@${STUDENT_EMAIL_DOMAIN}`,
    displayLabel: sanitizedId,
  };
}

export function extractStudentDisplayLabel(email: string | null | undefined): string {
  if (!email) return 'Student';
  if (email.endsWith(`@${STUDENT_EMAIL_DOMAIN}`)) {
    return email.slice(0, -(STUDENT_EMAIL_DOMAIN.length + 1));
  }
  return email;
}

export function formatFriendlyAuthError(err: any): string {
  const rawMessage = String(err?.message || '').trim();
  const msg = rawMessage.toLowerCase();

  if (msg.includes('already registered') || msg.includes('already exists') || msg.includes('user_already_exists')) {
    return 'This Student ID is already registered. Switch to "Sign In" and enter your password.';
  }
  if (msg.includes('invalid login credentials') || msg.includes('invalid_credentials')) {
    return 'Incorrect Student ID or password. Please verify and try again.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Account confirmation is enabled in Supabase. Turn off "Confirm email" under Authentication → Providers → Email so short Student IDs sign in immediately.';
  }
  if (msg.includes('signup is disabled')) {
    return 'Email sign-ups are currently disabled in Supabase Authentication settings.';
  }
  if (msg.includes('password') && (msg.includes('least') || msg.includes('length') || msg.includes('weak'))) {
    return 'Password must be at least 6 characters long.';
  }
  if (msg.includes('rate limit') || msg.includes('too many') || err?.status === 429) {
    return 'Too many attempts right now. Please wait a minute and try again.';
  }
  if (msg.includes('failed to fetch') || msg.includes('network')) {
    return 'Network unavailable. Your progress remains safely saved on this device.';
  }
  return rawMessage || 'Unable to connect to Supabase cloud sync right now.';
}
