"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/lib/i18n-client";
import { localizePath } from "@/lib/i18n";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

/** Lien interne qui garde le visiteur dans sa langue. */
export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const locale = useLocale();
  return (
    <Link
      href={href.startsWith("/") ? localizePath(href, locale) : href}
      {...props}
    />
  );
}
