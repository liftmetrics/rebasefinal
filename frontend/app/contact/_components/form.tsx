"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/reveal";

const SERVICE_OPTIONS = [
  "Build — Website / Application",
  "Growth — SEO, Conversion & AI Discovery",
  "Advisory — Strategy Consulting",
  "Not sure yet",
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

const inputClass = [
  "w-full rounded-xl border border-edge bg-surface px-4 py-3.5",
  "text-[15px] text-text-primary placeholder:text-text-tertiary",
  "outline-none focus:border-accent focus:ring-1 focus:ring-accent/30",
].join(" ");

const labelClass =
  "block text-[13px] font-medium tracking-[0.04em] text-text-secondary mb-2";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSending(true);

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      company: fd.get("company"),
      service: fd.get("service"),
      budget: fd.get("budget"),
      message: fd.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <Reveal>
        <div className="rounded-2xl border border-edge bg-surface p-10 md:p-14 text-center">
          <div className="mx-auto mb-6 w-14 h-14 rounded-full border border-accent/30 bg-accent/10 flex items-center justify-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="text-[24px] md:text-[28px] font-semibold tracking-tight text-text-primary mb-3">
            Message sent.
          </h3>
          <p className="text-[16px] leading-[1.6] text-text-secondary max-w-[400px] mx-auto">
            Thanks for reaching out. We&apos;ll review your message and get
            back to you within one business day.
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              className={inputClass}
              style={{ transition: `border-color 300ms ${EASE}` }}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className={inputClass}
              style={{ transition: `border-color 300ms ${EASE}` }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your company name"
            className={inputClass}
            style={{ transition: `border-color 300ms ${EASE}` }}
          />
        </div>

        <div>
          <label htmlFor="service" className={labelClass}>
            What are you looking for?
          </label>
          <select
            id="service"
            name="service"
            required
            className={`${inputClass} appearance-none cursor-pointer`}
            defaultValue=""
            style={{ transition: `border-color 300ms ${EASE}` }}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Budget range
          </label>
          <select
            id="budget"
            name="budget"
            className={`${inputClass} appearance-none cursor-pointer`}
            defaultValue=""
            style={{ transition: `border-color 300ms ${EASE}` }}
          >
            <option value="" disabled>
              Select a range (optional)
            </option>
            <option value="< $10k">Under $10,000</option>
            <option value="$10k–$25k">$10,000 – $25,000</option>
            <option value="$25k–$50k">$25,000 – $50,000</option>
            <option value="$50k–$100k">$50,000 – $100,000</option>
            <option value="$100k+">$100,000+</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Tell us about your project
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            autoComplete="off"
            placeholder="What are you working on? What's the challenge? What does success look like?"
            className={`${inputClass} resize-none`}
            style={{ transition: `border-color 300ms ${EASE}` }}
          />
        </div>

        {error && (
          <p className="text-sm text-accent-2" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="c-btn c-btn--primary inline-flex items-center justify-center rounded-full font-semibold text-[16px] px-8 h-[52px] leading-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {sending ? "Sending…" : "Send Message"}
        </button>
      </form>
    </Reveal>
  );
}
