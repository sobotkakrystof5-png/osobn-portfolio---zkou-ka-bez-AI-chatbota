import { Check } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Garance u každého webu jako výrazný pás přes celou šířku stránky: vlastní
// pozadí se zlatou září, pečeť s fajfkou, velký nadpis a CTA. Stojí hned
// pod variantami a cenou, kde se klient rozhoduje, ať ji nepřehlédne.
// Jen sliby, které web už dává jinde (ceník, FAQ, pruh důvěry na homepage),
// ať se nerozcházejí.
const GUARANTEES = [
  { title: "Cena předem", text: "Znáte ji před začátkem a bez vašeho souhlasu se nezmění." },
  { title: "Termín předem", text: "Víte přesně, kdy bude web hotový." },
  { title: "Ladíme do schválení", text: "Web spustíme, až když je podle vás." },
  { title: "Odpověď do 24 hodin", text: "Na každý dotaz, i po spuštění webu." },
  { title: "Web je váš", text: "Doména, hosting i přístupy patří vám." },
  { title: "Bez prostředníků", text: "Mluvíte přímo s tím, kdo web staví." },
];

// Pečeť: v kruhu stojí motto (záměrně bez otáčení), uprostřed velká fajfka.
// Na stránce je jen jednou, id cesty může být pevné.
function GuaranteeSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <defs>
        <path id="garance-pecet-kruh" d="M100,100 m-79,0 a79,79 0 1,1 158,0 a79,79 0 1,1 -158,0" />
      </defs>
      <circle cx="100" cy="100" r="97" stroke="#c9a84c" strokeOpacity="0.35" />
      <circle cx="100" cy="100" r="64" stroke="#c9a84c" strokeOpacity="0.5" />
      <circle cx="100" cy="100" r="58" fill="#c9a84c" fillOpacity="0.1" />
      <text fill="#c9a84c" fontSize="12" fontWeight="500" className="font-inter uppercase">
        <textPath href="#garance-pecet-kruh" textLength="490" lengthAdjust="spacing">
          Náš zákazník, náš pán · Garance výsledku ·
        </textPath>
      </text>
      <path d="M76 101 L93 118 L125 84" stroke="#c9a84c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WebGuaranteeBand() {
  return (
    <section aria-labelledby="garance" className="relative overflow-hidden border-y border-[#c9a84c]/25 bg-[#0b0906] py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#c9a84c]/30"
      />

      <div className={cn(t.container.wide, "relative grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20")}>
        <div>
          <GuaranteeSeal className="mb-10 w-[128px] md:w-[156px]" />
          <p className={cn(t.eyebrow, "mb-4")}>Co vám garantujeme</p>
          <h2 id="garance" className="font-cormorant font-light text-[40px] leading-[1.05] text-[#f0ece6] md:text-[60px]">
            Platíte za <span className="italic">výsledek,</span> ne za hodiny.
          </h2>
          <p className={cn(t.lead, "mt-6 max-w-md")}>
            Na projektu pracujeme do vaší úplné spokojenosti. Spokojenost zákazníků je pro nás zásadní.
          </p>
          <CTAButton className="mt-9 inline-flex bg-[#c9a84c] px-8 py-4 font-inter font-medium text-[13px] uppercase tracking-[0.1em] text-[#080808] transition-all duration-300 hover:bg-[#d4b968]">
            Chci plán a cenu webu →
          </CTAButton>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {GUARANTEES.map(({ title, text }) => (
            <li
              key={title}
              className="border border-[#c9a84c]/20 bg-[#080808]/70 p-6"
            >
              <Check size={20} strokeWidth={2.25} className="mb-4 text-[#c9a84c]" aria-hidden="true" />
              <h3 className="font-inter font-medium text-[17px] text-[#f0ece6]">{title}</h3>
              <p className="mt-2 font-inter font-normal text-[14px] leading-[1.65] text-text-secondary">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
