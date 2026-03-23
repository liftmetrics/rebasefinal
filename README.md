# Rebase (rebase-v1)

Next.js app in **`frontend/`**.

## Deploy on Vercel (default Next.js)

There is **no** `vercel.json` in this repo. Vercel uses **framework defaults** when the project root is the app.

1. **Settings → General → Root Directory:** **`frontend`**
2. **Settings → Build & Development (Framework):**
   - **Install Command** — Override **OFF** (default → `npm install` in `frontend/`)
   - **Build Command** — Override **OFF** (default → `npm run build` in `frontend/`)
   - **Framework Preset:** Next.js (auto)

Do **not** set `npm install --prefix frontend` or `npm run build --prefix frontend` when Root Directory is already **`frontend`** — that creates `frontend/frontend/…` and fails.

Local dev from monorepo root still uses root **`package.json`** scripts (`npm run dev --prefix frontend`, etc.).

**Troubleshooting:** [`docs/VERCEL-QA.md`](docs/VERCEL-QA.md)

Supabase env vars: Vercel → Environment Variables → see **`frontend/lib/supabaseClient.ts`**.
