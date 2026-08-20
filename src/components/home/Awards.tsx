import Img from "../Img";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { awards, testimonials } from "@/lib/content";
import { awardBadges } from "@/lib/images";

export default function Awards() {
  return (
    <section className="shell py-24 lg:py-32">
      <SectionHead
        eyebrow="Awards & accolades"
        title="Honored by industry *leaders*."
        body="Including the President's &ldquo;E&rdquo; Star Award — the highest recognition any U.S. entity can receive for expanding American exports."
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

      <Reveal stagger className="mt-20 grid gap-6 lg:grid-cols-2">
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
  );
}
