import { Suspense } from "react";
import { SitePasswordGate } from "./site-password-gate";

export default function SitePasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-1 items-center justify-center px-6 text-sm text-text-secondary">
          Loading…
        </div>
      }
    >
      <SitePasswordGate />
    </Suspense>
  );
}
