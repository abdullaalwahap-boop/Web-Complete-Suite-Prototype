# Div — Web Complete Suite

Div is a marketplace that connects people and businesses with independent web
developers, plus a library of free React component templates.

- Live app (site + API on one domain): https://div-platform-suite.vercel.app
- Static preview (front end only, no server): https://abdullaalwahap-boop.github.io/Web-Complete-Suite-Prototype/

Developer profiles, ratings and prices are sample data. The contact form and the
login page talk to the Div API in `api/`.

## What is where

```
artifacts/div-platform/api/   Div API — serverless functions (Vercel Node runtime)
  healthz.ts                GET  /api/healthz
  developers.ts             GET  /api/developers?q=&specialization=&available=&sort=
  templates.ts              GET  /api/templates?q=&category=
  stats.ts                  GET  /api/stats
  inquiries.ts              POST /api/inquiries (public), GET /api/inquiries (admin token)
  auth/register.ts          POST /api/auth/register
  auth/login.ts             POST /api/auth/login
  auth/me.ts                GET  /api/auth/me (Bearer token)
  auth/logout.ts            POST /api/auth/logout (Bearer token)
  _lib/                     storage, hashing, sessions, catalog data, local dev server
artifacts/div-platform/     React + Vite + Tailwind front end
artifacts/api-server/       Original Replit Express server (kept for reference, not deployed)
lib/                        Shared codegen packages from the Replit export
```

## Backend notes

- Storage: inquiries, accounts and sessions are stored as JSON objects in
  Vercel Blob (a private store; `BLOB_READ_WRITE_TOKEN` is injected by Vercel
  when the store is connected to the project). No database account or card is
  needed.
- Passwords: scrypt (`node:crypto`) with a per-user salt. Sessions are random
  256-bit bearer tokens; only their SHA-256 hash is stored.
- Catalog: developers and templates are served from `api/_lib/catalog.ts`,
  seeded from the sample data the prototype shipped with.
- Admin listing: `GET /api/inquiries` requires the `x-admin-token` header
  matching the `ADMIN_TOKEN` environment variable. Submissions are also visible
  in the Vercel Blob browser (Storage, then the Div store).

## Run locally

```bash
pnpm install

# terminal 1 - API on http://localhost:3001 (writes to .div-store/)
DIV_STORE_DIR=.div-store pnpm api:dev

# terminal 2 - front end on http://localhost:5173, /api proxied to the API
cd artifacts/div-platform && PORT=5173 BASE_PATH=/ pnpm dev
```

## Deploy

`vercel.json` builds `artifacts/div-platform` and serves `api/` as serverless
functions, so the site and the API share one domain. Environment variables:

| Name | Needed for | Where it comes from |
| --- | --- | --- |
| `BLOB_READ_WRITE_TOKEN` | persistence | added automatically by the Vercel Blob store |
| `ADMIN_TOKEN` | `GET /api/inquiries` | any long random string you choose |

## Static build

`cd artifacts/div-platform && BASE_PATH=/ pnpm build` produces `dist/public`.
Without an API the front end falls back to the bundled sample data, which is how
the GitHub Pages preview works.
