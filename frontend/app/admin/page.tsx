import type { Metadata } from "next";
import { cookies } from "next/headers";
import { pageDirectory } from "@/config/pageDirectory";
import {
  ADMIN_SESSION_COOKIE,
  getAdminAuthConfig,
  verifyAdminSessionCookie,
} from "@/lib/admin-auth";
import { AdminConfigError } from "./_components/adminConfigError";
import { AdminDirectory } from "./_components/adminDirectory";
import { AdminPasswordGate } from "./_components/adminPasswordGate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Directory | Rebase",
  description: "Navigate and test website page variations.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

type AdminSearchParams = Promise<{
  error?: string | string[];
  loggedOut?: string | string[];
}>;

export default async function AdminPage({
  searchParams,
}: {
  searchParams: AdminSearchParams;
}) {
  const params = await searchParams;
  const config = getAdminAuthConfig();

  if (!config.ok) {
    return <AdminConfigError missing={config.missing} />;
  }

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const authenticated = await verifyAdminSessionCookie(sessionCookie, config.secret);

  if (!authenticated) {
    const error = Array.isArray(params.error) ? params.error[0] : params.error;
    const loggedOut = Array.isArray(params.loggedOut) ? params.loggedOut[0] : params.loggedOut;

    return (
      <AdminPasswordGate
        error={
          error === "invalid" || error === "config"
            ? error
            : loggedOut
              ? "loggedOut"
              : undefined
        }
      />
    );
  }

  return <AdminDirectory groups={pageDirectory} />;
}
