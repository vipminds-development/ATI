"use client";

import { useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Fire on mount instead of on scroll — for above-the-fold headlines. */
  onLoad?: boolean;
  delay?: number;
  /** Disable *asterisk* parsing and render the text literally. */
  flourish?: boolean;
};

type Run = { text: string; marked: boolean };
type Word = { runs: Run[]; hasMark: boolean };

/**
 * Splits `text` into words while tracking which characters sat inside
 * *asterisks*. Handles marked spans that cover several words and marked
 * words carrying trailing punctuation ("*shipment*." keeps the period
 * attached to the word but outside the underline).
 */
function parse(text: string, enabled: boolean): Word[] {
  let plain = "";
  const markedAt: boolean[] = [];
  let inside = false;

  if (enabled) {
    for (const ch of text) {
      if (ch === "*") {
        inside = !inside;
        continue;
      }
      plain += ch;
      markedAt.push(inside);
    }
  } else {
    plain = text;
    for (let i = 0; i < text.length; i++) markedAt.push(false);
  }

  const words: Word[] = [];
  let cursor = 0;

  for (const chunk of plain.split(" ")) {
    if (chunk.length === 0) {
      cursor += 1;
      continue;
    }

    const runs: Run[] = [];
    let hasMark = false;

    for (let i = 0; i < chunk.length; i++) {
      const marked = markedAt[cursor + i] ?? false;
      if (marked) hasMark = true;
      const last = runs[runs.length - 1];
      if (last && last.marked === marked) last.text += chunk[i];
      else runs.push({ text: chunk[i], marked });
    }

    words.push({ runs, hasMark });
    cursor += chunk.length + 1;
  }

  return words;
}

/**
 * The one shared text-reveal primitive for the site — word-by-word rise,
 * scroll- or load-triggered. Every display headline uses this so the motion
 * language stays consistent; change it here and it changes everywhere.
 */
export default function SplitReveal({
  text,
  as: Tag = "h2",
  className = "",
  onLoad = false,
  delay = 0,
  flourish = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
      if (!words?.length) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        words,
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          ease: "power3.out",
          stagger: 0.045,
          ...(onLoad
            ? {}
            : {
                scrollTrigger: {
                  trigger: ref.current,
                  start: "top 85%",
                  once: true,
                },
              }),
        }
      );
    },
    { scope: ref, dependencies: [text] }
  );

  const words = parse(text, flourish);

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          /* padding-bottom widens the clipping box so the copper underline
             isn't cut off; the negative margin cancels its layout effect. */
          className="inline-block overflow-hidden pb-[0.22em] align-bottom -mb-[0.22em]"
        >
          <span data-word className="inline-block will-change-transform">
            {word.runs.map((run, j) =>
              run.marked ? (
                <span key={j} className="flourish">
                  {run.text}
                </span>
              ) : (
                <span key={j}>{run.text}</span>
              )
            )}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
