"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { PhotoCategory, SitePhoto } from "@/data/photos";
import { ArrowIcon, CloseIcon } from "./icons";
import { Slides } from "./slides";

type Filter = PhotoCategory | "all";
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "loads", label: "Loads" },
  { value: "before", label: "Before pickup" },
  { value: "demolition", label: "Demolition" },
  { value: "equipment", label: "Trailers" },
  { value: "crew", label: "Crew" },
];
const slideSizes = "(min-width: 1024px) 24vw, (min-width: 640px) 44vw, 78vw";
const views = ["Slides", "Grid"] as const;

export function PhotoGallery({ photos }: { photos: SitePhoto[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<(typeof views)[number]>("Slides");
  const [current, setCurrent] = useState<number | null>(null);
  const shown = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.cat === filter)), [filter, photos]);

  const tile = (p: SitePhoto, i: number, sizes: string) => (
    <button type="button" onClick={() => setCurrent(i)} aria-label={`Open photo: ${p.alt}`} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-fog">
      <Image src={p.src} alt="" fill sizes={sizes} draggable={false} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-ink p-4 text-left text-sm leading-snug text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 md:block">{p.alt}</span>
    </button>
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 md:mb-6">
        <div role="group" aria-label="Filter photos" className="scroll-row -mx-5 flex max-w-[100vw] gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className="min-h-11 shrink-0 rounded-[3px] bg-fog px-3.5 text-[0.9rem] lg:min-h-9 font-medium transition-colors hover:bg-[#dcdfe3] aria-pressed:bg-ink aria-pressed:text-white"
            >
              {f.label} <span className="font-normal opacity-60">{f.value === "all" ? photos.length : photos.filter((p) => p.cat === f.value).length}</span>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Photo layout" className="flex gap-5 text-[0.95rem]">
          {views.map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="min-h-11 border-b-2 border-transparent text-mute aria-pressed:border-brand aria-pressed:font-medium aria-pressed:text-ink">{v}</button>
          ))}
        </div>
      </div>
      {view === "Slides" ? (
        <Slides key={filter} label="Job photos" slide="w-[78%]! sm:w-[44%]! lg:w-[23%]!">
          {shown.map((p, i) => tile(p, i, slideSizes))}
        </Slides>
      ) : (
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-4">
          {shown.map((p, i) => <li key={p.id}>{tile(p, i, "(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw")}</li>)}
        </ul>
      )}
      {current !== null && <Lightbox photos={shown} start={current} onClose={() => setCurrent(null)} />}
    </>
  );
}

function Lightbox({ photos, start, onClose }: { photos: SitePhoto[]; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [current, setCurrent] = useState(start);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  return (
    <dialog ref={ref} aria-label="Photo viewer" onCancel={(e) => { e.preventDefault(); onClose(); }} className="sheet on-dark bg-ink text-white">
      <div className="grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto]">
        <Swiper modules={[Keyboard]} keyboard initialSlide={start} spaceBetween={24} onSwiper={setSwiper} onSlideChange={(s) => setCurrent(s.activeIndex)} className="h-full w-full">
          {photos.map((p, i) => (
            <SwiperSlide key={p.id}>
              <div className="absolute inset-4 md:inset-8">
                {/* The slide's own thumbnail shows at once, then the full photo covers it.
                    Only the neighbours load, so opening one photo stays quick. */}
                {Math.abs(i - current) < 3 && (
                  <>
                    <Image src={p.src} alt="" fill sizes={slideSizes} loading="eager" draggable={false} className="object-contain" />
                    <Image src={p.src} alt={p.alt} fill sizes="100vw" loading="eager" draggable={false} className="object-contain" />
                  </>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="wrap flex items-center justify-between gap-4 pb-5">
          <p aria-live="polite" className="text-[0.95rem]">{photos[current].alt} <span className="whitespace-nowrap text-white/60">{current + 1} of {photos.length}</span></p>
          <div className="flex shrink-0 gap-1">
            <button type="button" disabled={current === 0} onClick={() => swiper?.slidePrev()} aria-label="Previous photo" className="round-btn"><ArrowIcon className="size-5 rotate-180" /></button>
            <button type="button" disabled={current === photos.length - 1} onClick={() => swiper?.slideNext()} aria-label="Next photo" className="round-btn"><ArrowIcon className="size-5" /></button>
            <button type="button" onClick={onClose} aria-label="Close" className="round-btn"><CloseIcon className="size-5" /></button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
