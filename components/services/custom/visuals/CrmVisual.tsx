"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, VisualFrame, useLoop } from "./shared";

// CRM: tabule zakázek. Nová zakázka se sama posouvá z poptávky až do stavu
// hotovo, ostatní karty stojí. Názvy zakázek jsou typové.
const COLUMNS = ["Poptávka", "Nabídka", "Realizace", "Hotovo"];
const STATIC: string[][] = [["Servis kotle"], ["Nová fasáda", "Okapy"], ["Montáž oken"], ["Oprava střechy"]];
const MOVING = ["Rekonstrukce koupelny", "Klimatizace do kanceláře", "Kuchyň na míru"];
const STATUS = ["Nová poptávka z webu", "Nabídka odeslána", "Technik má termín", "Hotovo, faktura vystavena"];

export function CrmVisual({ label }: { label: string }) {
  const { ref, step, cycle, reduced } = useLoop(4, 1500, 2600);
  const moving = MOVING[cycle % MOVING.length];

  return (
    <VisualFrame
      frameRef={ref}
      label={label}
      title="Zakázky"
      status={
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`${cycle}-${step}`}
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="inline-block"
          >
            {STATUS[step]}
          </motion.span>
        </AnimatePresence>
      }
      footer={
        <>
          <span>Kdo na čem dělá: vidíte hned</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9a84c]">Živě</span>
        </>
      }
    >
      <LayoutGroup>
        <div className="grid grid-cols-4 gap-2 p-3 sm:gap-2.5 sm:p-4">
          {COLUMNS.map((column, ci) => {
            const count = STATIC[ci].length + (ci === step ? 1 : 0);
            return (
              <div key={column} className="min-h-[200px] bg-white/[0.02] p-1.5 sm:p-2">
                <p className="mb-2 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.1em] text-text-muted sm:text-[9.5px]">
                  <span className="truncate">{column}</span>
                  <span className={cn("transition-colors duration-500", ci === step && "text-[#c9a84c]")}>{count}</span>
                </p>
                <div className="flex flex-col gap-1.5">
                  {ci === step ? (
                    <motion.div
                      layoutId={`crm-moving-${cycle}`}
                      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                      className="border border-[#c9a84c]/60 bg-[#c9a84c]/[0.1] px-1.5 py-2 sm:px-2"
                    >
                      <p className="font-body text-[10px] leading-tight text-[#f0ece6] sm:text-[11px]">{moving}</p>
                      <div className="mt-1.5 flex items-center gap-1">
                        {step === 3 ? (
                          <Check size={10} strokeWidth={3} className="text-[#c9a84c]" />
                        ) : (
                          <span className="h-1 w-1 rounded-full bg-[#c9a84c]" />
                        )}
                        <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-[#c9a84c]">Nová</span>
                      </div>
                    </motion.div>
                  ) : null}
                  {STATIC[ci].map((card) => (
                    <motion.div layout key={card} className="border border-white/[0.07] bg-[#0f0f0f] px-1.5 py-2 sm:px-2">
                      <p className="font-body text-[10px] leading-tight text-text-secondary sm:text-[11px]">{card}</p>
                      <span className="mt-1.5 block h-1 w-6 bg-white/10" />
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </LayoutGroup>
    </VisualFrame>
  );
}
