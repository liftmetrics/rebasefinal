# Vercel QA — monorepo `frontend/` + Next.js

## Target configuration

| Setting | Value |
|--------|--------|
| **Root Directory** | `frontend` |
| **Install Command override** | **Off** → `npm install` |
| **Build Command override** | **Off** → `npm run build` |
| **Framework** | Next.js |

**`frontend/vercel.json`** sets `"installCommand": "npm install"` and `"buildCommand": "npm run build"` (no `--prefix`). If the deploy log still shows `npm install --prefix frontend`, the **Vercel dashboard** is overriding this — see **`VERCEL-DASHBOARD-FIX.md`**.

## `frontend/frontend/package.json` / exit 254

**Cause:** Install or build runs **inside** `frontend/` (correct), but the command also uses **`--prefix frontend`** or **`cd frontend`**, so npm looks for **`frontend/frontend`**.

**Common source:** Vercel **Framework Settings** with **Install Command** / **Build Command** override still set to `npm install --prefix frontend` or `npm run build --prefix frontend`.

**Fix:** Turn **Override OFF** for both commands (or set them to exactly `npm install` and `npm run build` with no `--prefix`).

## Repo check

```bash
rg "prefix frontend" --glob '!node_modules'
```

Only root **`package.json`** local scripts and these docs should mention `--prefix frontend`; **`frontend/vercel.json`** must not.

Root **`package.json`** `--prefix frontend` appears only in **local** scripts (`npm run build --prefix frontend`); Vercel does not use those unless you wrongly point Build Command at them.
