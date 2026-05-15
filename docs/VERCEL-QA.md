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

## Admin directory (`/admin`)

The public marketing site is **not** password-protected. **`ADMIN_PASSWORD`** (see **`frontend/.env.example`**) gates **`/admin`** only: visitors sign in on that route and receive an **httpOnly** session cookie scoped to `/admin`.

For staging-wide locks, use **Vercel Password Protection** or similar at the platform level instead of app-level env vars.
