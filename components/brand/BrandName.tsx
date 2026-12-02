import VizeonLogo, { VIZEON_CAP_HEIGHT_EM } from "@/components/brand/VizeonLogo";
import { cn } from "@/lib/utils";

// Názvy značek v běžném textu (věta, nadpis, štítek). Pravidlo z CLAUDE.md:
// VIZEON se ve viditelném textu vždy sází ve stylu svého loga,
// nikdy jako obyčejné slovo. Velikost se dědí z okolního `font-size`
// a verzálky značky se srovnají s verzálkami okolního písma.
//
// `font` říká, jakým písmem je okolní text: `body` (Archivo v textu, default)
// má verzálky 0,686 em, `display` (nadpisy `.font-display`) 0,561 em, protože
// font-size-adjust tam zmenšuje Archivo na 0,43/0,526 jeho velikosti.

const CAP_EM = { body: 0.686, display: 0.561 } as const;

type Props = {
  font?: keyof typeof CAP_EM;
  className?: string;
};

export function Vizeon({ font = "body", className }: Props) {
  return (
    <span
      className={cn("whitespace-nowrap", className)}
      style={{ fontSize: `${CAP_EM[font] / VIZEON_CAP_HEIGHT_EM}em` }}
    >
      <VizeonLogo />
    </span>
  );
}

/**
 * Pro texty uložené jako string (data, props): rozseká text a každý výskyt
 * VIZEON (bez ohledu na velikost písmen) nahradí komponentou výše.
 * URL a e-mailové adresy (vizeon.cz, vizeon.cz/gdpr, info@vizeon.cz)
 * nechává jako text: výskyt, za kterým následuje „.tld“, se nenahrazuje.
 * Metadata, JSON-LD, aria-label a alt dostávají string dál beze změny.
 */
export function brandText(text: string, font: Props["font"] = "body") {
  return text.split(/\b(vizeon)\b(?!\.[a-z])/i).map((part, i) =>
    i % 2 === 0 ? part : <Vizeon key={i} font={font} />
  );
}
