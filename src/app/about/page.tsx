import type { Metadata } from "next";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import CtaBanner from "@/components/CtaBanner";
import MarketGrid from "@/components/MarketGrid";
import { company, stats, awards, affiliations } from "@/lib/content";
import { photos, awardBadges, affiliationLogos, markets } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in Los Angeles in 1995, ATI is a service-oriented export trading company facilitating trade through international awareness and sensitivity.",
};

const recognition = [
  {
    src: photos.obama,
    caption: "ATI recognized at the White House by President Barack Obama.",
  },
  {
    src: photos.rivkin,
    caption:
      "President & CEO Seth Wilen with Assistant Secretary of State Charles H. Rivkin.",
  },
  {
    src: photos.conference,
    caption: "Business in the Pacific Rim Conference.",
  },
  {
    src: photos.groceryStore,
    caption: "American product on shelf in an overseas retail partner.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ATI"
        title="Founded in Los Angeles, *1995*."
        body={company.description}
      />

      {/* Team photo bridges the dark hero into the page */}
      <section className="shell -mt-12 lg:-mt-16">
        <Reveal>
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl bg-marine-100 shadow-[var(--shadow-lift)]">
            <Img
              src={photos.team}
              alt="The American Trading International team"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="shell py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Our philosophy" title="Relationships *first*." />
          </div>

          <Reveal className="space-y-6">
            <p className="font-display text-2xl leading-snug text-marine-900 lg:text-[1.75rem]">
              &ldquo;{company.philosophy}&rdquo;
            </p>
            <p className="text-[1.0625rem] leading-relaxed text-muted">
              That sentence has governed the company since 1995. A
              relationship-first approach combined with extensive market
              knowledge is what lets us execute flawless and profitable
              transactions — not volume, not price alone.
            </p>
            <p className="text-[1.0625rem] leading-relaxed text-muted">
              In practice it means handling risk management, U.S.
              government-backed trade finance, shipping logistics, foreign
              regulatory compliance and demand creation for American goods —
              under one roof, in the buyer&apos;s own language.
            </p>
            <p className="border-t border-line pt-6 text-[0.9375rem] text-muted">
              President &amp; CEO:{" "}
              <span className="font-medium text-marine-900">{company.ceo}</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24 lg:py-28">
        <div className="shell">
          <SectionHead eyebrow="By the numbers" title="Where we *are*." />
          <Reveal
            stagger
            className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="border-t border-line pt-7">
                <CountUp
                  value={s.value}
                  className="font-display text-5xl text-marine-950"
                />
                <div className="mt-4 text-[0.9375rem] font-medium text-marine-900">
                  {s.label}
                </div>
                <div className="mt-1 text-[0.8125rem] text-muted">{s.sub}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell py-24 lg:py-32">
        <SectionHead
          eyebrow="Recognition"
          title="Honored by industry *leaders*."
        />

        <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2">
          {awards.map((a, i) => (
            <div key={a.title} className="card flex items-start gap-6 p-7">
              <div className="relative h-16 w-16 shrink-0">
                <Img
                  src={awardBadges[i]}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-marine-950">
                  {a.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                  {a.body}
                </p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recognition.map((r) => (
            <figure key={r.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-marine-100">
                <Img
                  src={r.src}
                  alt={r.caption}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[0.8125rem] leading-snug text-muted">
                {r.caption}
              </figcaption>
            </figure>
          ))}
        </Reveal>

        <Reveal className="mt-16 border-t border-line pt-9">
          <p className="eyebrow">Affiliations</p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">
            {affiliations.map((a, i) => (
              <li key={a} className="relative h-11 w-32 opacity-70 grayscale">
                <Img
                  src={affiliationLogos[i]}
                  alt={a}
                  fill
                  sizes="128px"
                  className="object-contain object-left"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="bg-sand py-24 lg:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Global reach"
            title={`All ${markets.length} markets, *named*.`}
          />
          <div className="mt-12">
            <MarketGrid />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
