"use client";

import { useEffect, useRef } from "react";
import { Shot } from "./photo";

const steps = [
  { id: 6, position: "50% 60%", title: "Show us the pile", text: "Call and describe it, or text a photo. One mattress or a whole house, both are fine." },
  { id: 37, position: "60% 0%", title: "Get your price", text: "We give you a free quote and set a day that works for you. We're open all seven." },
  { id: 24, position: "50% 40%", title: "Watch it leave", text: "We carry it out, load the trailer and haul it off. Dumping is part of the price." },
];

/** Three real steps. A trailer drives along the road as you scroll past. */
export function Process({ title = "How it goes" }: { title?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches) return;
    let stop = () => {};
    let gone = false;
    import("animejs").then(({ animate, onScroll }) => {
      if (gone) return;
      const run = animate(el.querySelector("[data-rig]")!, {
        left: ["0%", "100%"],
        ease: "linear",
        autoplay: onScroll({ target: el, enter: "bottom 15%", leave: "top 75%", sync: 0.4 }),
      });
      stop = () => run.revert();
    });
    return () => { gone = true; stop(); };
  }, []);

  return (
    <div ref={root}>
      <h2 className="d2">{title}</h2>
      <div aria-hidden="true" className="relative mt-14 hidden h-12 pr-28 md:block">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_28px,transparent_28px_46px)]" />
        <div className="relative h-full">
          <svg data-rig viewBox="0 0 112 44" className="absolute bottom-[3px] left-0 h-11 w-28">
            <path d="M2 6h64v26H2z" fill="var(--color-brand)" />
            <path d="M18 6v26M34 6v26M50 6v26" stroke="var(--color-brand-deep)" strokeWidth="2" />
            <path d="M8 6 14 0l9 4 8-4 10 5 7-4 6 5" fill="var(--color-studio)" />
            <path d="M66 31h8V12h18l8 10h10v11H66z" fill="var(--color-ink)" />
            <path d="M88 15h3l6 8h-9z" fill="#fff" />
            <g fill="var(--color-ink)" stroke="#fff" strokeWidth="2"><circle cx="24" cy="36" r="7" /><circle cx="42" cy="36" r="7" /><circle cx="81" cy="36" r="7" /><circle cx="102" cy="36" r="7" /></g>
          </svg>
        </div>
      </div>
      <ol className="mt-10 grid gap-12 md:mt-8 md:grid-cols-3 md:gap-8">
        {steps.map((s) => (
          <li key={s.id}>
            <Shot id={s.id} box="aspect-[5/4] md:aspect-[4/5]" drift position={s.position} sizes="(min-width: 768px) 32vw, 92vw" />
            <h3 className="d3 mt-6">{s.title}</h3>
            <p className="mt-2 max-w-[38ch] text-mute">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
