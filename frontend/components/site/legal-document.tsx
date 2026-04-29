import type { ReactNode } from "react";

export function LegalDocument({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="theme-dark border-b border-edge pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-[720px] px-6 lg:px-8">
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-4">
            {eyebrow}
          </p>
          <h1 className="text-[36px] md:text-[44px] font-semibold leading-[1.08] tracking-tight text-text-primary">
            {title}
          </h1>
          <p className="mt-4 text-[14px] text-text-tertiary">Last updated: {updated}</p>
        </div>
      </header>
      <article className="theme-dark pb-24 md:pb-32 pt-12 md:pt-16">
        <div className="mx-auto max-w-[720px] px-6 lg:px-8 space-y-8 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:first:mt-0 [&_h2]:text-[20px] md:[&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-text-primary [&_p]:text-[16px] [&_p]:leading-[1.7] [&_p]:text-text-secondary [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:text-[16px] [&_ul]:leading-[1.65] [&_ul]:text-text-secondary [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-accent-2 [&_strong]:font-semibold [&_strong]:text-text-primary">
          {children}
        </div>
      </article>
    </>
  );
}
