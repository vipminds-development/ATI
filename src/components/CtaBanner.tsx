import Link from "next/link";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import { company } from "@/lib/content";

export default function CtaBanner({
  headline = "Let's talk about your *markets*.",
  body = "Tell us the brand and the destination. We will tell you what it takes to get it on shelf — routes, registration, timelines and honest economics.",
}: {
  headline?: string;
  body?: string;
}) {
  return (
    <section className="shell pb-24 lg:pb-32">
      <div className="relative isolate overflow-hidden rounded-3xl bg-marine-950 px-7 py-20 lg:px-20 lg:py-28">
        {/* Soft drifting glow blobs — the one indulgence in an otherwise
            restrained page. Pure CSS, no JS cost. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-marine-500/25 blur-[100px] arc-drift"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-16 h-[30rem] w-[30rem] rounded-full bg-copper-500/15 blur-[110px] arc-drift"
          style={{ animationDelay: "-13s" }}
        />

        <div className="relative max-w-2xl">
          <p className="eyebrow eyebrow-light">Get started</p>
          <SplitReveal
            text={headline}
            as="h2"
            className="display mt-5 text-[2.25rem] text-white sm:text-5xl lg:text-[3.5rem]"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/70">
              {body}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-on-dark">
                Contact the team
              </Link>
              <a
                href={`tel:${company.phoneHref}`}
                className="btn btn-ghost-on-dark"
              >
                {company.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
