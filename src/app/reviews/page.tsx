import type { Metadata } from "next";
import { ContactButtons } from "@/components/contact-buttons";
import { Shot } from "@/components/photo";
import { Process } from "@/components/process";
import { QuoteBand } from "@/components/quote-band";
import { ReviewCard } from "@/components/review-card";
import { GoogleMark, Stars } from "@/components/stars";
import { reviews, reviewsBy, themes } from "@/data/reviews";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Customer reviews",
  description: `Rated ${site.rating} from ${site.reviewCount} Google reviews. Read what customers in Temple, TX say about Wacky Junk Removal.`,
  alternates: { canonical: "/reviews" },
};

export default function Reviews() {
  const [kyle, robert] = reviewsBy("Kyle Conley", "Robert Rudnai");
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-studio text-white">
        <div aria-hidden="true" className="diamond absolute -right-24 -top-10 w-[50rem] opacity-20" />
        <div className="wrap relative grid gap-10 pb-16 pt-32 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-20 lg:pb-24 lg:pt-44">
          <p className="font-display text-[clamp(12rem,30vw,28rem)] leading-[0.74]" aria-hidden="true">{site.rating}</p>
          <div>
            <Stars className="h-10 w-[12.5rem]" />
            <h1 className="d2 mt-6"><span className="sr-only">{site.rating} stars from </span>{site.reviewCount} Google reviews</h1>
            <p className="lead mt-4 max-w-[40ch] text-white/85">Written by the people whose couches, hot tubs and garages we&apos;ve cleared out.</p>
            <a href={site.google} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-8"><GoogleMark /> See them on Google</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="d2">What people bring up</h2>
            <p className="lead mt-5 max-w-[34ch] text-mute">We counted, across the {reviews.length} recent reviews on this page.</p>
          </div>
          <dl className="grid gap-8">
            {themes.map((t) => (
              <div key={t.label}>
                <div className="flex items-baseline justify-between gap-6"><dt className="d3">{t.label}</dt><dd className="shrink-0 text-lg"><span className="font-semibold">{t.names.length}</span> <span className="text-mute">of {reviews.length}</span></dd></div>
                <div aria-hidden="true" className="mt-3 h-4 bg-fog"><div className="h-full bg-brand" style={{ width: `${(t.names.length / reviews.length) * 100}%` }} /></div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark bg-brand text-white">
        <div className="wrap section">
          <figure>
            <blockquote className="font-display text-[clamp(2.1rem,1.1rem+4vw,5.25rem)] leading-[1]">“They arrived exactly when they said they would, which is always a huge plus.”</blockquote>
            <figcaption className="lead mt-8"><span className="font-semibold">{kyle.name}</span>, who had a full trailer of junk to lose, {kyle.when}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section bg-fog">
        <div className="wrap">
          <h2 className="d2 mb-10 lg:mb-14">Read them all, word for word</h2>
          <ul className="gap-3 sm:columns-2 lg:columns-3">
            {reviews.map((r) => (
              <li key={r.name} className="mb-3 break-inside-avoid"><ReviewCard review={r} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="grid lg:grid-cols-2">
          <Shot id={1} box="aspect-[4/3] lg:aspect-auto lg:min-h-[42rem]" position="58% 50%" sizes="(min-width: 1024px) 65vw, 100vw" />
          <div className="flex flex-col justify-center px-5 py-16 md:px-10 lg:px-20">
            <h2 className="d2">Worked with us? Tell Google.</h2>
            <p className="lead mt-6 max-w-[42ch] text-white/85">{robert.name} wrote, “It&apos;s businesses like this that deserve our support!” A short review does exactly that.</p>
            <a href={site.google} target="_blank" rel="noopener noreferrer" className="btn btn-red mt-8 self-start"><GoogleMark className="size-5 rounded-full bg-white p-0.5" /> Leave a review</a>
          </div>
        </div>
      </section>

      <section className="section"><div className="wrap"><Process title="Your turn" /><ContactButtons className="mt-12" /></div></section>
      <QuoteBand title={`Be review number ${site.reviewCount + 1}.`} photo={39} />
    </>
  );
}
