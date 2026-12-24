import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { QuoteBand } from "@/components/quote-band";
import { ReviewCard } from "@/components/review-card";
import { ShedStory } from "@/components/shed-story";
import { reviewsBy } from "@/data/reviews";
import { services } from "@/data/services";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.name} in Temple, TX`,
    description: `${s.short} Free quotes in Temple, TX and surrounding areas. Call ${site.phone}.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHead title={s.name}><p>{s.intro}</p></PageHead>
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="h2">What we take</h2>
            <ul className="mt-6 border-t-4 border-ink text-lg">
              {s.items.map((i) => (
                <li key={i} className="flex items-center gap-3.5 border-b-2 border-concrete py-3.5">
                  <span aria-hidden="true" className="size-2.5 shrink-0 rotate-45 bg-brand" />{i}
                </li>
              ))}
            </ul>
            <a href={site.tel} className="btn btn-ink mt-7">Call {site.phone}</a>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {s.photos.map((id) => (
              <div key={id} className="relative aspect-[3/4] overflow-hidden rounded-[5px] bg-concrete">
                <Photo id={id} sizes="(min-width: 1024px) 350px, 46vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
      {slug === "shed-demolition" && (
        <section className="section border-t-4 border-ink"><div className="wrap"><ShedStory /></div></section>
      )}
      <section className="section bg-concrete">
        <div className="wrap">
          <h2 className="h2">From our Google reviews</h2>
          <div className="mt-8 grid items-start gap-3 md:grid-cols-2">
            {reviewsBy(...s.reviewers).map((r) => <ReviewCard key={r.name} review={r} />)}
          </div>
        </div>
      </section>
      <nav aria-label="Other services" className="wrap py-14">
        <h2 className="h3">We also do</h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-lg">
          {others.map((o) => <li key={o.slug}><Link className="link" href={`/services/${o.slug}`}>{o.name}</Link></li>)}
        </ul>
      </nav>
      <QuoteBand />
    </>
  );
}
