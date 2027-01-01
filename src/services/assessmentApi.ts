import { auth } from '../lib/firebase';
import type {
  AssessmentCoverageResponse,
  GradeAnswerResult,
  PublicAssessmentProfile,
} from '../data/assessmentTypes';

export interface VerifyRoleResponse {
  isAdmin: boolean;
  emailVerified: boolean;
  configured: boolean;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in to continue.');
  }
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function parseErrorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const data = (await res.json()) as { error?: string };
    if (data?.error && typeof data.error === 'string') return data.error;
  } catch {
    // Non-JSON response
  }
  return fallback;
}

/**
 * Verifies with the server whether the signed-in Firebase user matches the
 * server-only ADMIN_EMAIL environment variable (without exposing it to client JS).
 */
export async function verifyRoleWithServer(): Promise<VerifyRoleResponse> {
  const user = auth.currentUser;
  if (!user) {
    return { isAdmin: false, emailVerified: false, configured: false };
  }
  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/auth/verify-role', {
      method: 'POST',
      headers,
    });
    if (!res.ok) {
      return { isAdmin: false, emailVerified: user.emailVerified, configured: false };
    }
    const data = (await res.json()) as Partial<VerifyRoleResponse>;
    return {
      isAdmin: Boolean(data.isAdmin),
      emailVerified: Boolean(data.emailVerified),
      configured: Boolean(data.configured),
    };
  } catch {
    return { isAdmin: false, emailVerified: user.emailVerified, configured: false };
  }
}

/**
 * Loads a sanitized assessment profile (no answer keys or explanations) from the server.
 */
export async function fetchPublicAssessmentProfile(
  skillId: string,
  skillName?: string,
  category?: string
): Promise<PublicAssessmentProfile> {
  const headers = await getAuthHeaders();
  const params = new URLSearchParams();
  if (skillName) params.set('skillName', skillName);
  if (category) params.set('category', category);
  const query = params.toString();
  const url = `/api/assessments/${encodeURIComponent(skillId)}${query ? `?${query}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    headers,
  });

  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Could not load skill assessment. Please try again.'));
  }

  return (await res.json()) as PublicAssessmentProfile;
}

/**
 * Submits a single answer to the server for authoritative grading and explanation retrieval.
 */
export async function gradeAssessmentAnswer(payload: {
  skillId: string;
  questionId: string;
  selectedAnswer: unknown;
  skillName?: string;
  category?: string;
}): Promise<GradeAnswerResult> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/assessments/grade', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Could not check your answer. Please retry.'));
  }

  return (await res.json()) as GradeAnswerResult;
}

/**
 * Fetches aggregate assessment coverage metrics and per-skill summary counts from the server.
 */
export async function fetchAssessmentCoverage(): Promise<AssessmentCoverageResponse> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/assessments/coverage', {
    method: 'GET',
    headers,
  });

  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Could not load assessment coverage. Please try again.'));
  }

  return (await res.json()) as AssessmentCoverageResponse;
}
