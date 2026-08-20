import CountUp from "../CountUp";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { stats } from "@/lib/content";

export default function Numbers() {
  return (
    <section className="relative isolate overflow-hidden bg-marine-950 py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-marine-600/20 blur-[120px]"
      />

      <div className="shell">
        <SectionHead
          dark
          eyebrow="By the numbers"
          title="Scale, in plain *figures*."
        />

        <Reveal
          stagger
          className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="border-t border-white/12 pt-7">
              <CountUp
                value={s.value}
                suffix={s.suffix}
                className="font-display text-5xl text-white lg:text-6xl"
              />
              <div className="mt-4 text-[0.9375rem] font-medium text-white">
                {s.label}
              </div>
              <div className="mt-1 text-[0.8125rem] text-white/45">{s.sub}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
