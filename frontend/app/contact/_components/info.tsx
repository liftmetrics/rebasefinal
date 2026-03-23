import { Reveal } from "@/components/ui/reveal";

const CONTACT_DETAILS = [
  {
    label: "Email",
    value: "hello@rebase.studio",
    href: "mailto:hello@rebase.studio",
  },
  {
    label: "Based in",
    value: "Vancouver, BC",
    href: null,
  },
  {
    label: "Working hours",
    value: "Mon–Fri, 9am–6pm PST",
    href: null,
  },
];

const QUICK_LINKS = [
  { label: "Build — Websites & Systems", href: "/build" },
  { label: "Growth — Discovery & Conversion", href: "/growth" },
  { label: "Blog — Insights & Strategy", href: "/blog" },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function ContactInfo() {
  return (
    <div className="space-y-10">
      {/* Contact details */}
      <Reveal delay={60}>
        <div>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            GET IN TOUCH
          </p>
          <ul className="space-y-5">
            {CONTACT_DETAILS.map((d) => (
              <li key={d.label}>
                <p className="text-[12px] font-medium tracking-[0.06em] uppercase text-text-tertiary mb-1">
                  {d.label}
                </p>
                {d.href ? (
                  <a
                    href={d.href}
                    className="text-[17px] font-medium text-text-primary hover:text-accent"
                    style={{ transition: `color 300ms ${EASE}` }}
                  >
                    {d.value}
                  </a>
                ) : (
                  <p className="text-[17px] font-medium text-text-primary">
                    {d.value}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Response time */}
      <Reveal delay={120}>
        <div className="rounded-2xl border border-edge bg-surface p-6">
          <div className="flex gap-3 items-start">
            <span
              className="shrink-0 mt-1 w-2.5 h-2.5 rounded-full bg-green-500"
              aria-hidden="true"
            />
            <div>
              <p className="text-[15px] font-medium text-text-primary">
                Typically respond within 24 hours
              </p>
              <p className="mt-1 text-[14px] text-text-secondary">
                For urgent requests, mention it in your message and we&apos;ll
                prioritize accordingly.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Quick links */}
      <Reveal delay={180}>
        <div>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            EXPLORE
          </p>
          <ul className="space-y-3">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group flex items-center gap-2 text-[15px] text-text-secondary hover:text-text-primary"
                  style={{ transition: `color 300ms ${EASE}` }}
                >
                  {link.label}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-text-tertiary group-hover:text-accent shrink-0"
                    style={{ transition: `color 300ms ${EASE}` }}
                    aria-hidden="true"
                  >
                    <path
                      d="M4 12L12 4M12 4H6M12 4V10"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Booking option */}
      <Reveal delay={240}>
        <div className="rounded-2xl border border-edge bg-surface p-6">
          <p className="text-[15px] font-medium text-text-primary mb-2">
            Prefer a call?
          </p>
          <p className="text-[14px] leading-[1.6] text-text-secondary mb-4">
            Skip the form. Book a 15-minute discovery call and we&apos;ll
            discuss your project live.
          </p>
          <a
            href="#book"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-2"
            style={{ transition: `color 300ms ${EASE}` }}
          >
            Book a discovery call
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              className="shrink-0"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M10 4l3 4-3 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </Reveal>
    </div>
  );
}
