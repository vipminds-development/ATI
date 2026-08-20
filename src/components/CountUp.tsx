"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Counts from 0 to `value` when scrolled into view. Once only. */
export default function CountUp({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("0");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        setDisplay(value.toLocaleString("en-US"));
        return;
      }

      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration: 1.9,
        ease: "power2.out",
        onUpdate: () =>
          setDisplay(Math.round(counter.n).toLocaleString("en-US")),
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    },
    { scope: ref, dependencies: [value] }
  );

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
