"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/automation/usePrefersReducedMotion";
import { AccountingScene } from "@/components/offer/AccountingScene";
import { EASE, EshopScene, Stage, WebScene } from "@/components/offer/OfferScenes";
import { fadeUp, viewport } from "@/lib/animations";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { SOLUTION_PAGES, solutionHref } from "@/lib/data/solution-pages";

// Nabídka na homepage (12/2026): jen tři hlavní služby, na které cílíme,
// tedy weby, e-shopy a řešení na míru pro živnostníky a malé i střední
// firmy. Vlevo výběr služby, vpravo interaktivní 3D ukázka (scény
// v components/offer/OfferScenes.tsx). Marketingové služby (SEO, reklamy,
// sociální sítě) zůstávají v přehledu Služby a ceník, odkaz je pod sekcí.
type Service = {
  id: string;
  label: string;
  title: string;
  short: string;
  points: string;
  hint: string;
  href: string;
  /** Podstránky služby jako klikací štítky místo textu `points`. */
  subLinks?: { label: string; href: string }[];
  Scene: ComponentType<{ reduced: boolean }>;
};

const SERVICES: Service[] = [
  {
    id: "weby",
    label: "Weby",
    title: "Tvorba webů na míru",
    short: "Web, který na mobilu i ve vyhledávání přivádí poptávky, ne jen návštěvy.",
    points: "Micro Page · Promo Page · Pro Web",
    hint: "Náš web pro Zámečnictví MB, přepněte na mobil.",
    href: "/sluzby/tvorba-webovych-stranek",
    Scene: WebScene,
  },
  {
    id: "e-shopy",
    label: "E-shopy",
    title: "E-shopy na míru",
    short: "Platby, faktury, sklad i dopravce propojené. Objednávka si projde sama.",
    points: "Shopify nebo vlastní kód · Platby · Doprava · Sklad",
    hint: "Vyberte vůni a vložte svíčku do košíku.",
    href: "/sluzby/tvorba-e-shopu",
    Scene: EshopScene,
  },
  {
    id: "reseni-na-miru",
    label: "Řešení na míru",
    title: "Řešení na míru",
    short: "Propojíme nástroje, které spolu dnes nemluví. Ruční práci převezme systém a firma běží rychleji.",
    points: "CRM · Aplikace · Dashboardy · Automatizace",
    hint: "Účetní kancelář, proklikejte sekce v menu.",
    href: "/reseni-na-miru",
    subLinks: SOLUTION_PAGES.map((p) => ({ label: p.name, href: solutionHref(p.slug) })),
    Scene: AccountingScene,
  },
];

const PANEL_ID = "nabidka-ukazka";

// Body služby: u Řešení na míru klikací štítky na podstránky, jinak text.
function Points({ item }: { item: Service }) {
  if (!item.subLinks) {
    return <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">{item.points}</p>;
  }
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {item.subLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center gap-1 border border-white/[0.1] px-2.5 py-1.5 font-body text-[12px] text-text-secondary transition-colors duration-300 hover:border-[#c9a84c]/50 hover:text-[#f0ece6]"
          >
            {link.label}
            <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" className="text-[#c9a84c]" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function OfferDashboard() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const service = SERVICES[active];
  const Scene = service.Scene;

  return (
    <section id="nabidka" className="py-24 md:py-32 bg-[#080808]" aria-labelledby="nabidka-nadpis">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className={cn(t.eyebrow, "mb-4")}>
          Co děláme
        </motion.p>
        <motion.h2
          id="nabidka-nadpis"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="font-display font-light text-[32px] md:text-[56px] leading-[1.1] text-[#f0ece6] mb-6 max-w-3xl"
        >
          Weby, e-shopy a <em>řešení na míru.</em>
        </motion.h2>
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className={cn(t.lead, "max-w-2xl")}>
          Web a e-shop vám přivedou zákazníky. Řešení na míru propojí, co dnes ve firmě děláte ručně, a vrátí vám čas.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-12 grid items-center gap-6 md:mt-16 lg:grid-cols-12 lg:gap-14"
        >
          {/* Mobil a tablet: tři přepínače nad ukázkou. */}
          <div className="grid grid-cols-3 gap-px border border-white/[0.07] bg-white/[0.07] lg:hidden">
            {SERVICES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === active}
                aria-controls={PANEL_ID}
                onClick={() => setActive(index)}
                className={cn(
                  "flex flex-col items-start gap-1 px-3 py-3 text-left transition-colors duration-300",
                  index === active ? "bg-[#111] text-[#f0ece6]" : "bg-[#080808] text-text-muted"
                )}
              >
                <span className={cn("font-mono text-[10px]", index === active ? "text-[#c9a84c]" : "text-text-muted")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-body text-[13px] font-medium leading-tight">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Desktop: seznam služeb vlevo. Všechny texty a odkazy jsou
              v HTML pořád, mění se jen zvýraznění. */}
          <ol className="hidden lg:col-span-5 lg:block">
            {SERVICES.map((item, index) => {
              const on = index === active;
              return (
                <li
                  key={item.id}
                  onClick={() => setActive(index)}
                  className="relative cursor-pointer border-t border-white/[0.08] py-7 last:border-b"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -top-px left-0 h-px bg-[#c9a84c] transition-[width] duration-700 ease-out",
                      on ? "w-full" : "w-0"
                    )}
                  />
                  <div className="flex gap-6">
                    <span className={cn("pt-2 font-mono text-[12px] transition-colors duration-300", on ? "text-[#c9a84c]" : "text-text-muted")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-6">
                        <h3>
                          <button
                            type="button"
                            aria-pressed={on}
                            aria-controls={PANEL_ID}
                            onClick={(event) => {
                              event.stopPropagation();
                              setActive(index);
                            }}
                            className={cn(
                              "text-left font-display font-light text-[28px] leading-tight transition-colors duration-300",
                              on ? "text-[#f0ece6]" : "text-text-muted hover:text-text-secondary"
                            )}
                          >
                            {item.title}
                          </button>
                        </h3>
                        <Link
                          href={item.href}
                          onClick={(event) => event.stopPropagation()}
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1.5 font-body text-[12px] font-medium uppercase tracking-[0.1em] transition-colors duration-300",
                            on ? "text-[#c9a84c] hover:text-[#d4b968]" : "text-text-muted hover:text-[#f0ece6]"
                          )}
                        >
                          Detail <span className="sr-only">služby {item.title}</span>
                          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                      </div>
                      <p className={cn("mt-2 font-body text-[15px] leading-[1.65] transition-colors duration-300", on ? "text-text-secondary" : "text-text-muted")}>
                        {item.short}
                      </p>
                      <Points item={item} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="lg:col-span-7">
            <div id={PANEL_ID} aria-label={`Ukázka: ${service.title}`} role="region">
              <Stage reduced={reduced}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={service.id}
                    initial={reduced ? false : { opacity: 0, rotateY: 14, x: 40 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={reduced ? undefined : { opacity: 0, rotateY: -14, x: -40 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="absolute inset-0"
                  >
                    <Scene reduced={reduced} />
                  </motion.div>
                </AnimatePresence>
              </Stage>
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
              <span className="text-[#c9a84c]">Ukázka</span> · {service.hint}
            </p>

            {/* Mobil a tablet: popis vybrané služby pod ukázkou. */}
            <div className="mt-6 border-t border-white/[0.08] pt-6 lg:hidden">
              <h3 className="font-display font-light text-[24px] leading-tight text-[#f0ece6]">{service.title}</h3>
              <p className="mt-2 font-body text-[15px] leading-[1.65] text-text-secondary">{service.short}</p>
              <Points item={service} />
              <Link
                href={service.href}
                className="mt-4 inline-flex items-center gap-1.5 font-body text-[12px] font-medium uppercase tracking-[0.1em] text-[#c9a84c]"
              >
                Detail služby <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[14px] text-text-muted">Dál děláme SEO, reklamy na Googlu a Metě a správu sociálních sítí.</p>
          <Link
            href="/sluzby"
            className="inline-flex items-center gap-2 font-body font-medium text-[12px] uppercase tracking-[0.1em] text-[#c9a84c] hover:text-[#d4b968] transition-colors duration-300"
          >
            Služby a ceník <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
