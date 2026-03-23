# Rebase (rebase-v1)

Next.js site lives in **`frontend/`**.

## Deploy on Vercel

**Root Directory must be `frontend`.**

1. Project → **Settings** → **General** → **Root Directory** → enter **`frontend`** → Save.
2. Leave **Install Command** and **Build Command** empty (defaults: `npm install` and `npm run build` run **inside** `frontend/`).

Do **not** set a root `vercel.json` install command like `npm install --prefix frontend` while Root Directory is `frontend` — that makes npm look for `frontend/frontend/package.json` and fails.

The repo root **`package.json`** still lists **`next`** for local/monorepo scripts; Vercel uses **`frontend/package.json`** once Root Directory is set.

After connecting the Git repo, redeploy. Env vars for Supabase belong in Vercel → Settings → Environment Variables (see `frontend/lib/supabaseClient.ts`).

### If you see: `npm install --prefix frontend` → exit 254 / `frontend/frontend/package.json`

That command only works from the **repo root**. If **Root Directory** is **`frontend`**, npm runs **inside** `frontend/` already, so `--prefix frontend` wrongly becomes `frontend/frontend/`.

**Fix:**

1. Vercel → your project → **Settings** → **General** (or **Build and Deployment**).
2. Find **Build & Development Settings** → **Install Command**.
3. **Turn off** the override (use “Default” / empty) **or** set it to exactly: `npm install` (no `--prefix`).
4. Same for **Build Command**: default or `npm run build` only.
5. Save and **Redeploy**.

This repo includes **`frontend/vercel.json`** with `npm install` + `npm run build` so the correct commands are versioned when Root Directory = `frontend`. If the dashboard still overrides them, clear the dashboard override as above.
