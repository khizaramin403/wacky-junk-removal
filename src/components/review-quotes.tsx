import Link from "next/link";
import { reviewsBy } from "@/data/reviews";
import { Stars } from "./stars";

/** Two short reviews set large, side by side. */
export function ReviewQuotes({ names, title }: { names: string[]; title: string }) {
  return (
    <section className="section bg-fog">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="d2 max-w-[24ch]">{title}</h2>
          <Link href="/reviews" className="link">Read all the reviews</Link>
        </div>
        <div className="mt-7 grid gap-8 border-t border-ink pt-7 md:grid-cols-2 md:gap-16">
          {reviewsBy(...names).map((r) => (
            <figure key={r.name} className="flex flex-col">
              <Stars className="h-4 w-20" />
              <blockquote className="mt-4 whitespace-pre-line leading-relaxed md:text-[1.0625rem]">{r.text}</blockquote>
              <figcaption className="mt-4"><span className="font-medium">{r.name}</span><span className="text-mute">, {r.when}, Google review</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
