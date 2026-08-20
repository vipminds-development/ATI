import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { offerings, capabilities } from "@/lib/content";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "For Buyers",
  description:
    "ATI operates as an extension of your export department — label design, registration, compliance and consolidated logistics for importers, distributors and retailers.",
};

const process = [
  {
    step: "01",
    title: "Tell us the market",
    body: "Destination, channel and category. We come back with what is realistic to land there, what it will cost, and what the regulatory path looks like.",
  },
  {
    step: "02",
    title: "We assemble the program",
    body: "Branded, ATI-label, private label or a consolidated mix — built around your shelf, your minimums and your price points.",
  },
  {
    step: "03",
    title: "Labels and registration",
    body: "Artwork adapted to destination requirements, translations handled in-house, product registered with the relevant authority.",
  },
  {
    step: "04",
    title: "Consolidate and ship",
    body: "Mixed loads built to your order, documentation prepared, freight moved on our contract rates.",
  },
];

export default function BuyersPage() {
  return (
    <>
      <PageHero
        eyebrow="For Buyers"
        title="An extension of your export *department*."
        body="We operate as a strategic partner focused on simplifying international trade. Our team works closely with buyers to manage every stage of the export process — ensuring compliance, consistency and cost efficiency."
      >
        <Link href="/contact" className="btn btn-on-dark">
          Request the catalog
        </Link>
      </PageHero>

      <section className="shell -mt-12 lg:-mt-16">
        <Reveal>
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl bg-marine-100 shadow-[var(--shadow-lift)]">
            <Img
              src={photos.buyers}
              alt=""
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="shell py-24 lg:py-32">
        <SectionHead
          eyebrow="What you can source"
          title="Five programs, one point of *contact*."
        />

        <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((o, i) => (
            <div key={o.title} className="card p-7">
              <span className="font-display text-sm text-copper-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-marine-950">
                {o.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {o.body}
              </p>
            </div>
          ))}

          {/* Sixth tile balances the 5-item grid and gives the section an exit */}
          <div className="card flex flex-col justify-between bg-marine-900 p-7">
            <div>
              <p className="eyebrow eyebrow-light">Mixed programs</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/70">
                Most of our buyers run two or three of these at once — a branded
                core, a private label tier, and consolidation to round out the
                container.
              </p>
            </div>
            <Link href="/contact" className="btn btn-on-dark mt-7 self-start">
              Discuss a program
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-sand py-24 lg:py-32">
        <div className="shell">
          <SectionHead
            eyebrow="How it works"
            title="From inquiry to *shelf*."
            body="No hand-offs between agents, freight forwarders and label consultants — the whole chain runs through one team."
          />

          <Reveal stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
            {process.map((p) => (
              <div key={p.step} className="bg-white p-8 lg:p-10">
                <span className="font-display text-2xl text-copper-400">
                  {p.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-marine-950">
                  {p.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {p.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell py-24 lg:py-28">
        <div className="card grid gap-10 p-8 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="eyebrow">{capabilities[0].kicker}</p>
            <h2 className="display mt-4 text-[1.875rem] text-marine-950 lg:text-[2.25rem]">
              {capabilities[0].title}
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
              {capabilities[0].body}
            </p>
          </div>
          <ul className="grid content-center gap-4 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            {capabilities[0].points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-[0.4375rem] h-1.5 w-1.5 shrink-0 rounded-full bg-copper-400"
                />
                <span className="text-[0.9375rem] text-marine-900">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        headline="Tell us what you need on *shelf*."
        body="Send the category, the destination and the volume. We will come back with what we can land, at what price, and how long it takes."
      />
    </>
  );
}
