"use client";

import { useParams } from "next/navigation";
import { uiTranslations } from "@/content/translations-ui";
import { createT, defaultLocale, isLocale } from "@/lib/i18n";

export function useLocale() {
  const { lang } = useParams();
  return isLocale(lang) ? lang : defaultLocale;
}

/** Traduction dans le navigateur, limitée aux textes de translations-ui. */
export function useT() {
  return createT(useLocale(), uiTranslations);
}
