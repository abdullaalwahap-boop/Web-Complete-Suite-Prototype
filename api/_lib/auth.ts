// Password hashing and session tokens for the Div API.
// scrypt comes from Node's standard library, so there is no extra dependency.

import crypto from 'node:crypto';

const KEY_LENGTH = 64;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return 'scrypt$' + salt + '$' + derived;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const salt = parts[1];
  const expected = parts[2];
  const derived = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
  const a = Buffer.from(derived, 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function newToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function sha256(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function userKeyForEmail(email: string): string {
  return 'users/' + sha256(email.trim().toLowerCase()) + '.json';
}

export function sessionKeyForToken(token: string): string {
  return 'sessions/' + sha256(token) + '.json';
}
