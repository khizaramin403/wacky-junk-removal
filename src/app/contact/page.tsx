import type { Metadata } from "next";
import { FaqSection } from "@/components/faq";
import { ChatIcon, PhoneIcon } from "@/components/icons";
import { OpenNow } from "@/components/open-now";
import { Shot } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { QuoteBuilder } from "@/components/quote-builder";
import { ReviewQuotes } from "@/components/review-quotes";
import { Rating } from "@/components/stars";
import { contactFaqs } from "@/data/faqs";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Get a free quote",
  description: `Call or text ${site.phone} for a free junk removal quote in Temple, TX. Open ${site.hours}.`,
  alternates: { canonical: "/contact" },
};

const send = [
  { id: 16, title: "The whole pile", text: "Step back and get all of it in one photo." },
  { id: 14, title: "The big, awkward one", text: "Hot tubs, sheds and appliances get a photo of their own." },
  { id: 22, title: "Where it sits", text: "Show us the porch, the stairs or the back yard." },
];

export default function Contact() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-studio text-white">
        <div aria-hidden="true" className="diamond absolute -right-40 -top-24 w-[56rem] opacity-15" />
        <div className="wrap relative pb-14 pt-32 lg:pb-20 lg:pt-44">
          <OpenNow />
          <h1 className="lead mt-5">Call or text for a free quote</h1>
          <a href={site.tel} className="mt-3 block w-fit font-display text-[clamp(4rem,17.5vw,17rem)] leading-[0.85] transition-colors hover:text-[#ff5a5f]">{site.phone}</a>
          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-3">
              <a href={site.tel} className="btn btn-red text-lg"><PhoneIcon /> Call now</a>
              <a href={site.sms} className="btn btn-line text-lg"><ChatIcon /> Text us</a>
            </div>
            <Rating />
          </div>
        </div>
      </section>

      <section className="section on-dark bg-brand text-white">
        <div className="wrap">
          <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
            <h2 className="d2">Or tap out your list</h2>
            <p className="lead max-w-[40ch]">Pick what needs to go and we&apos;ll write the text for you.</p>
          </div>
          <QuoteBuilder detailed />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="d2 max-w-[16ch]">Three photos get you a quicker quote</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-3">
            {send.map((s) => (
              <li key={s.id}>
                <Shot id={s.id} box="aspect-[4/5]" drift sizes="(min-width: 768px) 32vw, 92vw" />
                <h3 className="d3 mt-5">{s.title}</h3>
                <p className="mt-1.5 max-w-[36ch] text-mute">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid bg-fog lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 md:px-10 lg:py-28 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pr-16">
          <h2 className="d2">Where to find us</h2>
          <dl className="lead mt-8 grid gap-6">
            <div><dt className="font-semibold">Address</dt><dd className="text-mute">{site.street}, {site.city}</dd></div>
            <div><dt className="font-semibold">Hours</dt><dd className="text-mute">{site.hours}</dd></div>
            <div><dt className="font-semibold">Where we work</dt><dd className="text-mute">Temple, TX and surrounding areas</dd></div>
          </dl>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-9 self-start">Get directions</a>
        </div>
        <iframe src={site.map} title="Map showing Wacky Junk Removal in Temple, TX" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full border-0 lg:h-full lg:min-h-[38rem]" />
      </section>

      <FaqSection items={contactFaqs} title="Common questions" />
      <ReviewQuotes title="After the call" names={["Laura Sulak", "Maci Barnett"]} />
      <QuoteBand />
    </>
  );
}
