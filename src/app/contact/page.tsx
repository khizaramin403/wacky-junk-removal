import type { Metadata } from "next";
import { Faq } from "@/components/faq";
import { TrailerLoader } from "@/components/trailer-loader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Get a free quote",
  description: `Call or text ${site.phone} for a free junk removal quote in Temple, TX. Open ${site.hours}.`,
  alternates: { canonical: "/contact" },
};

const faqs = [
  { q: "How much does it cost?", a: "Quotes are free. Call or text with a list or a photo of what needs to go and we'll give you a price." },
  { q: "Is dumping included?", a: "Yes. Trash and dumping are included in our service." },
  { q: "Where do you work?", a: "Temple, TX and surrounding areas. If you're not sure we cover you, call and ask." },
  { q: "Do I need to be home?", a: "Not always. We offer curbside pickup and contactless service. Ask about it when you call." },
  { q: "How can I pay?", a: "We take Visa, Mastercard, American Express and Discover." },
  { q: "Are you insured?", a: "Yes. We're licensed and insured." },
];

export default function Contact() {
  return (
    <>
      <section className="overflow-x-clip bg-brand">
        <div className="wrap grid gap-10 py-10 md:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <h1 className="h1 text-white">Get a free quote</h1>
            <p className="mt-5 max-w-[42ch] text-lg font-medium leading-relaxed md:text-xl">
              Call, text, or load the trailer and send us the list.
            </p>
            <dl className="mt-8 grid gap-5 text-lg">
              <div><dt className="font-semibold">Call or text</dt><dd><a className="h2 mt-1 inline-block text-white" href={site.tel}>{site.phone}</a></dd></div>
              <div><dt className="font-semibold">Hours</dt><dd>{site.hours}</dd></div>
              <div><dt className="font-semibold">Address</dt><dd>{site.street}, {site.city}<br /><a className="link" href={site.directions} target="_blank" rel="noopener noreferrer">Get directions</a></dd></div>
            </dl>
          </div>
          <TrailerLoader detailed />
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2">Common questions</h2>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
