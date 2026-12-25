import { ContactButtons } from "./contact-buttons";
import { Shot } from "./photo";

/** Closing call to action on every page. */
export function QuoteBand({
  title = "Point at it. We'll load it.",
  text = "Call, or text us a photo of the pile. Quotes are free and dumping is included.",
  photo = 39,
}: {
  title?: string;
  text?: string;
  photo?: number;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-brand text-white">
      <div aria-hidden="true" className="diamond absolute -left-40 -top-52 w-[52rem] opacity-15 [filter:brightness(0)_invert(1)]" />
      <div className="wrap relative grid lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center py-12 lg:py-14">
          <h2 className="d1">{title}</h2>
          <p className="lead mt-4 max-w-[42ch]">{text}</p>
          <ContactButtons tone="white" className="mt-6" />
        </div>
        <Shot id={photo} box="-mx-5 aspect-[3/2] md:-mx-10 lg:ml-0 lg:mr-[calc(-1*max(2.5rem,(100vw-var(--page))/2+2.5rem))] lg:aspect-auto lg:min-h-[20rem]" position="50% 40%" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </section>
  );
}
