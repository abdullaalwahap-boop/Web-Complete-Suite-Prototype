// Small helpers shared by the Div API functions (Vercel Node runtime style:
// handlers receive (req, res) and reply with res.status(...).json(...)).

export type ApiReq = {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
};

export type ApiRes = {
  status: (code: number) => ApiRes;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
};

type Handler = (req: ApiReq, res: ApiRes) => Promise<void> | void;

export function withApi(handler: Handler): Handler {
  return async (req, res) => {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', 'content-type, authorization, x-admin-token');
    res.setHeader('access-control-allow-methods', 'GET, POST, OPTIONS');
    res.setHeader('cache-control', 'no-store');
    if ((req.method ?? 'GET').toUpperCase() === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    try {
      await handler(req, res);
    } catch (error) {
      console.error('[div-api] unhandled error', error);
      const message = error instanceof Error ? error.message : 'Unexpected server error';
      res.status(500).json({ error: 'Unexpected server error', detail: message });
    }
  };
}

export function ok(res: ApiRes, body: unknown, status = 200): void {
  res.status(status).json(body);
}

export function fail(res: ApiRes, status: number, error: string, extra?: Record<string, unknown>): void {
  res.status(status).json({ error, ...(extra ?? {}) });
}

export function methodNotAllowed(res: ApiRes, allowed: string[]): void {
  res.setHeader('allow', allowed.join(', '));
  fail(res, 405, `Method not allowed. Use ${allowed.join(' or ')}.`);
}

export function readBody(req: ApiReq): Record<string, unknown> {
  const raw = req.body;
  if (raw && typeof raw === 'object') return raw as Record<string, unknown>;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return {};
}

export function queryValue(req: ApiReq, name: string): string | undefined {
  const fromQuery = req.query?.[name];
  const value = Array.isArray(fromQuery) ? fromQuery[0] : fromQuery;
  if (typeof value === 'string') return value;
  if (req.url) {
    const url = new URL(req.url, 'http://localhost');
    const param = url.searchParams.get(name);
    if (param !== null) return param;
  }
  return undefined;
}

export function headerValue(req: ApiReq, name: string): string | undefined {
  const raw = req.headers?.[name.toLowerCase()] ?? req.headers?.[name];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return typeof value === 'string' ? value : undefined;
}

export function clientIp(req: ApiReq): string | undefined {
  const forwarded = headerValue(req, 'x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return headerValue(req, 'x-real-ip');
}

export function bearerToken(req: ApiReq): string | undefined {
  const auth = headerValue(req, 'authorization');
  if (!auth) return undefined;
  const match = /^Bearer\s+(.+)$/i.exec(auth.trim());
  return match ? match[1].trim() : undefined;
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
