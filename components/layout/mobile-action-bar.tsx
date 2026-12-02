import { FileText } from "lucide-react";

import { siteConfig } from "@/lib/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Atendimento rápido"
      className="fixed inset-x-0 bottom-0 z-50 md:hidden"
    >
      <div className="relative border-t border-gold-400/25 bg-ink-950/95 shadow-[0_-14px_44px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent"
        />

        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
          <a
            href="#contato"
            className="flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-xl border border-gold-400/25 bg-white/[0.04] px-3 text-ivory-100 transition-colors duration-300 outline-none hover:border-gold-400/50 hover:bg-white/[0.07] focus-visible:border-gold-400/60 active:scale-[0.98]"
          >
            <FileText className="size-[18px] shrink-0 text-gold-400" aria-hidden="true" />
            <span className="min-w-0 leading-tight">
              <span className="block text-[9px] font-medium tracking-[0.16em] text-ivory-100/50 uppercase">
                Formulário
              </span>
              <span className="block truncate text-[12.5px] font-semibold">Relatar meu caso</span>
            </span>
          </a>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 px-3 text-ink-950 shadow-gold transition-all duration-300 outline-none hover:brightness-105 focus-visible:ring-2 focus-visible:ring-gold-200 active:scale-[0.98]"
          >
            <span className="relative shrink-0">
              <WhatsAppIcon className="size-[19px]" />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 size-2.5 rounded-full bg-[#22c55e] ring-2 ring-gold-400"
              />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[9px] font-semibold tracking-[0.16em] text-ink-950/60 uppercase">
                Online agora
              </span>
              <span className="block truncate text-[12.5px] font-bold">Fale pelo WhatsApp</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
