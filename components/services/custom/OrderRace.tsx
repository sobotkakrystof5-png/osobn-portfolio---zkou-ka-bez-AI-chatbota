"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, Clock, RotateCcw } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/automation/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Stejná zakázka pustí dvakrát vedle sebe, se stejným startem. Vpravo
// (s řešením na míru) projede sama, vlevo (dnes) se na každé zastávce
// zasekne a vyskočí lístečky s tím, co musíte udělat ručně. Počítadlo ručních
// kroků je jen součet lístečků v ukázce, žádné vymyšlené hodiny ani procenta.
// Text je v SSR celý, animace ho jen odkrývá.
type RaceRow = { moment: string; chaos: [string, string]; auto: string };

const ROWS: RaceRow[] = [
  {
    moment: "Přijde poptávka",
    chaos: ["Zapadla v e-mailu", "Kdo si ji vezme?"],
    auto: "Založí se v CRM a má svého člověka.",
  },
  {
    moment: "Kdo na čem dělá",
    chaos: ["Volat technikovi", "Probrat na poradě"],
    auto: "Vidíte to v systému, i z mobilu.",
  },
  {
    moment: "Termín u zákazníka",
    chaos: ["Tři telefonáty", "Lísteček na stole"],
    auto: "Zákazník si vybere sám, připomínka odejde.",
  },
  {
    moment: "Hotová zakázka",
    chaos: ["Přepsat do fakturace", "Překlep v částce"],
    auto: "Faktura vznikne z údajů v systému.",
  },
  {
    moment: "Konec měsíce",
    chaos: ["Pět tabulek", "Večer nad čísly"],
    auto: "Přehled je hotový v dashboardu.",
  },
];

const START = 500;
const AUTO_STEP = 650;
const MANUAL_STEP = 1700;
const CHIP_AT = [380, 920];
// Ruční proužek se na zastávce zasekává: kus popojede, stojí, zase kus.
const MANUAL_KEYS: [number, number][] = [
  [0, 0],
  [300, 0.3],
  [920, 0.3],
  [1120, 0.62],
  [1450, 0.62],
  [MANUAL_STEP, 1],
];
const TILTS = ["-2deg", "1.5deg"];

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

function manualProgress(local: number) {
  if (local <= 0) return 0;
  if (local >= MANUAL_STEP) return 1;
  for (let k = 1; k < MANUAL_KEYS.length; k++) {
    const [t1, v1] = MANUAL_KEYS[k];
    if (local <= t1) {
      const [t0, v0] = MANUAL_KEYS[k - 1];
      return v0 + ((local - t0) / (t1 - t0)) * (v1 - v0);
    }
  }
  return 1;
}

function LaneBar({ progress, gold }: { progress: number; gold: boolean }) {
  return (
    <span aria-hidden="true" className="absolute -top-px left-0 h-[calc(100%+1px)] w-[2px] bg-white/[0.06]">
      <span
        className={cn("block w-full", gold ? "bg-[#c9a84c]" : "bg-white/40")}
        style={{ height: `${progress * 100}%` }}
      />
    </span>
  );
}

export function OrderRace({ rows = ROWS }: { rows?: RaceRow[] } = {}) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, margin: "-25% 0px" });
  const end = START + rows.length * MANUAL_STEP + 300;
  const [time, setTime] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min(now - began, end);
      setTime(elapsed);
      if (elapsed < end) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, run, end]);

  const t = reduced ? end : time;
  const autoDone = t >= START + rows.length * AUTO_STEP;
  const manualDone = t >= START + rows.length * MANUAL_STEP;
  const finished = t >= end;
  const manualIndex = Math.min(Math.max(Math.floor((t - START) / MANUAL_STEP), 0), rows.length - 1);
  const handSteps = rows.reduce(
    (sum, _row, i) => sum + CHIP_AT.filter((at) => t - START - i * MANUAL_STEP >= at).length,
    0
  );

  const replay = () => {
    setTime(0);
    setRun((r) => r + 1);
  };

  const cols = "grid grid-cols-2 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.15fr)_minmax(0,1.15fr)]";

  return (
    <div
      ref={rootRef}
      className={cn(
        "border bg-[#0b0b0b] transition-colors duration-700",
        autoDone ? "border-[#c9a84c]/35" : "border-white/[0.08]"
      )}
    >
      {/* Hlavička: dvě dráhy a počítadlo ručních kroků. */}
      <div className={cn(cols, "border-b border-white/[0.06]")}>
        <div className="hidden px-5 py-4 sm:block md:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Zakázka</p>
        </div>
        <div className="flex items-end justify-between gap-3 px-5 py-4 md:px-8">
          <p className="font-body text-[15px] font-medium text-text-secondary">Dnes</p>
          <p className="text-right font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
            Ručně{" "}
            <span className="inline-block min-w-[2ch] text-[20px] tabular-nums text-[#f0ece6]">{handSteps}×</span>
          </p>
        </div>
        <div className="flex items-end justify-between gap-3 px-5 py-4 md:px-8">
          <p className="font-body text-[15px] font-medium text-[#f0ece6]">S řešením na míru</p>
          <p className="text-right font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
            Ručně <span className="inline-block min-w-[2ch] text-[20px] tabular-nums text-[#c9a84c]">0×</span>
          </p>
        </div>
      </div>

      <ol className={cols}>
        {rows.map((row, i) => {
          const manualLocal = t - START - i * MANUAL_STEP;
          const manual = manualProgress(manualLocal);
          const auto = clamp((t - START - i * AUTO_STEP) / AUTO_STEP);
          const manualActive = manual > 0 && manual < 1;
          const autoActive = auto > 0 && auto < 1;

          return (
            <li key={row.moment} className="contents">
              <span className="col-span-2 border-t border-white/[0.05] px-5 pt-5 font-body text-[14px] text-text-secondary sm:col-span-1 sm:py-5 sm:text-[15px] md:px-8">
                {row.moment}
              </span>

              {/* Dnes: zastávka se zasekne a vyskočí, co musíte udělat sami. */}
              <div className="relative border-white/[0.05] py-4 pl-5 pr-3 sm:border-t sm:py-5 md:pl-8 md:pr-5">
                <LaneBar progress={manual} gold={false} />
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                      manual >= 1 ? "border-white/30 bg-white/10" : manualActive ? "border-white/40" : "border-white/10"
                    )}
                  >
                    {manual >= 1 ? (
                      <Check size={12} strokeWidth={3} className="text-text-secondary" />
                    ) : (
                      <motion.span
                        className="flex"
                        animate={manualActive && !reduced ? { rotate: 360 } : { rotate: 0 }}
                        transition={manualActive ? { duration: 1.2, repeat: Infinity, ease: "linear" } : { duration: 0 }}
                      >
                        <Clock size={12} strokeWidth={2} className={manualActive ? "text-[#f0ece6]" : "text-text-muted"} />
                      </motion.span>
                    )}
                  </span>
                  <span className="flex flex-wrap gap-1.5">
                    {row.chaos.map((chip, k) => {
                      const shown = manualLocal >= CHIP_AT[k];
                      return (
                        <motion.span
                          key={chip}
                          initial={false}
                          animate={
                            shown
                              ? { opacity: manual >= 1 ? 0.55 : 1, scale: 1, rotate: TILTS[k], y: 0 }
                              : { opacity: 0, scale: 0.6, rotate: "0deg", y: 6 }
                          }
                          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 18 }}
                          className="border border-white/15 bg-white/[0.05] px-2 py-1 font-mono text-[11px] leading-tight text-[#f0ece6] sm:text-[12px]"
                        >
                          {chip}
                        </motion.span>
                      );
                    })}
                  </span>
                </div>
              </div>

              {/* S řešením: projede sama a odškrtne se. */}
              <div className="relative border-white/[0.05] py-4 pl-5 pr-3 sm:border-t sm:py-5 md:pl-8 md:pr-5">
                <LaneBar progress={auto} gold />
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                      auto >= 1
                        ? "border-[#c9a84c] bg-[#c9a84c]"
                        : autoActive
                          ? "border-[#c9a84c]"
                          : "border-white/10"
                    )}
                  >
                    {auto >= 1 ? <Check size={13} strokeWidth={3} className="text-[#080808]" /> : null}
                  </span>
                  <span
                    className={cn(
                      "font-body text-[13px] leading-snug transition-opacity duration-300 sm:text-[15px]",
                      auto >= 1 ? "text-[#f0ece6] opacity-100" : "text-text-secondary opacity-40"
                    )}
                  >
                    {row.auto}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Stav závodu: chvíle, kdy vpravo je hotovo a vlevo se pořád čeká. */}
      <div className={cn(cols, "border-t border-white/[0.06]")}>
        <div className="hidden items-center px-5 py-4 sm:flex md:px-8">
          <AnimatePresence initial={false}>
            {finished && !reduced ? (
              <motion.button
                type="button"
                onClick={replay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 font-body text-[12px] uppercase tracking-[0.12em] text-text-muted transition-colors duration-300 hover:text-[#f0ece6] focus-visible:text-[#f0ece6] focus-visible:outline-none"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Pustit znovu
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
        <div className="px-5 py-4 md:px-8" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={manualDone ? "done" : t > START ? `run-${manualIndex}` : "idle"}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="font-body text-[13px] leading-snug text-text-secondary sm:text-[14px]"
            >
              {manualDone ? (
                <>Taky hotovo. Ale {handSteps}× přes vaše ruce.</>
              ) : t > START ? (
                <>
                  Pořád u kroku: <span className="text-[#f0ece6]">{rows[manualIndex].moment}</span>
                </>
              ) : (
                "Start."
              )}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="px-5 py-4 md:px-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={autoDone ? "done" : "run"}
              initial={reduced ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 22 }}
              className={cn(
                "origin-left font-body text-[13px] leading-snug sm:text-[14px]",
                autoDone ? "font-medium text-[#c9a84c]" : "text-text-secondary"
              )}
            >
              {autoDone ? "Hotovo. Zakázka proběhla sama." : t > START ? "Jede…" : "Start."}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {finished && !reduced ? (
        <div className="border-t border-white/[0.06] px-5 py-3 sm:hidden">
          <button
            type="button"
            onClick={replay}
            className="flex items-center gap-2 font-body text-[12px] uppercase tracking-[0.12em] text-text-muted focus-visible:outline-none"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Pustit znovu
          </button>
        </div>
      ) : null}
    </div>
  );
}
