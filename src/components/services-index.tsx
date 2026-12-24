"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { ArrowIcon } from "./icons";
import { Photo } from "./photo";

/** Big list of services. On desktop the photo follows the row you point at. */
export function ServicesIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <ul className="border-t-2 border-ink">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-ink/20">
            <Link
              href={`/services/${s.slug}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-5 py-5 lg:grid-cols-[1fr_auto] lg:py-7"
            >
              <span className="relative row-span-2 block aspect-square overflow-hidden bg-fog lg:hidden">
                <Photo id={s.photos[0]} sizes="104px" />
              </span>
              <span className={`d3 self-end transition-[color,translate] duration-300 lg:text-[clamp(2rem,2.9vw,2.9rem)] ${active === i ? "lg:translate-x-3 lg:text-brand" : ""}`}>
                {s.name}
              </span>
              <ArrowIcon className={`hidden size-8 transition duration-300 lg:block ${active === i ? "text-brand" : "-translate-x-3 opacity-0"}`} />
              <span className="self-start text-mute lg:col-span-2 lg:mt-2">{s.short}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden overflow-hidden bg-fog lg:block">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Photo id={services[active].photos[0]} sizes="40vw" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
