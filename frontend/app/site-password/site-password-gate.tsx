"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";

export function SitePasswordGate() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const next =
    nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/";

  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setError(null);
      setPending(true);
      try {
        const res = await fetch("/api/site-access", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, next }),
        });
        const data = (await res.json().catch(() => null)) as
          | { ok?: boolean; next?: string; error?: string }
          | null;

        if (!res.ok) {
          setError(data?.error ?? "Something went wrong. Try again.");
          return;
        }

        const dest =
          data && typeof data.next === "string" && data.next.startsWith("/")
            ? data.next
            : next;
        router.replace(dest);
        router.refresh();
      } catch {
        setError("Network error. Check your connection and try again.");
      } finally {
        setPending(false);
      }
    },
    [password, next, router],
  );

  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="theme-dark w-full max-w-sm rounded-lg border border-edge bg-surface p-8 shadow-lg">
        <h1 className="text-center font-sans text-lg font-medium tracking-tight text-text-primary">
          Enter site password
        </h1>
        <p className="mt-2 text-center text-sm text-text-secondary">
          This preview is password-protected. Ask the team for access.
        </p>
        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          <label className="block">
            <span className="sr-only">Password</span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-edge bg-dark-alt px-3 py-2.5 text-sm text-text-primary outline-none ring-accent focus-visible:ring-2"
              placeholder="Password"
              required
              disabled={pending}
            />
          </label>
          {error ? (
            <p className="text-center text-sm text-accent-2" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-md bg-contrast py-2.5 text-sm font-medium text-contrast-fg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Checking…" : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
