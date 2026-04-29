# Vercel QA — monorepo `frontend/` + Next.js

## Target configuration

| Setting | Value |
|--------|--------|
| **Root Directory** | `frontend` preferred; repo root also supported |
| **Install Command override** | **Off** → `npm install` if Root Directory is `frontend`; root fallback uses `npm install && npm install --prefix frontend` |
| **Build Command override** | **Off** → `npm run build` if Root Directory is `frontend`; root fallback uses `npm run build --prefix frontend` |
| **Framework** | Next.js |

**`frontend/vercel.json`** sets `"installCommand": "npm install"` and `"buildCommand": "npm run build"` for the preferred Root Directory `frontend` setup.

**`vercel.json`** at the repo root is a fallback for projects connected with the repo root as Root Directory. It installs root dependencies first so Vercel can detect the Next.js framework, then installs and builds `frontend` with `--prefix frontend` and outputs `frontend/.next`.

## `frontend/frontend/package.json` / exit 254

**Cause:** Install or build runs **inside** `frontend/` (correct), but the command also uses **`--prefix frontend`** or **`cd frontend`**, so npm looks for **`frontend/frontend`**.

**Common source:** Vercel **Framework Settings** with **Install Command** / **Build Command** override still set to `npm install --prefix frontend` or `npm run build --prefix frontend`.

**Fix:** Turn **Override OFF** for both commands (or set them to exactly `npm install` and `npm run build` with no `--prefix`).

## Repo check

```bash
rg "prefix frontend" --glob '!node_modules'
```

Only root **`package.json`** local scripts, root **`vercel.json`**, and these docs should mention `--prefix frontend`; **`frontend/vercel.json`** must not.

Root **`package.json`** `--prefix frontend` appears only in **local** scripts (`npm run build --prefix frontend`); Vercel does not use those unless you wrongly point Build Command at them.

## Site-wide password gate (preview / pre-launch)

When Vercel **Password Protection** is not available on the plan, the app enforces a lightweight gate at the network edge via **`frontend/proxy.ts`** (Next.js 16’s name for the file that used to be `middleware.ts`).

### If the live site does **not** ask for a password

The gate is **off** whenever **`SITE_PASSWORD`** is missing or empty in the **deployment environment**. Common causes:

1. **Variable only exists in `.env.local` on your laptop** — that file is **not** used by Vercel’s Edge runtime for `proxy.ts`. You must add the same name in the Vercel UI. See [Vercel: Environment variables](https://vercel.com/docs/projects/environment-variables) and [Next.js discussion of Edge + `.env`](https://github.com/vercel/next.js/issues/67296).
2. **Variable is scoped to the wrong environment** — e.g. only **Preview** is checked but you are opening the **Production** URL (or the reverse). Edit the variable and enable **Production**, **Preview**, and/or **Development** as needed.
3. **No redeploy after saving** — save the variable, then **Deployments → … → Redeploy** (optionally “Clear cache and redeploy”).

During `next build` on Vercel, the build log prints a **`[rebase] SITE_PASSWORD is unset`** warning when the gate will be disabled for that deployment.

| Vercel env var | Required | Notes |
|----------------|----------|--------|
| **`SITE_PASSWORD`** | To enable the gate | Non-empty string. Visitors are redirected to `/site-password`, then receive an **httpOnly** cookie after a correct submission. |
| *(none else)* | — | Cookie value is derived from the password; changing **`SITE_PASSWORD`** invalidates existing cookies. |

**Local development:** Leave **`SITE_PASSWORD`** unset (or empty) so the middleware no-ops and the site is open.

**Remove later:** Delete `frontend/proxy.ts`, `frontend/lib/site-access.ts`, `frontend/app/site-password/`, `frontend/app/api/site-access/`, revert the conditional branch in `frontend/app/layout.tsx`, and remove **`SITE_PASSWORD`** from Vercel.

**Optional:** Tools and scripts can pass **`Authorization: Basic`** with any username and the site password (after the first `:`) to skip the cookie flow.

See **`frontend/.env.example`** for a copy-paste name and dashboard hints.

### Manual QA (local)

1. **Build and run with the gate on** (pick a free port if `3999` is taken):

   ```bash
   cd frontend
   SITE_PASSWORD='your-test-secret' npm run build
   SITE_PASSWORD='your-test-secret' npx next start -p 3999 -H 127.0.0.1
   ```

2. **Checks** (replace the password in JSON with the same value as `SITE_PASSWORD`):

   - `curl -sSI http://127.0.0.1:3999/` → `307` and `location: /site-password?next=%2F`
   - `curl -sSI 'http://127.0.0.1:3999/about?x=1'` → `location` should include **only** `next=` (no stray `x=1` on the gate URL)
   - Wrong password: `curl -sS -X POST http://127.0.0.1:3999/api/site-access -H 'Content-Type: application/json' -d '{"password":"wrong","next":"/"}'` → `401`
   - Good password: same URL with correct `password` → `200` and a `set-cookie: site_preview_access=...`
   - With cookie jar: `curl -c cj.txt ...` (POST as above) then `curl -b cj.txt -o /dev/null -w '%{http_code}' http://127.0.0.1:3999/about` → `200`
   - Basic auth: `curl -H "Authorization: Basic $(printf 'u:your-test-secret' | base64)" -o /dev/null -w '%{http_code}' http://127.0.0.1:3999/` → `200`
   - `curl -o /dev/null -w '%{http_code}' http://127.0.0.1:3999/favicon.ico` → `200` (static path not blocked)

3. **Gate off:** run `npx next start` **without** `SITE_PASSWORD` → `curl -sSI http://127.0.0.1:3999/` should **not** redirect to `/site-password`.

If a previous server is still bound to the port, you will hit **stale** behavior — free the port (`lsof -ti :3999 | xargs kill -9`) before starting again.
