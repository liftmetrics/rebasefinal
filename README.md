# Rebase (rebase-v1)

Next.js site lives in **`frontend/`**.

## Deploy on Vercel

**Root Directory must be `frontend`.**

1. Project → **Settings** → **General** → **Root Directory** → enter **`frontend`** → Save.
2. Leave **Install Command** and **Build Command** empty (defaults: `npm install` and `npm run build` run **inside** `frontend/`).

Do **not** set a root `vercel.json` install command like `npm install --prefix frontend` while Root Directory is `frontend` — that makes npm look for `frontend/frontend/package.json` and fails.

The repo root **`package.json`** still lists **`next`** for local/monorepo scripts; Vercel uses **`frontend/package.json`** once Root Directory is set.

After connecting the Git repo, redeploy. Env vars for Supabase belong in Vercel → Settings → Environment Variables (see `frontend/lib/supabaseClient.ts`).
