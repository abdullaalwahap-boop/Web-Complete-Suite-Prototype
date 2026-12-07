// Persistence for the Div API.
//
// Production: Vercel Blob object storage (a private store; the SDK adds
// BLOB_READ_WRITE_TOKEN to the project automatically when the store is created).
// Local development: a plain folder on disk (DIV_STORE_DIR), so `dev-server.ts`
// can run the exact same handlers without any cloud credentials.

import fs from 'node:fs';
import path from 'node:path';

const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN;
const LOCAL_DIR = process.env.DIV_STORE_DIR;

export function storageMode(): 'vercel-blob' | 'local-fs' | 'unconfigured' {
  if (BLOB_TOKEN) return 'vercel-blob';
  if (LOCAL_DIR) return 'local-fs';
  return 'unconfigured';
}

function localPath(pathname: string): string {
  const root = LOCAL_DIR ?? path.join(process.cwd(), '.div-store');
  const safe = pathname.replace(/\.\./g, '').replace(/^\/+/, '');
  return path.join(root, safe);
}

async function blobSdk() {
  return import('@vercel/blob');
}

export async function writeJSON(pathname: string, data: unknown): Promise<void> {
  const text = JSON.stringify(data);
  if (BLOB_TOKEN) {
    const { put } = await blobSdk();
    await put(pathname, text, {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      token: BLOB_TOKEN,
    });
    return;
  }
  const file = localPath(pathname);
  await fs.promises.mkdir(path.dirname(file), { recursive: true });
  await fs.promises.writeFile(file, text, 'utf8');
}

export async function readJSON<T>(pathname: string): Promise<T | null> {
  if (BLOB_TOKEN) {
    const { get } = await blobSdk();
    const result = await get(pathname, { access: 'private', token: BLOB_TOKEN });
    if (!result || !result.stream) return null;
    const text = await new Response(result.stream).text();
    try {
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  }
  try {
    const text = await fs.promises.readFile(localPath(pathname), 'utf8');
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export async function listPrefix(prefix: string, limit = 200): Promise<string[]> {
  if (BLOB_TOKEN) {
    const { list } = await blobSdk();
    const pathnames: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, limit: Math.min(1000, limit), cursor, token: BLOB_TOKEN });
      for (const blob of page.blobs) pathnames.push(blob.pathname);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor && pathnames.length < limit);
    return pathnames.slice(0, limit);
  }
  const dir = localPath(prefix);
  try {
    const names = await fs.promises.readdir(dir);
    return names.map((name) => prefix + name).slice(0, limit);
  } catch {
    return [];
  }
}

export async function removePath(pathname: string): Promise<void> {
  if (BLOB_TOKEN) {
    const { del } = await blobSdk();
    await del(pathname, { token: BLOB_TOKEN });
    return;
  }
  try {
    await fs.promises.unlink(localPath(pathname));
  } catch {
    /* already gone */
  }
}
