import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ORG_REF } from "@/lib/schema";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCTA } from "@/components/layout/ClosingCTA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import AutomationFAQ from "@/components/AutomationFAQ";
import { CTAButton } from "@/components/CTAButton";
import { pill, PillInner } from "@/components/PillButton";
import { SectionHead } from "@/components/services/SectionHead";
import { BeforeAfter } from "@/components/services/custom/BeforeAfter";
import { CustomSteps } from "@/components/services/custom/CustomSteps";
import { SolutionVisual } from "@/components/services/custom/visuals/SolutionVisual";
import { FlowSteps } from "@/components/services/custom/solution/FlowSteps";
import { FeatureChecks, FitChips, PainCards, RelatedSolutions } from "@/components/services/custom/solution/SolutionSections";
import { SOLUTION_PAGES, getSolutionPage, solutionHref } from "@/lib/data/solution-pages";
import { heroIn } from "@/lib/animations";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Podstránka jedné služby z Řešení na míru (12/2026): CRM, aplikace,
// dashboardy, rezervace, automatizace, propojení. Obsah v
// lib/data/solution-pages.ts. Pořadí: hero s živou ukázkou → poznáváte se →
// jak to funguje → co umí → dnes × s řešením → pro koho → postup → FAQ →
// související řešení. Hero je v CSS (.hero-in) kvůli LCP, ukázka vedle
// je klientská. Žádná cena „od“, cena až v nabídce po analýze zdarma.

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getSolutionPage((await params).slug);
  if (!page) return {};
  const url = `https://vizeon.cz${solutionHref(page.slug)}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: `${page.title} | VIZEON`, description: page.description, url, type: "website" },
  };
}

const sectionGap = "mt-28 md:mt-40";
const PROMISES = ["Analýza zdarma", "Pevná cena předem", "Napojíme na vaše programy"];

export default async function SolutionPage({ params }: Props) {
  const page = getSolutionPage((await params).slug);
  if (!page) notFound();

  const url = `https://vizeon.cz${solutionHref(page.slug)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Domů", item: "https://vizeon.cz" },
          { "@type": "ListItem", position: 2, name: "Řešení na míru", item: "https://vizeon.cz/reseni-na-miru" },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
      {
        "@type": "Service",
        serviceType: page.serviceType,
        name: page.name,
        provider: ORG_REF,
        areaServed: { "@type": "Country", name: "Česká republika" },
        url,
        description: page.description,
        isRelatedTo: { "@type": "Service", name: "Řešení na míru", url: "https://vizeon.cz/reseni-na-miru" },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <PageShell jsonLd={jsonLd}>
      <AnalyticsTracker page={solutionHref(page.slug)} />

      <div className={cn(t.container.wide, "pt-16 md:pt-24")}>
        <nav aria-label="Drobečková navigace" className="hero-in mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted" style={heroIn(0)}>
          <Link href="/reseni-na-miru" className="transition-colors duration-300 hover:text-[#f0ece6]">
            Řešení na míru
          </Link>
          <span className="mx-2 text-white/20">/</span>
          <span className="text-[#c9a84c]">{page.name}</span>
        </nav>

        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <h1
              className="hero-in max-w-2xl font-display font-light text-[42px] leading-[1.04] text-[#f0ece6] md:text-[64px]"
              style={heroIn(60)}
            >
              {page.h1} <span className="italic">{page.h1Em}</span>
            </h1>
            <p className={cn(t.lead, "hero-in mt-7 max-w-xl")} style={heroIn(140)}>
              {page.lead}
            </p>
            <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={heroIn(220)}>
              <CTAButton location={`reseni-${page.slug}-hero`} className={pill.primary}>
                <PillInner>Domluvit analýzu zdarma</PillInner>
              </CTAButton>
              <a href="#jak-to-funguje" className={pill.secondary}>
                <PillInner variant="secondary" down>Jak to funguje</PillInner>
              </a>
            </div>
            <ul className="hero-in mt-8 flex flex-wrap gap-x-6 gap-y-2" style={heroIn(260)}>
              {PROMISES.map((promise) => (
                <li key={promise} className="flex items-center gap-2 font-body text-[13px] text-text-secondary">
                  <Check aria-hidden="true" size={14} strokeWidth={2.5} className="text-[#c9a84c]" />
                  {promise}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-in" style={heroIn(180, 24)}>
            <SolutionVisual kind={page.visual} label={page.visualLabel} />
          </div>
        </div>

        <section aria-labelledby="bolesti-nadpis" className={sectionGap}>
          <SectionHead id="bolesti-nadpis" eyebrow="Poznáváte se?" title="Kde to dnes drhne" />
          <PainCards pains={page.pains} />
        </section>

        <section aria-labelledby="funguje-nadpis" id="jak-to-funguje" className={cn(sectionGap, "scroll-mt-24")}>
          <SectionHead id="funguje-nadpis" eyebrow="Jak to funguje" title={page.flowTitle} />
          <FlowSteps steps={page.flow} />
        </section>

        <section aria-labelledby="umi-nadpis" className={sectionGap}>
          <SectionHead
            id="umi-nadpis"
            eyebrow="Co to umí"
            title={`${page.name}: co dostanete`}
            lead="Jen to, co u vás dává smysl. Přesný rozsah navrhneme po analýze."
          />
          <FeatureChecks features={page.features} />
        </section>

        <section aria-labelledby="rozdil-nadpis" className={sectionGap}>
          <SectionHead id="rozdil-nadpis" eyebrow="Rozdíl" title="Dnes a s řešením na míru" lead="Přepněte si to sami." />
          <BeforeAfter rows={page.compare} autoLabel="Běží to samo" />
        </section>

        <section aria-labelledby="pro-koho-nadpis" className={cn(sectionGap, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end lg:gap-16")}>
          <div>
            <p className={cn(t.eyebrow, "mb-4")}>Pro koho</p>
            <h2 id="pro-koho-nadpis" className="font-display font-light text-[34px] leading-[1.08] text-[#f0ece6] md:text-[52px]">
              Komu to nejvíc pomáhá
            </h2>
          </div>
          <FitChips fits={page.fits} />
        </section>

        <section aria-labelledby="postup-nadpis" className={sectionGap}>
          <SectionHead
            id="postup-nadpis"
            eyebrow="Postup"
            title="Nejdřív vaše firma. Potom technologie."
            lead="Nevnucujeme hotový program. Řešení navrhujeme až podle toho, co u vás uvidíme."
          />
          <CustomSteps />
        </section>

        <section aria-labelledby="faq-nadpis" className={cn(sectionGap, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
          <div>
            <p className={cn(t.eyebrow, "mb-4")}>Otázky</p>
            <h2 id="faq-nadpis" className="font-display font-light text-[34px] leading-[1.08] text-[#f0ece6] md:text-[52px]">
              {page.name}: časté otázky
            </h2>
          </div>
          <AutomationFAQ items={page.faq} idPrefix={`faq-${page.slug}`} />
        </section>

        <section aria-labelledby="souvisi-nadpis" className={sectionGap}>
          <SectionHead id="souvisi-nadpis" eyebrow="Často se kombinuje" title="Co k tomu dává smysl" />
          <RelatedSolutions slugs={page.related} />
        </section>
      </div>

      <div className={cn(t.container.wide, "pb-16 pt-24 md:pb-24 md:pt-32")}>
        <ClosingCTA
          heading="Ukážeme vám, co se u vás vyplatí."
          subheading="Ozveme se do hodiny a domluvíme analýzu. Zdarma a bez závazku."
          buttonLabel="Domluvit analýzu zdarma →"
          location={`reseni-${page.slug}-zaver`}
        />
        <div className="mt-14">
          <Link href="/reseni-na-miru" className={t.backLink}>← Všechna řešení na míru</Link>
        </div>
      </div>
    </PageShell>
  );
}
