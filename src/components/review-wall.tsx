import { reviews } from "@/data/reviews";
import { ReviewCard } from "./review-card";
import { Marquee } from "./ui/marquee";

export function ReviewWall() {
  const list = reviews.filter((r) => r.text.length < 260);
  return (
    <Marquee pauseOnHover repeat={2} className="p-0 [--duration:90s] [--gap:0.75rem]">
      {list.map((r) => (
        <div key={r.name} className="w-[min(82vw,26rem)] shrink-0"><ReviewCard review={r} compact /></div>
      ))}
    </Marquee>
  );
}
