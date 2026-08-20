import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { brandPartners } from "@/lib/content";
import { brandLogos, productShots } from "@/lib/images";

export const metadata: Metadata = {
  title: "Branded Partners",
  description:
    "A selection of American brands available for international export through ATI. We represent thousands of products from hundreds of manufacturers.",
};

/**
 * The live site's /branded text list and its homepage logo strip name
 * different companies. Rather than silently pick one, we show the logo set
 * first (those we have artwork for), then the remaining text-only names
 * underneath. See README — this needs reconciling with ATI.
 */
const logoNames = new Set(brandLogos.map((b) => b.name.toLowerCase()));
const textOnlyPartners = brandPartners.filter(
  (b) => !logoNames.has(b.toLowerCase())
);

export default function BrandedPage() {
  return (
    <>
      <PageHero
        eyebrow="Branded partners"
        title="American brands, ready to *export*."
        body="See our selection of products available for international export. We represent thousands of products from hundreds of manufacturers — what follows is the shortlist, not the catalog."
      >
        <Link href="/contact" className="btn btn-on-dark">
          Request the full catalog
        </Link>
      </PageHero>

      <section className="shell py-24 lg:py-28">
        <SectionHead
          eyebrow="On shelf worldwide"
          title="Brands we *carry*."
        />

        <Reveal
          stagger
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3 lg:grid-cols-5"
        >
          {brandLogos.map((brand) => (
            <div
              key={brand.name}
              className="group flex items-center justify-center bg-white px-6 py-9 transition-colors duration-300 hover:bg-marine-50"
            >
              <div className="relative h-12 w-full opacity-65 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0">
                <Img
                  src={brand.src}
                  alt={brand.name}
                  fill
                  sizes="180px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="bg-sand py-24 lg:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="In market"
            title="American product, *local shelf*."
          />

          <Reveal
            stagger
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {productShots.map((shot) => (
              <div
                key={shot.src}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-marine-100"
              >
                <Img
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell py-24 lg:py-28">
        <SectionHead
          eyebrow="Also represented"
          title="And a good deal *more*."
        />

        <Reveal stagger className="mt-12 flex flex-wrap gap-3">
          {textOnlyPartners.map((brand) => (
            <span
              key={brand}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-[0.9375rem] text-marine-900"
            >
              {brand}
            </span>
          ))}
        </Reveal>

        <Reveal className="mt-14">
          <div className="card flex flex-col items-start gap-6 bg-sand p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <p className="max-w-xl text-[0.9375rem] leading-relaxed text-marine-900">
              If you do not see what you are looking for, contact us with your
              specific inquiry — our represented range is considerably wider
              than this page.
            </p>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Send an inquiry
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}
