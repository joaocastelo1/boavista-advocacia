import { Briefcase, Scale, ShieldCheck, ShoppingBag } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Situation } from "@/types";

function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.phone.raw}?text=${encodeURIComponent(message)}`;
}

export const situations: Situation[] = [
  {
    slug: "trabalhista",
    title: "Problema no trabalho",
    category: "Direito Trabalhista",
    href: whatsappLink(
      "Olá! Vim pelo site da Boavista Advocacia e preciso de ajuda com um problema no trabalho (Direito Trabalhista)."
    ),
    icon: Briefcase,
  },
  {
    slug: "inss",
    title: "Aposentadoria e INSS",
    category: "Direito Previdenciário",
    href: whatsappLink(
      "Olá! Vim pelo site da Boavista Advocacia e preciso de ajuda com aposentadoria ou um benefício do INSS."
    ),
    icon: ShieldCheck,
  },
  {
    slug: "consumo",
    title: "Problema de consumo",
    category: "Direito do Consumidor",
    href: whatsappLink(
      "Olá! Vim pelo site da Boavista Advocacia e preciso de ajuda com um problema de consumo."
    ),
    icon: ShoppingBag,
  },
  {
    slug: "contratos",
    title: "Contratos e indenizações",
    category: "Civil / Contratual",
    href: whatsappLink(
      "Olá! Vim pelo site da Boavista Advocacia e preciso de ajuda com contratos ou indenizações (Direito Civil)."
    ),
    icon: Scale,
  },
];
