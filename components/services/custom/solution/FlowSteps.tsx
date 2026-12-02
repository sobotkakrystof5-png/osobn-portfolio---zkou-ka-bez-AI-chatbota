"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/automation/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// „Jak to funguje“: kroky se po najetí rozsvěcují jeden po druhém, v aktivním
// běží proužek průběhu. Po posledním kroku zůstane vše hotové a za chvíli
// to proběhne znovu. Text je v SSR celý, animace jen zvýrazňuje.
const STEP_MS = 1700;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FlowSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (reduced || !inView) return;
    const done = active >= steps.length;
    const id = window.setTimeout(() => setActive((a) => (a >= steps.length ? 0 : a + 1)), done ? 4200 : active < 0 ? 300 : STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, inView, reduced, steps.length]);

  const current = reduced ? steps.length : active;

  return (
    <ol ref={ref} className="grid gap-px bg-white/[0.06] md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => {
        const done = i < current;
        const running = i === current;
        return (
          <li key={step.title} className="relative flex flex-col bg-[#080808] p-7 md:p-8">
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center border font-mono text-[12px] transition-colors duration-500",
                  done ? "border-[#c9a84c] bg-[#c9a84c] text-[#080808]" : running ? "border-[#c9a84c] text-[#c9a84c]" : "border-white/15 text-text-muted"
                )}
              >
                {done ? <Check size={16} strokeWidth={3} /> : String(i + 1).padStart(2, "0")}
              </span>
              {i < steps.length - 1 ? (
                <span aria-hidden="true" className={cn("hidden font-body text-[18px] transition-colors duration-500 lg:block", done ? "text-[#c9a84c]" : "text-white/15")}>
                  →
                </span>
              ) : null}
            </div>
            <p className="mt-6 font-display text-[22px] font-light leading-tight text-[#f0ece6]">{step.title}</p>
            <p className="mt-3 font-body text-[15px] leading-relaxed text-text-secondary">{step.text}</p>

            <span aria-hidden="true" className="mt-auto block pt-6">
              <span className="block h-px w-full bg-white/[0.08]">
                <motion.span
                  className="block h-px bg-[#c9a84c]"
                  initial={false}
                  animate={{ width: done ? "100%" : running ? "100%" : "0%" }}
                  transition={{ duration: running && !reduced ? STEP_MS / 1000 : reduced ? 0 : 0.3, ease: running ? "linear" : EASE }}
                />
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
