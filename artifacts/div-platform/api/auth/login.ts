import { EMAIL_PATTERN, fail, methodNotAllowed, ok, readBody, withApi } from '../_lib/http.js';
import { verifyPassword } from '../_lib/auth.js';
import { createSession } from '../_lib/session.js';
import { findUserByEmail, publicUser } from '../_lib/users.js';

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'POST') {
    methodNotAllowed(res, ['POST']);
    return;
  }

  const body = readBody(req);
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!EMAIL_PATTERN.test(email) || !password) {
    fail(res, 400, 'Email and password are required.');
    return;
  }

  const user = await findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    fail(res, 401, 'Incorrect email or password.');
    return;
  }

  const session = await createSession(user);
  ok(res, { token: session.token, expiresAt: session.expiresAt, user: publicUser(user) });
});
