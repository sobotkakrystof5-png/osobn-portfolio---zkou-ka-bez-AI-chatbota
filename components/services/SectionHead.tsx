import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Hlavička sekce na stránkách služeb (E-shopy, Automatizace a její
// podstránky): velký nadpis v Cormorantu a volitelně jedna věta.
export function SectionHead({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <h2 id={id} className="max-w-3xl font-display font-light text-[34px] leading-[1.08] text-[#f0ece6] md:text-[52px]">
        {title}
      </h2>
      {lead ? <p className={cn(t.lead, "mt-5 max-w-2xl")}>{lead}</p> : null}
    </div>
  );
}
