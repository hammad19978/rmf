import type { MetadataRoute } from "next";
import { NAV_LINKS } from "@/lib/constants";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rmftravel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...NAV_LINKS.map((link) => link.href),
    "/book",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
