import "server-only";

export const ADMIN_SESSION_COOKIE = "rebase_admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 10;

const SESSION_MARKER = "rebase-admin-session-v1";

type AdminAuthConfig =
  | {
      ok: true;
      password: string;
      secret: string;
      missing: [];
    }
  | {
      ok: false;
      password: null;
      secret: null;
      missing: string[];
    };

export function getAdminAuthConfig(): AdminAuthConfig {
  const password = normalizeSecret(process.env.ADMIN_PASSWORD);
  const explicitSecret = normalizeSecret(process.env.ADMIN_SESSION_SECRET);
  const secret = explicitSecret || password;
  const missing = [
    !password ? "ADMIN_PASSWORD" : null,
  ].filter((name): name is string => Boolean(name));

  if (missing.length > 0) {
    return { ok: false, password: null, secret: null, missing };
  }

  return { ok: true, password, secret, missing: [] };
}

export async function verifyAdminPassword(input: string, expected: string): Promise<boolean> {
  return verifyPasswordPlain(normalizeSecret(input), expected);
}

/** Timing-safe comparison of equal-length lowercase hex strings (session signatures). */
function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/** Constant-time comparison of UTF-8 strings via SHA-256 digests (same length). */
async function verifyPasswordPlain(input: string, expected: string): Promise<boolean> {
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

export async function createAdminSessionCookie(secret: string): Promise<string> {
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE;
  const payload = `${SESSION_MARKER}:${expiresAt}`;
  const signature = await signPayload(payload, secret);
  return `${base64UrlEncode(payload)}.${signature}`;
}

export async function verifyAdminSessionCookie(
  cookieValue: string | undefined,
  secret: string,
): Promise<boolean> {
  if (!cookieValue) return false;

  const [encodedPayload, signature] = cookieValue.split(".");
  if (!encodedPayload || !signature) return false;

  const payload = base64UrlDecode(encodedPayload);
  if (!payload) return false;

  const expectedSignature = await signPayload(payload, secret);
  if (!timingSafeEqualHex(signature, expectedSignature)) return false;

  const [marker, expiry] = payload.split(":");
  if (marker !== SESSION_MARKER) return false;

  const expiresAt = Number(expiry);
  if (!Number.isFinite(expiresAt)) return false;

  return expiresAt > Math.floor(Date.now() / 1000);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: ADMIN_SESSION_MAX_AGE,
  };
}

function normalizeSecret(value: string | undefined): string {
  return (value ?? "").normalize("NFKC").trim();
}

async function signPayload(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", keyMaterial, enc.encode(payload));
  return bufferToHex(new Uint8Array(signature));
}

function base64UrlEncode(value: string): string {
  return Buffer.from(value, "utf8").toString("base64url");
}

function base64UrlDecode(value: string): string | null {
  try {
    return Buffer.from(value, "base64url").toString("utf8");
  } catch {
    return null;
  }
}

function bufferToHex(buf: Uint8Array): string {
  return [...buf].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
