import Img from "../Img";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { whyATI } from "@/lib/content";
import { whyImages } from "@/lib/images";

/**
 * The live site puts these four points in a carousel — which hides three of
 * them behind an interaction most visitors never perform. Flattened to a
 * two-column grid so all four differentiators, and all four photographs, are
 * visible at once.
 */
export default function WhyATI() {
  return (
    <section className="shell py-24 lg:py-32">
      <SectionHead
        eyebrow="Why choose ATI"
        title="Thirty years of doing it the *hard* way."
        body="No intermediaries, no hand-offs, no language barrier between your product and the buyer's purchasing manager."
      />

      <Reveal stagger className="mt-14 grid gap-x-10 gap-y-14 lg:grid-cols-2">
        {whyATI.map((item, i) => (
          <div key={item.n} className="group">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-marine-100">
              <Img
                src={whyImages[i]}
                alt=""
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]"
                style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
              />
            </div>

            <div className="mt-6 flex gap-5">
              <span className="font-display text-2xl leading-none text-copper-400">
                {item.n}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-marine-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
