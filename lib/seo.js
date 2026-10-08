import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

function resolveTitle(title) {
  if (typeof title === "string") {
    return title;
  }

  if (title && typeof title === "object" && title.absolute) {
    return title.absolute;
  }

  return SITE_NAME;
}

/**
 * Build page-level metadata for App Router routes.
 *
 * @param {object} options
 * @param {string|object} [options.title] - Page title string, or Next.js title object
 * @param {string} [options.description] - Meta description
 * @param {string} [options.path="/"] - Path for canonical / Open Graph URL (e.g. "/about")
 * @param {object} [options.openGraph] - Extra Open Graph fields
 * @param {object} [options.twitter] - Extra Twitter/X card fields
 *
 * @example
 * // app/about/page.js
 * export const metadata = createPageMetadata({
 *   title: "About",
 *   description: "…",
 *   path: "/about",
 * });
 */
export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  openGraph,
  twitter,
  ...rest
} = {}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const absoluteUrl = new URL(canonicalPath, SITE_URL).toString();
  const resolvedTitle = resolveTitle(title);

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
      siteName: SITE_NAME,
      type: "website",
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      ...twitter,
    },
    ...rest,
  };
}
