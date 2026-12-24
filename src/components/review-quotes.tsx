import Link from "next/link";
import { reviewsBy } from "@/data/reviews";
import { Stars } from "./stars";

/** Two short reviews set large, side by side. */
export function ReviewQuotes({ names, title }: { names: string[]; title: string }) {
  return (
    <section className="section bg-fog">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="d2 max-w-[14ch]">{title}</h2>
          <Link href="/reviews" className="link">Read all the reviews</Link>
        </div>
        <div className="mt-12 grid gap-12 border-t-2 border-ink pt-10 md:grid-cols-2 md:gap-16">
          {reviewsBy(...names).map((r) => (
            <figure key={r.name} className="flex flex-col">
              <Stars className="h-6 w-[7.5rem]" />
              <blockquote className="mt-5 whitespace-pre-line text-xl leading-relaxed md:text-2xl md:leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-6"><span className="font-semibold">{r.name}</span><span className="text-mute">, {r.when}, Google review</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
