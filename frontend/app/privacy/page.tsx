import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/site/legal-document";

const CONTACT = "info@rebasegrowth.com";
const SITE = "https://rebase.co";

export const metadata: Metadata = {
  title: "Privacy Policy | Rebase",
  description:
    "How Rebase collects, uses, and protects personal information when you use our website and services.",
  alternates: { canonical: `${SITE}/privacy` },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy Policy"
      updated="April 7, 2026"
    >
      <p>
        Rebase (“we,” “us,” or “our”) respects your privacy. This Privacy Policy
        describes how we collect, use, disclose, and safeguard information when
        you visit{" "}
        <a href={SITE} rel="noopener noreferrer">
          {SITE.replace("https://", "")}
        </a>{" "}
        (the “Site”) or otherwise engage with us (collectively, the “Services”).
        By using the Services, you agree to this policy. If you do not agree,
        please do not use the Services.
      </p>

      <h2>1. Information we collect</h2>
      <p>We may collect the following categories of information:</p>
      <ul>
        <li>
          <strong>Information you provide</strong> — such as your name, email
          address, company name, phone number, and message content when you
          contact us, subscribe to updates, or submit forms on the Site.
        </li>
        <li>
          <strong>Automatically collected data</strong> — such as IP address,
          browser type, device identifiers, general location (e.g., region),
          pages viewed, referring/exit pages, and timestamps. This may include
          data collected through cookies and similar technologies.
        </li>
        <li>
          <strong>Information from third parties</strong> — where permitted by
          law, we may receive information from analytics providers, advertising
          partners, or other service providers.
        </li>
      </ul>

      <h2>2. How we use information</h2>
      <p>We use information to:</p>
      <ul>
        <li>Provide, operate, and improve the Site and our services;</li>
        <li>Respond to inquiries and communicate with you;</li>
        <li>Send administrative information, updates, or marketing where permitted;</li>
        <li>Analyze usage trends and measure performance of the Site;</li>
        <li>Detect, prevent, and address technical or security issues;</li>
        <li>Comply with legal obligations and enforce our terms.</li>
      </ul>

      <h2>3. Legal bases (where applicable)</h2>
      <p>
        If you are in the European Economic Area, the United Kingdom, or similar
        jurisdictions, we rely on appropriate legal bases such as contract,
        legitimate interests (e.g., improving our Services and security), consent
        where required, and legal obligation.
      </p>

      <h2>4. Sharing of information</h2>
      <p>We may share information with:</p>
      <ul>
        <li>
          <strong>Service providers</strong> who assist us with hosting,
          analytics, email delivery, CRM, or other operational functions, bound by
          contractual obligations;
        </li>
        <li>
          <strong>Professional advisors</strong> (e.g., lawyers, accountants)
          where necessary;
        </li>
        <li>
          <strong>Authorities</strong> when required by law or to protect our
          rights, safety, or property.
        </li>
      </ul>
      <p>
        We do not sell your personal information as that term is commonly
        understood in applicable privacy laws.
      </p>

      <h2>5. Cookies and similar technologies</h2>
      <p>
        We use cookies and similar technologies to remember preferences, analyze
        traffic, and improve the Site. You can control cookies through your
        browser settings; disabling cookies may affect certain features.
      </p>

      <h2>6. Retention</h2>
      <p>
        We retain information only as long as necessary for the purposes
        described in this policy, unless a longer period is required or permitted
        by law.
      </p>

      <h2>7. Security</h2>
      <p>
        We implement reasonable administrative, technical, and organizational
        measures designed to protect information. No method of transmission or
        storage is completely secure; we cannot guarantee absolute security.
      </p>

      <h2>8. International transfers</h2>
      <p>
        If you access the Services from outside the country where we operate,
        your information may be processed in countries that may have different
        data protection laws. Where required, we use appropriate safeguards.
      </p>

      <h2>9. Your rights and choices</h2>
      <p>
        Depending on your location, you may have the right to access, correct,
        delete, or restrict processing of your personal information, or to
        object to certain processing or request portability. You may withdraw
        consent where processing is consent-based. To exercise these rights,
        contact us at{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. You may also have the right
        to lodge a complaint with a supervisory authority.
      </p>

      <h2>10. Children’s privacy</h2>
      <p>
        The Services are not directed to individuals under 16 (or the age of
        majority in your jurisdiction). We do not knowingly collect personal
        information from children. Contact us if you believe we have done so.
      </p>

      <h2>11. Third-party links</h2>
      <p>
        The Site may link to third-party websites. We are not responsible for
        their privacy practices. Please review their policies before providing
        information.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will post the
        revised policy on this page and update the “Last updated” date. Material
        changes may be communicated through the Site or by email where
        appropriate.
      </p>

      <h2>13. Contact</h2>
      <p>
        For questions about this Privacy Policy or our privacy practices, contact
        us at{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>

      <p className="pt-6">
        <Link href="/" className="text-accent hover:text-accent-2">
          ← Back to home
        </Link>
      </p>
    </LegalDocument>
  );
}
