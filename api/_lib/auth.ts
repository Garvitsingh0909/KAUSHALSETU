import fs from 'fs';
import path from 'path';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { type DecodedIdToken, getAuth } from 'firebase-admin/auth';

export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
}

let cachedProjectId: string | null = null;

function resolveFirebaseProjectId(): string {
  if (cachedProjectId) return cachedProjectId;

  const fromEnv =
    process.env.FIREBASE_PROJECT_ID ||
    process.env.GOOGLE_CLOUD_PROJECT ||
    process.env.VITE_FIREBASE_PROJECT_ID;
  if (fromEnv && fromEnv.trim()) {
    cachedProjectId = fromEnv.trim();
    return cachedProjectId;
  }

  try {
    const cfgPath = path.join(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as { projectId?: string };
      if (parsed.projectId && typeof parsed.projectId === 'string') {
        cachedProjectId = parsed.projectId;
        return cachedProjectId;
      }
    }
  } catch {
    // Fallback below if running in an environment without firebase-applet-config.json
  }

  throw new Error('FIREBASE_PROJECT_ID is not configured on the server.');
}

function getAdminAuth() {
  const projectId = resolveFirebaseProjectId();
  const app = getApps().length > 0 ? getApp() : initializeApp({ projectId });
  return getAuth(app);
}

export function setSecurityHeaders(res: ApiResponse): void {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

export function sendJson(res: ApiResponse, statusCode: number, payload: unknown): void {
  setSecurityHeaders(res);
  res.status(statusCode).json(payload);
}

export function readQueryParam(
  query: ApiRequest['query'],
  key: string
): string | undefined {
  const raw = query?.[key];
  if (typeof raw === 'string') return raw;
  if (Array.isArray(raw) && typeof raw[0] === 'string') return raw[0];
  return undefined;
}

export function parseJsonBody(req: ApiRequest): Record<string, unknown> {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object' && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  return {};
}

export function getBearerToken(req: ApiRequest): string | null {
  const header = req.headers.authorization || req.headers.Authorization;
  const value = Array.isArray(header) ? header[0] : header;
  if (!value || !value.startsWith('Bearer ')) return null;
  const token = value.slice(7).trim();
  return token.length > 0 ? token : null;
}

export async function verifyBearerUser(req: ApiRequest): Promise<DecodedIdToken | null> {
  const token = getBearerToken(req);
  if (!token) return null;
  try {
    return await getAdminAuth().verifyIdToken(token);
  } catch {
    return null;
  }
}

export function isConfiguredAdminEmail(
  email: string | undefined,
  emailVerified: boolean | undefined
): { isAdmin: boolean; configured: boolean } {
  const configuredEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (!configuredEmail) {
    return { isAdmin: false, configured: false };
  }
  const normalizedUserEmail = (email || '').trim().toLowerCase();
  const isAdmin = Boolean(
    emailVerified && normalizedUserEmail && normalizedUserEmail === configuredEmail
  );
  return { isAdmin, configured: true };
}
