"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  adminCookieOptions,
  createAdminSessionCookie,
  getAdminAuthConfig,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function loginAdminAction(formData: FormData) {
  const config = getAdminAuthConfig();
  if (!config.ok) {
    redirect("/admin?error=config");
  }

  const rawPassword = formData.get("password");
  const password = typeof rawPassword === "string" ? rawPassword : "";

  if (!(await verifyAdminPassword(password, config.password))) {
    /*
     * TODO: Add durable throttling if admin traffic grows. In-memory counters
     * are intentionally avoided because they are unreliable on Vercel serverless
     * and can create a false sense of brute-force protection.
     */
    redirect("/admin?error=invalid");
  }

  const cookieStore = await cookies();
  cookieStore.set(
    ADMIN_SESSION_COOKIE,
    await createAdminSessionCookie(config.secret),
    adminCookieOptions(),
  );

  redirect("/admin");
}

export async function logoutAdminAction() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, "", {
    ...adminCookieOptions(),
    maxAge: 0,
  });

  redirect("/admin?loggedOut=1");
}
