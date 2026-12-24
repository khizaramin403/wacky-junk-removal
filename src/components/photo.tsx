import Image from "next/image";
import { getPhoto } from "@/data/photos";

/** A site photo cropped to fill its parent. The parent sets the size. */
export function Photo({
  id,
  sizes,
  eager = false,
  className = "",
}: {
  id: number;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const p = getPhoto(id);
  return (
    <Image
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      preload={eager}
      className={`object-cover ${className}`}
    />
  );
}
