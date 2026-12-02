"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { stagger, fadeIn } from "@/lib/animations";
import { CTAButton } from "@/components/CTAButton";
import { useScrollLock } from "@/hooks/useScrollLock";
import { NAV_STRUCTURE } from "@/lib/nav";
import { interestFromPath, type InterestId } from "@/lib/lead";

// Tlačítko v liště podle stránky. Text říká, co návštěvník po kliknutí dostane
// (podle A/B testů vyhrává konkrétní popis nad obecným „Kontakt“ / „Začít“).
// Cílíme na lidi s webem i bez něj, proto je výchozí obecné nacenění a formulář
// nechá zájem vybrat. Prověrka zdarma jen tam, kde web mají (SEO, audit): v liště
// ji nemá žádné z 26 českých studií, která jsme prošli (11/2026). „Prověřit“,
// ne „audit“, aby se nepletla s placeným SEO auditem. Pod textem slib odpovědi
// do hodiny ze stejného formuláře, konkurence slibuje nejrychleji 24 h.
type NavCta = { label: string; interest: InterestId | null };
const NAV_CTA_GENERIC: NavCta = { label: "Nacenit můj projekt", interest: null };
const NAV_CTA_AUDIT: NavCta = { label: "Prověřit web zdarma", interest: "proverka" };
const NAV_CTA_BY_INTEREST: Partial<Record<InterestId, NavCta>> = {
  web: { label: "Nacenit web", interest: "web" },
  eshop: { label: "Nacenit e-shop", interest: "eshop" },
  automatizace: { label: "Domluvit analýzu zdarma", interest: "automatizace" },
  marketing: NAV_CTA_AUDIT,
  proverka: NAV_CTA_AUDIT,
};

// Úvodní stránka je pro všechny, i když tam formulář jinak předvybírá prověrku.
function navCta(path: string): NavCta {
  const interest = path === "/" ? null : interestFromPath(path);
  return (interest && NAV_CTA_BY_INTEREST[interest]) || NAV_CTA_GENERIC;
}

function NavCtaContent({ label }: { label: string }) {
  return (
    <>
      <span className="font-medium text-[13px] tracking-[0.1em] uppercase leading-tight">{label}</span>{" "}
      <span className="font-normal text-[11px] tracking-[0.02em] leading-tight opacity-75">odpověď do hodiny</span>
    </>
  );
}

const MotionLink = motion(Link);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cta = navCta(usePathname());
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useScrollLock(menuOpen);

  // Escape zavře mobilní menu a vrátí focus na hamburger (jako alteno).
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Overlay je jen pod xl. Když okno přes 1280 px přeroste (otočení tabletu),
  // overlay i hamburger zmizí, ale menuOpen by dál zamykal scroll.
  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia("(min-width: 1280px)");
    function onChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [menuOpen]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[var(--z-header)] transition-all duration-500 ${scrolled || menuOpen ? "backdrop-blur-xl bg-[#080808]/90 border-b border-white/[0.05]" : "bg-transparent"}`}>
        {/* h-16 md:h-20 beze změny oproti původní verzi — zvýšená výška
            přesahovala do "pt-16 md:pt-24" konvence, kterou používá ~15
            podstránek pro odsazení obsahu pod fixed headerem (viz jejich
            page.tsx), a na mobilu se s ní header překrýval. Vzdušnost
            navbaru řeší horizontální gapy a padding níž, ne výška. */}
        <div className="max-w-[92rem] mx-auto px-6 md:px-12 2xl:px-16 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group shrink-0" aria-label="VIZEON">
            <span className="font-cormorant font-light text-[24px] md:text-[25px] [-webkit-text-stroke:0.3px_currentColor] tracking-widest text-[#f0ece6] group-hover:text-[#c9a84c] transition-colors duration-300">VIZEON</span>
            <span className="font-body font-normal text-[9px] uppercase tracking-[0.25em] text-text-secondary">Vize. Vývoj. Výsledky.</span>
          </Link>

          {/* Desktop nav od xl (1280 px), pod tím hamburger. Lišta má od
              12/2026 7 položek a CTA (lib/nav.ts: Weby, E-shopy,
              Řešení na míru…); s logem a CTA se do 1024 px nevejdou.
              whitespace-nowrap: položky se v tísni nesmí zalomit na dva
              řádky („O nás"). */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Hlavní navigace">
            {NAV_STRUCTURE.map((entry) => (
              <Link key={entry.href} href={entry.href}
                className="font-body font-normal text-[12px] tracking-[0.08em] text-text-secondary hover:text-[#f0ece6] transition-colors duration-300 uppercase whitespace-nowrap">
                {entry.label}
              </Link>
            ))}
          </nav>

          {/* CTA je od xl v liště, pod ním v hamburger menu. Plná zlatá výplň, ať je to jasně hlavní CTA lišty;
              whitespace-nowrap, ať se text nikdy nezalomí. */}
          <CTAButton location="lista" interest={cta.interest} className="hidden xl:inline-flex shrink-0 flex-col items-center gap-0.5 whitespace-nowrap font-body text-[#080808] bg-[#c9a84c] px-6 py-2 hover:bg-[#d4b968] transition-all duration-300">
            <NavCtaContent label={cta.label} />
          </CTAButton>

          {/* Hamburger */}
          <button ref={toggleRef} className="xl:hidden flex flex-col gap-[5px] p-2 -mr-2" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Zavřít" : "Menu"} aria-expanded={menuOpen}>
            <span className={`block w-6 h-[1px] bg-[#f0ece6] transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
            <span className={`block w-6 h-[1px] bg-[#f0ece6] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[1px] bg-[#f0ece6] transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            // Bez `justify-center`: svisle centruje `my-auto` na <nav>. Na
            // nízkém displeji je menu vyšší než okno a `justify-center` by ho
            // přetekl na obě strany, takže by horní položky nešly
            // doscrollovat. Auto okraje při přetečení spadnou na 0.
            className="fixed inset-0 z-[var(--z-mobile-menu)] bg-[#080808] flex flex-col items-center overflow-y-auto pt-16 pb-10 xl:hidden"
          >
            <motion.nav variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-center gap-5 xs:gap-8 my-auto py-6">
              {NAV_STRUCTURE.map((entry) => (
                <MotionLink key={entry.href} href={entry.href} variants={fadeIn}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-light text-4xl xs:text-5xl text-[#f0ece6] hover:text-[#c9a84c] transition-colors duration-300">
                  {entry.label}
                </MotionLink>
              ))}
              <motion.div variants={fadeIn} className="mt-4 xs:mt-6">
                <CTAButton location="mobilni-menu" interest={cta.interest} className="inline-flex flex-col items-center gap-0.5 whitespace-nowrap font-body text-[#080808] bg-[#c9a84c] px-8 py-2.5 hover:bg-[#d4b968] transition-all duration-300">
                  <NavCtaContent label={cta.label} />
                </CTAButton>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
