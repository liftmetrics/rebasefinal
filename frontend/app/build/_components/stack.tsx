import { Reveal } from "@/components/ui/reveal";

const STACK_GROUPS = [
  {
    label: "Framework",
    items: ["Next.js", "React", "TypeScript"],
  },
  {
    label: "Styling",
    items: ["Tailwind CSS", "CSS Modules", "Framer Motion"],
  },
  {
    label: "Infrastructure",
    items: ["Vercel", "Cloudflare", "Edge Functions"],
  },
  {
    label: "CMS & Data",
    items: ["Sanity", "Contentful", "Supabase"],
  },
  {
    label: "Analytics",
    items: ["Plausible", "PostHog", "Search Console"],
  },
  {
    label: "AI & Search",
    items: ["Schema.org", "JSON-LD", "Structured Data"],
  },
];

export function BuildStack() {
  return (
    <section aria-label="Tech stack" className="theme-dark py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            STACK
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary max-w-[640px]">
            Modern tools. No compromises.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-5 text-[18px] md:text-[20px] leading-[1.55] text-text-secondary max-w-[520px]">
            We choose the best tool for the job — not the trendiest. Every
            decision is grounded in performance, maintainability, and long-term
            value.
          </p>
        </Reveal>

        <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STACK_GROUPS.map((group, i) => (
            <Reveal key={group.label} delay={120 + i * 50}>
              <div className="rounded-2xl border border-edge bg-surface p-5 md:p-6">
                <p className="text-[12px] font-mono font-medium tracking-[0.08em] uppercase text-accent mb-4">
                  {group.label}
                </p>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-[14px] text-text-secondary leading-[1.5]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
