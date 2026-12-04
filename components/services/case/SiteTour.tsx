"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Prohlídka skutečného webu při posunu stránky. Vlevo kroky, vpravo na
// desktopu přilepená obrazovka s celostránkovým screenshotem, který plynule
// sjede na místo, o kterém krok mluví. Na mobilu má každý krok vlastní výřez.
export type TourStep = {
  tag: string;
  title: string;
  text: string;
  /** Kde v celostránkovém screenshotu krok začíná, v px originálu. */
  offset: number;
};

type Shot = { src: string; width: number; height: number; alt: string };

/** Výřez screenshotu 16:10 od dané výšky. Posun v % vlastní výšky obrázku. */
function Crop({ shot, offset, sizes, className }: { shot: Shot; offset: number; sizes: string; className?: string }) {
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-[#f6f3ec]", className)}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className="absolute inset-x-0 top-0 h-auto w-full motion-safe:transition-transform motion-safe:duration-[1100ms] motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `translateY(-${(offset / shot.height) * 100}%)` }}
      />
    </div>
  );
}

export function SiteTour({ steps, shot, url }: { steps: TourStep[]; shot: Shot; url: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <ol>
        {steps.map((step, i) => (
          <li
            key={step.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className={cn(
              "border-t border-white/[0.08] py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0 lg:first:pt-0",
              "lg:transition-opacity lg:duration-500",
              active === i ? "lg:opacity-100" : "lg:opacity-30"
            )}
          >
            <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#c9a84c]">
              <span className="tabular-nums text-text-secondary">{String(i + 1).padStart(2, "0")}</span>
              {step.tag}
            </p>
            <p className="mt-4 font-display text-[26px] font-light leading-[1.15] text-[#f0ece6] md:text-[34px]">{step.title}</p>
            <p className="mt-4 max-w-md font-body text-[17px] leading-[1.7] text-[#d6cebf]">{step.text}</p>
            <Crop shot={shot} offset={step.offset} sizes="100vw" className="mt-8 lg:hidden" />
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[16vh]">
          <Crop shot={shot} offset={steps[active].offset} sizes="(min-width: 1280px) 680px, 55vw" className="shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]" />
          <div className="mt-5 flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] text-text-secondary">
            <span>{url}</span>
            <span className="flex items-center gap-2" aria-hidden="true">
              {steps.map((step, i) => (
                <span
                  key={step.title}
                  className={cn("h-[2px] transition-all duration-500", i === active ? "w-8 bg-[#c9a84c]" : "w-4 bg-white/20")}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
