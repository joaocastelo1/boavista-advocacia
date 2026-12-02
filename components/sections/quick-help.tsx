import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { situations } from "@/constants/situations";

export function QuickHelp() {
  return (
    <section
      id="situacoes"
      aria-labelledby="situacoes-title"
      className="relative overflow-hidden bg-ink-950 py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-[320px] rounded-full bg-gold-400/[0.07] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent"
      />

      <div className="container-max relative">
        <div className="max-w-xl">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-gold-400">
              <span className="inline-block h-px w-8 bg-gold-400/60" aria-hidden="true" />
              Atendimento rápido
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="situacoes-title"
              className="mt-4 font-display text-[1.7rem] leading-tight font-semibold text-ivory-100 sm:text-3xl md:text-4xl"
            >
              Comece pela sua <span className="text-gradient-gold">situação</span>:
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-100/60">
              Selecione o tema mais próximo do seu caso. Em poucos minutos, um advogado avalia como
              podemos ajudar.
            </p>
          </Reveal>
        </div>

        <ul className="mt-8 space-y-3 md:mt-10 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
          {situations.map((situation, index) => {
            const Icon = situation.icon;

            return (
              <li key={situation.slug} className="h-full">
                <Reveal delay={0.05 + index * 0.06} className="h-full">
                  <a
                    href={situation.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${situation.title} — ${situation.category}. Falar pelo WhatsApp`}
                    className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/70 p-4 backdrop-blur transition-all duration-300 outline-none hover:border-gold-400/45 hover:bg-ink-800/80 focus-visible:border-gold-400/60 active:scale-[0.99] md:p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-4 left-0 w-px bg-gradient-to-b from-transparent via-gold-400/0 to-transparent transition-colors duration-300 group-hover:via-gold-400/70"
                    />

                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.08] text-gold-400 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-ink-950">
                      <Icon className="size-[22px]" aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] leading-snug font-semibold text-ivory-100">
                        {situation.title}
                      </span>
                      <span className="mt-1 block text-[10.5px] font-medium tracking-[0.18em] text-gold-400/85 uppercase">
                        {situation.category}
                      </span>
                    </span>

                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-ivory-100/55 transition-all duration-300 group-hover:border-gold-400/50 group-hover:bg-gold-400/10 group-hover:text-gold-400">
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={0.3}>
          <p className="mt-7 flex items-center justify-center gap-2 text-center text-[11.5px] text-ivory-100/45">
            <ShieldCheck className="size-4 shrink-0 text-gold-400/80" aria-hidden="true" />
            Sigilo profissional garantido · Resposta em até 1 hora útil
          </p>
        </Reveal>
      </div>
    </section>
  );
}
