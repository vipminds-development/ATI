import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { atiBrands } from "@/lib/content";

export const metadata: Metadata = {
  title: "ATI Brands",
  description:
    "ATI's portfolio of proprietary brands, developed to address specialized opportunities and complement our partners' market needs.",
};

export default function AtiBrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="ATI Brands"
        title="Our own labels, for the gaps the *majors* leave."
        body="ATI connects global buyers with thousands of products from trusted U.S. manufacturers. Alongside them we have developed a portfolio of proprietary brands designed to address specialized opportunities and complement our partners' market needs."
      >
        <Link href="/contact" className="btn btn-on-dark">
          Request brand sheets
        </Link>
      </PageHero>

      <section className="shell py-24 lg:py-32">
        <SectionHead
          eyebrow={`${atiBrands.length} proprietary labels`}
          title="Brands we *own*."
          body="Each ATI brand upholds the same standards of quality, consistency and compliance as the leading U.S. manufacturers we represent — tailored to deliver reliable, value-driven products that align with the expectations of diverse international markets."
        />

        {/* No logo artwork exists for these on the live site, so they are set
            typographically rather than faked. Swap in real marks when ATI
            supplies them. */}
        <Reveal
          stagger
          className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {atiBrands.map((brand, i) => (
            <div
              key={brand}
              className="group bg-white px-8 py-12 transition-colors duration-300 hover:bg-marine-50"
            >
              <span className="font-display text-sm text-copper-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-[1.75rem] leading-tight text-marine-950">
                {brand}
              </h3>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="bg-sand py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHead
            eyebrow="Why we build them"
            title="A label that fits the *shelf*."
          />
          <Reveal className="space-y-5">
            <p className="text-[1.0625rem] leading-relaxed text-muted">
              Not every opportunity has a national brand that fits it. A price
              point, a pack size, a category a major will not travel for — those
              gaps are where an ATI label goes in.
            </p>
            <p className="text-[1.0625rem] leading-relaxed text-muted">
              Because we own the label, we control the specification, the
              packaging and the supply. That means a program can be built around
              your market rather than around what a U.S. brand owner happens to
              already produce.
            </p>
            <div className="pt-3">
              <Link href="/private-label" className="btn btn-ghost">
                Or build your own label
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        headline="Ask for the *brand sheets*."
        body="Tell us the category and the market. We will send specifications, pack sizes and pricing for the ATI labels that fit it."
      />
    </>
  );
}
