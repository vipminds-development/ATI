import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  body,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal y={12}>
        <p className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      </Reveal>
      <SplitReveal
        text={title}
        as="h2"
        className={`display mt-4 text-[2rem] sm:text-[2.5rem] lg:text-[3rem] ${
          dark ? "text-white" : "text-marine-950"
        }`}
      />
      {body ? (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 text-[1.0625rem] leading-relaxed ${
              dark ? "text-white/65" : "text-muted"
            }`}
          >
            {body}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
