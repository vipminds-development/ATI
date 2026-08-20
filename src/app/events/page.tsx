import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { tradeShowLogos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Events & International Shows",
  description:
    "Each year ATI participates in major international and national trade shows — Gulfood, Anuga, SIAL, Foodex Japan, Fancy Food and more.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & international shows"
        title="Fifteen halls a year, on *four continents*."
        body="Each year, ATI participates in major international and national trade shows to strengthen relationships, connect with new partners, and stay ahead of market trends. For many decades, these events have been central to how we engage with industry leaders, share insights, and showcase our expertise."
      >
        <Link href="/contact" className="btn btn-on-dark">
          Arrange a meeting at a show
        </Link>
      </PageHero>

      <section className="shell py-24 lg:py-32">
        <SectionHead
          eyebrow="Where to find us"
          title="The shows we *work*."
          body="Join us at upcoming trade shows around the world and see how ATI can help bring your products to new markets."
        />

        <Reveal
          stagger
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3 lg:grid-cols-5"
        >
          {tradeShowLogos.map((show) => (
            <div
              key={show.name}
              className="group flex flex-col items-center gap-5 bg-white px-6 py-9 text-center transition-colors duration-300 hover:bg-marine-50"
            >
              <div className="relative h-14 w-full opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0">
                <Img
                  src={show.src}
                  alt={show.name}
                  fill
                  sizes="180px"
                  className="object-contain"
                />
              </div>
              <span className="text-[0.8125rem] font-medium leading-snug text-marine-900">
                {show.name}
              </span>
            </div>
          ))}
        </Reveal>

        {/* Dates are not published on the live site, so none are invented here. */}
        <Reveal className="mt-12">
          <p className="text-[0.9375rem] leading-relaxed text-muted">
            Show dates rotate each year. Get in touch and we will tell you which
            halls we are in for the season, and book a slot in the diary before
            the calendar fills.
          </p>
        </Reveal>
      </section>

      <CtaBanner
        headline="Meet us on the *floor*."
        body="Tell us which show you are attending and we will arrange time with the right person on the team — in your language."
      />
    </>
  );
}
