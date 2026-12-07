import { bearerToken, fail, methodNotAllowed, ok, withApi } from '../_lib/http.js';
import { readSession } from '../_lib/session.js';

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }

  const token = bearerToken(req);
  if (!token) {
    fail(res, 401, 'Missing bearer token.');
    return;
  }

  const session = await readSession(token);
  if (!session) {
    fail(res, 401, 'Session expired or invalid.');
    return;
  }

  ok(res, {
    user: { id: session.userId, name: session.name, email: session.email },
    expiresAt: session.expiresAt,
  });
});
