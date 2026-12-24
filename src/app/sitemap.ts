import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...services.map((s) => `/services/${s.slug}`)].map(
    (path) => ({ url: `${site.url}${path}` }),
  );
}
