import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Cable, LayoutDashboard, PanelsTopLeft, Users, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Co z analýzy může vzejít. Každá dlaždice říká výsledek pro klienta,
// technologie je jen drobný štítek pod ním.
type Solution = { icon: LucideIcon; title: string; text: string; tech: string; href?: string };

const SOLUTIONS: Solution[] = [
  { icon: Users, title: "CRM na míru", text: "Všechny zakázky, zákazníci a úkoly na jednom místě.", tech: "Webová aplikace" },
  { icon: PanelsTopLeft, title: "Interní aplikace a portály", text: "Nástroj přesně podle toho, jak u vás práce probíhá.", tech: "Webová aplikace · Klientský portál" },
  { icon: LayoutDashboard, title: "Dashboardy a reporty", text: "Čísla pro rozhodnutí se plní sama, každé pondělí ve schránce.", tech: "Dashboard · Napojení dat" },
  { icon: CalendarCheck, title: "Rezervační systémy", text: "Zákazníci si termín vyberou sami, vy jen potvrdíte.", tech: "Online rezervace", href: "/sluzby/systemy-na-miru" },
  { icon: Workflow, title: "Automatizace procesů", text: "Opakovaná práce, která se udělá sama na pozadí.", tech: "n8n · Python" },
  { icon: Cable, title: "Propojení systémů", text: "Fakturace, e-mail, sklad i tabulky si předávají data samy.", tech: "API · Integrace" },
];

export function SolutionGrid() {
  return (
    <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
      {SOLUTIONS.map(({ icon: Icon, title, text, tech, href }) => {
        const body = (
          <>
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-11 w-11 items-center justify-center border border-[#c9a84c]/30 bg-[#c9a84c]/[0.06]">
                <Icon aria-hidden="true" size={20} strokeWidth={1.25} className="text-[#c9a84c]" />
              </span>
              {href ? (
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} className="text-text-muted transition-colors duration-300 group-hover:text-[#c9a84c]" />
              ) : null}
            </div>
            <p className="mt-6 font-display text-[26px] font-light leading-tight text-[#f0ece6]">{title}</p>
            <p className="mt-3 font-body text-[15px] leading-relaxed text-text-secondary">{text}</p>
            <p className="mt-auto pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">{tech}</p>
          </>
        );
        return (
          <li key={title} className="flex bg-[#080808]">
            {href ? (
              <Link href={href} className="group flex w-full flex-col p-7 transition-colors duration-300 hover:bg-white/[0.02] md:p-8">
                {body}
              </Link>
            ) : (
              <div className="flex w-full flex-col p-7 md:p-8">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
