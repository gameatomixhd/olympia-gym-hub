import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { callbackRequestSchema, saveCallbackWithFallback, type CallbackRequestInput } from "@/lib/callback-request";
import { submitCallbackRequest } from "@/lib/callback-requests.functions";

export function CallbackRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const submitRequest = useServerFn(submitCallbackRequest);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CallbackRequestInput>({
    resolver: zodResolver(callbackRequestSchema),
    defaultValues: { name: "", phone: "", email: "", consent: false, trap: "" },
  });
  const mutation = useMutation({
    mutationFn: ({ data }: { data: CallbackRequestInput }) => saveCallbackWithFallback(
      data,
      (request) => submitRequest({ data: request }),
      async (request) => {
        const { supabase } = await import("@/integrations/supabase/client");
        const { error } = await supabase.from("callback_requests").insert(request);
        return error;
      },
    ),
    onSuccess: (result) => {
      setSubmitted(result.ok);
      if (result.ok) reset();
    },
  });

  const onSubmit = handleSubmit((data) => {
    setSubmitted(false);
    mutation.mutate({ data });
  });

  if (submitted) {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl border border-brand-red/40 bg-brand-red/10 p-6 text-sm">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
        <p><strong>Richiesta inviata.</strong> Grazie, ti ricontatteremo utilizzando i dati che hai lasciato.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border/60 bg-card/50 p-5 md:p-6">
      <div className="grid gap-5">
        <div>
          <Label htmlFor="callback-name">Nome e cognome</Label>
          <Input
            id="callback-name"
            autoComplete="name"
            placeholder="Come ti chiami?"
            className="mt-2 h-11"
            disabled={mutation.isPending}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "callback-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && <p id="callback-name-error" role="alert" className="mt-2 text-sm text-brand-red">{errors.name.message}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="callback-phone">Numero di cellulare</Label>
            <Input
              id="callback-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Es. 333 123 4567"
              className="mt-2 h-11"
              disabled={mutation.isPending}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "callback-phone-error" : undefined}
              {...register("phone")}
            />
            {errors.phone && <p id="callback-phone-error" role="alert" className="mt-2 text-sm text-brand-red">{errors.phone.message}</p>}
          </div>
          <div>
            <Label htmlFor="callback-email">Email</Label>
            <Input
              id="callback-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="La tua email"
              className="mt-2 h-11"
              disabled={mutation.isPending}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "callback-email-error" : undefined}
              {...register("email")}
            />
            {errors.email && <p id="callback-email-error" role="alert" className="mt-2 text-sm text-brand-red">{errors.email.message}</p>}
          </div>
        </div>

        <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="callback-company">Azienda</label>
          <input id="callback-company" type="text" tabIndex={-1} autoComplete="off" {...register("trap")} />
        </div>

        <div>
          <div className="flex items-start gap-3">
            <Controller
              control={control}
              name="consent"
              render={({ field }) => (
                <Checkbox
                  id="callback-consent"
                  className="mt-0.5"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  onBlur={field.onBlur}
                  disabled={mutation.isPending}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "callback-consent-error" : undefined}
                />
              )}
            />
            <Label htmlFor="callback-consent" className="cursor-pointer text-sm font-normal leading-relaxed text-muted-foreground">
              Acconsento al trattamento dei miei dati per essere ricontattato dal Centro Fitness Olympia.
            </Label>
          </div>
          {errors.consent && <p id="callback-consent-error" role="alert" className="mt-2 text-sm text-brand-red">{errors.consent.message}</p>}
        </div>

        {submitted && (
          <div role="status" className="flex items-start gap-3 rounded-xl border border-brand-red/40 bg-brand-red/10 p-4 text-sm">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
            <p><strong>Richiesta inviata.</strong> Grazie, ti ricontatteremo utilizzando i dati che hai lasciato.</p>
          </div>
        )}
        {(mutation.isError || (mutation.data && !mutation.data.ok)) && (
          <p role="alert" className="rounded-xl border border-brand-red/40 bg-brand-red/10 p-4 text-sm text-foreground">
            {mutation.data && !mutation.data.ok
              ? mutation.data.message
              : "Si è verificato un problema. Riprova oppure contattaci su WhatsApp."}
          </p>
        )}

        <Button type="submit" disabled={mutation.isPending} className="h-12 w-full text-sm font-bold uppercase tracking-widest">
          {mutation.isPending ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Send className="h-5 w-5" aria-hidden="true" />}
          {mutation.isPending ? "Invio in corso" : "Invia richiesta"}
        </Button>
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          I tuoi dati saranno usati solo per rispondere a questa richiesta.
        </p>
      </div>
    </form>
  );
}
