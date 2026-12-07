import crypto from 'node:crypto';
import { EMAIL_PATTERN, fail, methodNotAllowed, ok, readBody, withApi } from '../_lib/http.js';
import { hashPassword } from '../_lib/auth.js';
import { createSession } from '../_lib/session.js';
import { findUserByEmail, publicUser, saveUser } from '../_lib/users.js';

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'POST') {
    methodNotAllowed(res, ['POST']);
    return;
  }

  const body = readBody(req);
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!firstName) return fail(res, 400, 'First name is required.');
  if (!EMAIL_PATTERN.test(email)) return fail(res, 400, 'A valid email address is required.');
  if (password.length < 8) return fail(res, 400, 'Password must be at least 8 characters.');

  const existing = await findUserByEmail(email);
  if (existing) {
    fail(res, 409, 'An account with this email already exists. Try logging in instead.');
    return;
  }

  const user = {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  await saveUser(user);
  const session = await createSession(user);

  ok(res, { token: session.token, expiresAt: session.expiresAt, user: publicUser(user) }, 201);
});
