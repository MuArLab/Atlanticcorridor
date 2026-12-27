import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { buildQuoteWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function WhatsAppFloat() {
  const t = await getT();
  const href = buildWhatsAppUrl(buildQuoteWhatsAppMessage(t));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(site.whatsappFloat.ariaLabel)}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-ocean-900/20 transition hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
