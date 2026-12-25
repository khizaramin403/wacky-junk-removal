import { ScrollVelocity } from "./ui/scroll-velocity";

const words = "Couches · Hot tubs · Mattresses · Old sheds · Fridges · Carpet · Whole garages · Brush · ";

/** Moving list of junk that speeds up as you scroll. */
export function JunkBand() {
  return (
    <div aria-hidden="true" className="bg-brand py-3.5 text-white md:py-4.5">
      <ScrollVelocity
        texts={[words]}
        velocity={60}
        numCopies={4}
        scrollerClassName="!font-display !font-normal !tracking-normal !text-2xl md:!text-4xl md:!leading-none !drop-shadow-none whitespace-pre"
      />
    </div>
  );
}
