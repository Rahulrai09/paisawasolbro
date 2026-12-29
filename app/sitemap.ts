import type { MetadataRoute } from "next";
import { categories, SOURCES } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/today",
    ...categories.map((c) => `/category/${c.slug}`),
    ...SOURCES.map((s) => `/platform/${s.toLowerCase()}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
