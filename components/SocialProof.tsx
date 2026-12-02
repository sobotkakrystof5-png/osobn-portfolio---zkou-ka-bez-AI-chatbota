"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

// Pruh důvěry hned pod hero. Záměrně tichý: tři konkrétní
// položky (klienti, garance úprav, rychlost odpovědi), bez ikon a bez počítání
// od nuly. Sedí v samostatném pásu s vlasovou linkou nahoře i dole.
const ITEMS = [
  { value: "10+", title: "Spokojených klientů", sub: "Od řemeslníků po malé firmy" },
  { value: "Garance úprav", title: "Dokud nejste spokojeni", sub: "Dolaďujeme, dokud web sedí přesně podle vás" },
  { value: "do 1 h", title: "Odpovídáme na poptávku", sub: "A navrhneme dva termíny hovoru" },
];

export default function SocialProof() {
  const listRef = useReveal<HTMLUListElement>();
  return (
    <section aria-label="Proč spolupracovat s námi" className="py-8 md:py-10 bg-[#0b0b0b] border-y border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <ul
          ref={listRef}
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(201,168,76,0.15)]"
        >
          {ITEMS.map(({ value, title, sub }, index) => (
            <li key={value} style={{ "--reveal-i": index } as CSSProperties} className="reveal-item flex flex-col items-center text-center px-6 lg:px-10 py-6 sm:py-1">
              <p className="font-body font-medium text-[clamp(24px,1.6vw+14px,32px)] leading-none tracking-[-0.025em] text-[#c9a84c] mb-3">
                {value}
              </p>
              <p className="font-body font-medium text-[15px] text-[#f0ece6] mb-1">{title}</p>
              <p className="font-body font-normal text-[13px] text-text-secondary leading-[1.6]">{sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
