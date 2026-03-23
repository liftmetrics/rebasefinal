import type { Metadata } from "next";
import { ContactHero } from "./_components/hero";
import { ContactForm } from "./_components/form";
import { ContactInfo } from "./_components/info";

export const metadata: Metadata = {
  title: "Contact | Rebase",
  description:
    "Get in touch. Start a project, ask a question, or book a discovery call.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section
        aria-label="Contact form and information"
        className="theme-dark pb-24 md:pb-32"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-7">
              <ContactForm />
            </div>
            <div className="md:col-span-5 md:pl-8">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
