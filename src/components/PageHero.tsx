import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-marine-950 pt-36 pb-20 lg:pt-44 lg:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(110% 100% at 10% 0%, #24425c 0%, #142c3f 45%, #0e1e2b 82%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[24rem] w-[24rem] rounded-full bg-copper-500/10 blur-[110px] arc-drift"
      />

      <div className="shell">
        <Reveal y={12}>
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
        </Reveal>
        <SplitReveal
          onLoad
          delay={0.1}
          text={title}
          as="h1"
          className="display mt-5 max-w-[20ch] text-[2.5rem] text-white sm:text-5xl lg:text-[3.75rem]"
        />
        {body ? (
          <Reveal delay={0.4}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70">
              {body}
            </p>
          </Reveal>
        ) : null}
        {children ? (
          <Reveal delay={0.55}>
            <div className="mt-10">{children}</div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
