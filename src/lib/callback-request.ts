import { z } from "zod";

export const callbackRequestSchema = z.object({
  requestId: z.string().uuid().optional(),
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

export type CallbackResult = { ok: true } | { ok: false; message: string };

// Static exports cannot execute same-origin server functions. Keep the same
// request ID on the direct insert so an interrupted RPC cannot create duplicates.
export async function saveCallbackWithFallback(
  input: CallbackRequestInput,
  submit: (data: CallbackRequestInput) => Promise<CallbackResult>,
  insert: (data: { id: string; name: string; phone: string; email: string }) => Promise<{ code?: string } | null>,
): Promise<CallbackResult> {
  const data = callbackRequestSchema.parse(input);
  const requestId = data.requestId ?? crypto.randomUUID();
  try {
    const result = await submit({ ...data, requestId });
    if (!result || typeof result !== "object" || typeof result.ok !== "boolean") {
      throw new Error("Invalid submission response");
    }
    return result;
  } catch {
    const error = await insert({ id: requestId, name: data.name, phone: data.phone, email: data.email });
    if (error && error.code !== "23505") {
      return { ok: false, message: "Non siamo riusciti a registrare la richiesta. Riprova oppure contattaci su WhatsApp." };
    }
    return { ok: true };
  }
}
