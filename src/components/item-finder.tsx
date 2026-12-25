"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { services } from "@/data/services";
import { smsWith } from "@/data/site";
import { ChatIcon } from "./icons";

const all = services
  .flatMap((s) => s.items.map((item) => ({ item, slug: s.slug })))
  .filter((x, i, list) => list.findIndex((y) => y.item === x.item) === i)
  .sort((a, b) => a.item.localeCompare(b.item));

/** "Will you take it?" search over everything on the service pages. */
export function ItemFinder() {
  const id = useId();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const hits = all.filter((x) => x.item.toLowerCase().includes(term.replace(/s$/, "")));

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <h2 className="d2">Will you take my&nbsp;…?</h2>
        <label htmlFor={id} className="lead mt-5 block text-mute">Almost certainly. Type it in and check.</label>
        <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mattress, hot tub, shed" className="field mt-5 min-h-13" />
      </div>
      <div aria-live="polite">
        {hits.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {hits.map((h) => (
              <li key={h.item}>
                <Link href={`/services/${h.slug}`} className="flex min-h-10 items-center rounded-[3px] bg-fog px-3.5 text-[0.95rem] transition-colors hover:bg-brand hover:text-white">{h.item}</Link>
              </li>
            ))}
          </ul>
        ) : (
          <div>
            <p className="d3">Not on the list, so ask.</p>
            <p className="lead mt-3 max-w-[44ch] text-mute">We haul everything you can imagine. Send us a text and we&apos;ll tell you.</p>
            <a href={smsWith(`Hi, do you take this? ${q.trim()}`)} className="btn btn-red mt-6"><ChatIcon /> Text us about it</a>
          </div>
        )}
      </div>
    </div>
  );
}
