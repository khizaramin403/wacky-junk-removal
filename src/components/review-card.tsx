import type { Review } from "@/data/reviews";
import { GoogleMark, Stars } from "./stars";

export function ReviewCard({ review: r, compact = false }: { review: Review; compact?: boolean }) {
  return (
    <article className={`flex w-full flex-col bg-white p-6 text-ink sm:p-8 ${compact ? "h-full" : ""}`}>
      <div className="flex items-center justify-between"><Stars className="h-5 w-[6.25rem]" /><GoogleMark /></div>
      <p className={`mt-5 whitespace-pre-line text-lg leading-relaxed ${compact ? "line-clamp-5" : ""}`}>{r.text}</p>
      <div className={compact ? "mt-auto pt-6" : "mt-6"}>
        <h3 className="font-semibold">{r.name}</h3>
        <p className="text-base text-mute">{r.when}{r.localGuide && ", Google Local Guide"}</p>
      </div>
      {!compact && (
        <details className="mt-5 border-t border-ink/15 pt-4 text-base">
          <summary className="link w-fit list-none [&::-webkit-details-marker]:hidden">Read our reply</summary>
          <p className="mt-3 whitespace-pre-line text-mute">{r.reply}</p>
        </details>
      )}
    </article>
  );
}
