# EE Association · CET — `/admin` setup (Cloudflare Workers)

The backend lives in `worker/index.js` — a Cloudflare Worker that serves `dist/` as static assets and exposes a password-protected content API. **No Supabase, no external database, and no keys in your public GitHub repo.**

Content and uploaded images are stored in one Cloudflare KV namespace. The admin password is a Cloudflare secret set via CLI (never committed to GitHub).

## Status: live

The `ee-association` Worker is deployed at `https://ee-association.i-am-bharath-r-p.workers.dev`.
- KV namespace `EE_CONTENT` is created and bound as `CONTENT` in `wrangler.toml`.
- `ADMIN_PASSWORD` is set as a Worker secret (never in GitHub).
- Future pushes to GitHub automatically run `npm run build` and `npx wrangler deploy`.

To change the admin password: `npx wrangler secret put ADMIN_PASSWORD`.

### If you need to set it up from scratch again

```powershell
npx wrangler login
npx wrangler kv namespace create EE_CONTENT
# copy the printed id into wrangler.toml
npx wrangler secret put ADMIN_PASSWORD
npx wrangler deploy
```

## Using `/admin`

`/admin` is hidden from the navigation; open it by typing `/admin` in the URL bar.

- **Events & workshops** — add, edit or delete events in any group, with optional poster image uploads
- **Placements** — edit the headline figures and poster categories, upload official posters into the reel
- **Contacts & links** — secretary/joint secretary, Instagram, email and S1–S8 Drive links
- **Manifesto progress** — set completion %, edit descriptions and focus areas for all 11 commitments
- **Save draft** keeps changes private; **Save & publish** makes them live on the public site immediately

Uploads go to `/assets/<id>` and are served by the same Worker with long-lived cache headers.

## Local development

```powershell
npm run build
npm run dev
```

`dev.mjs` emulates the Worker API locally: content is saved to `admin-data.json` and uploads to `.dev-assets/`. The local admin password is `cet-ee-admin` unless you set `$env:ADMIN_PASSWORD` first. Open `http://localhost:3000/admin`.

Both files are gitignored so local test content never reaches GitHub.

## If the site is ever hosted as pure static files (no Worker)

`/admin` automatically falls back to **local demo mode**: a UI-only passphrase (`cet-ee-admin` in `dist/supabase-config.js`), `localStorage` preview, and **Download data.js / association.js** buttons so you can replace those files in `dist/` and redeploy. This mode is not real security.

An optional Supabase backend is also still implemented in `dist/lib/supabase-client.js` and `supabase/schema.sql` if you ever prefer Supabase; it activates only when `url` and `anonKey` are filled in `dist/supabase-config.js`.
