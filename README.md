# Web Complete Suite (Div) - static prototype

Div is a marketplace that connects people and businesses with independent web developers, plus a library of free React component templates.

Live prototype: https://abdullaalwahap-boop.github.io/Web-Complete-Suite-Prototype/

The live version is a static front-end. Developer profiles, ratings and prices are sample data. The contact form has no server on GitHub Pages, so it shows a demo confirmation and stores nothing. The WhatsApp numbers are placeholders.

## Run locally
```
pnpm install
cd artifacts/div-platform
PORT=5173 BASE_PATH=/ pnpm dev
```
The full project also includes `artifacts/api-server` (contact inquiries, needs DATABASE_URL) and `artifacts/mockup-sandbox`.

## Fixes for the prototype
- Broken Oasis Resort template image replaced.
- Logo and favicon paths work under a sub-path (GitHub Pages).
- Placeholder "built on Replit" page description replaced.
- Contact form falls back to a demo confirmation when no API exists.
- PORT and BASE_PATH now have defaults for the Vite config.
