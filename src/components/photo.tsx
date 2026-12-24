import Image from "next/image";
import { getPhoto } from "@/data/photos";

/** A site photo cropped to fill its parent. The parent sets the size. */
export function Photo({
  id,
  sizes,
  eager = false,
  className = "",
  position,
}: {
  id: number;
  sizes: string;
  eager?: boolean;
  className?: string;
  /** CSS object-position, for keeping the subject in a tight crop. */
  position?: string;
}) {
  const p = getPhoto(id);
  return (
    <Image
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      style={position ? { objectPosition: position } : undefined}
      className={`object-cover ${className}`}
    />
  );
}

/** A photo in its own box. */
export function Shot({
  box = "aspect-[3/4]",
  drift = false,
  ...photo
}: React.ComponentProps<typeof Photo> & { box?: string; drift?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-fog ${drift ? "drift" : ""} ${box}`}>
      <Photo {...photo} />
    </div>
  );
}
