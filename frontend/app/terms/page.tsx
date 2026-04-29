import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/site/legal-document";

const CONTACT = "info@rebasegrowth.com";
const SITE = "https://rebase.co";

export const metadata: Metadata = {
  title: "Terms of Service | Rebase",
  description:
    "Terms and conditions governing use of the Rebase website and engagement with our services.",
  alternates: { canonical: `${SITE}/terms` },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms of Service"
      updated="April 7, 2026"
    >
      <p>
        These Terms of Service (“Terms”) govern your access to and use of the
        website at{" "}
        <a href={SITE} rel="noopener noreferrer">
          {SITE.replace("https://", "")}
        </a>{" "}
        (the “Site”) and, where applicable, your relationship with Rebase
        (“Rebase,” “we,” “us,” or “our”) in connection with our digital,
        marketing, and growth-related services (“Services”). By accessing the Site
        or engaging us for Services, you agree to these Terms. If you do not
        agree, do not use the Site or Services.
      </p>

      <h2>1. Eligibility and account</h2>
      <p>
        You represent that you have the legal capacity to enter into these Terms.
        If you use the Site or Services on behalf of an organization, you
        represent that you have authority to bind that organization. We may
        require information to verify identity or authority where appropriate.
      </p>

      <h2>2. The Site</h2>
      <p>
        We grant you a limited, non-exclusive, non-transferable license to
        access and use the Site for lawful, personal or internal business
        purposes. You may not misuse the Site, attempt to gain unauthorized
        access, scrape the Site in violation of our rights or applicable law, or
        use the Site to distribute malware or unlawful content.
      </p>

      <h2>3. Services and separate agreements</h2>
      <p>
        Proposals, statements of work, or signed agreements for paid Services
        (each, an “SOW”) govern the commercial terms of those engagements,
        including scope, fees, deliverables, and timelines. If there is a
        conflict between an SOW and these Terms, the SOW prevails for that
        engagement only. These Terms continue to apply to use of the Site and
        any matters not covered by an SOW.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        The Site, its design, text, graphics, logos, and other content are owned
        by Rebase or our licensors and are protected by intellectual property
        laws. Except as expressly permitted, you may not copy, modify,
        distribute, sell, or create derivative works from the Site content.
      </p>
      <p>
        For client engagements, ownership and license rights in deliverables
        are as set forth in the applicable SOW. Until full payment where
        required, we may retain certain rights as specified in the SOW.
      </p>

      <h2>5. Your content</h2>
      <p>
        If you provide materials, feedback, or other content to us (“Client
        Materials”), you represent that you have the rights to do so. You grant
        Rebase a license to use Client Materials as reasonably necessary to
        perform the Services. You remain responsible for the accuracy and
        legality of Client Materials.
      </p>

      <h2>6. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Violate any applicable law or regulation;</li>
        <li>Infringe the rights of others, including privacy and IP rights;</li>
        <li>Transmit harassing, fraudulent, defamatory, or harmful content;</li>
        <li>Interfere with the operation or security of the Site or our systems;</li>
        <li>Use the Site or Services to build a competing product without our consent.</li>
      </ul>

      <h2>7. Third-party services</h2>
      <p>
        The Site or our Services may integrate with or reference third-party
        tools, platforms, or websites. Those third parties are governed by their
        own terms and policies. We are not responsible for third-party services
        we do not control.
      </p>

      <h2>8. Disclaimers</h2>
      <p>
        THE SITE AND ANY INFORMATION ON IT ARE PROVIDED “AS IS” AND “AS
        AVAILABLE.” TO THE MAXIMUM EXTENT PERMITTED BY LAW, REBASE DISCLAIMS ALL
        WARRANTIES, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED
        WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
        NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED,
        ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT WILL REBASE OR ITS
        AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY
        INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY
        LOSS OF PROFITS, DATA, OR GOODWILL, ARISING FROM YOUR USE OF THE SITE OR
        THESE TERMS, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
      </p>
      <p>
        OUR AGGREGATE LIABILITY FOR CLAIMS ARISING OUT OF OR RELATED TO THE SITE
        (AND NOT COVERED BY A SEPARATE SOW) SHALL NOT EXCEED THE GREATER OF (A)
        ONE HUNDRED CANADIAN DOLLARS (CAD $100) OR (B) THE AMOUNTS YOU PAID US
        FOR THE SPECIFIC SERVICE GIVING RISE TO THE CLAIM IN THE TWELVE (12)
        MONTHS PRECEDING THE CLAIM. SOME JURISDICTIONS DO NOT ALLOW CERTAIN
        LIMITATIONS; IN THOSE CASES, OUR LIABILITY IS LIMITED TO THE FULLEST
        EXTENT PERMITTED BY LAW.
      </p>

      <h2>10. Indemnity</h2>
      <p>
        You will defend, indemnify, and hold harmless Rebase and its affiliates
        from any claims, damages, losses, and expenses (including reasonable
        legal fees) arising from your use of the Site, your violation of these
        Terms, or your Client Materials, except to the extent caused by our gross
        negligence or willful misconduct.
      </p>

      <h2>11. Termination</h2>
      <p>
        We may suspend or terminate access to the Site or Services at any time,
        with or without notice, for conduct we believe violates these Terms or
        harms Rebase or others. Provisions that by their nature should survive
        will survive termination (including intellectual property, disclaimers,
        limitation of liability, indemnity, and governing law).
      </p>

      <h2>12. Governing law and disputes</h2>
      <p>
        These Terms are governed by the laws of Canada and the Province of
        British Columbia, without regard to conflict-of-law principles. You agree
        that the courts located in British Columbia shall have exclusive
        jurisdiction over disputes arising from these Terms or the Site, subject
        to mandatory consumer protections in your jurisdiction where
        applicable.
      </p>

      <h2>13. Changes</h2>
      <p>
        We may modify these Terms at any time. We will post the updated Terms on
        this page and revise the “Last updated” date. Continued use of the Site
        after changes constitutes acceptance of the revised Terms. For material
        changes affecting active client engagements, the applicable SOW may
        control.
      </p>

      <h2>14. Entire agreement; severability</h2>
      <p>
        These Terms constitute the entire agreement between you and Rebase
        regarding the Site (except as supplemented by an SOW for Services). If any
        provision is held invalid, the remaining provisions remain in effect.
      </p>

      <h2>15. Contact</h2>
      <p>
        Questions about these Terms? Contact us at{" "}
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
