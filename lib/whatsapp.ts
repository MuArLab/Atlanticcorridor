import { site } from "@/content/site";
import type { UiText } from "@/content/translations-ui";

export function buildWhatsAppUrl(message?: string) {
  const base = site.contact.whatsappUrl;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** serviceLabel : nom du service, déjà traduit. */
export function buildQuoteWhatsAppMessage(
  t: (text: UiText) => string,
  serviceLabel?: string,
) {
  if (serviceLabel) {
    return t(
      "Bonjour ATLANTIC CORRIDOR, je souhaite un devis pour\u00A0: {service}.",
    ).replace("{service}", serviceLabel);
  }
  return t("Bonjour ATLANTIC CORRIDOR, je souhaite un devis.");
}
