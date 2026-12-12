import type { MetadataRoute } from "next";
import { SITE, sitemapPaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.map((path) => ({
    url: path === "/" ? SITE : `${SITE}${path}`,
    lastModified: new Date("2026-08-19"),
  }));
}
