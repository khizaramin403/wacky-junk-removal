import { HeroPhoto, HeroRating, heroBox, heroTitle } from "./mobile-hero";
import { Photo } from "./photo";

/** Inner page hero. On desktop the photo bleeds off the right edge beside the heading. */
export function PageHero({
  title,
  photo,
  position,
  children,
}: {
  title: string;
  photo: number;
  position?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white lg:min-h-[min(30rem,80svh)] lg:bg-studio">
      <div className={`wrap z-10 ${heroBox} lg:grid lg:min-h-[min(30rem,80svh)] lg:grid-cols-2 lg:pb-0`}>
        <HeroPhoto id={photo} position={position} />
        <HeroRating />
        <div className="relative flex flex-col justify-center lg:pb-16 lg:pr-14 lg:pt-28">
          <h1 className={`${heroTitle} max-w-[11ch]`}>{title}</h1>
          <div className="lead mt-4 max-w-[44ch] text-white/85">{children}</div>
        </div>
      </div>
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <Photo id={photo} eager position={position} sizes="(min-width: 1024px) 50vw, 1px" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/85 to-transparent" />
      </div>
    </section>
  );
}
