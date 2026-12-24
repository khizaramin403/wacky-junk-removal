import { reviews } from "@/data/reviews";
import { ReviewCard } from "./review-card";
import { Marquee } from "./ui/marquee";

const half = Math.ceil(reviews.length / 2);
const rows = [reviews.slice(0, half), reviews.slice(half)];

/** Two rows of Google reviews. Pauses on hover; scrolls by hand with reduced motion. */
export function ReviewWall() {
  return (
    <div className="grid gap-3 text-ink">
      {rows.map((row, i) => (
        <Marquee
          key={i}
          repeat={2}
          reverse={i === 1}
          pauseOnHover
          role="group"
          aria-label={`Google reviews, row ${i + 1}`}
          className="p-0 [--duration:90s] [--gap:0.75rem] motion-reduce:overflow-x-auto"
        >
          {row.map((r) => (
            <div key={r.name} className="flex w-[min(80vw,350px)] shrink-0">
              <ReviewCard review={r} compact />
            </div>
          ))}
        </Marquee>
      ))}
    </div>
  );
}
