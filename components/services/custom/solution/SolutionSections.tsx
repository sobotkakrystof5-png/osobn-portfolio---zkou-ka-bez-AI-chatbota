import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getSolutionPage, solutionHref, type SolutionPage } from "@/lib/data/solution-pages";

// Serverové sekce podstránek Řešení na míru. Krátké věty, fajfky a čísla
// místo ozdobných ikon (anti-slop 12/2026).

export function PainCards({ pains }: { pains: SolutionPage["pains"] }) {
  return (
    <ul className="grid gap-px bg-white/[0.06] md:grid-cols-3">
      {pains.map((pain, i) => (
        <li key={pain.title} className="bg-[#080808]">
          <Reveal index={i} className="flex h-full flex-col p-7 md:p-8">
            <span className="font-mono text-[11px] tracking-[0.14em] text-text-muted">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-5 font-body text-[17px] font-medium text-[#f0ece6]">{pain.title}</p>
            <p className="mt-2 font-body text-[15px] leading-relaxed text-text-secondary">{pain.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function FeatureChecks({ features }: { features: SolutionPage["features"] }) {
  return (
    <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature, i) => (
        <li key={feature.title}>
          <Reveal index={i % 3} className="flex gap-4">
            <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c9a84c]">
              <Check size={14} strokeWidth={3} className="text-[#080808]" />
            </span>
            <div>
              <p className="font-body text-[17px] font-medium text-[#f0ece6]">{feature.title}</p>
              <p className="mt-1.5 font-body text-[15px] leading-relaxed text-text-secondary">{feature.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function FitChips({ fits }: { fits: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {fits.map((fit) => (
        <li key={fit} className="border border-white/[0.1] px-4 py-2.5 font-body text-[14px] text-text-secondary">
          {fit}
        </li>
      ))}
    </ul>
  );
}

export function RelatedSolutions({ slugs }: { slugs: string[] }) {
  const pages = slugs.map(getSolutionPage).filter((p): p is SolutionPage => Boolean(p));
  return (
    <ul className="grid gap-px bg-white/[0.06] md:grid-cols-3">
      {pages.map((page) => (
        <li key={page.slug} className="flex bg-[#080808]">
          <Link href={solutionHref(page.slug)} className="group flex w-full flex-col p-7 transition-colors duration-300 hover:bg-white/[0.02] md:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="font-display text-[24px] font-light leading-tight text-[#f0ece6]">{page.name}</p>
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} className="shrink-0 text-text-muted transition-colors duration-300 group-hover:text-[#c9a84c]" />
            </div>
            <p className="mt-3 font-body text-[15px] leading-relaxed text-text-secondary">{page.card}</p>
            <p className="mt-auto pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">{page.tech}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
