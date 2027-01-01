import {
  getAssessmentProfileForSkill,
  sanitizeAssessmentProfile,
} from '../../server-data/assessmentDatabase.ts';
import {
  type ApiRequest,
  type ApiResponse,
  readQueryParam,
  sendJson,
  verifyBearerUser,
} from '../_lib/auth.ts';

const SAFE_SKILL_ID_PATTERN = /^[a-zA-Z0-9_-]{1,80}$/;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const decoded = await verifyBearerUser(req);
  if (!decoded) {
    return sendJson(res, 401, { error: 'Please sign in to load skill assessments.' });
  }

  const rawSkillId = (readQueryParam(req.query, 'skillId') || '').trim();
  if (!rawSkillId || !SAFE_SKILL_ID_PATTERN.test(rawSkillId)) {
    return sendJson(res, 400, { error: 'Invalid skillId parameter.' });
  }

  const skillName = readQueryParam(req.query, 'skillName')?.trim().slice(0, 120);
  const category = readQueryParam(req.query, 'category')?.trim().slice(0, 40);

  try {
    const profile = getAssessmentProfileForSkill(rawSkillId, skillName, category);
    const sanitized = sanitizeAssessmentProfile(profile);
    return sendJson(res, 200, sanitized);
  } catch (err) {
    console.error('Failed to load sanitized assessment profile:', err);
    return sendJson(res, 500, { error: 'Unable to load assessment profile.' });
  }
}
