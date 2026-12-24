"use client";

// Hover effect from Aceternity UI Focus Cards. https://ui.aceternity.com/components/focus-cards
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { ArrowIcon } from "./icons";
import { Photo } from "./photo";

export function ServiceCards({ except }: { except?: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const list = services.filter((s) => s.slug !== except);
  // Six cards make a 3/3 grid; five make 2 wide + 3.
  const span = (i: number) => (list.length === 5 && i < 2 ? "lg:col-span-3" : "lg:col-span-2");
  return (
    <ul onPointerLeave={() => setHovered(null)} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {list.map((s, i) => (
        <li key={s.slug} className={span(i)}>
          <Link
            href={`/services/${s.slug}`}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovered(s.slug); }}
            className={`on-dark group relative flex h-[26rem] flex-col justify-end overflow-hidden bg-ink text-white transition duration-500 lg:h-[32rem] ${hovered && hovered !== s.slug ? "opacity-45" : ""}`}
          >
            <Photo id={s.photos[0]} sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-700 ease-out group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-ink via-ink/75 to-transparent" />
            <span className="relative p-6 lg:p-8">
              <span className="d3 flex items-end justify-between gap-4 lg:text-[2.6rem]">{s.name}<ArrowIcon className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" /></span>
              <span className="mt-3 block max-w-[40ch] text-white/85">{s.short}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
