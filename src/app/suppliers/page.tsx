import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import Link from "next/link";
import Img from "@/components/Img";
import { supplierServices, testimonials, stats } from "@/lib/content";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "For Suppliers",
  description:
    "ATI becomes your local customer. We absorb the risk of international business — transportation, insurance, logistics, currency and overseas payment.",
};

export default function SuppliersPage() {
  return (
    <>
      <PageHero
        eyebrow="For Suppliers"
        title="We become the local *customer*."
        body="We are dedicated, knowledgeable professionals that are 100% focused on exports and the growth of represented brands. You sell domestically, to us. Everything past that point is ours."
      >
        <Link href="/contact" className="btn btn-on-dark">
          Talk to an export manager
        </Link>
      </PageHero>

      <section className="shell -mt-12 lg:-mt-16">
        <Reveal>
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl bg-marine-100 shadow-[var(--shadow-lift)]">
            <Img
              src={photos.suppliers}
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
          eyebrow="What we take on"
          title="The five things that stop brands *exporting*."
          body="Most manufacturers don't avoid export because demand isn't there. They avoid it because of these."
        />

        <Reveal stagger className="mt-14 grid gap-x-12 gap-y-11 lg:grid-cols-2">
          {supplierServices.map((s, i) => (
            <div key={s.title} className="flex gap-6">
              <span className="font-display text-2xl leading-none text-copper-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="border-t border-line pt-1">
                <h3 className="text-lg font-semibold tracking-tight text-marine-950">
                  {s.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="relative isolate overflow-hidden bg-marine-950 py-24 lg:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-marine-600/20 blur-[120px]"
        />
        <div className="shell">
          <SectionHead
            dark
            eyebrow="Why it works"
            title="Multilingual, multicultural, and in the *room*."
            body="Our people are not translators bolted onto a sales team. They are the sales team — 41 languages, 35 nationalities, negotiating in the buyer's own business culture."
          />

          <Reveal
            stagger
            className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="border-t border-white/12 pt-6">
                <div className="font-display text-4xl text-white">
                  {s.value.toLocaleString("en-US")}
                </div>
                <div className="mt-3 text-[0.9375rem] font-medium text-white">
                  {s.label}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell py-24 lg:py-28">
        <Reveal stagger className="grid gap-8 lg:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="border-l-2 border-copper-200 pl-7">
              <blockquote className="font-display text-xl italic leading-snug text-marine-900 lg:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                <span className="font-medium text-marine-900">{t.name}</span>
                <span className="mx-2 text-line">/</span>
                {t.role}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      <CtaBanner
        headline="Ready to sell *abroad*, without selling abroad?"
        body="Send us your line sheet. We will tell you which of our 81 markets it fits, and what the first container looks like."
      />
    </>
  );
}
