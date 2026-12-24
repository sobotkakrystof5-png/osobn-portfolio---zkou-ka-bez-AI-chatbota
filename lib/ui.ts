// Opakované class stringy vnitřních stránek. Hodnoty jsou převzaté 1:1 ze
// stávajících oborových stránek (app/web-pro-remeslniky/page.tsx a spol.),
// kde byla trojice popisek/H1/lead ručně opsaná devětkrát.

export const t = {
  // Štítek uvnitř boxu (např. „Stručná odpověď“). Nikdy nad nadpisem sekce,
  // viz .claude/skills/bez-eyebrow.
  label:
    "font-mono font-normal text-[11px] uppercase tracking-[0.14em] text-[#c9a84c]",
  h1: "font-display font-light text-[36px] md:text-[56px] leading-[1.1] text-[#f0ece6]",
  h2Page: "font-display font-light text-[26px] md:text-[36px] text-[#f0ece6]",
  lead: "font-body font-normal text-[17px] md:text-[19px] leading-[1.85] text-text-secondary",
  body: "font-body font-normal text-[16px] md:text-[17px] text-text-secondary leading-[1.85]",
  h3: "font-body font-medium text-[16px] text-[#f0ece6] tracking-[0.01em]",
  articleH2:
    "font-display font-light text-[21px] md:text-[26px] text-[#f0ece6] pt-4",
  link: "text-[#c9a84c] hover:underline",
  backLink:
    "font-body font-normal text-[12px] tracking-[0.08em] uppercase text-text-secondary hover:text-[#f0ece6] transition-colors duration-300",
  container: {
    page: "max-w-4xl mx-auto px-6 md:px-12",
    wide: "max-w-7xl mx-auto px-6 md:px-12",
  },
} as const;
