import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { QuoteBand } from "@/components/quote-band";
import { ReviewCard } from "@/components/review-card";
import { Rating } from "@/components/stars";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Customer reviews",
  description: `Rated ${site.rating} from ${site.reviewCount} Google reviews. Read what customers in Temple, TX say about Wacky Junk Removal.`,
  alternates: { canonical: "/reviews" },
};

export default function Reviews() {
  return (
    <>
      <PageHead title="What our customers say">
        <Rating className="text-lg" />
        <p className="mt-4">These are {reviews.length} recent reviews from our Google listing.</p>
      </PageHead>
      <section className="bg-concrete py-10 md:py-16">
        <div className="wrap">
          <ul className="gap-3 sm:columns-2 lg:columns-3">
            {reviews.map((r) => (
              <li key={r.name} className="mb-3 break-inside-avoid"><ReviewCard review={r} /></li>
            ))}
          </ul>
          <a href={site.google} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6">See all {site.reviewCount} reviews on Google</a>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
