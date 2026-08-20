import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import {
  privateLabelBrands,
  privateLabelCategories,
  privateLabelStats,
} from "@/lib/content";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Private Label",
  description:
    "ATI has developed more than 50 private label brands worldwide, working with top importers, distributors and major direct retailers — concept to shelf.",
};

export default function PrivateLabelPage() {
  return (
    <>
      <PageHero
        eyebrow="Private label"
        title="Thirty years of concept to *shelf*."
        body="ATI has developed more than 50 private label brands worldwide, working with top importers, distributors and major direct retailers. Both the scale and the flexibility to meet market demand."
      >
        <Link href="/contact" className="btn btn-on-dark">
          Get the full catalog
        </Link>
      </PageHero>

      <section className="shell py-20 lg:py-24">
        <Reveal stagger className="grid gap-10 sm:grid-cols-3">
          {privateLabelStats.map((s) => (
            <div key={s.label} className="border-t border-line pt-7">
              <div className="font-display text-5xl text-marine-950">
                {s.value}
              </div>
              <div className="mt-4 text-[0.9375rem] leading-snug text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="shell pb-8">
        <Reveal>
          <figure className="relative aspect-[21/9] overflow-hidden rounded-3xl bg-marine-100">
            <Img
              src={photos.privateLabel}
              alt="Freshly — a private label brand developed by ATI"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </figure>
          <figcaption className="mt-3 text-[0.8125rem] text-muted">
            Freshly — one of the private labels ATI developed end to end.
          </figcaption>
        </Reveal>
      </section>

      <section className="bg-sand py-24 lg:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="Categories"
            title="What we can *build* for you."
            body="Low minimum order quantities across the range, so a new label doesn't have to start with a warehouse full of it."
          />

          <Reveal stagger className="mt-12 flex flex-wrap gap-3">
            {privateLabelCategories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-line bg-white px-5 py-2.5 text-[0.9375rem] text-marine-900"
              >
                {c}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell py-24 lg:py-32">
        <SectionHead
          eyebrow="Selected labels"
          title="Brands we *created*."
          body="Developed for importers, distributors and retailers across our markets — each one built around a specific shelf and a specific price point."
        />

        <Reveal
          stagger
          className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {privateLabelBrands.map((brand) => (
            <div
              key={brand}
              className="flex items-center bg-white px-6 py-6 transition-colors duration-300 hover:bg-marine-50"
            >
              <span className="font-display text-lg text-marine-900">
                {brand}
              </span>
            </div>
          ))}
        </Reveal>
      </section>

      <CtaBanner
        headline="Start a *label*."
        body="Tell us the category, the market and the price point you need to hit. We will come back with a route from concept to first container."
      />
    </>
  );
}
