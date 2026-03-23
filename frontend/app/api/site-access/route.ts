import { NextResponse } from "next/server";
import {
  SITE_ACCESS_COOKIE,
  accessTokenForPassword,
  safeNextPath,
  verifyPasswordPlain,
} from "@/lib/site-access";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export async function POST(request: Request) {
  const sitePassword = process.env.SITE_PASSWORD?.trim();
  if (!sitePassword) {
    return NextResponse.json({ error: "Site gate is not enabled." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  const password =
    "password" in body && typeof (body as { password?: unknown }).password === "string"
      ? (body as { password: string }).password
      : "";
  const nextRaw =
    "next" in body && typeof (body as { next?: unknown }).next === "string"
      ? (body as { next: string }).next
      : "/";

  if (!(await verifyPasswordPlain(password, sitePassword))) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const token = await accessTokenForPassword(sitePassword);
  const next = safeNextPath(nextRaw, request.url);

  const res = NextResponse.json({ ok: true as const, next });
  res.cookies.set(SITE_ACCESS_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return res;
}
