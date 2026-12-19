import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { callbackRequestSchema } from "./callback-request";

export const submitCallbackRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => callbackRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const { name, phone, email, trap } = data;
    const id = data.requestId ?? crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("callback_requests").insert({
      id,
      name,
      phone,
      email,
    });

    if (error) {
      if (error.code === "23505") return { ok: true as const };
      return {
        ok: false as const,
        message: "Non siamo riusciti a registrare la richiesta. Riprova oppure contattaci su WhatsApp.",
      };
    }

    if (trap) return { ok: true as const };

    const result = await notifyOwner(
      {
        subject: "Nuova richiesta di contatto dal sito Olympia",
        text: `Nome: ${name}\nCellulare: ${phone}\nEmail: ${email}\n\nRichiesta ricevuta dal modulo del sito.`,
        replyTo: email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `callback-${id}`,
      },
    );
    console.log("owner notification", JSON.stringify(result));

    return { ok: true as const };
  });
