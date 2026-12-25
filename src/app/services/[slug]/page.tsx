import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactButtons } from "@/components/contact-buttons";
import { FaqSection } from "@/components/faq";
import { CheckIcon } from "@/components/icons";
import { HeroText } from "@/components/mobile-hero";
import { PageHero } from "@/components/page-hero";
import { Shot } from "@/components/photo";
import { Process } from "@/components/process";
import { QuoteBand } from "@/components/quote-band";
import { ReviewQuotes } from "@/components/review-quotes";
import { ServiceCards } from "@/components/service-cards";
import { ShedStory } from "@/components/shed-story";
import { serviceFaqs } from "@/data/faqs";
import { getPhoto } from "@/data/photos";
import { services } from "@/data/services";
import { site, smsWith } from "@/data/site";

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
  const [hero, ...jobs] = s.photos;
  const sms = smsWith(`Hi, I'd like a free quote for: ${s.name.toLowerCase()}.\n`);

  return (
    <>
      <PageHero title={s.name} photo={hero}>
        <p>{s.intro}</p>
        <HeroText sms={sms} />
        <ContactButtons className="mt-8 max-lg:hidden" sms={sms} />
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="d2">What we take</h2>
            <p className="lead mt-5 max-w-[34ch] text-mute">{s.short}</p>
          </div>
          <ul className="border-t border-ink">
            {s.items.map((i) => (
              <li key={i} className="d3 flex items-center justify-between gap-6 border-b border-ink/20 py-3">
                {i}<CheckIcon className="size-5 shrink-0 text-brand" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Photos from our jobs" className="grid gap-2 bg-ink py-2 md:grid-cols-3">
        {jobs.map((id) => (
          <figure key={id} className="relative">
            <Shot id={id} box="aspect-[4/3]" drift sizes="(min-width: 768px) 34vw, 100vw" />
            <figcaption className="px-5 py-3 text-[0.9rem] text-white/80">{getPhoto(id).alt}</figcaption>
          </figure>
        ))}
      </section>

      {slug === "shed-demolition" && <ShedStory />}

      <section className="section"><div className="wrap"><Process /></div></section>
      <ReviewQuotes title="From our Google reviews" names={s.reviewers} />
      <FaqSection items={serviceFaqs} />

      <section aria-labelledby="others" className="section bg-fog pt-0!">
        <div className="wrap pt-12 lg:pt-16">
          <h2 id="others" className="d2 mb-7">While we&apos;re there</h2>
          <ServiceCards except={slug} />
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
