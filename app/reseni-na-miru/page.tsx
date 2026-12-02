import type { Metadata } from "next";
import Link from "next/link";
import { ORG_REF } from "@/lib/schema";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCTA } from "@/components/layout/ClosingCTA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import LegacyAutomationAnchor from "@/components/LegacyAutomationAnchor";
import AutomationFAQ from "@/components/AutomationFAQ";
import { CTAButton } from "@/components/CTAButton";
import { SectionHead } from "@/components/services/SectionHead";
import { CustomHeroVisual } from "@/components/services/custom/CustomHeroVisual";
import { PainGrid } from "@/components/services/custom/PainGrid";
import { CustomSteps } from "@/components/services/custom/CustomSteps";
import { SolutionGrid } from "@/components/services/custom/SolutionGrid";
import { BeforeAfter } from "@/components/services/custom/BeforeAfter";
import { CUSTOM_SOLUTIONS_FAQ } from "@/lib/data/custom-solutions";
import { ZAKAZIQ_OWN_RESULT } from "@/lib/data/zakaziq";
import { heroIn } from "@/lib/animations";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

// Řešení na míru (12/2026, nahradilo hub /automatizace s rozbalovacím menu
// AI agenti / Chatboti / Voice agenti). Klient si pod technologiemi nic
// nepředstaví, proto stránka prodává postup: přijdeme do firmy, najdeme,
// kde ztrácí čas, a postavíme řešení přesně pro ni (CRM, aplikace,
// dashboard, rezervace, automatizace v n8n nebo Pythonu). Cena až v nabídce
// po analýze, hlavní cíl je domluvit analýzu zdarma.

const URL = "https://vizeon.cz/reseni-na-miru";
const TITLE = "Řešení na míru: CRM, aplikace a automatizace pro firmy | VIZEON";
const DESCRIPTION =
  "Přijdeme do vaší firmy, najdeme, kde ztrácí čas, a postavíme řešení na míru: CRM, interní aplikaci, dashboard, rezervace nebo automatizaci procesů. Analýza zdarma.";

export const metadata: Metadata = {
  // `absolute`: šablona titulku v app/layout.tsx by jinak přidala druhé „| VIZEON“.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Domů", item: "https://vizeon.cz" },
        { "@type": "ListItem", position: 2, name: "Řešení na míru", item: URL },
      ],
    },
    {
      "@type": "Service",
      serviceType: "Řešení na míru pro zefektivnění firemních procesů",
      name: "Řešení na míru",
      provider: ORG_REF,
      areaServed: { "@type": "Country", name: "Česká republika" },
      url: URL,
      description: DESCRIPTION,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Řešení na míru",
        itemListElement: [
          "Analýza firemních procesů",
          "CRM na míru",
          "Interní aplikace a klientské portály",
          "Dashboardy a reporty",
          "Rezervační systémy",
          "Automatizace procesů",
          "Propojení systémů",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: CUSTOM_SOLUTIONS_FAQ.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

const sectionGap = "mt-28 md:mt-40";
const CTA_LABEL = "Domluvit analýzu zdarma →";

export default function ReseniNaMiruPage() {
  return (
    <PageShell jsonLd={jsonLd}>
      <AnalyticsTracker page="/reseni-na-miru" />
      <LegacyAutomationAnchor />

      <div className={cn(t.container.wide, "pt-16 md:pt-24")}>
        {/* Hero: postup místo technologií, vpravo zápis z analýzy. */}
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className={cn(t.eyebrow, "hero-in mb-4")} style={heroIn(0)}>Řešení na míru</p>
            <h1
              className="hero-in max-w-2xl font-display font-light text-[44px] leading-[1.04] text-[#f0ece6] md:text-[68px]"
              style={heroIn(60)}
            >
              Najdeme, co vaši firmu brzdí. <span className="italic">A postavíme řešení přesně pro ni.</span>
            </h1>
            <p className={cn(t.lead, "hero-in mt-7 max-w-xl")} style={heroIn(140)}>
              Přijdeme za vámi, projdeme, jak u vás práce opravdu běží, a navrhneme to, co vám ušetří nejvíc:
              CRM, aplikaci, dashboard nebo automatizaci.
            </p>
            <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={heroIn(220)}>
              <CTAButton
                location="reseni-hero"
                className="flex justify-center bg-[#c9a84c] px-8 py-4 font-body font-medium text-[13px] uppercase tracking-[0.1em] text-[#080808] transition-colors duration-300 hover:bg-[#d4b968]"
              >
                {CTA_LABEL}
              </CTAButton>
              <a
                href="#postup"
                className="flex justify-center border border-white/10 px-8 py-4 font-body font-medium text-[13px] uppercase tracking-[0.1em] text-[#f0ece6] transition-all duration-300 hover:border-white/20 hover:bg-white/5"
              >
                Jak to probíhá ↓
              </a>
            </div>
            <p className="hero-in mt-5 font-body text-[13px] text-text-muted" style={heroIn(260)}>
              Analýza je zdarma. Cenu řešení znáte předem.
            </p>
          </div>
          <CustomHeroVisual />
        </div>

        <section aria-labelledby="bolesti-nadpis" className={sectionGap}>
          <SectionHead
            id="bolesti-nadpis"
            eyebrow="Poznáváte se?"
            title="Kde firmy nejčastěji ztrácejí čas"
            lead="Žádná z těchhle věcí nevypadá jako problém. Dohromady vám ale berou dny každý měsíc."
          />
          <PainGrid />
        </section>

        <section aria-labelledby="postup-nadpis" id="postup" className={cn(sectionGap, "scroll-mt-24")}>
          <SectionHead
            id="postup-nadpis"
            eyebrow="Postup"
            title="Nejdřív vaše firma. Potom technologie."
            lead="Nevnucujeme hotový program. Řešení navrhujeme až podle toho, co u vás uvidíme."
          />
          <CustomSteps />
        </section>

        <section aria-labelledby="reseni-nadpis" className={sectionGap}>
          <SectionHead
            id="reseni-nadpis"
            eyebrow="Co můžeme postavit"
            title="Co z analýzy obvykle vzejde"
            lead="Často jde o kombinaci. Vždy přesně podle toho, jak pracujete."
          />
          <SolutionGrid />
        </section>

        <section aria-labelledby="rozdil-nadpis" className={sectionGap}>
          <SectionHead
            id="rozdil-nadpis"
            eyebrow="Rozdíl"
            title="Stejná zakázka. Bez chaosu."
            lead="Přepněte si to: jak to běží dnes a jak s řešením na míru."
          />
          <BeforeAfter />
        </section>

        {/* Důkaz: vlastní systém, který sami denně používáme. */}
        <section aria-labelledby="dukaz-nadpis" className={sectionGap}>
          <div className="grid gap-10 border border-[#c9a84c]/25 bg-[#0b0b0b] p-8 md:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16">
            <div>
              <p className={cn(t.eyebrow, "mb-4")}>Děláme to i pro sebe</p>
              <h2 id="dukaz-nadpis" className="font-display font-light text-[32px] leading-[1.08] text-[#f0ece6] md:text-[44px]">
                Vlastní systém ZakazIQ jsme postavili pro svůj provoz.
              </h2>
              <p className={cn(t.body, "mt-5 max-w-xl")}>
                Poptávky, zakázky, kalendář i faktury v jedné aplikaci. Stejný přístup použijeme u vás.
              </p>
              <Link href="/zakaziq" className={cn(t.link, "mt-6 inline-block font-body text-[14px]")}>
                Prohlédnout ZakazIQ →
              </Link>
            </div>
            <div className="border-t border-white/[0.06] pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="font-display font-light text-[64px] leading-none lining-nums text-[#c9a84c] md:text-[80px]">
                {ZAKAZIQ_OWN_RESULT.value}&nbsp;%
              </p>
              <p className="mt-3 font-body text-[15px] text-[#f0ece6]">{ZAKAZIQ_OWN_RESULT.label}</p>
              <p className="mt-1 font-body text-[13px] text-text-muted">{ZAKAZIQ_OWN_RESULT.context}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-reseni" className={cn(sectionGap, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
          <div>
            <p className={cn(t.eyebrow, "mb-4")}>Otázky</p>
            <h2 id="faq-reseni" className="font-display font-light text-[34px] leading-[1.08] text-[#f0ece6] md:text-[52px]">
              Časté otázky
            </h2>
          </div>
          <AutomationFAQ items={CUSTOM_SOLUTIONS_FAQ} idPrefix="reseni-faq" />
        </section>
      </div>

      <div className={cn(t.container.wide, "pb-16 pt-24 md:pb-24 md:pt-32")}>
        <ClosingCTA
          heading="Kde vaše firma ztrácí nejvíc času?"
          subheading="Ozveme se do hodiny a domluvíme analýzu. Zdarma a bez závazku."
          buttonLabel={CTA_LABEL}
          location="reseni-zaver"
        />
        <div className="mt-14">
          <Link href="/sluzby" className={t.backLink}>← Zpět na přehled služeb</Link>
        </div>
      </div>
    </PageShell>
  );
}
