"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, VisualFrame, useLoop } from "./shared";

// Klientský portál: zákazník sám vidí, kde je jeho zakázka, a stáhne si
// dokumenty. Stav se posouvá krok po kroku, dokumenty přibývají.
const STAGES = ["Objednáno", "Výroba", "Doprava", "Montáž"];
const DOCS = [
  { name: "Smlouva o dílo.pdf", from: 0 },
  { name: "Výkres kuchyně.pdf", from: 1 },
  { name: "Dodací list.pdf", from: 2 },
  { name: "Předávací protokol.pdf", from: 3 },
];
const MESSAGES = [
  "Objednávka přijata, děkujeme.",
  "Linka je ve výrobě.",
  "Doručíme ve čtvrtek dopoledne.",
  "Hotovo. Protokol najdete v dokumentech.",
];

export function AppVisual({ label }: { label: string }) {
  const { ref, step, cycle, reduced } = useLoop(4, 1600, 2800);

  return (
    <VisualFrame
      frameRef={ref}
      label={label}
      title="Klientský portál"
      status="Zakázka č. 128"
      footer={
        <>
          <span>Zákazník nemusí volat</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9a84c]">Stav: {STAGES[step]}</span>
        </>
      }
    >
      <div className="p-5">
        <p className="font-body text-[12px] text-text-muted">Vaše zakázka</p>
        <p className="mt-1 font-display text-[22px] font-light leading-tight text-[#f0ece6]">Kuchyňská linka na míru</p>

        {/* Průběh */}
        <div className="relative mt-6">
          <div className="absolute left-[12.5%] right-[12.5%] top-[11px] h-px bg-white/10">
            <motion.div
              className="h-full bg-[#c9a84c]"
              initial={false}
              animate={{ width: `${(step / (STAGES.length - 1)) * 100}%` }}
              transition={{ duration: reduced ? 0 : 0.8, ease: EASE }}
            />
          </div>
          <ol className="relative grid grid-cols-4">
            {STAGES.map((stage, i) => {
              const done = i <= step;
              return (
                <li key={stage} className="flex flex-col items-center gap-2">
                  <span
                    className={cn(
                      "flex h-[23px] w-[23px] items-center justify-center rounded-full border transition-colors duration-500",
                      done ? "border-[#c9a84c] bg-[#c9a84c]" : "border-white/20 bg-[#0b0b0b]"
                    )}
                  >
                    {done ? <Check size={12} strokeWidth={3} className="text-[#080808]" /> : null}
                  </span>
                  <span className={cn("font-body text-[11px] transition-colors duration-500", done ? "text-[#f0ece6]" : "text-text-muted")}>
                    {stage}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Zpráva od firmy */}
        <div className="mt-6 min-h-[44px] border-l-2 border-[#c9a84c] bg-white/[0.03] px-4 py-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`${cycle}-${step}`}
              initial={reduced ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="font-body text-[13px] text-[#f0ece6]"
            >
              {MESSAGES[step]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Dokumenty */}
        <p className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.12em] text-text-muted">Dokumenty</p>
        <ul className="mt-2 grid grid-cols-2 gap-2">
          {DOCS.map((doc) => {
            const shown = doc.from <= step;
            return (
              <motion.li
                key={doc.name}
                initial={false}
                animate={{ opacity: shown ? 1 : 0.18 }}
                transition={{ duration: reduced ? 0 : 0.4 }}
                className="flex items-center gap-2 border border-white/[0.07] px-2.5 py-2"
              >
                <FileText size={13} strokeWidth={1.5} className={shown ? "text-[#c9a84c]" : "text-text-muted"} />
                <span className="truncate font-body text-[11px] text-text-secondary">{doc.name}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </VisualFrame>
  );
}
