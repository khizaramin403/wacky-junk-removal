import { site } from "@/data/site";
import { ChatIcon } from "./icons";
import { Photo } from "./photo";
import { Rating } from "./stars";

/**
 * Phone and tablet heroes: a photo fills the space above the text and fades to
 * dark behind it. From `lg` up each page sets its own layout.
 */
export const heroBox =
  "relative flex min-h-[max(33rem,min(60rem,calc(100svh-3.5rem)))] flex-col justify-end pb-7 md:min-h-[min(60rem,100svh)] md:pb-12";
export const heroTitle = "d1 max-lg:text-[clamp(3rem,min(15vw,18svh),6rem)] max-lg:leading-[0.92]";

export function HeroPhoto({ id, position, className, children }: { id?: number; position?: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className="relative -mx-5 -mb-14 min-h-[12rem] flex-1 [mask-image:linear-gradient(#000_55%,transparent)] md:-mx-10 lg:hidden">
      {id !== undefined && <Photo id={id} eager position={position} className={className} sizes="(min-width: 1024px) 1px, 110vw" />}
      {children}
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/85 to-transparent" />
    </div>
  );
}

export function HeroRating() {
  return <Rating className="on-light relative mb-5 self-end rounded-[3px] bg-white py-1 pl-1.5 pr-3.5 text-ink lg:hidden" />;
}

/** One clear button. "Call now" is already in the bar at the bottom. */
export function HeroText({ sms = site.sms }: { sms?: string }) {
  return (
    <a href={sms} className="btn btn-white relative mt-5 w-full sm:w-auto sm:self-start lg:hidden!">
      <ChatIcon /> Text a photo, get a free quote
    </a>
  );
}
