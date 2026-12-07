import { readJSON, writeJSON } from './store.js';
import { userKeyForEmail } from './auth.js';

export type UserRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  return readJSON<UserRecord>(userKeyForEmail(email));
}

export async function saveUser(user: UserRecord): Promise<void> {
  await writeJSON(userKeyForEmail(user.email), user);
}

export function publicUser(user: UserRecord) {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    createdAt: user.createdAt,
  };
}
