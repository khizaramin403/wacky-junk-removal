import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { OpenNow } from "@/components/open-now";
import { Shot } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { ReviewQuotes } from "@/components/review-quotes";
import { Rating } from "@/components/stars";
import { getPhoto } from "@/data/photos";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About our family business",
  description: "Wacky Junk Removal is a licensed, insured, family-owned junk removal business in Temple, TX.",
  alternates: { canonical: "/about" },
};

const promises = [
  ["You always come first", "Moving and hauling for people is how we build our customer relationships."],
  ["No job too small or large", "One dresser gets the same smile as a full house."],
  ["We do the work", "You save the stress and the labor. We bring the trailer."],
];

export default function About() {
  const walter = getPhoto(1);
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-studio text-white">
        <div className="relative aspect-[5/6] sm:aspect-[4/3] lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[66%] lg:[mask-image:linear-gradient(270deg,transparent,#000_26%)]">
          <Image src={walter.src} alt={walter.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 66vw, 130vw" className="object-cover object-[58%_30%]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-studio to-transparent lg:hidden" />
        </div>
        <div className="wrap relative grid lg:min-h-[min(32rem,82svh)] lg:grid-cols-[1.25fr_1fr]">
          <div className="-mt-16 flex flex-col justify-center pb-12 lg:col-start-2 lg:mt-0 lg:pb-14 lg:pt-28">
            <h1 className="d1">Heavy lifting, done with a smile</h1>
            <p className="lead mt-4 max-w-[38ch] text-white/85">Wacky Junk Removal is a family business in Temple, TX. We take pride in what we do.</p>
            <Rating className="mt-6 self-start" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="d2">Meet Walter and Christina</h2>
          <div className="grid gap-4 text-[clamp(1.0625rem,1.02rem+0.2vw,1.1875rem)] leading-normal">
            <p>When you call Wacky Junk Removal, you get a family, not a call center. Customers mention Walter and Christina by name in review after review.</p>
            <p className="text-mute">They serve Temple and surrounding areas every day of the week, from 8 in the morning to 7 at night, licensed and insured.</p>
          </div>
        </div>
      </section>

      <section aria-label="Our crew at work" className="grid grid-cols-2 gap-2 bg-ink py-2 lg:grid-cols-4">
        {[9, 37, 26, 25].map((id) => <Shot key={id} id={id} box="aspect-square lg:aspect-[5/4]" position={id === 9 || id === 37 ? "50% 12%" : undefined} drift sizes="(min-width: 1024px) 25vw, 50vw" />)}
      </section>

      <section className="section on-dark bg-brand text-white">
        <div className="wrap">
          <h2 className="d2">How we treat people</h2>
          <ul className="mt-7 border-t border-white">
            {promises.map(([t, d]) => (
              <li key={t} className="grid gap-1.5 border-b border-white/40 py-4 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16"><h3 className="d3">{t}</h3><p className="lead max-w-[44ch]">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <ReviewQuotes title="In our customers' words" names={["Kristal Santos", "Donna Waddill"]} />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20">
          <div className="grid grid-cols-[1fr_1fr] gap-2">
            <Shot id={2} box="aspect-square" position="50% 50%" sizes="(min-width: 1024px) 28vw, 46vw" />
            <Shot id={12} box="aspect-square" sizes="(min-width: 1024px) 28vw, 46vw" />
          </div>
          <div>
            <h2 className="d2">The rig</h2>
            <p className="lead mt-5 max-w-[42ch] text-mute">Trucks, open trailers, an enclosed trailer and a dump trailer with high sides. The dump trailer is also for rent if you&apos;d rather fill it yourself.</p>
            <Link href="/trailer-rental" className="btn btn-ink mt-8">Rent the dump trailer</Link>
          </div>
        </div>
      </section>

      <section className="on-dark bg-studio py-12 text-white lg:py-14">
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="d2">Based in Temple, open all week</h2>
            <address className="lead mt-5 not-italic text-white/85">{site.street}, {site.city}</address>
            <OpenNow className="mt-3" />
          </div>
          <ContactButtons className="lg:justify-end" textLabel="Text us" />
        </div>
      </section>
      <QuoteBand title="Say hi. Then say goodbye to the couch." photo={34} />
    </>
  );
}
