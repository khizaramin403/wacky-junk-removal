import type { Metadata } from "next";
import { ContactButtons } from "@/components/contact-buttons";
import { FaqSection } from "@/components/faq";
import { ItemFinder } from "@/components/item-finder";
import { HeroText } from "@/components/mobile-hero";
import { PageHero } from "@/components/page-hero";
import { Shot } from "@/components/photo";
import { Process } from "@/components/process";
import { QuoteBand } from "@/components/quote-band";
import { ReviewQuotes } from "@/components/review-quotes";
import { ServiceCards } from "@/components/service-cards";
import { serviceFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Junk removal services in Temple, TX",
  description: "Clean-outs, furniture, appliances, hot tubs, shed demolition, yard and construction debris in Temple, TX. Trash and dumping included.",
  alternates: { canonical: "/services" },
};

const included = [
  ["Trash and dumping", "Already included in our service."],
  ["Curbside pickup", "Leave it at the curb and we'll take it from there."],
  ["Contactless service", "Tell us where it is. You don't have to come to the door."],
  ["All the lifting", "You point. We carry, load and haul."],
];

export default function Services() {
  return (
    <>
      <PageHero title="If it's junk, we take it" photo={38} position="50% 60%">
        <p>One armchair or a whole house. We load it, haul it and dump it, any day of the week.</p>
        <HeroText />
        <ContactButtons className="mt-8 max-lg:hidden" />
      </PageHero>

      <section className="section">
        <div className="wrap">
          <h2 className="d2 mb-7">Pick your problem</h2>
          <ServiceCards />
        </div>
      </section>

      <section className="border-t border-ink/15 py-12 lg:py-16"><div className="wrap"><ItemFinder /></div></section>

      <section className="on-dark bg-studio text-white">
        <div className="grid lg:grid-cols-[1fr_1.3fr]">
          <Shot id={21} box="aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]" drift position="60% 40%" sizes="(min-width: 1024px) 44vw, 100vw" />
          <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:py-14 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-var(--page))/2+2.5rem))]">
            <h2 className="d2">Comes with every job</h2>
            <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {included.map(([t, d]) => (
                <div key={t} className="border-t border-white/25 pt-3"><dt className="d3">{t}</dt><dd className="mt-1 text-[0.95rem] text-white/80">{d}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section"><div className="wrap"><Process title="From pile to gone" /></div></section>
      <ReviewQuotes title="Ask the neighbors" names={["Scott Campbell", "amanda browning"]} />
      <FaqSection items={serviceFaqs} />
      <QuoteBand title="Not sure? Just ask." photo={26} />
    </>
  );
}
