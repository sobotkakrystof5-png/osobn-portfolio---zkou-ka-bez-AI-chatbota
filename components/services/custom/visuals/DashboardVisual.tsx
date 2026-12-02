"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, VisualFrame, formatCz, useCountUp, useLoop } from "./shared";

// Dashboard: ukazatele se naplní, graf vyroste a v pondělí odejde report
// e-mailem. Data jsou ukázková a v patičce to stojí.
const BARS = [38, 52, 46, 61, 57, 70, 64, 82];

function Kpi({ label, value, suffix, run, alert }: { label: string; value: number; suffix?: string; run: boolean; alert?: boolean }) {
  const n = useCountUp(value, run);
  return (
    <div className="bg-[#0b0b0b] p-3 sm:p-4">
      <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-text-muted sm:text-[9.5px]">{label}</p>
      <p className={cn("mt-2 font-display text-[19px] font-light leading-none lining-nums sm:text-[24px]", alert ? "text-[#e2a07a]" : "text-[#f0ece6]")}>
        {formatCz(n)}
        {suffix ? <span className="ml-1 text-[12px] text-text-muted">{suffix}</span> : null}
      </p>
    </div>
  );
}

export function DashboardVisual({ label }: { label: string }) {
  const { ref, step, cycle, reduced } = useLoop(4, 1300, 3200, 600);
  const filled = step >= 1;
  const grown = step >= 2;

  return (
    <VisualFrame
      frameRef={ref}
      label={label}
      title="Přehled firmy"
      status="Tento měsíc"
      footer={
        <>
          <span>Ukázková data</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9a84c]">Plní se samo</span>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-px bg-white/[0.06]">
        <Kpi key={`a${cycle}`} label="Tržby" value={486200} suffix="Kč" run={filled} />
        <Kpi key={`b${cycle}`} label="Zakázky" value={23} run={filled} />
        <Kpi key={`c${cycle}`} label="Po splatnosti" value={2} run={filled} alert />
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between">
          <p className="font-body text-[12px] text-text-secondary">Tržby po týdnech</p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#c9a84c]">+ růst</p>
        </div>
        <div className="mt-4 flex h-[100px] items-end gap-2 border-b border-white/10">
          {BARS.map((h, i) => (
            <motion.span
              key={`${cycle}-${i}`}
              className={cn("flex-1 origin-bottom", i === BARS.length - 1 ? "bg-[#c9a84c]" : "bg-[#c9a84c]/35")}
              style={{ height: `${h}%` }}
              initial={false}
              animate={{ scaleY: grown ? 1 : 0.04 }}
              transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : i * 0.06, ease: EASE }}
            />
          ))}
        </div>

        <div className="mt-4 h-[46px]">
        <AnimatePresence>
          {step >= 3 ? (
            <motion.div
              key={`mail-${cycle}`}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="flex items-center gap-3 border border-[#c9a84c]/40 bg-[#111] px-4 py-3"
            >
              <Mail size={15} strokeWidth={1.5} className="shrink-0 text-[#c9a84c]" />
              <span className="font-body text-[12.5px] text-[#f0ece6]">Pondělní report odeslán do e-mailu</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
        </div>
      </div>
    </VisualFrame>
  );
}
