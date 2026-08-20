import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to ATI about sourcing American food and beverage, or about exporting your brand into 81 markets. Los Angeles, California.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us the *brand* and the *destination*."
        body="Whether you are buying or supplying, the first conversation is the same: what the product is, where it needs to go, and what it has to cost when it lands."
      />

      <section className="shell py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal className="space-y-10">
            <div>
              <p className="eyebrow">Head office</p>
              <address className="mt-4 space-y-1 text-[1.0625rem] not-italic leading-relaxed text-marine-900">
                <div>{company.address}</div>
                <div>{company.city}</div>
                <div className="text-muted">{company.country}</div>
              </address>
            </div>

            <div>
              <p className="eyebrow">Direct</p>
              <div className="mt-4 space-y-2 text-[1.0625rem]">
                <div>
                  <a
                    href={`tel:${company.phoneHref}`}
                    className="text-marine-800 transition-colors hover:text-copper-600"
                  >
                    {company.phone}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${company.email}`}
                    className="text-marine-800 transition-colors hover:text-copper-600"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-line pt-8">
              <p className="text-[0.9375rem] leading-relaxed text-muted">
                Our team speaks 41 languages across 35 nationalities. If you
                would rather have this conversation in yours, say so in the
                message and we will put the right person on it.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
