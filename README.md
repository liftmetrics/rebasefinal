# Rebase (rebase-v1)

Next.js app in **`frontend/`**.

## Deploy on Vercel (default Next.js)

**`frontend/vercel.json`** pins **`npm install`** and **`npm run build`** (no `--prefix`). Vercel’s **Framework Settings** can still override this if **Override** is **ON** in the dashboard.

1. **Settings → General → Root Directory:** **`frontend`**
2. **Settings → Build & Development (Framework):**
   - **Install Command** — Override **OFF** (or value exactly **`npm install`**)
   - **Build Command** — Override **OFF** (or value exactly **`npm run build`**)
   - **Framework Preset:** Next.js (auto)

Do **not** set `npm install --prefix frontend` when Root Directory is **`frontend`** — that creates `frontend/frontend/…` and fails.

**Still seeing `npm install --prefix frontend` in the log?** That string is saved in the Vercel project, not in git. Follow **`docs/VERCEL-DASHBOARD-FIX.md`**.

Local dev from monorepo root still uses root **`package.json`** scripts (`npm run dev --prefix frontend`, etc.).

**Troubleshooting:** [`docs/VERCEL-QA.md`](docs/VERCEL-QA.md) · [`docs/VERCEL-DASHBOARD-FIX.md`](docs/VERCEL-DASHBOARD-FIX.md) (if the log still shows `--prefix frontend`)

Supabase env vars: Vercel → Environment Variables → see **`frontend/lib/supabaseClient.ts`**.
