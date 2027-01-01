import {
  type ApiRequest,
  type ApiResponse,
  isConfiguredAdminEmail,
  sendJson,
  verifyBearerUser,
} from '../_lib/auth.ts';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const decoded = await verifyBearerUser(req);
  if (!decoded) {
    return sendJson(res, 401, { error: 'Valid Firebase authentication token required.' });
  }

  const emailVerified = Boolean(decoded.email_verified);
  const { isAdmin, configured } = isConfiguredAdminEmail(decoded.email, emailVerified);

  return sendJson(res, 200, {
    isAdmin,
    emailVerified,
    configured,
  });
}
