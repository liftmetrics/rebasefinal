/**
 * Temporary site-wide preview gate (Next.js `proxy` + cookie).
 * Uses Web Crypto only so the same helpers run on the Edge runtime.
 */

export const SITE_ACCESS_COOKIE = "site_preview_access";
export const SITE_GATE_HEADER = "x-rebase-site-gate";

const HMAC_MESSAGE = "rebase-site-access-v1";

export async function accessTokenForPassword(sitePassword: string): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.digest("SHA-256", enc.encode(sitePassword));
  const key = await crypto.subtle.importKey(
    "raw",
    keyMaterial,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(HMAC_MESSAGE));
  return bufferToHex(new Uint8Array(sig));
}

export function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/** Constant-time comparison of UTF-8 strings via SHA-256 digests (same length). */
export async function verifyPasswordPlain(input: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder();
  const digest = (s: string) => crypto.subtle.digest("SHA-256", enc.encode(s));
  const [bufA, bufB] = await Promise.all([digest(input), digest(expected)]);
  const a = new Uint8Array(bufA);
  const b = new Uint8Array(bufB);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i]! ^ b[i]!;
  return diff === 0;
}

function bufferToHex(buf: Uint8Array): string {
  return [...buf].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Restrict open redirects: same-origin path + query + hash only. */
export function safeNextPath(raw: string | undefined, requestUrl: string): string {
  if (!raw || typeof raw !== "string") return "/";
  try {
    const next = new URL(raw, requestUrl);
    const base = new URL(requestUrl);
    if (next.origin !== base.origin) return "/";
    const path = next.pathname + next.search + next.hash;
    if (!path.startsWith("/") || path.startsWith("//")) return "/";
    return path;
  } catch {
    return "/";
  }
}
