import type { Metadata } from "next";
import { ContactButtons } from "@/components/contact-buttons";
import { Photo, Shot } from "@/components/photo";
import { PhotoGallery } from "@/components/photo-gallery";
import { Process } from "@/components/process";
import { QuoteBand } from "@/components/quote-band";
import { ReviewQuotes } from "@/components/review-quotes";
import { ShedStory } from "@/components/shed-story";
import { galleryPhotos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Job photos",
  description: "Photos from real Wacky Junk Removal jobs: loaded trailers, shed demolition, hot tubs, furniture and the crew.",
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="grid grid-cols-3 gap-1.5 pt-20 md:grid-cols-6 md:pt-0">
          {[41, 34, 38, 14, 13, 26].map((id, i) => (
            <div key={id} className={`relative aspect-[3/4] md:aspect-auto md:h-[min(30rem,78svh)] ${i > 2 ? "hidden md:block" : ""}`}><Photo id={id} eager={i < 3} sizes="(min-width: 768px) 30vw, 50vw" /></div>
          ))}
        </div>
        <div className="relative md:absolute md:inset-x-0 md:bottom-0 md:bg-linear-to-t md:from-ink md:via-ink/85 md:to-transparent md:pt-40">
          <div className="wrap flex flex-wrap items-end justify-between gap-6 py-8 md:py-10">
            <h1 className="d1">Real junk, real jobs</h1>
            <p className="lead max-w-[32ch] text-white/85">{galleryPhotos.length} photos of our own jobs, trailers and crew. No stock pictures.</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/80 to-transparent" />
      </section>

      <section className="py-12 md:py-14"><div className="wrap"><h2 className="sr-only">All photos</h2><PhotoGallery photos={galleryPhotos} /></div></section>

      <ShedStory />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-20">
          <div>
            <h2 className="d2">The people doing the lifting</h2>
            <p className="lead mt-4 max-w-[38ch] text-mute">We help you with a smile and take pride in what we do. Now and then we also pose on the tailgate.</p>
            <ContactButtons className="mt-6" />
          </div>
          <div className="grid grid-cols-[1.4fr_1fr] gap-2">
            <Shot id={39} box="row-span-2" sizes="(min-width: 1024px) 34vw, 55vw" />
            <Shot id={37} box="aspect-[5/4]" sizes="(min-width: 1024px) 24vw, 40vw" />
            <Shot id={26} box="aspect-[5/4]" sizes="(min-width: 1024px) 24vw, 40vw" />
          </div>
        </div>
      </section>

      <ReviewQuotes title="What the photos don't show" names={["Paula Villaluna", "Tommy Grinie"]} />
      <section className="section"><div className="wrap"><Process title="Get your pile up here" /></div></section>
      <QuoteBand title="Your pile could be next." photo={43} />
    </>
  );
}
