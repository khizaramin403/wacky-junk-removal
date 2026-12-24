import type { Review } from "@/data/reviews";
import { GoogleMark } from "./stars";

const tones = ["#b92f2f", "#0f0101", "#1a6b54", "#2b5797", "#7a4a12"];

export function ReviewCard({ review: r, compact = false }: { review: Review; compact?: boolean }) {
  const tone = tones[(r.name.length + r.name.charCodeAt(0)) % tones.length];
  return (
    <article className="flex w-full flex-col rounded-[5px] bg-white p-5 sm:p-6">
      <header className="flex items-center gap-3">
        <span
          aria-hidden="true"
          style={{ background: tone }}
          className="grid size-11 shrink-0 place-items-center rounded-full text-lg font-semibold uppercase text-white"
        >
          {r.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{r.name}</h3>
          <p className="text-sm text-soot/80">
            {r.when}
            {r.localGuide && ", Local Guide"}
          </p>
        </div>
        <GoogleMark />
      </header>
      <p className={`mt-4 whitespace-pre-line leading-relaxed${compact ? " line-clamp-5" : ""}`}>{r.text}</p>
      {!compact && (<details className="mt-4 text-[0.95rem]">
        <summary className="link w-fit list-none [&::-webkit-details-marker]:hidden">
          Reply from the owner
        </summary>
        <p className="mt-3 whitespace-pre-line border-l-4 border-brand pl-3 leading-relaxed text-soot">
          {r.reply}
        </p>
      </details>)}
    </article>
  );
}
