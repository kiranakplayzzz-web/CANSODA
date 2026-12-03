"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const STATEMENT =
  "Not just another soda. A burst of sun-ripened mango and crisp fizz in every single drop.";

const LIME_HIGHLIGHT_WORDS = new Set([
  "sun-ripened",
  "mango",
  "crisp",
  "fizz",
]);

interface WordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  isHighlighted: boolean;
}

function IlluminatedWord({
  word,
  range,
  progress,
  isHighlighted,
}: WordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [8, 0]);
  const filter = useTransform(
    progress,
    range,
    ["blur(4px)", "blur(0px)"]
  );

  return (
    <motion.span
      style={{ opacity, y, filter }}
      className={`inline-block mr-[0.26em] will-change-transform ${
        isHighlighted ? "text-[#d8f781]" : "text-white"
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Chapter 3: Full-Width Typography Interlude ("Statement Section").
 * A spacious 100vh+ scroll viewport where every word illuminates smoothly
 * based on scroll position.
 */
export function StatementInterlude() {
  const containerRef = useRef<HTMLElement>(null);
  const words = STATEMENT.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.78", "end 0.35"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.0005,
  });

  const ambientScale = useTransform(smoothProgress, [0, 0.5, 1], [0.92, 1.05, 0.98]);

  return (
    <section
      ref={containerRef}
      aria-label="Popsic philosophy statement"
      className="relative min-h-[100vh] w-full flex items-center justify-center px-6 sm:px-10 py-28 sm:py-36"
    >
      {/* Subtle studio center glow behind the typography */}
      <motion.div
        aria-hidden="true"
        style={{ scale: ambientScale }}
        className="pointer-events-none absolute w-[72vw] max-w-[780px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,158,34,0.72)_0%,rgba(216,247,129,0.12)_45%,transparent_72%)] blur-3xl will-change-transform"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.18]">
          {words.map((word, index) => {
            const start = index / words.length;
            const end = Math.min(1, start + 1.4 / words.length);
            const cleanWord = word.replace(/[.,]/g, "").toLowerCase();

            return (
              <IlluminatedWord
                key={`${word}-${index}`}
                word={word}
                range={[start, end]}
                progress={smoothProgress}
                isHighlighted={LIME_HIGHLIGHT_WORDS.has(cleanWord)}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
