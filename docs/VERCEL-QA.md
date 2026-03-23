# Vercel deploy QA — `npm install --prefix frontend` / exit 254

## Root cause

`npm install --prefix frontend` is only valid when the **current working directory is the git repository root** (the folder that contains the `frontend/` directory).

If **Root Directory** in Vercel is set to **`frontend`**, the install step already runs **inside** `frontend/`. The same command then resolves to:

`frontend/` + `frontend/` → **`frontend/frontend/package.json`** → **ENOENT / exit 254**.

This is **not** coming from `package.json` scripts in the repo (those are for local `npm run build` from the monorepo root). The log line usually matches **Framework Settings → Install Command** in the Vercel dashboard when **Override** is **ON**.

## Repo audit (what actually sets install/build)

| Source | `npm install --prefix frontend`? |
|--------|----------------------------------|
| Root `package.json` `scripts` | Only for **local** `npm run build --prefix frontend`; Vercel does not use these unless you point Build Command at them. |
| Root `vercel.json` | Uses **`sh scripts/vercel-install.sh`** (absolute `--prefix` to `frontend/`). |
| `frontend/vercel.json` | Uses **`sh ../scripts/vercel-install.sh`** (same script). |
| `scripts/vercel-install.sh` | Computes repo root, runs `npm install --prefix "$REPO_ROOT/frontend"` — **safe from any cwd**. |

There is **no** remaining file that should invoke bare `npm install --prefix frontend` on Vercel **unless** the dashboard override still says that string.

## Fix (pick one path)

### A — Recommended: let the repo control install/build

1. Vercel → Project → **Settings** → **General** (or **Build and Deployment**).
2. **Root Directory:** `frontend` (recommended for Next.js) **or** leave **empty** (repo root) — both work with the scripts below.
3. **Framework Settings:** open **Build Command** and **Install Command**.
4. Turn **Override** **OFF** for **both** (use project defaults from `vercel.json`).
5. Save → **Redeploy**.

With overrides **off**, Vercel uses:

- Root Directory **`frontend`** → `frontend/vercel.json` → `sh ../scripts/vercel-install.sh`
- Root Directory **empty** → root `vercel.json` → `sh scripts/vercel-install.sh`

### B — If you must keep Override ON

Paste exactly (no `npm install --prefix frontend`):

| Root Directory | Install Command | Build Command |
|----------------|-----------------|---------------|
| `frontend` | `sh ../scripts/vercel-install.sh` | `sh ../scripts/vercel-build.sh` |
| *(empty / repo root)* | `sh scripts/vercel-install.sh` | `sh scripts/vercel-build.sh` |

### C — Legacy (no scripts)

- Root Directory = **`frontend`**
- Overrides **off**
- Install = default `npm install`, Build = default `npm run build`

Do **not** combine **Root Directory = `frontend`** with **`npm install --prefix frontend`**.

## Verification checklist

- [ ] In the failed deploy log, the install line should **not** be raw `npm install --prefix frontend` unless you intentionally set Override to that (broken with Root Directory `frontend`).
- [ ] After fix, log should show `sh …/vercel-install.sh` or plain `npm install` (if overrides off + Root Directory `frontend`).
- [ ] Grep repo: `rg "prefix frontend" --glob '!node_modules'` — only `scripts/*.sh`, `package.json` local scripts, and docs should mention it.

## Why dashboard overrides persisted

Vercel stores **Install Command** / **Build Command** in project settings. They **do not** reset when you change `vercel.json` in git if **Override** stays **ON**. You must toggle Override off or replace the command with **B** above.
