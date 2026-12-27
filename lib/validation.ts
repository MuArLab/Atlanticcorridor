import { z } from "zod";
import { serviceSelectOptions } from "@/content/services";
import type { UiText } from "@/content/translations-ui";
import { locales } from "@/lib/i18n";

const serviceValues = serviceSelectOptions.map((option) => option.value) as [
  string,
  ...string[],
];

/** Messages en français, traduits à l'affichage par le formulaire. */
const message = (text: UiText) => text;

const optionalText = z
  .string()
  .trim()
  .transform((value) => (value.length === 0 ? undefined : value))
  .optional();

export const contactFormSchema = z
  .object({
    requestType: z.enum(["message", "devis"]),
    fullName: z
      .string()
      .trim()
      .min(2, message("Veuillez indiquer votre nom complet.")),
    organisation: optionalText,
    email: z
      .string()
      .trim()
      .email(message("Veuillez indiquer une adresse email valide.")),
    emailConfirm: z.string().trim(),
    phone: optionalText,
    /** Obligatoire pour un devis, absent d'un simple message. */
    service: z.enum(["", ...serviceValues]).optional(),
    period: optionalText,
    participants: optionalText,
    message: z
      .string()
      .trim()
      .min(10, message("Merci d’écrire votre message en quelques mots.")),
    consent: z.boolean().refine((value) => value === true, {
      message: message("Veuillez accepter d'être recontacté(e)."),
    }),
    /** Langue dans laquelle la demande a été écrite. */
    locale: z.enum(locales).optional(),
    /** Honeypot — bots fill this; server ignores the submission. */
    website: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.emailConfirm.toLowerCase() !== data.email.toLowerCase()) {
      ctx.addIssue({
        code: "custom",
        path: ["emailConfirm"],
        message: message("Les deux adresses e-mail sont différentes."),
      });
    }
    if (data.requestType === "devis" && !data.service) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message: message("Veuillez sélectionner un service."),
      });
    }
  });

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export type ContactFormInput = z.input<typeof contactFormSchema>;
