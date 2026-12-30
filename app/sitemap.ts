import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/today",
    ...categories.map((c) => `/category/${c.slug}`),
    ...products.filter((p) => !p.exclusive).map((p) => `/product/${p.id}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
