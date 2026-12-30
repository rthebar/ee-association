# EE Association · CET

Static site + Cloudflare Worker backend for the EE Association, CET.

- `dist/` — the built site (static HTML/CSS/JS, incl. hidden `/admin` editor)
- `worker/index.js` — Cloudflare Worker: static asset serving, password-protected `/api/*`, `/assets/*` uploads
- `wrangler.toml` — Worker `ee-association` + KV namespace `EE_CONTENT` + `[assets]` from `dist/`
- `build.mjs` — generates the 11 manifesto detail pages and validates links/redirects
- `dev.mjs` — local dev server emulating the Worker API
- `SETUP.md` — full deployment and admin setup instructions

## Local run

```powershell
npm run build
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin` (local password `cet-ee-admin`, or set `$env:ADMIN_PASSWORD`).

## Deploy to Cloudflare Workers

See `SETUP.md`. In short: create the `EE_CONTENT` KV namespace, put its ID in `wrangler.toml`, set `ADMIN_PASSWORD` as a Worker secret, then `npx wrangler deploy`. No secrets are stored in this repo.
