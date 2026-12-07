// Local development server for the Div API.
//
//   DIV_STORE_DIR=/tmp/div-store npx tsx api/_lib/dev-server.ts
//
// It maps the same files Vercel turns into serverless functions, so what runs
// here is the code that runs in production (only the storage backend differs:
// a local folder instead of Vercel Blob).

import http from 'node:http';

const ROUTES: Record<string, () => Promise<{ default: Function }>> = {
  '/api/healthz': () => import('../healthz.js'),
  '/api/developers': () => import('../developers.js'),
  '/api/templates': () => import('../templates.js'),
  '/api/stats': () => import('../stats.js'),
  '/api/inquiries': () => import('../inquiries.js'),
  '/api/auth/register': () => import('../auth/register.js'),
  '/api/auth/login': () => import('../auth/login.js'),
  '/api/auth/me': () => import('../auth/me.js'),
  '/api/auth/logout': () => import('../auth/logout.js'),
};

const port = Number(process.env.PORT ?? 3001);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const loader = ROUTES[pathname];

  if (!loader) {
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: `No API route for ${pathname}` }));
    return;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const raw = Buffer.concat(chunks).toString('utf8');
  let body: unknown = {};
  if (raw) {
    try {
      body = JSON.parse(raw);
    } catch {
      body = raw;
    }
  }

  const query: Record<string, string> = {};
  for (const [key, value] of url.searchParams) query[key] = value;

  const apiReq = { method: req.method, url: req.url, headers: req.headers, query, body };

  const apiRes = {
    status(code: number) {
      res.statusCode = code;
      return apiRes;
    },
    json(payload: unknown) {
      res.setHeader('content-type', 'application/json; charset=utf-8');
      res.end(JSON.stringify(payload));
    },
    setHeader(name: string, value: string) {
      res.setHeader(name, value);
    },
    end() {
      res.end();
    },
  };

  try {
    const mod = await loader();
    await mod.default(apiReq, apiRes);
  } catch (error) {
    console.error('[dev-server]', error);
    if (!res.writableEnded) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Dev server error', detail: String(error) }));
    }
  }
});

server.listen(port, () => {
  console.log(`Div API dev server on http://localhost:${port}`);
});
