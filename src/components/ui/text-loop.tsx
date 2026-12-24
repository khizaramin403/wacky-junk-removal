"use client";

// Based on Motion Primitives TextLoop, MIT licensed. https://motion-primitives.com
// Changed to load Motion lazily, stop after one pass, and skip for reduced motion.
import { AnimatePresence, LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const loadFeatures = () => import("../motion-features").then((r) => r.default);

/** Shows each word once, then settles back on the first. */
export function TextLoop({
  words,
  interval = 1.7,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || step >= words.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), interval * 1000);
    return () => clearTimeout(t);
  }, [step, reduced, words.length, interval]);

  return (
    <LazyMotion features={loadFeatures} strict>
      <span className={cn("relative block whitespace-nowrap", className)}>
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={step}
            className="block"
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {words[step % words.length]}
          </m.span>
        </AnimatePresence>
      </span>
    </LazyMotion>
  );
}
