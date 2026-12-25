"use client";

import { useInView, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Photo } from "./photo";

const stages = [
  { id: 29, label: "Standing", text: "An old shed, taking up the yard." },
  { id: 30, label: "Siding off", text: "The siding comes off first." },
  { id: 31, label: "Bare frame", text: "Then we strip it down to the frame." },
  { id: 32, label: "Gone", text: "Every board hauled away. That bare patch is where it stood." },
];

/** Four photos of one real job. Scrolling takes the shed down. */
export function ShedStory() {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  // Clipped photos never lazy-load by themselves, so fetch all four when close.
  const near = useInView(ref, { once: true, margin: "1500px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStage(Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length))));
  });

  function jump(n: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * (n + 0.5)) / stages.length });
  }

  return (
    <section ref={ref} className="on-dark relative h-[280vh] bg-ink text-white">
      <div className="sticky top-0 grid h-svh grid-rows-[1fr_auto] overflow-hidden lg:mx-auto lg:max-w-[var(--page)] lg:grid-cols-[1fr_1.15fr] lg:grid-rows-1 lg:items-center lg:gap-16 lg:px-10 lg:pt-[4.5rem]">
        <div className="relative lg:order-2 lg:h-[min(28rem,66svh)] lg:overflow-hidden lg:rounded-[3px]">
          {stages.map((s, n) => (
            <div
              key={s.id}
              aria-hidden={n !== stage}
              className="absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ clipPath: n <= stage ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}
            >
              <Photo id={s.id} eager={near} position="50% 45%" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center px-5 pb-20 pt-7 md:px-10 lg:p-0">
          <h2 className="d2">One old shed, start to finish</h2>
          <ol className="mt-6 grid grid-cols-4 gap-2 lg:mt-7 lg:grid-cols-1 lg:gap-0">
            {stages.map((s, n) => (
              <li key={s.id} className="lg:border-t lg:border-white/20">
                <button
                  type="button"
                  onClick={() => jump(n)}
                  aria-current={n === stage ? "step" : undefined}
                  className={`w-full border-t-2 pt-2 text-left text-sm transition-colors duration-300 sm:text-base lg:border-0 lg:py-2.5 lg:text-lg lg:font-medium ${
                    n === stage ? "border-brand text-white" : n < stage ? "border-brand text-white/60 lg:line-through lg:decoration-brand lg:decoration-2" : "border-white/25 text-white/60"
                  }`}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ol>
          <p aria-live="polite" className="lead mt-4 min-h-[3em] lg:mt-5">{stages[stage].text}</p>
        </div>
      </div>
    </section>
  );
}
