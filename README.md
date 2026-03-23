# Rebase (rebase-v1)

Next.js site lives in **`frontend/`**.

## Deploy on Vercel

1. **Root Directory (recommended):** Project → Settings → General → **Root Directory** → `frontend` → Save.  
   Then you can use Vercel’s defaults for install/build.

2. **Or use repo defaults:** This repo includes **`vercel.json`** at the root so install/build run in `frontend` even when Root Directory is the repo root. The root **`package.json`** also lists **`next`** so Vercel can detect the framework version.

After connecting the Git repo, redeploy. Env vars for Supabase belong in Vercel → Settings → Environment Variables (see `frontend/lib/supabaseClient.ts`).
