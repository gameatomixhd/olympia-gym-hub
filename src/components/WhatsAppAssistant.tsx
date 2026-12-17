import { useState, type ReactNode } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const messages = [
  "Posso avere informazioni sulla palestra?",
  "Posso bloccare la promo?",
  "Posso avere maggiori informazioni sugli abbonamenti?",
  "Come funziona il pagamento in 3 rate con Satispay?",
];

export function WhatsAppAssistant({ whatsappHref, icon }: { whatsappHref: string; icon: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <PopoverTrigger asChild>
          <button type="button" aria-label="Apri l'assistente WhatsApp" className="rounded-full border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-[var(--shadow-card)] transition-colors hover:border-whatsapp focus-visible:outline-2 focus-visible:outline-whatsapp">
            Hai una domanda?
          </button>
        </PopoverTrigger>
        <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Scrivici su WhatsApp" className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-whatsapp text-brand-white shadow-[var(--shadow-card)] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white">
          {icon}
        </a>
      </div>
      <PopoverContent side="top" align="end" sideOffset={12} aria-label="Assistente Olympia" className="w-[min(340px,calc(100vw-40px))] max-h-[calc(100dvh-110px)] overflow-y-auto rounded-2xl border-border bg-card p-0 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 border-b border-border bg-whatsapp/10 p-4">
          <MessageCircle className="h-6 w-6 shrink-0 text-whatsapp" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <h2 className="font-body text-base font-bold">Parliamo di Olympia!</h2>
            <p className="mt-1 text-xs text-muted-foreground">Un messaggio, il primo passo per allenarti.</p>
          </div>
          <button type="button" aria-label="Chiudi l'assistente" onClick={() => setOpen(false)} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-muted focus-visible:outline-2 focus-visible:outline-whatsapp"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-4">
          <p className="mb-4 text-sm text-muted-foreground">Ciao! Di cosa hai bisogno? Scegli un messaggio e scrivici direttamente su WhatsApp.</p>
          <div className="space-y-2">
            {messages.map((message) => (
              <a key={message} href={`${whatsappHref}?text=${encodeURIComponent(`Ciao! ${message}`)}`} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-whatsapp/30 bg-whatsapp/5 px-3 py-3 text-sm font-medium text-foreground transition-colors hover:border-whatsapp hover:bg-whatsapp/15 focus-visible:outline-2 focus-visible:outline-whatsapp">
                <span>{message}</span><ArrowUpRight className="h-4 w-4 shrink-0 text-whatsapp" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Si apre WhatsApp con il testo già pronto: premi Invia per contattarci. La promo si conferma con la palestra.</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}