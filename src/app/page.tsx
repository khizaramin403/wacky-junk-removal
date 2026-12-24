import Link from "next/link";
import { Photo } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { ReviewWall } from "@/components/review-wall";
import { ShedStory } from "@/components/shed-story";
import { Rating } from "@/components/stars";
import { TrailerLoader } from "@/components/trailer-loader";
import { TextLoop } from "@/components/ui/text-loop";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="overflow-x-clip bg-brand">
        <div className="wrap grid gap-10 py-10 md:py-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <h1 className="h1 text-white">
              <span className="sr-only">We make clutter go away.</span>
              <span aria-hidden="true">
                We make
                <TextLoop words={["clutter", "couches", "hot tubs", "old sheds"]} />
                go away.
              </span>
            </h1>
            <p className="mt-5 max-w-[44ch] text-lg font-medium leading-relaxed md:text-xl">
              Family-owned junk removal in Temple, TX and surrounding areas. No job is too small or too large, and quotes are free.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={site.tel} className="btn btn-ink text-lg">Call {site.phone}</a>
              <a href={site.sms} className="btn btn-white text-lg">Text us</a>
            </div>
            <Rating className="mt-7" />
            <p className="mt-4 font-medium">Licensed and insured. Open {site.hours}.</p>
          </div>
          <TrailerLoader />
        </div>
      </section>

      <section aria-label="Recent loads" className="grid grid-cols-3 gap-1 bg-ink py-1 md:grid-cols-6">
        {[38, 14, 34, 25, 24, 16].map((id) => (
          <div key={id} className="relative aspect-[3/4]">
            <Photo id={id} sizes="(min-width: 768px) 17vw, 34vw" />
          </div>
        ))}
      </section>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="h2">What we haul</h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
              Everything you can imagine. If it isn&apos;t listed, call and ask.
            </p>
          </div>
          <ul className="border-t-4 border-ink">
            {services.map((s) => (
              <li key={s.slug} className="border-b-2 border-ink">
                <Link href={`/services/${s.slug}`} className="group grid gap-1.5 py-5 sm:grid-cols-2 sm:gap-6">
                  <span className="h3 decoration-brand decoration-4 underline-offset-4 group-hover:underline">{s.name}</span>
                  <span className="leading-relaxed">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-concrete">
        <div className="wrap"><ShedStory /></div>
      </section>

      <section className="section on-dark bg-ink text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="h2 max-w-[16ch]">What Temple says about Walter</h2>
            <Rating />
          </div>
        </div>
        <div className="mt-9"><ReviewWall /></div>
        <div className="wrap mt-6"><Link href="/reviews" className="link">Read the full reviews</Link></div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[5px]">
            <Photo id={3} sizes="(min-width: 768px) 560px, 92vw" />
          </div>
          <div>
            <h2 className="h2">Rather load it yourself?</h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
              Rent our dump trailer and fill it over the weekend. Or let us do the lifting and save yourself the labor.
            </p>
            <Link href="/trailer-rental" className="btn btn-ink mt-6">See trailer rental</Link>
          </div>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
