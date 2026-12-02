"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BellRing, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, VisualFrame, useLoop } from "./shared";

// Rezervace: týdenní kalendář. Zákazník vybere volný termín, rezervace se
// potvrdí a připomínka je naplánovaná. Každé kolo jiný termín.
const DAYS = ["Po", "Út", "St", "Čt", "Pá"];
const TIMES = ["9:00", "11:00", "13:00", "15:00"];
const BUSY = new Set(["0-0", "0-2", "1-1", "2-0", "2-1", "3-3", "4-0", "4-2", "1-3"]);
const PICKS: [number, number][] = [
  [1, 2],
  [3, 0],
  [2, 3],
];
const STATUS = ["Volné termíny", "Zákazník vybírá", "Rezervace potvrzena", "Připomínka naplánována"];

export function BookingVisual({ label }: { label: string }) {
  const { ref, step, cycle, reduced } = useLoop(4, 1400, 2600);
  const [pd, pt] = PICKS[cycle % PICKS.length];

  return (
    <VisualFrame
      frameRef={ref}
      label={label}
      title="Rezervace"
      status={STATUS[step]}
      footer={
        <>
          <span>Bez jediného telefonátu</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9a84c]">Online 24/7</span>
        </>
      }
    >
      <div className="relative p-4 sm:p-5">
        <div className="grid grid-cols-[38px_repeat(5,minmax(0,1fr))] gap-1.5">
          <span />
          {DAYS.map((d, di) => (
            <span
              key={d}
              className={cn(
                "pb-1 text-center font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors duration-500",
                step >= 1 && di === pd ? "text-[#c9a84c]" : "text-text-muted"
              )}
            >
              {d}
            </span>
          ))}
          {TIMES.map((time, ti) => (
            <div key={time} className="contents">
              <span className="flex items-center font-mono text-[9.5px] text-text-muted">{time}</span>
              {DAYS.map((d, di) => {
                const key = `${di}-${ti}`;
                const busy = BUSY.has(key);
                const isPick = di === pd && ti === pt;
                const picked = isPick && step >= 2;
                const hover = isPick && step === 1;
                return (
                  <span
                    key={key}
                    className={cn(
                      "relative flex h-9 items-center justify-center border text-[10px] transition-colors duration-500",
                      busy && "border-white/[0.04] bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.05)_0_4px,transparent_4px_8px)]",
                      !busy && !picked && !hover && "border-white/[0.08] bg-white/[0.02]",
                      hover && "border-[#c9a84c]/70 bg-[#c9a84c]/[0.08]",
                      picked && "border-[#c9a84c] bg-[#c9a84c]"
                    )}
                  >
                    {picked ? (
                      <motion.span initial={reduced ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.35, ease: EASE }}>
                        <Check size={13} strokeWidth={3} className="text-[#080808]" />
                      </motion.span>
                    ) : null}
                    {hover && !reduced ? (
                      <motion.span
                        className="absolute inset-0 border border-[#c9a84c]"
                        animate={{ opacity: [0.9, 0.2, 0.9] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    ) : null}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-4 min-h-[46px]">
          <AnimatePresence mode="wait" initial={false}>
            {step >= 2 ? (
              <motion.div
                key={`${cycle}-${step}`}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex items-center gap-3 border border-[#c9a84c]/40 bg-[#111] px-4 py-3"
              >
                {step === 2 ? (
                  <Check size={15} strokeWidth={2.5} className="shrink-0 text-[#c9a84c]" />
                ) : (
                  <BellRing size={15} strokeWidth={1.5} className="shrink-0 text-[#c9a84c]" />
                )}
                <span className="font-body text-[12.5px] text-[#f0ece6]">
                  {step === 2
                    ? `Střih a barva · ${["pondělí", "úterý", "středa", "čtvrtek", "pátek"][pd]} ${TIMES[pt]}`
                    : "SMS připomínka odejde den předem"}
                </span>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-[46px] items-center font-body text-[12.5px] text-text-muted"
              >
                Šrafované termíny jsou obsazené.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </VisualFrame>
  );
}
