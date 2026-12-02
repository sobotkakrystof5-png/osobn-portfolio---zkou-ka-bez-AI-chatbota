"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, VisualFrame, useLoop } from "./shared";

// Propojení systémů: objednávka vlevo doputuje přes střed do všech programů
// vpravo. Souřadnice v procentech plochy, čáry v SVG bez zkreslení tahu.
type Node = { id: string; label: string; x: number; y: number };
const SOURCES: Node[] = [
  { id: "eshop", label: "E-shop", x: 14, y: 32 },
  { id: "crm", label: "CRM", x: 14, y: 68 },
];
const HUB = { x: 48, y: 50 };
const TARGETS: Node[] = [
  { id: "faktury", label: "Fakturace", x: 82, y: 14 },
  { id: "sklad", label: "Sklad", x: 82, y: 38 },
  { id: "email", label: "E-mail", x: 82, y: 62 },
  { id: "tabulky", label: "Tabulky", x: 82, y: 86 },
];
const STATUS = ["Nová objednávka", "Faktura vystavena", "Sklad odepsán", "Potvrzení odesláno", "Zapsáno do tabulky"];

function Packet({ from, to, reduced }: { from: { x: number; y: number }; to: { x: number; y: number }; reduced: boolean }) {
  if (reduced) return null;
  return (
    <motion.span
      className="absolute z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9a84c]"
      initial={{ left: `${from.x}%`, top: `${from.y}%`, opacity: 0 }}
      animate={{ left: [`${from.x}%`, `${to.x}%`], top: [`${from.y}%`, `${to.y}%`], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 0.85, ease: EASE, opacity: { times: [0, 0.15, 0.85, 1], duration: 0.85 } }}
    />
  );
}

export function IntegrationVisual({ label }: { label: string }) {
  // Krok 0: zdroj → střed, kroky 1..4: střed → cíle.
  const { ref, step, cycle, reduced } = useLoop(TARGETS.length + 1, 1050, 2400, 700);
  const source = SOURCES[cycle % SOURCES.length];
  const status = step === 0 && source.id === "crm" ? "Zakázka v CRM hotová" : STATUS[step];

  return (
    <VisualFrame
      frameRef={ref}
      label={label}
      title="Propojení"
      status={
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={`${cycle}-${step}`} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-block">
            {status}
          </motion.span>
        </AnimatePresence>
      }
      footer={
        <>
          <span>Nic se nepřepisuje ručně</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9a84c]">Data všude stejná</span>
        </>
      }
    >
      <div className="relative m-4 aspect-[4/3.1] sm:m-5">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[...SOURCES, ...TARGETS].map((n, i) => {
            const isTarget = i >= SOURCES.length;
            const active = isTarget ? TARGETS.indexOf(n) < step : n.id === source.id;
            return (
              <line
                key={n.id}
                x1={n.x}
                y1={n.y}
                x2={HUB.x}
                y2={HUB.y}
                vectorEffect="non-scaling-stroke"
                strokeWidth={1}
                strokeDasharray={active ? undefined : "3 4"}
                className={cn("transition-[stroke] duration-500", active ? "stroke-[#c9a84c]/70" : "stroke-white/15")}
              />
            );
          })}
        </svg>

        {/* Střed */}
        <div
          className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border border-[#c9a84c]/60 bg-[#111] px-3 py-2.5 text-center"
          style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
        >
          <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#c9a84c]">Propojení</span>
          <span className="mt-0.5 font-body text-[11.5px] text-[#f0ece6]">na míru</span>
        </div>

        {SOURCES.map((n) => (
          <span
            key={n.id}
            className={cn(
              "absolute z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border px-2.5 py-1.5 font-body text-[11.5px] transition-colors duration-500",
              n.id === source.id ? "border-[#c9a84c]/60 bg-[#111] text-[#f0ece6]" : "border-white/10 bg-[#0b0b0b] text-text-muted"
            )}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            {n.label}
          </span>
        ))}

        {TARGETS.map((n, i) => {
          const done = i < step;
          return (
            <span
              key={n.id}
              className={cn(
                "absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap gap-1.5 border px-2.5 py-1.5 font-body text-[11.5px] transition-colors duration-500",
                done ? "border-[#c9a84c] bg-[#c9a84c] text-[#080808]" : "border-white/10 bg-[#0b0b0b] text-text-secondary"
              )}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {done ? <Check size={11} strokeWidth={3} /> : null}
              {n.label}
            </span>
          );
        })}

        <Packet
          key={`${cycle}-${step}`}
          from={step === 0 ? source : HUB}
          to={step === 0 ? HUB : TARGETS[step - 1]}
          reduced={reduced}
        />
      </div>
    </VisualFrame>
  );
}
