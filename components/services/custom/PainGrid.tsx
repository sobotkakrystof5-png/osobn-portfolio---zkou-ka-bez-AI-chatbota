import { CalendarX, Calculator, FileSpreadsheet, Files, PhoneCall, Repeat } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// „Poznáváte se?“: běžné ztráty času v malé firmě. Jedna krátká věta na
// kartu, žádná čísla (nemáme je podložená).
const PAINS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: FileSpreadsheet, title: "Zakázky v tabulkách a v hlavě", text: "Kdo má co na starosti, ví jen ten, kdo zrovna nemá dovolenou." },
  { icon: Repeat, title: "Stejná data přepisujete dokola", text: "Z e-mailu do tabulky, z tabulky do fakturace." },
  { icon: Calculator, title: "Nevíte, co je zaplacené", text: "Přehled o penězích skládáte až na konci měsíce." },
  { icon: PhoneCall, title: "Termíny po telefonu", text: "Domlouvání a přesouvání zabere víc času než samotná práce." },
  { icon: Files, title: "Reporty skládané ručně", text: "Čísla pro rozhodnutí hledáte v pěti různých souborech." },
  { icon: CalendarX, title: "Věci padají pod stůl", text: "Zapomenutá nabídka, nepřipomenutý termín, ztracená poptávka." },
];

export function PainGrid() {
  return (
    <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
      {PAINS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex flex-col gap-4 bg-[#080808] p-7 md:p-8">
          <Icon aria-hidden="true" size={22} strokeWidth={1.25} className="text-[#c9a84c]" />
          <p className="font-body text-[16px] font-medium text-[#f0ece6]">{title}</p>
          <p className="font-body text-[14px] leading-relaxed text-text-secondary">{text}</p>
        </li>
      ))}
    </ul>
  );
}
