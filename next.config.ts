import { existsSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";
import photos from "./src/data/photos.json";

// Once `npm run photos` has saved every photo to public/photos, the site serves
// its own copies. Until then it loads them from the current Webador site.
const localPhotos = Object.keys(photos).every((id) =>
  existsSync(join(process.cwd(), "public", "photos", `${id}.jpg`)),
);

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_LOCAL_PHOTOS: localPhotos ? "1" : "" },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "primary.jwwb.nl", pathname: "/public/**" },
    ],
  },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
