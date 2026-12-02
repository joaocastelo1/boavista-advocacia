import { Target, Gem, MessageCircle } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { ProfileCarousel } from "@/components/sections/profile-carousel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { badges } from "@/constants/badges";

const values = ["Ética", "Excelência", "Transparência", "Dedicação", "Inovação", "Respeito"];

export function Profile() {
  return (
    <section
      id="perfil"
      className="section-pad relative overflow-hidden bg-muted/40 dark:bg-ink-900/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 size-[480px] rounded-full bg-blue-600/[0.06] blur-[140px]"
      />

      <div className="container-max grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 h-fit space-y-8">
          <Reveal direction="right">
            <ProfileCarousel />
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
              <div className="flex items-center gap-3">
                <Target className="size-5 text-gold-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">Missão</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Defender os direitos e interesses de cada cliente com técnica, ética e dedicação,
                transformando segurança jurídica em tranquilidade e resultados reais.
              </p>
              <Button asChild variant="whatsapp" className="mt-6 w-full">
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Conversar com o advogado
                </a>
              </Button>
            </div>
          </Reveal>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Perfil Profissional"
            title={`${siteConfig.lawyer.firstName}: uma trajetória construída sobre confiança`}
            description="Atuação dedicada nas áreas cível, previdenciária, do consumidor e imobiliária, guiada por zelo, excelência e integridade."
          />

          <Reveal delay={0.15}>
            <div className="mt-8 max-w-[70ch] space-y-5 text-foreground/80 leading-relaxed">
              {siteConfig.lawyer.bio.map((paragraph, index) => (
                <p key={index} className="text-base text-justify leading-relaxed md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {badges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.title}
                    className="flex items-center gap-3 rounded-2xl border border-gold-400/30 bg-gold-400/[0.06] p-5"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-400">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold">{badge.title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-12">
            <Reveal>
              <div className="flex items-center gap-3">
                <Gem className="size-5 text-gold-400" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold">Valores</h3>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-6 flex flex-wrap gap-3">
                {values.map((value) => (
                  <li
                    key={value}
                    className="rounded-full border border-gold-400/30 bg-gold-400/[0.06] px-5 py-2 text-sm font-medium text-foreground transition-colors hover:border-gold-400/60 hover:bg-gold-400/10"
                  >
                    {value}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
