import type { Metadata } from "next";
import { site } from "@/content/site";

type TitleInput = string | { absolute: string };

type CreatePageMetadataOptions = {
  title?: TitleInput;
  description?: string;
  path?: string;
  openGraph?: Metadata["openGraph"];
  twitter?: Metadata["twitter"];
} & Omit<
  Metadata,
  "title" | "description" | "alternates" | "openGraph" | "twitter"
>;

function resolveTitle(title?: TitleInput) {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title) {
    return title.absolute;
  }
  return site.seo.defaultTitle;
}

export function createPageMetadata({
  title,
  description = site.seo.defaultDescription,
  path = "/",
  openGraph,
  twitter,
  ...rest
}: CreatePageMetadataOptions = {}): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const absoluteUrl = new URL(canonicalPath, site.url).toString();
  const resolvedTitle = resolveTitle(title);
  const images = [{ url: "/images/partage.jpg", width: 1200, height: 630 }];

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: absoluteUrl,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images,
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images,
      ...twitter,
    },
    ...rest,
  };
}
