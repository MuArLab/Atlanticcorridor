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

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet."),
  organisation: optionalText,
  email: z
    .string()
    .trim()
    .email("Veuillez indiquer une adresse email valide."),
  phone: optionalText,
  service: z.enum(serviceValues, {
    message: "Veuillez sélectionner un service.",
  }),
  period: optionalText,
  participants: optionalText,
  message: z
    .string()
    .trim()
    .min(20, "Merci de décrire votre projet en quelques lignes."),
  consent: z
    .boolean()
    .refine((value) => value === true, {
      message: "Veuillez accepter d'être recontacté(e).",
    }),
  /** Honeypot — bots fill this; server ignores the submission. */
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export type ContactFormInput = z.input<typeof contactFormSchema>;
