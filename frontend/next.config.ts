import type { NextConfig } from "next";

/** Edge `proxy.ts` reads this from the deployment environment, not from committed `.env` files. */
const onVercel = Boolean(process.env.VERCEL);
const sitePasswordSet = Boolean(process.env.SITE_PASSWORD?.trim());

if (onVercel && !sitePasswordSet) {
  console.warn(
    "[rebase] SITE_PASSWORD is unset for this Vercel build. The site preview gate (frontend/proxy.ts) is disabled. " +
      "Add SITE_PASSWORD in Vercel: Project → Settings → Environment Variables (enable for Production and/or Preview), then Redeploy.",
  );
}

const nextConfig: NextConfig = {};

export default nextConfig;
