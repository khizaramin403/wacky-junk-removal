"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PhotoCategory, SitePhoto } from "@/data/photos";
import { ArrowIcon, CloseIcon } from "./icons";

type Filter = PhotoCategory | "all";
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "loads", label: "Loads" },
  { value: "before", label: "Before pickup" },
  { value: "demolition", label: "Demolition" },
  { value: "equipment", label: "Trailers" },
  { value: "crew", label: "Crew" },
];

export function PhotoGallery({ photos }: { photos: SitePhoto[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [current, setCurrent] = useState<number | null>(null);
  const shown = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.cat === filter)), [filter, photos]);

  return (
    <MotionConfig reducedMotion="user">
      <div role="group" aria-label="Filter photos" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className="min-h-12 shrink-0 bg-fog px-5 font-semibold transition-colors hover:bg-[#dcdfe3] aria-pressed:bg-ink aria-pressed:text-white"
          >
            {f.label} <span className="font-normal opacity-70">{f.value === "all" ? photos.length : photos.filter((p) => p.cat === f.value).length}</span>
          </button>
        ))}
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li key={p.id} layout="position" exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <button type="button" onClick={() => setCurrent(i)} aria-label={`Open photo: ${p.alt}`} className="group relative block aspect-[3/4] w-full overflow-hidden bg-fog">
                <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ink p-4 text-left text-base leading-snug text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">{p.alt}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {current !== null && <Lightbox photos={shown} current={current} onChange={setCurrent} onClose={() => setCurrent(null)} />}
    </MotionConfig>
  );
}

function Lightbox({ photos, current, onChange, onClose }: { photos: SitePhoto[]; current: number; onChange: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const p = photos[current];
  const go = (by: number) => onChange((current + by + photos.length) % photos.length);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      d?.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      onPointerDown={(e) => { startX.current = e.clientX; }}
      onPointerUp={(e) => { const d = e.clientX - startX.current; if (Math.abs(d) > 60) go(d < 0 ? 1 : -1); }}
      className="sheet on-dark touch-pan-y bg-ink text-white"
    >
      <div className="grid h-full grid-rows-[1fr_auto]">
        <div className="relative m-4 md:m-8">
          <Image key={p.id} src={p.src} alt={p.alt} fill sizes="100vw" draggable={false} className="object-contain" />
        </div>
        <div className="wrap flex items-center justify-between gap-4 pb-6">
          <p aria-live="polite">{p.alt} <span className="whitespace-nowrap text-white/60">{current + 1} of {photos.length}</span></p>
          <div className="flex shrink-0">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-12 place-items-center hover:bg-white/15"><ArrowIcon className="size-6 rotate-180" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-12 place-items-center hover:bg-white/15"><ArrowIcon className="size-6" /></button>
            <button type="button" onClick={onClose} aria-label="Close" className="grid size-12 place-items-center hover:bg-white/15"><CloseIcon /></button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
