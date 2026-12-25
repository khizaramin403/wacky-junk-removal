"use client";

import { Children, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ArrowIcon } from "./icons";

/**
 * Swipeable row. `slide` sets each slide's width, so when the slides add up to
 * the full width on desktop it simply reads as a grid. Hide the arrows there
 * with `controls`.
 */
export function Slides({
  children,
  slide,
  label,
  controls = "",
  gap = 12,
  bleed = true,
}: {
  children: React.ReactNode;
  slide: string;
  label: string;
  controls?: string;
  gap?: number;
  /** Let slides run to the screen edge inside a `.wrap`. */
  bleed?: boolean;
}) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [at, setAt] = useState({ start: true, end: false, progress: 0 });
  const sync = (s: SwiperType) => setAt({ start: s.isBeginning, end: s.isEnd, progress: Math.min(1, Math.max(0, s.progress)) });

  return (
    <div role="group" aria-label={label}>
      <Swiper
        modules={[A11y, Keyboard]}
        slidesPerView="auto"
        spaceBetween={gap}
        keyboard={{ onlyInViewport: true }}
        onSwiper={setSwiper}
        onAfterInit={sync}
        onProgress={sync}
        onResize={sync}
        className={bleed ? "-mx-5! px-5! md:-mx-10! md:px-10! lg:mx-0! lg:px-0!" : ""}
      >
        {Children.map(children, (c) => (
          <SwiperSlide className={`h-auto! ${slide}`}>{c}</SwiperSlide>
        ))}
      </Swiper>
      <div className={`mt-6 flex items-center gap-5 ${controls}`}>
        <div aria-hidden="true" className="h-0.5 flex-1 bg-current/15">
          <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${0.12 + at.progress * 0.88})` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" disabled={at.start} onClick={() => swiper?.slidePrev()} className="round-btn"><ArrowIcon className="size-5 rotate-180" /></button>
          <button type="button" aria-label="Next" disabled={at.end} onClick={() => swiper?.slideNext()} className="round-btn"><ArrowIcon className="size-5" /></button>
        </div>
      </div>
    </div>
  );
}
