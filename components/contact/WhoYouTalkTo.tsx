import Image from "next/image";
import Link from "next/link";
import { FileText, LayoutGrid } from "lucide-react";
import { Vizeon } from "@/components/brand/BrandName";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Blok „S kým mluvíte“ na /kontakt. Je to indexovatelné místo, kde je autor
// blogu a zakladatel (Person #founder v layout JSON-LD má url sem), protože
// /o-mne je záměrně noindex. Jen křestní jméno, jak web používá všude.
// Sedí v pravém sloupci kontaktní sekce pod slibem „Odpovídáme do hodiny“
// a funguje jako jeho podpis.

export function WhoYouTalkTo() {
  return (
    <section
      id="s-kym-mluvite"
      aria-labelledby="s-kym-mluvite-nadpis"
      className="scroll-mt-28 border-t border-[#c9a84c]/20 pt-7"
    >
      <p className={cn(t.eyebrow, "mb-5")}>S kým mluvíte</p>

      <div className="flex items-center gap-4">
        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#c9a84c]/40">
          <Image
            src="/avatar.jpg"
            alt="Kryštof, zakladatel VIZEON, ilustrovaný avatar"
            fill
            sizes="64px"
            className="object-cover object-top"
          />
        </span>
        <h2 id="s-kym-mluvite-nadpis" className="min-w-0">
          <span className="block font-display text-[24px] font-light leading-tight text-[#f0ece6]">
            Kryštof
          </span>
          <span className="mt-1 block font-body text-[13px] text-text-secondary">
            zakladatel <Vizeon />
          </span>
        </h2>
      </div>

      <p className="mt-5 font-body text-[14px] leading-[1.75] text-text-secondary">
        Konzultaci i celý projekt vede přímo zakladatel. Mezi vámi a tím, kdo web staví, není žádný obchodník.
      </p>

      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        <li className="flex items-center gap-2 font-body text-[13px] text-text-secondary">
          <FileText size={14} className="shrink-0 text-[#c9a84c]" aria-hidden="true" />
          IČO 29977231
        </li>
        <li className="flex items-center gap-2 font-body text-[13px]">
          <LayoutGrid size={14} className="shrink-0 text-[#c9a84c]" aria-hidden="true" />
          <Link href="/ukazky-webu" className={t.link}>
            Ukázky webů a reference
          </Link>
        </li>
      </ul>
    </section>
  );
}
