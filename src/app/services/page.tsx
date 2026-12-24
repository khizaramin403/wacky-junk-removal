import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Junk removal services in Temple, TX",
  description: "Clean-outs, furniture, appliances, hot tubs, shed demolition, yard and construction debris in Temple, TX. Trash and dumping included.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHead title="If it's junk, we take it">
        <p>Trash and dumping are included. Curbside pickup and contactless service are available.</p>
      </PageHead>
      <section className="section">
        <ul className="wrap grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[5px] bg-concrete">
                  <Photo id={s.photos[0]} sizes="(min-width: 1024px) 390px, (min-width: 640px) 48vw, 92vw" />
                </span>
                <h2 className="h3 mt-4 decoration-brand decoration-4 underline-offset-4 group-hover:underline">{s.name}</h2>
              </Link>
              <p className="mt-2 leading-relaxed">{s.short}</p>
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand title="Not sure if we take it? Ask." />
    </>
  );
}
