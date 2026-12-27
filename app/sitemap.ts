import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { languageAlternates, locales, localizePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/a-propos",
    "/projets",
    "/evenements/smara-discovery-experience",
    "/contact",
    "/mentions-legales",
    ...services.map((service) => service.href),
  ];

  return staticRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${site.url}${localizePath(route, locale)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.7,
      alternates: { languages: languageAlternates(route, site.url) },
    })),
  );
}
