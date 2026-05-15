import { loginAdminAction } from "../actions";

type AdminPasswordGateProps = {
  error?: "invalid" | "loggedOut" | "config";
};

export function AdminPasswordGate({ error }: AdminPasswordGateProps) {
  const errorMessage =
    error === "invalid"
      ? "Password incorrect. Please try again."
      : error === "config"
        ? "Admin authentication is not configured."
        : null;

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-[560px] items-center px-6 py-24 lg:px-8">
      <div className="w-full rounded-[2rem] border border-edge bg-surface/80 p-7 shadow-[0_24px_90px_rgba(0,0,0,0.24)] backdrop-blur md:p-9">
        <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-text-tertiary">
          Admin Access
        </p>
        <h1 className="text-[32px] font-semibold tracking-tight text-text-primary md:text-[42px]">
          Enter admin password
        </h1>
        <p className="mt-4 text-[15px] leading-[1.65] text-text-secondary">
          This directory is for testing website page variations and is protected
          by a server-side session.
        </p>

        {error === "loggedOut" && (
          <p className="mt-5 rounded-2xl border border-edge bg-[rgba(255,255,255,0.035)] px-4 py-3 text-[14px] text-text-secondary">
            You have been logged out.
          </p>
        )}

        <form action={loginAdminAction} className="mt-8 space-y-5" aria-describedby={errorMessage ? "admin-password-error" : undefined}>
          <div>
            <label htmlFor="admin-password" className="mb-2 block text-[13px] font-medium text-text-secondary">
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-2xl border border-edge bg-dark-alt px-4 py-3.5 text-[16px] text-text-primary outline-none transition-colors duration-300 placeholder:text-text-tertiary focus:border-accent focus:ring-1 focus:ring-accent/30"
            />
          </div>

          {errorMessage && (
            <p id="admin-password-error" role="alert" className="text-[14px] leading-relaxed text-accent-2">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="c-btn c-btn--primary inline-flex h-[52px] w-full items-center justify-center rounded-full px-8 text-[16px] font-semibold leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
}
