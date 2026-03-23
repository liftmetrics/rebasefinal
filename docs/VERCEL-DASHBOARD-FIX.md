# Still seeing `npm install --prefix frontend`?

That exact command string is **not** produced by the app in this repo when **`frontend/vercel.json`** is present (it pins `npm install` only).

If your deploy log still shows:

```text
Command "npm install --prefix frontend" exited with 254
```

then **Vercel is ignoring `frontend/vercel.json` for install** because **Project Settings → Override is ON** and still stores `npm install --prefix frontend`.

## Fix (required): turn off Install / Build overrides

1. Open [Vercel Dashboard](https://vercel.com/dashboard) → your **project**.
2. **Settings** → **General** (or **Build and Deployment**).
3. Scroll to **Build & Development Settings** / **Framework Settings**.
4. **Install Command**
   - Turn **Override** **OFF** (toggle should be gray / disabled, not blue).
   - If you must leave Override on, the value must be exactly: **`npm install`** — not `npm install --prefix frontend`.
5. **Build Command**
   - Turn **Override** **OFF**, or set exactly: **`npm run build`** (no `--prefix`).
6. **Save**.
7. Trigger a **new deployment** (Redeploy on latest `main`).

## Why `--prefix frontend` breaks

With **Root Directory** = **`frontend`**, Vercel already runs install/build **inside** `frontend/`.  
Adding `--prefix frontend` makes npm look for **`frontend/frontend/package.json`** → **ENOENT**.

## Confirm repo + settings

- **Root Directory** = **`frontend`** (Settings → General).
- **Latest commit** includes `frontend/vercel.json` with `"installCommand": "npm install"`.
- After turning Override **off**, the build log should show **`npm install`** (no `--prefix`), or respect `frontend/vercel.json`.

## If Override won’t stay off

- Try another browser / incognito (stale UI).
- **Duplicate project** → import same Git repo → set Root Directory `frontend` → **do not** enable Install/Build overrides.
- Ask a team owner to check **Team** → **Settings** for a default install command (rare).
