import Link from "next/link";
import { getSolutionPage, solutionHref } from "@/lib/data/solution-pages";
import { ArrowUpRight, CalendarCheck, Cable, LayoutDashboard, PanelsTopLeft, Users, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Co z analýzy může vzejít. Každá dlaždice říká výsledek pro klienta,
// technologie je jen drobný štítek pod ním.
type Solution = { icon: LucideIcon; slug: string };

const SOLUTIONS: Solution[] = [
  { icon: Users, slug: "crm-na-miru" },
  { icon: PanelsTopLeft, slug: "aplikace-na-miru" },
  { icon: LayoutDashboard, slug: "dashboardy-a-reporty" },
  { icon: CalendarCheck, slug: "rezervacni-system-na-miru" },
  { icon: Workflow, slug: "automatizace-procesu" },
  { icon: Cable, slug: "propojeni-systemu" },
];

export function SolutionGrid() {
  return (
    <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
      {SOLUTIONS.map(({ icon: Icon, slug }) => {
        const page = getSolutionPage(slug)!;
        const { name: title, card: text, tech } = page;
        const href = solutionHref(slug);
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
