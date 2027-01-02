import path from 'path';
import express, { type Request, type Response } from 'express';
import verifyRoleHandler from './api/auth/verify-role.ts';
import coverageHandler from './api/assessments/coverage.ts';
import skillProfileHandler from './api/assessments/[skillId].ts';
import gradeHandler from './api/assessments/grade.ts';
import type { ApiRequest, ApiResponse } from './api/_lib/auth.ts';

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';

function toApiRequest(req: Request, extraQuery?: Record<string, string | string[] | undefined>): ApiRequest {
  return {
    method: req.method,
    headers: req.headers,
    query: {
      ...(req.query as Record<string, string | string[] | undefined>),
      ...(extraQuery || {}),
    },
    body: req.body,
  };
}

function toApiResponse(res: Response): ApiResponse {
  const adapter: ApiResponse = {
    status(code: number) {
      res.status(code);
      return adapter;
    },
    setHeader(name: string, value: string) {
      res.setHeader(name, value);
    },
    json(body: unknown) {
      res.json(body);
    },
    end() {
      res.end();
    },
  };
  return adapter;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Mount server API routes (mirroring Vercel /api/* serverless endpoints)
  app.all('/api/auth/verify-role', (req, res) => {
    void verifyRoleHandler(toApiRequest(req), toApiResponse(res));
  });

  app.all('/api/assessments/coverage', (req, res) => {
    void coverageHandler(toApiRequest(req), toApiResponse(res));
  });

  app.all('/api/assessments/grade', (req, res) => {
    void gradeHandler(toApiRequest(req), toApiResponse(res));
  });

  app.all('/api/assessments/:skillId', (req, res) => {
    const rawSkillId = req.params.skillId;
    const skillId = Array.isArray(rawSkillId) ? rawSkillId[0] : rawSkillId;
    void skillProfileHandler(toApiRequest(req, { skillId }), toApiResponse(res));
  });

  // Return JSON 404 for unknown /api/* paths so they never fall through to index.html
  app.all('/api/{*splat}', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(process.cwd(), 'dist');
    const seoRouteSlugs = ['career-pathways', 'skill-assessments', 'for-schools', 'faq', 'login'];
    for (const slug of seoRouteSlugs) {
      app.get(`/${slug}`, (_req, res) => {
        res.sendFile(path.join(distDir, slug, 'index.html'));
      });
      app.get(`/${slug}/`, (_req, res) => {
        res.sendFile(path.join(distDir, slug, 'index.html'));
      });
    }
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Kaushal Setu server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
