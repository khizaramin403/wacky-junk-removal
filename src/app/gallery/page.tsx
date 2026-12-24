import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { PhotoGallery } from "@/components/photo-gallery";
import { QuoteBand } from "@/components/quote-band";
import { galleryPhotos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Job photos",
  description: "Photos from real Wacky Junk Removal jobs: loaded trailers, shed demolition, hot tubs, furniture and the crew.",
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  return (
    <>
      <PageHead title="Real junk from real jobs"><p>Every photo here is our own. Tap one to see it full size.</p></PageHead>
      <section className="wrap py-10 md:py-14"><PhotoGallery photos={galleryPhotos} /></section>
      <QuoteBand title="Your pile could be next." />
    </>
  );
}
