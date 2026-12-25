"use client";

// Hover effect from Aceternity UI Focus Cards. https://ui.aceternity.com/components/focus-cards
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { ArrowIcon } from "./icons";
import { Photo } from "./photo";
import { Slides } from "./slides";

export function ServiceCards({ except }: { except?: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const list = services.filter((s) => s.slug !== except);
  // Six cards make a 3/3 grid; five make 2 wide + 3.
  const span = (i: number) => (list.length === 5 && i < 2 ? "lg:col-span-3" : "lg:col-span-2");
  const card = (s: (typeof services)[number]) => (
    <Link
      href={`/services/${s.slug}`}
      draggable={false}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovered(s.slug); }}
      className={`on-dark group relative flex h-[19rem] flex-col justify-end overflow-hidden rounded-[3px] bg-ink text-white transition duration-500 lg:h-[16.5rem] ${hovered && hovered !== s.slug ? "lg:opacity-45" : ""}`}
    >
      <Photo id={s.photos[0]} position={s.slug.startsWith("appliances") ? "50% 88%" : undefined} sizes="(min-width: 1024px) 50vw, (min-width: 640px) 46vw, 78vw" className="transition-transform duration-700 ease-out group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-ink via-ink/60 to-transparent" />
      <span className="relative p-5">
        <span className="d3 flex items-end justify-between gap-4">{s.name}<ArrowIcon className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" /></span>
        <span className="mt-1.5 block max-w-[44ch] text-[0.9rem] leading-snug text-white/80">{s.short}</span>
      </span>
    </Link>
  );
  return (
    <>
      <div className="lg:hidden">
        <Slides label="Our services" slide="w-[78%]! sm:w-[46%]!">{list.map((s) => <div key={s.slug}>{card(s)}</div>)}</Slides>
      </div>
      <ul onPointerLeave={() => setHovered(null)} className="hidden gap-3 lg:grid lg:grid-cols-6">
        {list.map((s, i) => <li key={s.slug} className={span(i)}>{card(s)}</li>)}
      </ul>
    </>
  );
}
