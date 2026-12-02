import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#sobre" },
  { label: "Áreas", href: "#areas" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Galeria", href: "#galeria" },
  { label: "E-book", href: "#ebook" },
  { label: "Contato", href: "#contato" },
];

export const sectionIds = {
  home: "home",
  sobre: "sobre",
  perfil: "perfil",
  situacoes: "situacoes",
  areas: "areas",
  diferenciais: "diferenciais",
  comoFunciona: "como-funciona",
  servicos: "servicos",
  depoimentos: "depoimentos",
  galeria: "galeria",
  faq: "faq",
  ebook: "ebook",
  contato: "contato",
} as const;
