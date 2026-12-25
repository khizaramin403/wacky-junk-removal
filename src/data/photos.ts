import raw from "./photos.json";

export type PhotoCategory =
  | "brand" | "loads" | "before" | "demolition" | "equipment" | "crew";
type Raw = { path: string; w: number; h: number; cat: PhotoCategory; alt: string };
const data = raw as Record<string, Raw>;

const base = "https://primary.jwwb.nl/public/m/n/c/temp-fqhewcxknyeggatqsdnd/";
const local = process.env.NEXT_PUBLIC_LOCAL_PHOTOS === "1";

export function getPhoto(id: number) {
  const p = data[id];
  if (!p) throw new Error(`No photo ${id}`);
  return {
    id,
    cat: p.cat,
    alt: p.alt,
    width: p.w,
    height: p.h,
    src: local ? `/photos/${id}.webp` : `${base}${p.path}?enable-io=true&width=1200`,
  };
}
export type SitePhoto = ReturnType<typeof getPhoto>;

export const galleryPhotos = Object.keys(data)
  .map((id) => getPhoto(Number(id)))
  .filter((p) => p.cat !== "brand");
