"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/automation/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Společné kousky animovaných ukázek na podstránkách Řešení na míru.
// Ukázky jsou typové (žádný skutečný klient), běží jen ve viewportu
// a pod prefers-reduced-motion stojí na posledním kroku.

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Smyčka kroků 0..steps-1, poslední krok drží `holdMs`. `cycle` roste po každém kole. */
export function useLoop(steps: number, stepMs: number, holdMs = stepMs * 2.2, firstMs = 900) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [state, setState] = useState({ step: 0, cycle: 0 });

  useEffect(() => {
    if (reduced || !inView) return;
    const last = state.step >= steps - 1;
    const delay = last ? holdMs : state.step === 0 ? firstMs : stepMs;
    const id = window.setTimeout(
      () => setState((s) => (s.step >= steps - 1 ? { step: 0, cycle: s.cycle + 1 } : { ...s, step: s.step + 1 })),
      delay
    );
    return () => window.clearTimeout(id);
  }, [state, inView, reduced, steps, stepMs, holdMs, firstMs]);

  return { ref, step: reduced ? steps - 1 : state.step, cycle: state.cycle, reduced };
}

/** Číslo, které při `run` doběhne od nuly k hodnotě. */
export function useCountUp(target: number, run: boolean, ms = 1100) {
  const [value, setValue] = useState(run ? target : 0);
  useEffect(() => {
    if (!run) {
      setValue(0);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, ms]);
  return value;
}

export const formatCz = (n: number) => n.toLocaleString("cs-CZ").replace(/ /g, " ");

/** Okno ukázky: hlavička s názvem a stavem, obsah, volitelná patička. */
export function VisualFrame({
  label,
  title,
  status,
  footer,
  children,
  className,
  frameRef,
}: {
  label: string;
  title: ReactNode;
  status?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  frameRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={frameRef} role="img" aria-label={label} className={cn("relative mx-auto w-full max-w-[480px]", className)}>
      <div aria-hidden="true" className="relative border border-[#c9a84c]/30 bg-[#0b0b0b]">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-3.5">
          <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#c9a84c]/70" />
            </span>
            {title}
          </span>
          {status ? <span className="truncate font-body text-[12px] text-[#f0ece6]">{status}</span> : null}
        </div>
        {children}
        {footer ? (
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] px-5 py-3.5 font-body text-[12px] text-text-muted">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
