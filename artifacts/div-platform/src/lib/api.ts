// Thin client for the Div API (api/ in the repo root).
// In production the site and the API share a domain, so the default base is
// `/api`. On the static GitHub Pages build there is no API: callers fall back
// to the bundled sample data.

import type { Developer } from '@/data/developers';
import type { Template } from '@/data/templates';

const rawBase =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? `${import.meta.env.BASE_URL}api`;

export const API_BASE = rawBase.replace(/\/+$/, '');

export class ApiRequestError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'content-type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const message =
      (payload as { error?: string } | null)?.error ?? `Request failed (${response.status})`;
    throw new ApiRequestError(response.status, message);
  }

  return payload as T;
}

export type DeveloperQuery = {
  q?: string;
  specialization?: string;
  available?: boolean;
  sort?: 'rating' | 'reviews' | 'name' | 'price';
};

export async function fetchDevelopers(query: DeveloperQuery = {}): Promise<Developer[]> {
  const params = new URLSearchParams();
  if (query.q) params.set('q', query.q);
  if (query.specialization) params.set('specialization', query.specialization);
  if (query.available !== undefined) params.set('available', String(query.available));
  if (query.sort) params.set('sort', query.sort);
  const suffix = params.toString() ? `?${params.toString()}` : '';
  const data = await request<{ developers: Developer[] }>(`/developers${suffix}`);
  return data.developers;
}

export async function fetchTemplates(category?: string): Promise<Template[]> {
  const suffix = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  const data = await request<{ templates: Template[] }>(`/templates${suffix}`);
  return data.templates;
}

export type Stats = {
  developers: number;
  availableDevelopers: number;
  templates: number;
  bySpecialization: Record<string, number>;
  inquiries: number;
};

export async function fetchStats(): Promise<Stats> {
  return request<Stats>('/stats');
}

export type InquiryInput = {
  developerId: string;
  developerName: string;
  visitorName: string;
  visitorEmail: string;
  projectDescription: string;
};

export async function createInquiry(input: InquiryInput): Promise<{ id: string; createdAt: string }> {
  return request<{ id: string; createdAt: string }>('/inquiries', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export type ApiUser = {
  id: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email: string;
};

export type AuthResult = { token: string; expiresAt: string; user: ApiUser };

const TOKEN_KEY = 'div.auth.token';

export function readToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function storeToken(token: string | null): void {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable */
  }
}

export async function registerAccount(input: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}): Promise<AuthResult> {
  return request<AuthResult>('/auth/register', { method: 'POST', body: JSON.stringify(input) });
}

export async function loginAccount(input: { email: string; password: string }): Promise<AuthResult> {
  return request<AuthResult>('/auth/login', { method: 'POST', body: JSON.stringify(input) });
}

export async function currentUser(token: string): Promise<{ user: ApiUser; expiresAt: string }> {
  return request<{ user: ApiUser; expiresAt: string }>('/auth/me', {
    headers: { authorization: `Bearer ${token}` },
  });
}

export async function logoutAccount(token: string): Promise<void> {
  await request('/auth/logout', { method: 'POST', headers: { authorization: `Bearer ${token}` } });
}
