import { computeAssessmentCoverage } from '../../server-data/assessmentDatabase.ts';
import { SKILLS_DB } from '../../src/data/skills.ts';
import { type ApiRequest, type ApiResponse, sendJson, verifyBearerUser } from '../_lib/auth.ts';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const decoded = await verifyBearerUser(req);
  if (!decoded) {
    return sendJson(res, 401, { error: 'Please sign in to access assessment coverage.' });
  }

  try {
    const result = computeAssessmentCoverage(SKILLS_DB);
    return sendJson(res, 200, result);
  } catch (err) {
    console.error('Failed to compute assessment coverage:', err);
    return sendJson(res, 500, { error: 'Unable to compute assessment coverage.' });
  }
}
