export function AdminConfigError({ missing }: { missing: string[] }) {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-[680px] items-center px-6 py-24 lg:px-8">
      <div className="w-full rounded-[2rem] border border-accent/30 bg-surface/80 p-7 shadow-[0_24px_90px_rgba(0,0,0,0.24)] backdrop-blur md:p-9">
        <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-accent-2">
          Admin Configuration Required
        </p>
        <h1 className="text-[32px] font-semibold tracking-tight text-text-primary md:text-[42px]">
          Admin access is unavailable
        </h1>
        <p className="mt-4 text-[15px] leading-[1.65] text-text-secondary">
          This page fails closed until the required server-only environment
          variables are configured in Vercel or the local runtime.
        </p>
        <div className="mt-6 rounded-2xl border border-edge bg-dark-alt p-4">
          <p className="text-[13px] font-medium text-text-secondary">
            Missing variables:
          </p>
          <ul className="mt-3 space-y-2 font-mono text-[13px] text-text-primary">
            {missing.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
