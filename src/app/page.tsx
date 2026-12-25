import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { FaqSection } from "@/components/faq";
import { ChatIcon } from "@/components/icons";
import { JunkBand } from "@/components/junk-band";
import { Shot } from "@/components/photo";
import { Process } from "@/components/process";
import { QuoteBand } from "@/components/quote-band";
import { QuoteBuilder } from "@/components/quote-builder";
import { ReviewWall } from "@/components/review-wall";
import { ServicesIndex } from "@/components/services-index";
import { ShedStory } from "@/components/shed-story";
import { Rating, Stars } from "@/components/stars";
import { homeFaqs } from "@/data/faqs";
import { getPhoto } from "@/data/photos";
import { reviewsBy } from "@/data/reviews";
import { site } from "@/data/site";

const facts = [
  ["Free quotes", "Call, or text a photo"],
  ["Dumping included", "Trash and dump runs are covered"],
  ["Open every day", "8 am to 7 pm, all week"],
  ["Licensed and insured", "Family owned, in Temple"],
];

export default function Home() {
  const walter = getPhoto(1);
  const [laura] = reviewsBy("Laura Sulak");
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink text-white lg:bg-studio">
        {/* The portrait's own grey backdrop runs into the section colour. */}
        <div className="absolute inset-y-0 right-0 hidden w-[69.5%] max-w-[1300px] [mask-image:linear-gradient(90deg,transparent,#000_22%)] lg:block">
          <Image src={walter.src} alt="Walter from Wacky Junk Removal, holding up one finger" fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 75vw, 1px" className="object-cover object-[35%_30%] xl:object-[0%_30%]" />
        </div>
        {/* Phones and tablets: the portrait fills the top and fades to dark behind the text. */}
        <div className="wrap relative z-10 flex min-h-[max(33rem,min(60rem,calc(100svh-3.5rem)))] flex-col justify-end pb-7 pt-28 md:min-h-[min(60rem,100svh)] md:pb-12 lg:min-h-[min(42rem,calc(100svh-5.5rem))] lg:justify-center lg:pb-10 lg:pt-24">
          <div className="absolute inset-x-0 top-0 bottom-[17rem] -z-10 [mask-image:linear-gradient(#000_52%,transparent)] md:bottom-[14rem] lg:hidden">
            <Image src={walter.src} alt="Walter from Wacky Junk Removal, holding up one finger" fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 1px, 130vw" className="object-cover object-[52%_40%] landscape:object-[50%_14%]" />
            <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/80 to-transparent" />
          </div>
          <Rating className="on-light mb-5 self-end rounded-[3px] bg-white py-1 pl-1.5 pr-3.5 text-ink lg:hidden" />
          <h1 className="font-display text-[clamp(4rem,min(19.5vw,22svh),7rem)] lg:text-[clamp(3.5rem,2.4rem+3.4vw,6rem)] leading-[0.88]">One call.<br />All gone.</h1>
          <p className="lead mt-4 max-w-[44ch] text-white/90 lg:mt-5 lg:max-w-[34ch]">
            Family-owned junk removal in Temple, TX and surrounding areas. No job too small or too large.
          </p>
          <a href={site.sms} className="btn btn-white mt-5 sm:self-start lg:hidden"><ChatIcon /> Text a photo, get a free quote</a>
          <ContactButtons className="mt-6 max-lg:hidden" />
          <Rating className="mt-6 self-start max-lg:hidden" />
        </div>
        <div className="relative border-t border-white/15 bg-ink lg:border-0">
          <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-5 py-5 lg:grid-cols-4">
            {facts.map(([a, b]) => (
              <li key={a}><span className="block font-medium leading-tight">{a}</span><span className="mt-0.5 block text-[0.875rem] leading-snug text-white/65">{b}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mb-8 grid gap-3 lg:mb-9 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
            <h2 className="d2">What we haul</h2>
            <p className="lead max-w-[40ch] text-mute">Everything you can imagine. If it isn&apos;t listed here, call and ask. We do it all.</p>
          </div>
          <ServicesIndex />
        </div>
      </section>

      <JunkBand />

      <section className="section bg-fog"><div className="wrap"><Process /></div></section>

      <ShedStory />

      <section className="section on-dark bg-brand text-white" id="quote">
        <div className="wrap">
          <div className="mb-8 grid gap-3 lg:mb-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
            <h2 className="d2">What needs to go?</h2>
            <p className="lead max-w-[40ch]">Tap it. We&apos;ll write the text message, you press send.</p>
          </div>
          <QuoteBuilder />
        </div>
      </section>

      <section className="section overflow-hidden bg-fog">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-20">
          <figure>
            <Stars className="h-5 w-[6.25rem]" />
            <blockquote className="mt-5 text-[clamp(1.5rem,1.25rem+1vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              “Did exactly what he said he would.”
            </blockquote>
            <figcaption className="mt-5"><span className="font-semibold">{laura.name}</span> <span className="text-mute">on a house move-out, {laura.when}</span></figcaption>
          </figure>
          <div>
            <p className="font-display text-[clamp(3.5rem,2.75rem+1.6vw,4.75rem)] leading-[0.8] text-brand">{site.rating}</p>
            <p className="lead mt-4">from {site.reviewCount} reviews on Google</p>
            <Link href="/reviews" className="link mt-3 inline-block">Read the reviews</Link>
          </div>
        </div>
        <div className="mt-9"><ReviewWall /></div>
      </section>

      <section className="on-dark bg-studio text-white">
        <div className="grid lg:grid-cols-2">
          <div className="grid grid-cols-2">
            <Shot id={3} box="aspect-[3/4] lg:aspect-auto lg:min-h-[25rem]" position="50% 47%" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Shot id={4} box="aspect-[3/4] lg:aspect-auto" position="50% 50%" sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
          <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:px-16">
            <h2 className="d2 max-w-[20ch]">Rather load it yourself?</h2>
            <p className="lead mt-4 max-w-[42ch] text-white/85">
              Rent the dump trailer and fill it over the weekend. Or let us do the work and save yourself the labor.
            </p>
            <Link href="/trailer-rental" className="btn btn-white mt-7 self-start">Rent the trailer</Link>
          </div>
        </div>
      </section>

      <FaqSection items={homeFaqs} />
      <QuoteBand />
    </>
  );
}
