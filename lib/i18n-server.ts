import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { translations } from "@/content/translations";
import { createT, isLocale } from "@/lib/i18n";

/** Langue de la page en cours, lue dans l'adresse. */
export async function getLocale() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}

/** Traduction côté serveur : const t = await getT(). */
export async function getT() {
  return createT(await getLocale(), translations);
}
