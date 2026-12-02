"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { fadeUp, revealInstant, viewport } from "@/lib/animations";
import { usePrefersReducedMotion } from "@/components/automation/usePrefersReducedMotion";
import { Vizeon } from "@/components/brand/BrandName";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Naše hodnoty jako čtyři sliby bez ozdob: vlevo nadpis a úvod, vpravo
// jednoduchý seznam. Čin u každého slibu je jen to, co web slibuje i jinde
// (garance u webů, pruh důvěry, kroky spolupráce), ať se texty nerozcházejí.
const PLEDGES = [
  { promise: "Nasloucháme vám", deed: "Konzultace zdarma, kde mluvíte hlavně vy." },
  { promise: "Ladíme do spokojenosti", deed: "Web spustíme, až když ho schválíte." },
  { promise: "Hrajeme férově", deed: "Cenu i termín znáte předem." },
  { promise: "Jsme tu i potom", deed: "Odpověď do 24 hodin, i po spuštění webu." },
];

export default function OurValues() {
  const reduced = usePrefersReducedMotion();
  const reveal = reduced ? revealInstant : fadeUp;

  return (
    <section
      id="hodnoty"
      aria-labelledby="hodnoty-nadpis"
      className="relative border-y border-white/[0.07] bg-[#0b0906] py-24 md:py-32"
    >
      <div className={cn(t.container.wide, "grid items-start gap-14 lg:grid-cols-12 lg:gap-20")}>
        <div className="lg:col-span-5">
          <motion.p variants={reveal} initial="hidden" whileInView="visible" viewport={viewport} className={cn(t.eyebrow, "mb-5")}>
            Naše hodnoty
          </motion.p>
          <motion.h2
            id="hodnoty-nadpis"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="font-display font-light text-[46px] leading-[1.02] text-[#f0ece6] md:text-[72px]"
          >
            Náš zákazník, <span className="italic">náš pán.</span>
          </motion.h2>
          <motion.p variants={reveal} initial="hidden" whileInView="visible" viewport={viewport} className={cn(t.lead, "mt-7 max-w-md")}>
            Vaše spokojenost je pro nás absolutní priorita. Nejsou to jen slova. Je to závazek, pod který se podepisujeme.
          </motion.p>
          <motion.p variants={reveal} initial="hidden" whileInView="visible" viewport={viewport} className="mt-8 font-body text-[14px] text-text-muted">
            Kryštof, zakladatel <Vizeon />
          </motion.p>
        </div>

        <ul className="border-t border-white/[0.09] lg:col-span-7">
          {PLEDGES.map(({ promise, deed }) => (
            <motion.li
              key={promise}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 border-b border-white/[0.09] py-7 md:grid-cols-[auto_minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-baseline md:gap-x-10"
            >
              <span
                aria-hidden="true"
                className="row-span-2 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center self-start rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/[0.08] md:row-span-1 md:self-auto md:translate-y-[1px]"
              >
                <Check size={15} strokeWidth={2.25} className="text-[#c9a84c]" />
              </span>
              <span className="font-body text-[18px] font-medium text-[#f0ece6]">{promise}</span>
              <span className="font-body text-[15px] leading-[1.6] text-text-secondary">{deed}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
