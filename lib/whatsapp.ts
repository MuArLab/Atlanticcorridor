import { site } from "@/content/site";

export function buildWhatsAppUrl(message?: string) {
  const base = site.contact.whatsappUrl;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildQuoteWhatsAppMessage(serviceLabel?: string) {
  if (serviceLabel) {
    return `Bonjour ATLANTIC CORRIDOR, je souhaite un devis pour\u00A0: ${serviceLabel}.`;
  }
  return "Bonjour ATLANTIC CORRIDOR, je souhaite un devis.";
}
