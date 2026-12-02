"use client";

import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import { heroIn } from "@/lib/animations";
import { CTAButton } from "@/components/CTAButton";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Částice se rozjedou až po načtení stránky a v klidu, ne hned při
    // hydrataci (soupeřily s ní o hlavní vlákno, TBT). Mimo obrazovku se
    // smyčka zastaví a pod prefers-reduced-motion se vykreslí jen jednou.
    let id = 0;
    let running = false;
    let started = false;
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts: { x: number; y: number; vx: number; vy: number; r: number; o: number }[] = [];
    const n = window.innerWidth < 768 ? 35 : 70;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < n; i++) pts.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.2 + 0.3, o: Math.random() * 0.2 + 0.05,
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pts) {
        if (!reduced) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.o})`;
        ctx.fill();
      }
      if (running) id = requestAnimationFrame(draw);
    };
    const play = () => {
      if (!started || running || !visible) return;
      if (reduced) { draw(); return; }
      running = true;
      id = requestAnimationFrame(draw);
    };
    const pause = () => { running = false; cancelAnimationFrame(id); };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play(); else pause();
    });
    io.observe(canvas);

    let idleId = 0;
    const start = () => {
      const go = () => { started = true; play(); };
      if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(go, { timeout: 2000 });
      else idleId = window.setTimeout(go, 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("load", start);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      io.disconnect();
      pause();
    };
  }, []);

  // Hlavní části (Weby a e-shopy / a řešení na míru) světle, vedlejší věty
  // „které…“ tlumeně kurzívou. Nedělitelné mezery: spojka „a“ nesmí viset na konci
  // řádku a „čas a peníze.“ drží pohromadě.
  const words = ["Weby", "a\u00a0e-shopy,", "které", "přivádějí", "více", "zákazníků,", "a\u00a0řešení", "na", "míru,", "které", "vaší", "firmě", "šetří", "čas\u00a0a\u00a0peníze."];
  const muted = (i: number) => (i >= 2 && i <= 5) || i >= 9;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808]" aria-label="Úvodní sekce">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" aria-hidden="true" />

      {/* Mřížka v pozadí */}
      <div className="grid-overlay z-0" aria-hidden="true" />

      {/* Tenká zlatá linka dole */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] z-0"
        style={{ background: "rgba(201,168,76,0.2)" }}
        aria-hidden="true" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24 sm:pt-28 md:pt-24 pb-12 sm:pb-14 md:pb-20">
        {/* Vstup textu běží v CSS (.hero-in), ne přes framer-motion: H1 a podtitulek
            jsou LCP prvky a s JS animací se na mobilu ukázaly až po hydrataci
            (LCP 5–7 s). Proto i kratší zpoždění než dřív (podtitulek míval 0,8 s). */}
        <h1
          className="font-display font-light leading-[1.12] text-[34px] sm:text-[44px] md:text-[54px] lg:text-[64px] text-[#f0ece6] mb-5 md:mb-6"
          aria-label="Weby a e-shopy, které přivádějí více zákazníků, a řešení na míru, které vaší firmě šetří čas a peníze.">
          {words.map((word, i) => (
            <Fragment key={i}>
              <span style={heroIn(i * 50, 45)}
                className={`hero-in inline-block ${muted(i) ? "italic" : ""}`}>
                {word}
              </span>
              {/* Mezera jako reálný text uzel MIMO inline-block span (ne jen CSS
                  margin), ať plain-text extrakce (čtečky, Google, AI crawlery)
                  nečte slova slepená dohromady — viz SXO audit finding 5.
                  Musí být sourozenec spanu, ne jeho potomek: mezera na konci
                  obsahu display:inline-block boxu se ořízne na nulovou šířku
                  (inline-block si své okraje řádku zarovnává samo), takže by
                  vizuálně zmizela a slova by se slepila. */}
              {i < words.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </h1>

        {/* Podtitulek je <p>, ne <h2>: celá věta jako nadpis rozbíjela osnovu
            stránky (audit on-page). Text a vzhled zůstávají stejné. */}
        <p style={heroIn(200, 0)}
          className="hero-in font-body font-normal text-[15px] md:text-[17px] leading-[1.7] text-text-secondary max-w-lg mx-auto mb-8 md:mb-10 text-left">
          Navrhujeme a stavíme weby a e-shopy pro malé a střední firmy. Projdeme s vámi, kde firma ztrácí čas, a postavíme jí CRM, interní aplikaci nebo automatizaci přesně na míru. Celý projekt vedeme sami, od první konzultace až po spuštění, bez prostředníků.
        </p>

        <div style={heroIn(350, 0)}
          className="hero-in flex flex-col sm:flex-row items-center justify-center gap-4 mb-7">
          <CTAButton className="font-body font-medium text-[13px] tracking-[0.1em] uppercase text-[#080808] bg-[#c9a84c] px-8 py-4 hover:bg-[#d4b968] transition-all duration-300 w-full sm:w-auto text-center">
            Prověřit můj web zdarma →
          </CTAButton>
          <Link href="/ukazky-webu"
            className="font-body font-medium text-[13px] tracking-[0.1em] uppercase text-[#f0ece6] border border-white/10 px-8 py-4 hover:border-white/20 hover:bg-white/5 transition-all duration-300 w-full sm:w-auto text-center">
            Ukázky webů
          </Link>
        </div>

        {/* Třetí pilíř nabídky hned pod hlavními CTA, ještě nad ohybem. */}
        <div style={heroIn(450, 0)} className="hero-in flex flex-col items-center">
          <p className="font-body font-normal text-[12px] text-text-secondary">
            Analýza vaší firmy zdarma ·{" "}
            <Link href="/reseni-na-miru" className="text-[#c9a84c] hover:underline">
              Řešení na míru →
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
}
