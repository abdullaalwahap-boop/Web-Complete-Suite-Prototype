import { bearerToken, fail, methodNotAllowed, ok, withApi } from '../_lib/http.js';
import { destroySession } from '../_lib/session.js';

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'POST') {
    methodNotAllowed(res, ['POST']);
    return;
  }

  const token = bearerToken(req);
  if (!token) {
    fail(res, 401, 'Missing bearer token.');
    return;
  }

  await destroySession(token);
  ok(res, { status: 'signed-out' });
});
