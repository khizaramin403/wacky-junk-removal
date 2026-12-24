"use client";

import { Segmented } from "antd";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { PhotoCategory, SitePhoto } from "@/data/photos";
import { AntdShell } from "./antd-shell";

const Lightbox = dynamic(() => import("./lightbox"), { ssr: false });

type Filter = PhotoCategory | "all";
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "loads", label: "Loads" },
  { value: "before", label: "Before pickup" },
  { value: "demolition", label: "Demolition" },
  { value: "equipment", label: "Trailers" },
  { value: "crew", label: "Crew" },
];

export function PhotoGallery({ photos }: { photos: SitePhoto[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [current, setCurrent] = useState<number | null>(null);
  const shown = useMemo(
    () => (filter === "all" ? photos : photos.filter((p) => p.cat === filter)),
    [filter, photos],
  );

  return (
    <AntdShell>
      <div className="-mx-4 overflow-x-auto px-4 pb-2">
        <Segmented<Filter>
          size="large"
          aria-label="Filter photos"
          options={filters}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {shown.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Open photo: ${p.alt}`}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[5px] bg-concrete"
            >
              <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 32vw, 48vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 hidden bg-ink/85 p-3 text-left text-sm text-white group-hover:block group-focus-visible:block">
                {p.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {current !== null && (
        <Lightbox photos={shown} current={current} onChange={setCurrent} onClose={() => setCurrent(null)} />
      )}
    </AntdShell>
  );
}
