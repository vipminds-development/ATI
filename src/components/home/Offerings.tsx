import Link from "next/link";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { offerings } from "@/lib/content";

export default function Offerings() {
  return (
    <section className="bg-sand py-24 lg:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="What we move"
          title="Five ways to fill a *container*."
          body="Recognisable American brands, our own labels, private label built to your spec, bulk foodservice, and consolidated mixed loads for buyers who don't need a full container of any one thing."
        />

        <Reveal
          stagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {offerings.map((o, i) => (
            <Link
              key={o.title}
              href={o.href}
              className="card card-hover group flex flex-col p-7"
            >
              <span className="font-display text-sm text-copper-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-marine-950">
                {o.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">
                {o.body}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-marine-700 transition-colors group-hover:text-copper-600">
                Learn more
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8h9m0 0-3.5-3.5M12 8l-3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}

          {/* Balancing tile — turns the awkward 5-in-a-3-grid into a CTA */}
          <div className="card flex flex-col justify-between bg-marine-900 p-7">
            <div>
              <p className="eyebrow eyebrow-light">Not listed?</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/70">
                We represent thousands of products from hundreds of
                manufacturers. If you don&apos;t see what you&apos;re looking
                for, ask.
              </p>
            </div>
            <Link href="/contact" className="btn btn-on-dark mt-7 self-start">
              Send an inquiry
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
