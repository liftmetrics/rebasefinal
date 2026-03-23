import { NextResponse, type NextRequest } from "next/server";
import {
  SITE_ACCESS_COOKIE,
  SITE_GATE_HEADER,
  accessTokenForPassword,
  safeNextPath,
  timingSafeEqualHex,
  verifyPasswordPlain,
} from "@/lib/site-access";

function stripGateHeader(request: NextRequest): Headers {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete(SITE_GATE_HEADER);
  return requestHeaders;
}

async function isAuthorized(request: NextRequest, sitePassword: string): Promise<boolean> {
  const auth = request.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    try {
      const decoded = atob(auth.slice(6));
      const colon = decoded.indexOf(":");
      const candidate = colon >= 0 ? decoded.slice(colon + 1) : decoded;
      if (await verifyPasswordPlain(candidate, sitePassword)) return true;
    } catch {
      /* ignore malformed basic auth */
    }
  }

  const cookie = request.cookies.get(SITE_ACCESS_COOKIE)?.value;
  if (!cookie) return false;
  const expected = await accessTokenForPassword(sitePassword);
  return timingSafeEqualHex(cookie, expected);
}

/** Next.js 16+ network proxy (edge); implements the site password gate. */
export async function proxy(request: NextRequest) {
  const sitePassword = process.env.SITE_PASSWORD?.trim();
  if (!sitePassword) {
    return NextResponse.next();
  }

  const requestHeaders = stripGateHeader(request);
  const pathname = request.nextUrl.pathname;

  if (await isAuthorized(request, sitePassword)) {
    if (pathname === "/site-password") {
      const nextRaw = request.nextUrl.searchParams.get("next") ?? "/";
      const path = safeNextPath(nextRaw, request.url);
      return NextResponse.redirect(new URL(path, request.url));
    }
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  if (pathname === "/site-password" || pathname.startsWith("/api/site-access")) {
    if (pathname === "/site-password") {
      requestHeaders.set(SITE_GATE_HEADER, "1");
    }
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const nextDest = `${pathname}${request.nextUrl.search}`;
  const gateUrl = `${request.nextUrl.origin}/site-password?next=${encodeURIComponent(nextDest)}`;
  return NextResponse.redirect(gateUrl);
}

export const config = {
  matcher: [
    /*
     * Exclude Next internals and common static assets so fonts, images, and chunks load
     * without passing the gate.
     */
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot)$).*)",
  ],
};
