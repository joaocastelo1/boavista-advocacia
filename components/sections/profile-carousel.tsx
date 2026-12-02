"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const photos = [
  {
    src: "/images/perfil1.jpeg",
    alt: `Retrato profissional de ${siteConfig.lawyer.name}`,
  },
  {
    src: "/images/perfil2.jpeg",
    alt: `${siteConfig.lawyer.name} em seu ambiente de trabalho`,
  },
  {
    src: "/images/perfil3.jpeg",
    alt: `${siteConfig.lawyer.name} durante atendimento`,
  },
];

export function ProfileCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", containScroll: "trimSnaps" },
    [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [count, setCount] = useState(photos.length);

  useEffect(() => {
    if (!emblaApi) return;
    setCount(emblaApi.scrollSnapList().length);
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gold-400/25 shadow-card">
      <div className="relative overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {photos.map((photo, index) => (
            <div key={photo.src} className="min-w-0 shrink-0 grow-0 basis-full">
              <div className="relative h-[440px] w-full overflow-hidden md:h-[520px]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  quality={92}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className={cn(
                    "object-cover transition-transform duration-[1400ms] ease-out",
                    index === selectedIndex ? "scale-100" : "scale-[1.06]"
                  )}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7">
        <h3 className="font-display text-2xl font-semibold text-ivory-100 md:text-3xl">
          {siteConfig.lawyer.name}
        </h3>
        <p className="mt-1 text-sm text-gold-400">
          {siteConfig.lawyer.role} · {siteConfig.lawyer.oab}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {siteConfig.lawyer.specialities.map((speciality) => (
            <li
              key={speciality}
              className="rounded-md border border-white/10 bg-ink-950/60 px-3 py-1 text-[11px] text-ivory-100/80 backdrop-blur"
            >
              {speciality}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/50 px-2.5 py-2 backdrop-blur"
        role="tablist"
        aria-label="Selecionar foto do perfil"
      >
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-label={`Ir para a foto ${index + 1}`}
            aria-selected={index === selectedIndex}
            onClick={() => emblaApi?.scrollTo(index)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              index === selectedIndex
                ? "w-6 bg-gold-400"
                : "w-1.5 bg-white/40 hover:bg-white/70"
            )}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Foto anterior"
        className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink-950/60 text-ivory-100 backdrop-blur transition-all duration-300 hover:border-gold-400/60 hover:text-gold-400 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={scrollNext}
        aria-label="Próxima foto"
        className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink-950/60 text-ivory-100 backdrop-blur transition-all duration-300 hover:border-gold-400/60 hover:text-gold-400 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}
