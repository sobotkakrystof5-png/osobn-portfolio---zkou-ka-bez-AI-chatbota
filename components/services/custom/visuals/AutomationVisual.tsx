"use client";

import { motion } from "framer-motion";
import { Check, FileText, Mail, ShoppingBag, Table2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, VisualFrame, useLoop } from "./shared";

// Automatizace: po nové objednávce se kroky odškrtnou samy jeden po druhém.
// Ikony jsou funkční (říkají, co se v kroku děje), ne ozdoba.
const NODES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShoppingBag, title: "Nová objednávka", text: "Přišla z e-shopu" },
  { icon: FileText, title: "Faktura vystavena", text: "Údaje z objednávky" },
  { icon: Mail, title: "E-mail zákazníkovi", text: "Faktura v příloze" },
  { icon: Table2, title: "Zapsáno do tabulky", text: "Pro účetní i přehled" },
];

export function AutomationVisual({ label }: { label: string }) {
  // Kroky 0..4: kolik uzlů je hotových.
  const { ref, step, cycle, reduced } = useLoop(NODES.length + 1, 1000, 2600, 700);

  return (
    <VisualFrame
      frameRef={ref}
      label={label}
      title="Automatizace"
      status={`Objednávka č. ${1042 + cycle}`}
      footer={
        <>
          <span>Nikdo na nic neklikl</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9a84c]">
            {step >= NODES.length ? "Hotovo samo" : "Běží na pozadí"}
          </span>
        </>
      }
    >
      <ol className="relative p-5">
        {/* Spojnice a její naplnění */}
        <span className="absolute bottom-[46px] left-[39px] top-[46px] w-px bg-white/10" />
        <motion.span
          className="absolute left-[39px] top-[46px] w-px origin-top bg-[#c9a84c]"
          style={{ height: "calc(100% - 92px)" }}
          initial={false}
          animate={{ scaleY: Math.max(0, (step - 1) / (NODES.length - 1)) }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
        />
        {NODES.map(({ icon: Icon, title, text }, i) => {
          const done = i < step;
          const working = i === step;
          return (
            <li key={title} className="relative flex items-center gap-4 py-2.5">
              <span
                className={cn(
                  "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-500",
                  done ? "border-[#c9a84c] bg-[#c9a84c]" : working ? "border-[#c9a84c]/60 bg-[#0b0b0b]" : "border-white/15 bg-[#0b0b0b]"
                )}
              >
                {done ? (
                  <Check size={15} strokeWidth={3} className="text-[#080808]" />
                ) : (
                  <Icon size={15} strokeWidth={1.5} className={working ? "text-[#c9a84c]" : "text-text-muted"} />
                )}
                {working && !reduced ? (
                  <motion.span
                    className="absolute inset-[-5px] border border-[#c9a84c]/50"
                    animate={{ opacity: [0.8, 0], scale: [1, 1.25] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                ) : null}
              </span>
              <div className={cn("flex-1 border px-4 py-2.5 transition-colors duration-500", done ? "border-[#c9a84c]/25 bg-[#c9a84c]/[0.05]" : "border-white/[0.06]")}>
                <p className={cn("font-body text-[13px] transition-colors duration-500", done || working ? "text-[#f0ece6]" : "text-text-muted")}>{title}</p>
                <p className="font-body text-[11px] text-text-muted">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </VisualFrame>
  );
}
