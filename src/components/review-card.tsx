import type { Review } from "@/data/reviews";
import { GoogleMark, Stars } from "./stars";

export function ReviewCard({ review: r, compact = false }: { review: Review; compact?: boolean }) {
  return (
    <article className={`flex w-full flex-col bg-white p-5 text-ink ${compact ? "h-full" : ""}`}>
      <div className="flex items-center justify-between"><Stars className="h-4 w-20" /><GoogleMark /></div>
      <p className={`mt-3 whitespace-pre-line text-[0.95rem] leading-relaxed ${compact ? "line-clamp-5" : ""}`}>{r.text}</p>
      <div className={compact ? "mt-auto pt-4" : "mt-4"}>
        <h3 className="font-medium">{r.name}</h3>
        <p className="text-[0.9rem] text-mute">{r.when}{r.localGuide && ", Google Local Guide"}</p>
      </div>
      {!compact && (
        <details className="mt-3 border-t border-ink/15 pt-3 text-[0.9rem]">
          <summary className="link w-fit list-none [&::-webkit-details-marker]:hidden">Read our reply</summary>
          <p className="mt-3 whitespace-pre-line text-mute">{r.reply}</p>
        </details>
      )}
    </article>
  );
}
