import { gradeQuestionAnswer } from '../../server-data/assessmentDatabase.ts';
import {
  type ApiRequest,
  type ApiResponse,
  parseJsonBody,
  sendJson,
  verifyBearerUser,
} from '../_lib/auth.ts';

const SAFE_ID_PATTERN = /^[a-zA-Z0-9_-]{1,80}$/;

function isValidSelectedAnswer(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'boolean') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value === 'string') return value.length <= 2000;
  if (Array.isArray(value)) {
    if (value.length > 30) return false;
    return value.every(
      (item) =>
        (typeof item === 'string' && item.length <= 500) ||
        (typeof item === 'number' && Number.isFinite(item))
    );
  }
  return false;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const decoded = await verifyBearerUser(req);
  if (!decoded) {
    return sendJson(res, 401, { error: 'Please sign in to submit assessment answers.' });
  }

  const body = parseJsonBody(req);
  const skillId = typeof body.skillId === 'string' ? body.skillId.trim() : '';
  const questionId = typeof body.questionId === 'string' ? body.questionId.trim() : '';
  const skillName =
    typeof body.skillName === 'string' ? body.skillName.trim().slice(0, 120) : undefined;
  const category =
    typeof body.category === 'string' ? body.category.trim().slice(0, 40) : undefined;

  if (!SAFE_ID_PATTERN.test(skillId) || !SAFE_ID_PATTERN.test(questionId)) {
    return sendJson(res, 400, { error: 'Invalid skillId or questionId.' });
  }
  if (!isValidSelectedAnswer(body.selectedAnswer)) {
    return sendJson(res, 400, { error: 'Invalid selectedAnswer payload.' });
  }

  try {
    const result = gradeQuestionAnswer({
      skillId,
      questionId,
      selectedAnswer: body.selectedAnswer,
      skillName,
      category,
    });

    if (!result) {
      return sendJson(res, 404, { error: 'Question not found for this skill.' });
    }

    return sendJson(res, 200, result);
  } catch (err) {
    console.error('Failed to grade assessment answer:', err);
    return sendJson(res, 500, { error: 'Unable to grade answer right now.' });
  }
}
