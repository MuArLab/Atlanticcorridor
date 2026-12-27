import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Text } from "@/content/translations";
import { languageAlternates, localizePath, openGraphLocales } from "@/lib/i18n";
import { getLocale, getT } from "@/lib/i18n-server";

type TitleInput = Text | { absolute: Text };

type CreatePageMetadataOptions = {
  title?: TitleInput;
  description?: Text;
  path?: string;
  openGraph?: Metadata["openGraph"];
  twitter?: Metadata["twitter"];
} & Omit<
  Metadata,
  "title" | "description" | "alternates" | "openGraph" | "twitter"
>;

/** Titre et description sont donnés en français, puis traduits. */
export async function createPageMetadata({
  title,
  description = site.seo.defaultDescription,
  path = "/",
  openGraph,
  twitter,
  ...rest
}: CreatePageMetadataOptions = {}): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getT();
  const canonicalPath = localizePath(path, locale);
  const absoluteUrl = new URL(canonicalPath, site.url).toString();
  const absolute = typeof title === "object";
  const resolvedTitle = t(
    absolute ? title.absolute : (title ?? site.seo.defaultTitle),
  );
  const resolvedDescription = t(description);
  const images = [{ url: "/images/partage.jpg", width: 1200, height: 630 }];

  return {
    title: absolute || !title ? { absolute: resolvedTitle } : resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: absoluteUrl,
      siteName: site.name,
      locale: openGraphLocales[locale],
      type: "website",
      images,
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images,
      ...twitter,
    },
    ...rest,
  };
}
