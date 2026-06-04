import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/business";

const routes = [
  "",
  "/about",
  "/gallery",
  "/order",
  "/quote",
  "/corporate",
  "/testimonials",
  "/faq",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
