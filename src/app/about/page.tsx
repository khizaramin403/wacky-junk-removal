import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { ReviewCard } from "@/components/review-card";
import { reviewsBy } from "@/data/reviews";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About our family business",
  description: "Wacky Junk Removal is a licensed, insured, family-owned junk removal business in Temple, TX.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHead title="A family business that likes heavy lifting">
        <p>We help you with a smile and take pride in what we do. You always come first.</p>
      </PageHead>
      <section className="section">
        <div className="wrap grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[5px]">
            <Photo id={1} eager sizes="(min-width: 768px) 560px, 92vw" />
          </div>
          <div>
            <h2 className="h2">Meet Walter and Christina</h2>
            <div className="mt-4 grid max-w-[52ch] gap-4 text-lg leading-relaxed">
              <p>Wacky Junk Removal is family owned. Customers often mention Walter and Christina by name in their reviews.</p>
              <p>They serve Temple and surrounding areas {site.hours.replace("8 am", "from 8 am")}. The business is licensed and insured.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ink py-1">
        <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
          {[21, 26, 37, 39].map((id) => (
            <div key={id} className="relative aspect-[3/4]"><Photo id={id} sizes="(min-width: 768px) 25vw, 50vw" /></div>
          ))}
        </div>
      </section>
      <section className="section bg-concrete">
        <div className="wrap">
          <h2 className="h2">What it&apos;s like to hire them</h2>
          <div className="mt-8 grid items-start gap-3 md:grid-cols-2">
            {reviewsBy("Kyle Conley", "Kristal Santos", "Donna Waddill", "Marquata Heinlein").map((r) => <ReviewCard key={r.name} review={r} />)}
          </div>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
