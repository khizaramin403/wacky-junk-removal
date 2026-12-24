import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { site, smsWith } from "@/data/site";

export const metadata: Metadata = {
  title: "Dump trailer rental in Temple, TX",
  description: `Rent a dump trailer in Temple, TX and fill it over the weekend. Call ${site.phone} for dates and pricing.`,
  alternates: { canonical: "/trailer-rental" },
};

export default function TrailerRental() {
  return (
    <>
      <PageHead title="Rent the dump trailer for a weekend">
        <p>Fill it at your own pace. If you&apos;d rather not do the lifting, we can do the work for you.</p>
      </PageHead>
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[3, 4, 5].map((id) => (
              <div key={id} className="relative aspect-[9/17] overflow-hidden rounded-[5px] bg-concrete">
                <Photo id={id} sizes="(min-width: 1024px) 260px, 31vw" />
              </div>
            ))}
          </div>
          <div className="self-center">
            <h2 className="h2">Check a weekend</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Tell us which weekend you need and what you&apos;re loading. We&apos;ll let you know if the trailer is free and what it costs.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={smsWith("Hi, I'd like to rent the dump trailer. The weekend I need is: ")} className="btn btn-ink">Text about the trailer</a>
              <a href={site.tel} className="btn btn-line">Call {site.phone}</a>
            </div>
          </div>
        </div>
      </section>
      <QuoteBand title="Want us to load it instead?" />
    </>
  );
}
