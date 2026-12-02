"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ClipboardList, SearchCheck } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/automation/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Hero stránky Řešení na míru: zápis z analýzy firmy. Postupně se u každého
// nálezu objeví řešení, které ho odstraní. Nálezy jsou typové, žádný
// skutečný klient ani vymyšlená čísla.
const FINDINGS = [
  { problem: "Zakázky ve třech tabulkách", solution: "CRM na míru" },
  { problem: "Faktury se přepisují ručně", solution: "Napojení na fakturaci" },
  { problem: "Termíny se řeší po telefonu", solution: "Online rezervace" },
  { problem: "Report pro vedení trvá den", solution: "Dashboard, který se plní sám" },
];

const STEP_MS = 1300;
const HOLD_MS = 3200;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CustomHeroVisual({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  // Kolik nálezů už má řešení (0 až FINDINGS.length).
  const [solved, setSolved] = useState(0);

  useEffect(() => {
    if (reduced) {
      setSolved(FINDINGS.length);
      return;
    }
    const finished = solved >= FINDINGS.length;
    const timer = window.setTimeout(
      () => setSolved((value) => (finished ? 0 : value + 1)),
      finished ? HOLD_MS : solved === 0 ? 1200 : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [solved, reduced]);

  const finished = solved >= FINDINGS.length;

  return (
    <div
      role="img"
      aria-label="Ukázka zápisu z analýzy firmy: ke každému nálezu, kde firma ztrácí čas, patří konkrétní řešení na míru"
      className={cn("relative mx-auto w-full max-w-[460px]", className)}
    >
      <span aria-hidden="true" className="absolute inset-x-6 inset-y-10 rounded-full bg-[#c9a84c]/[0.12] blur-3xl" />

      <div aria-hidden="true" className="relative border border-[#c9a84c]/30 bg-[#0b0b0b]">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
          <span className="flex items-center gap-2.5 font-body text-[12px] uppercase tracking-[0.14em] text-text-muted">
            <ClipboardList size={15} strokeWidth={1.5} className="text-[#c9a84c]" />
            Analýza firmy
          </span>
          <span className="font-body text-[13px] text-[#f0ece6]">Nálezy a návrh</span>
        </div>

        <ul className="divide-y divide-white/[0.05]">
          {FINDINGS.map((finding, index) => {
            const isSolved = index < solved;
            return (
              <li key={finding.problem} className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full transition-colors duration-500",
                      isSolved ? "bg-[#c9a84c]" : "bg-white/25"
                    )}
                  />
                  <span
                    className={cn(
                      "font-body text-[14px] transition-colors duration-500",
                      isSolved ? "text-text-muted line-through decoration-white/20" : "text-[#f0ece6]"
                    )}
                  >
                    {finding.problem}
                  </span>
                </div>
                <motion.div
                  initial={false}
                  animate={{ opacity: isSolved ? 1 : 0, x: isSolved ? 0 : -10, height: isSolved ? "auto" : 0 }}
                  transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-2.5 flex items-center gap-2.5 pl-5">
                    <ArrowRight size={14} strokeWidth={1.5} className="shrink-0 text-[#c9a84c]" />
                    <span className="flex items-center gap-2 border border-[#c9a84c]/35 bg-[#c9a84c]/[0.08] px-3 py-1.5 font-body text-[13px] text-[#f0ece6]">
                      <Check size={13} strokeWidth={2.5} className="text-[#c9a84c]" />
                      {finding.solution}
                    </span>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4">
          <span className="flex items-center gap-2 font-body text-[13px] text-text-muted">
            <SearchCheck size={15} strokeWidth={1.5} />
            Řešení přesně pro vaši firmu
          </span>
          <motion.span
            initial={false}
            animate={{ opacity: finished ? 1 : 0.35 }}
            className="font-body text-[12px] font-medium uppercase tracking-[0.12em] text-[#c9a84c]"
          >
            {finished ? "Návrh hotový" : "Analyzujeme"}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
