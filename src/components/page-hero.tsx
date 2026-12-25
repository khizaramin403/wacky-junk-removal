import { Photo } from "./photo";

/** Inner page hero: the photo bleeds off the right edge beside the heading. */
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
    <section className="on-dark relative overflow-hidden bg-studio text-white lg:min-h-[min(30rem,80svh)]">
      <div className="wrap relative z-10 grid lg:min-h-[min(30rem,80svh)] lg:grid-cols-2">
        <div className="flex flex-col justify-center pb-9 pt-28 lg:pb-16 lg:pt-28 lg:pr-14">
          <h1 className="d1 max-w-[11ch]">{title}</h1>
          <div className="lead mt-4 max-w-[44ch] text-white/85">{children}</div>
        </div>
      </div>
      <div className="relative h-[16rem] sm:h-[22rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        <Photo id={photo} eager position={position} sizes="(min-width: 1024px) 50vw, 100vw" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-ink/85 to-transparent lg:block" />
      </div>
    </section>
  );
}
