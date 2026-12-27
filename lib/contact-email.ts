import { serviceSelectOptions } from "@/content/services";
import { site } from "@/content/site";
import { defaultLocale, localeNames } from "@/lib/i18n";
import type { ContactFormValues } from "@/lib/validation";

function serviceLabel(value: string) {
  return (
    serviceSelectOptions.find((option) => option.value === value)?.label ??
    value
  );
}

function row(label: string, value?: string) {
  if (!value) return "";
  return `<tr><td style="padding:6px 12px 6px 0;color:#5A6B7A;vertical-align:top;">${label}</td><td style="padding:6px 0;color:#10202E;">${escapeHtml(value)}</td></tr>`;
}

function textRow(label: string, value?: string) {
  if (!value) return "";
  return `${label}: ${value}\n`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function buildContactEmail(data: ContactFormValues) {
  const isQuote = data.requestType === "devis";
  const service =
    isQuote && data.service ? serviceLabel(data.service) : undefined;
  const period = isQuote ? data.period : undefined;
  const participants = isQuote ? data.participants : undefined;
  const language = localeNames[data.locale ?? defaultLocale];
  const title = isQuote ? "Nouvelle demande de devis" : "Nouveau message";
  const subject = isQuote
    ? `[ATLANTIC CORRIDOR] Demande de devis — ${service}`
    : `[ATLANTIC CORRIDOR] Message de ${data.fullName.replace(/\s+/g, " ")}`;

  const text = [
    title,
    "",
    textRow("Nom", data.fullName),
    textRow("Organisation", data.organisation),
    textRow("Email", data.email),
    textRow("Téléphone / WhatsApp", data.phone),
    textRow("Service", service),
    textRow("Période", period),
    textRow("Participants", participants),
    textRow("Langue du visiteur", language),
    "",
    "Message:",
    data.message,
    "",
    `Consentement: oui`,
    `Site: ${site.url}`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
  <div style="font-family:Georgia,serif;max-width:640px;margin:0 auto;color:#10202E;">
    <h1 style="font-size:22px;margin:0 0 16px;">${title}</h1>
    <p style="color:#5A6B7A;margin:0 0 20px;">Formulaire atlanticcorridor.ma</p>
    <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
      ${row("Nom", data.fullName)}
      ${row("Organisation", data.organisation)}
      ${row("Email", data.email)}
      ${row("Téléphone / WhatsApp", data.phone)}
      ${row("Service", service)}
      ${row("Période", period)}
      ${row("Participants", participants)}
      ${row("Langue du visiteur", language)}
    </table>
    <h2 style="font-size:16px;margin:24px 0 8px;font-family:Arial,sans-serif;">Message</h2>
    <p style="white-space:pre-wrap;font-family:Arial,sans-serif;font-size:14px;line-height:1.5;">${escapeHtml(data.message)}</p>
  </div>
  `.trim();

  return { subject, text, html };
}
