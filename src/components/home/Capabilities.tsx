import Link from "next/link";
import Img from "../Img";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { capabilities } from "@/lib/content";
import { photos } from "@/lib/images";

const covers = [photos.buyers, photos.suppliers];

export default function Capabilities() {
  return (
    <section className="shell py-24 lg:py-32">
      <SectionHead
        eyebrow="Core capabilities"
        title="Two sides of the same *shipment*."
        body="Whether you are sourcing American product or trying to sell it abroad, ATI sits in the middle and carries the parts nobody enjoys."
      />

      <Reveal stagger className="mt-14 grid gap-6 lg:grid-cols-2">
        {capabilities.map((c, i) => (
          <article
            key={c.slug}
            className="card card-hover group flex flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-marine-100">
              <Img
                src={covers[i]}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
                style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-marine-950/45 to-transparent"
              />
            </div>

            <div className="flex flex-1 flex-col p-8 lg:p-10">
              <p className="eyebrow">{c.kicker}</p>
              <h3 className="display mt-4 text-[1.75rem] text-marine-950 lg:text-[2rem]">
                {c.title}
              </h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
                {c.body}
              </p>

              <ul className="mt-7 space-y-3 border-t border-line pt-7">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.4375rem] h-1.5 w-1.5 shrink-0 rounded-full bg-copper-400"
                    />
                    <span className="text-[0.9375rem] text-marine-900">{p}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={c.href}
                className="mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-marine-800 transition-colors hover:text-copper-600"
              >
                {c.kicker}
                <svg
                  width="16"
                  height="16"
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
              </Link>
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
