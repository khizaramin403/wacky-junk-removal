import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/faq";
import { CheckIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Shot } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { ReviewQuotes } from "@/components/review-quotes";
import { Slides } from "@/components/slides";
import { WeekendPicker } from "@/components/weekend-picker";
import { trailerFaqs } from "@/data/faqs";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Dump trailer rental in Temple, TX",
  description: `Rent a dump trailer in Temple, TX and fill it over the weekend. Call ${site.phone} for dates and pricing.`,
  alternates: { canonical: "/trailer-rental" },
};

const tour = [
  { id: 3, title: "High steel sides", text: "Tall walls, so a weekend of junk stays in.", position: "50% 47%" },
  { id: 4, title: "Doors that open wide", text: "The rear swings open so you can walk things in.", position: "50% 52%" },
  { id: 5, title: "A clean, open bed", text: "Flat and empty, ready for whatever you've got.", position: "50% 42%" },
];
const ways = [
  { title: "You load it", text: "Good when you want to sort as you go.", points: ["Fill it over the weekend", "Work at your own pace", "Call for dates and pricing"], href: "#weekend", cta: "Pick a weekend", dark: false },
  { title: "We load it", text: "Good when your back has other plans.", points: ["No lifting for you", "Trash and dumping included", "Free quote, any day of the week"], href: "/contact", cta: "Get a free quote", dark: true },
];

export default function TrailerRental() {
  return (
    <>
      <PageHero title="Fill it over the weekend" photo={2} position="50% 42%">
        <p>Rent our dump trailer and clear the place out at your own pace.</p>
        <a href="#weekend" className="btn btn-red mt-5 w-full max-lg:bg-white max-lg:text-ink sm:w-auto lg:mt-7">Pick your weekend</a>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <h2 className="d2 max-w-[30ch]">Take a walk around it</h2>
          <div className="mt-7">
            <Slides label="Photos of the dump trailer" slide="w-[78%]! sm:w-[46%]! md:w-[calc((100%-1.5rem)/3)]!" controls="md:hidden">
            {tour.map((t) => (
              <div key={t.id}>
                <Shot id={t.id} box="aspect-square md:aspect-[4/3]" position={t.position} sizes="(min-width: 768px) 32vw, 92vw" />
                <h3 className="d3 mt-4">{t.title}</h3>
                <p className="mt-1 text-[0.95rem] text-mute">{t.text}</p>
              </div>
            ))}
            </Slides>
          </div>
        </div>
      </section>

      <section id="weekend" className="section on-dark bg-brand text-white">
        <div className="wrap">
          <h2 className="d2 mb-7">Pick your weekend</h2>
          <WeekendPicker />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="d2">Two ways to do this</h2>
          <div className="mt-7 grid md:grid-cols-2">
            {ways.map((w) => (
              <div key={w.title} className={`flex flex-col p-6 md:p-8 ${w.dark ? "on-dark bg-ink text-white" : "bg-fog"}`}>
                <h3 className="d2 text-[1.5rem]!">{w.title}</h3>
                <p className={`lead mt-1.5 ${w.dark ? "text-white/80" : "text-mute"}`}>{w.text}</p>
                <ul className="mb-7 mt-5 grid gap-2">
                  {w.points.map((p) => <li key={p} className="flex items-center gap-3"><CheckIcon className={`size-5 shrink-0 ${w.dark ? "text-[#ff5a5f]" : "text-brand"}`} />{p}</li>)}
                </ul>
                <Link href={w.href} className={`btn mt-auto self-start ${w.dark ? "btn-red" : "btn-ink"}`}>{w.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Things people load" className="grid grid-cols-2 gap-2 bg-ink py-2 lg:grid-cols-4">
        {[41, 19, 10, 42].map((id) => <Shot key={id} id={id} box="aspect-square lg:aspect-[4/3]" drift sizes="(min-width: 1024px) 25vw, 50vw" />)}
      </section>

      <ReviewQuotes title="People we've hauled for" names={["Fred Cook", "Yellow Snow"]} />
      <FaqSection items={trailerFaqs} title="Renting, answered" />
      <QuoteBand title="Want us to load it instead?" photo={37} />
    </>
  );
}
