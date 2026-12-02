import { Check } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Garance u každého webu ve stejné skladbě jako „Naše hodnoty“ na homepage:
// vlevo nadpis, úvod a CTA, vpravo seznam slibů oddělený linkami s fajfkou
// v kroužku. Stojí hned pod variantami a cenou, kde se klient rozhoduje.
// Jen sliby, které web už dává jinde (ceník, FAQ, hodnoty na homepage),
// ať se nerozcházejí.
const GUARANTEES = [
  { title: "Cena předem", text: "Znáte ji před začátkem a bez vašeho souhlasu se nezmění." },
  { title: "Termín předem", text: "Víte přesně, kdy bude web hotový." },
  { title: "Ladíme do schválení", text: "Web spustíme, až když je podle vás." },
  { title: "Odpověď do 24 hodin", text: "Na každý dotaz, i po spuštění webu." },
  { title: "Web je váš", text: "Doména, hosting i přístupy patří vám." },
  { title: "Bez prostředníků", text: "Mluvíte přímo s tím, kdo web staví." },
];

export function WebGuaranteeBand() {
  return (
    <section aria-labelledby="garance" className="relative border-y border-white/[0.07] bg-[#0b0906] py-24 md:py-32">
      <div className={cn(t.container.wide, "grid items-start gap-14 lg:grid-cols-12 lg:gap-20")}>
        <div className="lg:col-span-5">
          <p className={cn(t.eyebrow, "mb-5")}>Co vám garantujeme</p>
          <h2 id="garance" className="font-display font-light text-[46px] leading-[1.02] text-[#f0ece6] md:text-[72px]">
            Platíte za <span className="italic">výsledek,</span> ne za hodiny.
          </h2>
          <p className={cn(t.lead, "mt-7 max-w-md")}>
            Na projektu pracujeme do vaší úplné spokojenosti. Spokojenost zákazníků je pro nás zásadní.
          </p>
          <CTAButton className="mt-9 inline-flex bg-[#c9a84c] px-8 py-4 font-body font-medium text-[13px] uppercase tracking-[0.1em] text-[#080808] transition-colors duration-300 hover:bg-[#d4b968]">
            Chci plán a cenu webu →
          </CTAButton>
        </div>

        <ul className="border-t border-white/[0.09] lg:col-span-7">
          {GUARANTEES.map(({ title, text }) => (
            <li
              key={title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 border-b border-white/[0.09] py-7 md:grid-cols-[auto_minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-baseline md:gap-x-10"
            >
              <span
                aria-hidden="true"
                className="row-span-2 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center self-start rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/[0.08] md:row-span-1 md:self-auto md:translate-y-[1px]"
              >
                <Check size={15} strokeWidth={2.25} className="text-[#c9a84c]" />
              </span>
              <h3 className="font-body text-[18px] font-medium text-[#f0ece6]">{title}</h3>
              <p className="font-body text-[15px] leading-[1.6] text-text-secondary">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
