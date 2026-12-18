import { z } from "zod";

export const callbackRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Inserisci il tuo nome e cognome.")
    .max(100, "Il nome può contenere al massimo 100 caratteri."),
  phone: z
    .string()
    .trim()
    .max(30, "Il numero può contenere al massimo 30 caratteri.")
    .regex(/^[+0-9\s().-]+$/, "Inserisci un numero di cellulare valido.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    }, "Inserisci un numero di cellulare valido."),
  email: z
    .string()
    .trim()
    .email("Inserisci un indirizzo email valido.")
    .max(255, "L'email può contenere al massimo 255 caratteri."),
  consent: z.boolean().refine((value) => value, "Serve il consenso per poterti ricontattare."),
  trap: z.string().max(200),
});

export type CallbackRequestInput = z.infer<typeof callbackRequestSchema>;
