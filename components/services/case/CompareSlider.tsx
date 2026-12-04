"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Posuvné srovnání dvou obrazovek stejné velikosti. Levá vrstva je nahoře
// a ořezaná clip-pathem podle pozice jezdce. Táhne se ukazatelem kdekoli
// v ploše (svislý posun stránky na dotyku zůstává, touch-action: pan-y),
// klávesnicí přes skrytý range input. Po prvním najetí do obrazovky se
// jezdec jednou sám projede, ať je jasné, že se s ním dá hýbat.
export function CompareSlider({
  left,
  right,
  rightOverlay,
  leftLabel,
  rightLabel,
  className,
}: {
  left: ReactNode;
  right: ReactNode;
  /** Vrstva nad pravou stranou (pod levou), např. značky v obrázku. */
  rightOverlay?: ReactNode;
  leftLabel: ReactNode;
  rightLabel: ReactNode;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const dragging = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const stops = [50, 80, 20, 50];
        const leg = 900;
        const start = performance.now() + 400;
        const tick = (now: number) => {
          if (touched.current) return;
          const t = Math.max(0, now - start);
          const i = Math.min(stops.length - 2, Math.floor(t / leg));
          const p = Math.min(1, (t - i * leg) / leg);
          const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          setPos(stops[i] + (stops[i + 1] - stops[i]) * ease);
          if (t < leg * (stops.length - 1)) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const moveTo = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className={cn("group relative cursor-ew-resize select-none overflow-hidden [touch-action:pan-y]", className)}
      onPointerDown={(e) => {
        touched.current = true;
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <div className="absolute inset-0">{right}</div>
      {rightOverlay && <div className="absolute inset-0">{rightOverlay}</div>}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {left}
      </div>

      <span
        className="pointer-events-none absolute bottom-3 left-3 transition-opacity duration-300 md:bottom-5 md:left-5"
        style={{ opacity: pos < 18 ? 0 : 1 }}
      >
        {leftLabel}
      </span>
      <span
        className="pointer-events-none absolute bottom-3 right-3 transition-opacity duration-300 md:bottom-5 md:right-5"
        style={{ opacity: pos > 82 ? 0 : 1 }}
      >
        {rightLabel}
      </span>

      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[#f0ece6]" />
        <span className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f0ece6] text-[#080808] shadow-[0_8px_24px_rgba(0,0,0,0.5)] ring-[#c9a84c] group-has-[:focus-visible]:ring-2 md:h-14 md:w-14">
          <ChevronsLeftRight size={22} strokeWidth={2} />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => {
          touched.current = true;
          setPos(Number(e.target.value));
        }}
        aria-label="Porovnání webu z AI a našeho webu: posuňte doleva nebo doprava"
        className="sr-only"
      />
    </div>
  );
}
