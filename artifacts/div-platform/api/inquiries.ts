import { clientIp, EMAIL_PATTERN, fail, headerValue, methodNotAllowed, ok, readBody, withApi } from './_lib/http.js';
import { listPrefix, readJSON, writeJSON } from './_lib/store.js';
import crypto from 'node:crypto';

type Inquiry = {
  id: string;
  developerId: string;
  developerName: string;
  visitorName: string;
  visitorEmail: string;
  projectDescription: string;
  createdAt: string;
  source: string;
  userAgent?: string;
  ip?: string;
};

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export default withApi(async (req, res) => {
  const method = (req.method ?? 'GET').toUpperCase();

  if (method === 'POST') {
    const body = readBody(req);

    const developerId = text(body.developerId);
    const developerName = text(body.developerName);
    const visitorName = text(body.visitorName);
    const visitorEmail = text(body.visitorEmail);
    const projectDescription = text(body.projectDescription);

    const errors: string[] = [];
    if (!developerId) errors.push('developerId is required.');
    if (!developerName) errors.push('developerName is required.');
    if (!visitorName) errors.push('Your name is required.');
    if (!EMAIL_PATTERN.test(visitorEmail)) errors.push('A valid email address is required.');
    if (projectDescription.length < 20) errors.push('Project description must be at least 20 characters.');
    if (visitorName.length > 120) errors.push('Name is too long.');
    if (projectDescription.length > 4000) errors.push('Project description is too long (4000 characters max).');

    if (errors.length > 0) {
      fail(res, 400, errors[0], { errors });
      return;
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const inquiry: Inquiry = {
      id,
      developerId,
      developerName,
      visitorName,
      visitorEmail,
      projectDescription,
      createdAt,
      source: 'div-platform',
      userAgent: headerValue(req, 'user-agent'),
      ip: clientIp(req),
    };

    await writeJSON(`inquiries/${createdAt.replace(/[:.]/g, '-')}-${id}.json`, inquiry);

    ok(res, { id, createdAt, status: 'received' }, 201);
    return;
  }

  if (method === 'GET') {
    const adminToken = process.env.ADMIN_TOKEN;
    const provided = headerValue(req, 'x-admin-token');
    if (!adminToken) {
      fail(res, 503, 'Admin listing is disabled: set the ADMIN_TOKEN environment variable.');
      return;
    }
    if (!provided || provided !== adminToken) {
      fail(res, 401, 'Unauthorized. Send the admin token in the x-admin-token header.');
      return;
    }

    const pathnames = await listPrefix('inquiries/', 300);
    const records = await Promise.all(pathnames.map((name) => readJSON<Inquiry>(name)));
    const inquiries = records
      .filter((row): row is Inquiry => Boolean(row))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

    ok(res, { count: inquiries.length, inquiries });
    return;
  }

  methodNotAllowed(res, ['GET', 'POST']);
});
