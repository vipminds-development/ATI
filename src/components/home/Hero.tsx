import Link from "next/link";
import SplitReveal from "../SplitReveal";
import Reveal from "../Reveal";

/**
 * Replaces the old video-background hero. A video loop is bandwidth-heavy,
 * uncontrollable on mobile and says nothing specific; this says the thing
 * ATI actually sells — routes, reach, and 30 years of them.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-marine-950 pt-36 pb-24 lg:pt-48 lg:pb-32">
      {/* Depth field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(120% 90% at 15% 0%, #24425c 0%, #142c3f 42%, #0e1e2b 78%)",
        }}
      />

      {/* Trade-route arcs — slow, near-subliminal drift */}
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.5]"
      >
        <defs>
          <linearGradient id="arc-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#629bbe" stopOpacity="0" />
            <stop offset="45%" stopColor="#96bed6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#d98d43" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="arc-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3f7ba3" stopOpacity="0" />
            <stop offset="60%" stopColor="#629bbe" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#629bbe" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="node-glow">
            <stop offset="0%" stopColor="#e4ac6c" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e4ac6c" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="arc-drift">
          {/* Longitude-ish grid, very faint */}
          {Array.from({ length: 9 }).map((_, i) => (
            <path
              key={`g${i}`}
              d={`M ${-100 + i * 170} 620 Q ${100 + i * 170} 300 ${-100 + i * 170} -20`}
              fill="none"
              stroke="#96bed6"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="-50"
              x2="1250"
              y1={60 + i * 100}
              y2={60 + i * 100}
              stroke="#96bed6"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          ))}

          {/* The routes */}
          <path
            d="M 120 430 C 340 250, 620 200, 900 150"
            fill="none"
            stroke="url(#arc-a)"
            strokeWidth="1.5"
            strokeDasharray="7 9"
            className="dash-travel"
          />
          <path
            d="M 90 330 C 380 400, 700 380, 1120 250"
            fill="none"
            stroke="url(#arc-b)"
            strokeWidth="1.5"
            strokeDasharray="5 11"
            className="dash-travel"
            style={{ animationDuration: "44s" }}
          />
          <path
            d="M 200 520 C 480 520, 760 460, 1080 460"
            fill="none"
            stroke="url(#arc-b)"
            strokeWidth="1.5"
            strokeDasharray="4 12"
            className="dash-travel"
            style={{ animationDuration: "38s", animationDirection: "reverse" }}
          />

          {/* Port nodes */}
          {[
            [120, 430],
            [900, 150],
            [1120, 250],
            [1080, 460],
            [90, 330],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="26" fill="url(#node-glow)" opacity="0.5" />
              <circle cx={cx} cy={cy} r="2.5" fill="#e4ac6c" />
            </g>
          ))}
        </g>
      </svg>

      <div className="shell relative">
        <Reveal y={14}>
          <p className="eyebrow eyebrow-light">
            Export trading since 1995 · Los Angeles
          </p>
        </Reveal>

        <SplitReveal
          onLoad
          delay={0.12}
          text="American food and beverage, on shelves in *81* markets."
          as="h1"
          className="display mt-6 max-w-[19ch] text-[2.75rem] text-white sm:text-6xl lg:text-[4.5rem]"
        />

        <Reveal delay={0.5} y={18}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
            ATI is a service-oriented export trading company. We take American
            brands into international retail — and take the risk, the paperwork
            and the logistics off the people who make them.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/buyers" className="btn btn-on-dark">
              I&apos;m buying
            </Link>
            <Link href="/suppliers" className="btn btn-ghost-on-dark">
              I&apos;m supplying
            </Link>
          </div>
        </Reveal>

        {/* Anchored proof, immediately under the fold line */}
        <Reveal
          delay={0.7}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-4"
          stagger
        >
          {[
            ["30", "Years exporting"],
            ["81", "Markets served"],
            ["41", "Languages in-house"],
            ["500+", "Manufacturers"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-3xl text-white lg:text-4xl">
                {v}
              </div>
              <div className="mt-1.5 text-[0.8125rem] leading-snug text-white/50">
                {l}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
