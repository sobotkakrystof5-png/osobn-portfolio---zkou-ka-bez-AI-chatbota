// Jediný zdroj navigace pro Navbar i Footer.
//
// NAV_STRUCTURE je lišta. Od 12/2026 v ní jsou služby v pořadí Weby,
// E-shopy a Řešení na míru (CRM, aplikace, automatizace; nahradilo
// rozbalovací Automatizaci se 4 podstránkami, ty zůstaly jen pro vyhledávače).
// Přehled služeb s ceníkem (/sluzby) a ostatní služby (SEO, systémy na míru,
// grafika…) jsou v patičce a na /sluzby. Jak to probíhá, Obory, Blog a FAQ
// jsou jen v patičce (FOOTER_LINKS).

import { SOLUTION_PAGES, solutionHref } from "@/lib/data/solution-pages";

export type NavLink = { label: string; href: string };

export const NAV_STRUCTURE: NavLink[] = [
  { label: "Weby", href: "/sluzby/tvorba-webovych-stranek" },
  { label: "E-shopy", href: "/sluzby/tvorba-e-shopu" },
  { label: "Řešení na míru", href: "/reseni-na-miru" },
  { label: "ZakazIQ", href: "/zakaziq" },
  { label: "Projekty", href: "/ukazky-webu" },
  { label: "O nás", href: "/o-mne" },
  { label: "Kontakt", href: "/kontakt" },
];

/** Patička, sloupec Řešení na míru: všech 6 podstránek (lišta je bez rozbalovacího menu). */
export const FOOTER_SOLUTIONS: NavLink[] = SOLUTION_PAGES.map((p) => ({ label: p.name, href: solutionHref(p.slug) }));

/** Patička: položky lišty a k nim stránky, které se do lišty nevešly. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Služby a ceník", href: "/sluzby" },
  ...NAV_STRUCTURE,
  { label: "Cena webu", href: "/cena-tvorby-webu" },
  { label: "Správa webu", href: "/sluzby/sprava-webu" },
  { label: "Jak to probíhá", href: "/spoluprace" },
  { label: "Obory", href: "/tvorba-webu-pro-zivnostniky" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];
