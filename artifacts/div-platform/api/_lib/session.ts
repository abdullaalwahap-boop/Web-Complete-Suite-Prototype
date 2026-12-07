import { newToken, sessionKeyForToken } from './auth.js';
import { readJSON, removePath, writeJSON } from './store.js';
import type { UserRecord } from './users.js';

export type SessionRecord = {
  userId: string;
  email: string;
  name: string;
  createdAt: string;
  expiresAt: string;
};

const TTL_DAYS = 30;

export async function createSession(user: UserRecord): Promise<{ token: string; expiresAt: string }> {
  const token = newToken();
  const expiresAt = new Date(Date.now() + TTL_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const record: SessionRecord = {
    userId: user.id,
    email: user.email,
    name: `${user.firstName} ${user.lastName}`.trim(),
    createdAt: new Date().toISOString(),
    expiresAt,
  };
  await writeJSON(sessionKeyForToken(token), record);
  return { token, expiresAt };
}

export async function readSession(token: string): Promise<SessionRecord | null> {
  const record = await readJSON<SessionRecord>(sessionKeyForToken(token));
  if (!record) return null;
  if (Date.parse(record.expiresAt) < Date.now()) {
    await removePath(sessionKeyForToken(token));
    return null;
  }
  return record;
}

export async function destroySession(token: string): Promise<void> {
  await removePath(sessionKeyForToken(token));
}
