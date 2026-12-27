import { z } from "zod";
import { serviceSelectOptions } from "@/content/services";

const serviceValues = serviceSelectOptions.map((option) => option.value) as [
  string,
  ...string[],
];

const optionalText = z
  .string()
  .trim()
  .transform((value) => (value.length === 0 ? undefined : value))
  .optional();

export const contactFormSchema = z
  .object({
    requestType: z.enum(["message", "devis"]),
    fullName: z.string().trim().min(2, "Veuillez indiquer votre nom complet."),
    organisation: optionalText,
    email: z
      .string()
      .trim()
      .email("Veuillez indiquer une adresse email valide."),
    emailConfirm: z.string().trim(),
    phone: optionalText,
    /** Obligatoire pour un devis, absent d'un simple message. */
    service: z.enum(["", ...serviceValues]).optional(),
    period: optionalText,
    participants: optionalText,
    message: z
      .string()
      .trim()
      .min(10, "Merci d’écrire votre message en quelques mots."),
    consent: z.boolean().refine((value) => value === true, {
      message: "Veuillez accepter d'être recontacté(e).",
    }),
    /** Honeypot — bots fill this; server ignores the submission. */
    website: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.emailConfirm.toLowerCase() !== data.email.toLowerCase()) {
      ctx.addIssue({
        code: "custom",
        path: ["emailConfirm"],
        message: "Les deux adresses e-mail sont différentes.",
      });
    }
    if (data.requestType === "devis" && !data.service) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message: "Veuillez sélectionner un service.",
      });
    }
  });

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export type ContactFormInput = z.input<typeof contactFormSchema>;
