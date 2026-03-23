# Rebase (rebase-v1)

Next.js app in **`frontend/`**.

## Deploy on Vercel

**Deep dive / troubleshooting:** [`docs/VERCEL-QA.md`](docs/VERCEL-QA.md)

### Quick setup

1. **Root Directory:** **`frontend`** (recommended) or leave **empty** (repo root).
2. **Framework → Install Command & Build Command:** turn **Override OFF** so **`vercel.json`** is used:
   - Root Directory **`frontend`** → reads **`frontend/vercel.json`** → runs **`sh ../scripts/vercel-install.sh`** / **`vercel-build.sh`**.
   - Root Directory **empty** → reads root **`vercel.json`** → runs **`sh scripts/vercel-install.sh`** / **`vercel-build.sh`**.

Those shell scripts call **`npm install --prefix <absolute-path-to/frontend>`**, so they work whether Vercel’s cwd is the repo root or `frontend/` — they **never** produce `frontend/frontend/`.

### If you still see `npm install --prefix frontend` in the log

That string is almost certainly still set under **Framework Settings** with **Override ON**. It overrides `vercel.json`. **Turn Override off** or paste the commands from the table in **`docs/VERCEL-QA.md`** section **B**.

Local monorepo scripts (`npm run build --prefix frontend` from repo root) are unchanged in root **`package.json`**.

Supabase env vars: Vercel → Environment Variables; see **`frontend/lib/supabaseClient.ts`**.
